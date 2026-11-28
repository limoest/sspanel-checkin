import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const scriptPath = path.join(__dirname, "sspanel-checkin.user.js");
const iconPath = path.join(__dirname, "icon.svg");

const code = fs.readFileSync(scriptPath, "utf8");
const iconSvg = fs.readFileSync(iconPath, "utf8");

class MockRetryError extends Error {
	constructor(message, retrySeconds) {
		super(message);
		this.name = "CATRetryError";
		this.retrySeconds = retrySeconds;
	}
}

// 1. Metadata, neutral branding, icon sync, and syntax checks
console.log("1. Checking metadata, generic SSPanel branding, icon sync, and syntax...");
assert.match(code, /@name\s+SSPanel 值机$/m, "@name must be 'SSPanel 值机'");
assert.match(code, /@version\s+1\.1\.2$/m, "@version must be 1.1.2");
assert.match(code, /@crontab\s+\* \* once \* \*/m, "@crontab must be present");
assert.match(code, /@connect\s+\*/m, "@connect * must be present for user-configured domains");
assert.match(code, /==UserConfig==/, "UserConfig block must be present");
assert.doesNotMatch(code, /@connect\s+[a-z0-9-]+\.[a-z]+/i, "Script must not hardcode specific third-party domains in @connect");
assert.match(code, /domains:\s*\n[\s\S]*?default:\s*""/, "domains UserConfig must default to empty string");

const expectedIconBase64 = Buffer.from(iconSvg, "utf8").toString("base64");
assert.ok(
	code.includes(`data:image/svg+xml;base64,${expectedIconBase64}`),
	"@icon base64 must match icon.svg"
);

const runner = new Function(
	"GM_xmlhttpRequest",
	"GM_notification",
	"GM_openInTab",
	"GM_getValue",
	"GM_setValue",
	"GM_log",
	"GM_registerMenuCommand",
	"CATRetryError",
	"location",
	code
);

async function runBackground({ store = {}, gmXhr }) {
	const logs = [];
	const notifications = [];
	const openedTabs = [];
	const result = await runner(
		gmXhr,
		(n) => notifications.push(n),
		(url, opts) => openedTabs.push({ url, opts }),
		(k, d) => (k in store ? store[k] : d),
		(k, v) => { store[k] = v; },
		(m, lvl) => logs.push(`[${lvl}] ${m}`),
		() => {},
		MockRetryError,
		{ protocol: "chrome-extension:", hostname: "scriptcat-sandbox" }
	);
	return { result, store, logs, notifications, openedTabs };
}

const SAMPLE_NOTICE_HTML = `<!DOCTYPE html>
<html lang="zh-CN"><head><title>最新域名发布页</title></head>
<body><script>
const DOMAINS = [
  { url: 'https://panel-a.example.com/', name: 'panel-a.example.com' },
  { url: 'https://panel-b.example.com/', name: 'panel-b.example.com' },
  // { url: 'https://disabled.example.com/', name: 'disabled.example.com' },
];
const UPDATE_DATE = '2026-09-11';
</script></body></html>`;

const SAMPLE_USER_HTML_BEFORE = `<!DOCTYPE html><html><body>
  <div class="card-header"><h4>剩余流量</h4></div>
  <div class="card-body"><span class="counter">0.5</span> GB</div>
  <li class="breadcrumb-item">今日已用 : 1.23GB</li>
  <script>trafficDountChat('2.1GB', '1.23GB', '0.5GB', '10', '20', '70');</script>
</body></html>`;

const SAMPLE_USER_HTML_AFTER = `<!DOCTYPE html><html><body>
  <div class="card-header"><h4>剩余流量</h4></div>
  <div class="card-body"><span class="counter">3.39</span> GB</div>
  <li class="breadcrumb-item">今日已用 : 1.23GB</li>
  <script>trafficDountChat('2.1GB', '1.23GB', '3.39GB', '10', '20', '70');</script>
</body></html>`;

const SAMPLE_BASE64_USER_HTML = `<!DOCTYPE html><html><head><script>
var originBody = "${Buffer.from(SAMPLE_USER_HTML_AFTER, "utf8").toString("base64")}";
document.write(decodeBase64(originBody));
</script></head><body></body></html>`;

const SAMPLE_CARD_ONLY_HTML = `<!DOCTYPE html><html><body>
  <div class="card-header"><h4>剩余流量</h4></div>
  <div class="card-body"><span class="counter">52.74</span> GB</div>
  <li class="breadcrumb-item active" aria-current="page">今日已用
                                                        : 1.28GB</li>
</body></html>`;

// 2. Unconfigured domains -> helpful prompt
console.log("2. Testing empty domain configuration handling...");
{
	let caught = null;
	const notifications = [];
	try {
		await runner(
			() => { throw new Error("should not call network when unconfigured"); },
			(n) => notifications.push(n),
			() => {},
			(_k, d) => d,
			() => {},
			() => {},
			() => {},
			MockRetryError,
			{ protocol: "chrome-extension:", hostname: "scriptcat-sandbox" }
		);
	} catch (e) {
		caught = e;
	}
	assert.ok(caught instanceof MockRetryError);
	assert.equal(notifications.length, 1);
	assert.match(notifications[0].title, /尚未配置/);
}

// 3. Notice domain -> discovers active domains -> checks in -> refreshes Base64 /user -> exact 2-line notification
console.log("3. Testing notice discovery, anti-405 check-in, Base64 traffic parse, and 2-line notification...");
{
	let checkinReq = null;
	let userFetches = 0;
	const store = { "值机设置.domains": "https://old-notice.example.com/user" };
	const { result, notifications } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://old-notice.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://old-notice.example.com/user", responseText: SAMPLE_NOTICE_HTML });
			} else if (opts.url === "https://panel-a.example.com/user") {
				userFetches++;
				opts.onload({
					status: 200,
					finalUrl: "https://panel-a.example.com/user",
					responseText: userFetches === 1 ? SAMPLE_USER_HTML_BEFORE : SAMPLE_BASE64_USER_HTML,
				});
			} else if (opts.url === "https://panel-a.example.com/user/checkin") {
				checkinReq = opts;
				opts.onload({
					status: 200,
					finalUrl: "https://panel-a.example.com/user/checkin",
					responseText: JSON.stringify({ ret: 1, msg: "你获得了 2959 MB流量" }),
				});
			} else {
				opts.onerror({ error: `unexpected request: ${opts.url}` });
			}
		},
	});
	assert.deepEqual(store.discoveredDomains, ["panel-a.example.com", "panel-b.example.com"]);
	assert.equal(store.lastWorkingDomain, "panel-a.example.com");
	assert.equal(store.lastTrafficToday, "1.23GB");
	assert.equal(store.lastTrafficRemaining, "3.39GB");
	assert.equal(userFetches, 2, "must refresh /user once after successful check-in");
	assert.equal(notifications.length, 1);
	assert.equal(notifications[0].title, "🛫 SSPanel 值机成功");
	assert.equal(
		notifications[0].text,
		"🎁 你获得了 2959 MB 流量\n🔥 今日 1.23GB · 💧 剩余 3.39GB",
		"notification must match chosen emoji 2-line layout"
	);
	assert.ok(result.includes("2959 MB") && result.includes("🔥 今日 1.23GB · 💧 剩余 3.39GB"));
	assert.ok(checkinReq && !checkinReq.headers["Content-Type"] && !checkinReq.data, "POST /user/checkin must not send Content-Type or body");
}

// 4. Card-only HTML (no trafficDountChat) + already checked in with notifyOnAlreadyChecked=true
console.log("4. Testing card-only HTML fallback and already-checked-in 2-line notification...");
{
	const store = {
		"值机设置.domains": "panel-a.example.com",
		"通知与提醒.notifyOnAlreadyChecked": true,
	};
	let userFetches = 0;
	const { notifications } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://panel-a.example.com/user") {
				userFetches++;
				opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/user", responseText: SAMPLE_CARD_ONLY_HTML });
			} else if (opts.url === "https://panel-a.example.com/user/checkin") {
				opts.onload({
					status: 200,
					finalUrl: "https://panel-a.example.com/user/checkin",
					responseText: JSON.stringify({ ret: 0, msg: "您似乎已经签到过了..." }),
				});
			}
		},
	});
	assert.equal(userFetches, 1, "already-checked-in should reuse initial /user HTML without extra GET");
	assert.equal(notifications.length, 1);
	assert.equal(notifications[0].title, "🛬 今日已完成值机");
	assert.equal(notifications[0].text, "☁️ 您似乎已经签到过了...\n🔥 今日 1.28GB · 💧 剩余 52.74GB");
}

// 5. Already checked in today -> silent resolve when notifyOnAlreadyChecked is false
console.log("5. Testing already-checked-in silent handling...");
{
	const store = { "值机设置.domains": "panel-a.example.com" };
	const { result, notifications } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://panel-a.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/user", responseText: SAMPLE_USER_HTML_BEFORE });
			} else if (opts.url === "https://panel-a.example.com/user/checkin") {
				opts.onload({
					status: 200,
					finalUrl: "https://panel-a.example.com/user/checkin",
					responseText: JSON.stringify({ ret: 0, msg: "您似乎已经签到过了..." }),
				});
			}
		},
	});
	assert.ok(result.includes("已经签到"));
	assert.equal(notifications.length, 0);
}

// 6. Post-checkin refresh failure -> gracefully falls back to pre-checkin traffic without failing check-in
console.log("6. Testing graceful fallback when post-checkin traffic refresh fails...");
{
	const store = { "值机设置.domains": "panel-a.example.com" };
	let userFetches = 0;
	const { notifications } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://panel-a.example.com/user") {
				userFetches++;
				if (userFetches === 1) {
					opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/user", responseText: SAMPLE_USER_HTML_BEFORE });
				} else {
					opts.onerror({ error: "transient timeout" });
				}
			} else if (opts.url === "https://panel-a.example.com/user/checkin") {
				opts.onload({
					status: 200,
					finalUrl: "https://panel-a.example.com/user/checkin",
					responseText: JSON.stringify({ ret: 1, msg: "获得了 512 MB 流量" }),
				});
			}
		},
	});
	assert.equal(notifications.length, 1);
	assert.equal(notifications[0].text, "🎁 获得了 512 MB 流量\n🔥 今日 1.23GB · 💧 剩余 0.5GB");
}

// 7. Primary domain expired, fallback mirror logged in -> checks in on fallback
console.log("7. Testing fallback to logged-in mirror domain...");
{
	const store = { "值机设置.domains": "panel-a.example.com, panel-b.example.com" };
	const { result } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://panel-a.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/auth/login", responseText: "<html>login</html>" });
			} else if (opts.url === "https://panel-b.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://panel-b.example.com/user", responseText: "<html>user</html>" });
			} else if (opts.url === "https://panel-b.example.com/user/checkin") {
				opts.onload({
					status: 200,
					finalUrl: "https://panel-b.example.com/user/checkin",
					responseText: JSON.stringify({ ret: 1, msg: "获得了 512 MB 流量" }),
				});
			}
		},
	});
	assert.equal(store.lastWorkingDomain, "panel-b.example.com");
	assert.ok(result.includes("512 MB"));
}

// 8. All configured domains expired -> clickable login notification & CATRetryError(3600)
console.log("8. Testing login-expired notification and retry backoff...");
{
	const store = { "值机设置.domains": "panel-a.example.com\npanel-b.example.com" };
	let caught = null;
	const notifications = [];
	const openedTabs = [];
	try {
		await runner(
			(opts) => {
				const host = new URL(opts.url).host;
				opts.onload({ status: 200, finalUrl: `https://${host}/auth/login`, responseText: "<html>login</html>" });
			},
			(n) => notifications.push(n),
			(url, opts) => openedTabs.push({ url, opts }),
			(k, d) => (k in store ? store[k] : d),
			(k, v) => { store[k] = v; },
			() => {},
			() => {},
			MockRetryError,
			{ protocol: "chrome-extension:", hostname: "scriptcat-sandbox" }
		);
	} catch (e) {
		caught = e;
	}
	assert.ok(caught instanceof MockRetryError);
	assert.equal(caught.retrySeconds, 3600);
	assert.equal(notifications.length, 1);
	assert.equal(notifications[0].title, "🔐 SSPanel 登录已过期");
	assert.equal(notifications[0].text, "👆 点击打开 panel-a.example.com 重新登录\n💡 记得勾选 Remember Me 保持登录");
	notifications[0].onclick();
	assert.equal(openedTabs[0].url, "https://panel-a.example.com/auth/login");
}

// 9. All primary domains unreachable -> auto-discovers from optional noticeDomains
console.log("9. Testing optional noticeDomains auto-discovery fallback...");
{
	const store = {
		"值机设置.domains": "dead.example.com",
		"值机设置.noticeDomains": "notice.example.com",
	};
	const { result } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://dead.example.com/user") {
				opts.onerror({ error: "DNS failed" });
			} else if (opts.url === "https://notice.example.com/") {
				opts.onload({ status: 200, finalUrl: "https://notice.example.com/", responseText: SAMPLE_NOTICE_HTML });
			} else if (opts.url === "https://panel-a.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/user", responseText: SAMPLE_USER_HTML_AFTER });
			} else if (opts.url === "https://panel-a.example.com/user/checkin") {
				opts.onload({
					status: 200,
					finalUrl: "https://panel-a.example.com/user/checkin",
					responseText: JSON.stringify({ ret: 1, msg: "获得了 2048 MB 流量" }),
				});
			} else {
				opts.onerror({ error: `unexpected ${opts.url}` });
			}
		},
	});
	assert.equal(store.lastWorkingDomain, "panel-a.example.com");
	assert.ok(result.includes("2048 MB"));
}

// 10. Page context (Tampermonkey) registers menu commands cleanly
console.log("10. Testing page-context menu registration...");
{
	const menus = [];
	const store = {};
	await runner(
		() => {},
		() => {},
		() => {},
		(k, d) => (k in store ? store[k] : d),
		(k, v) => { store[k] = v; },
		() => {},
		(name, cb) => menus.push({ name, cb }),
		undefined,
		{ protocol: "https:", hostname: "panel-a.example.com", origin: "https://panel-a.example.com", pathname: "/auth/login" }
	);
	assert.equal(menus.length, 3);
}

console.log("ALL UNIT TESTS PASSED");
