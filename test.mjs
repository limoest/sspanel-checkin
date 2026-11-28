import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const scriptPath = path.join(__dirname, "sspanel-checkin.user.js");
const iconPath = path.join(__dirname, "icon.svg");
const readmePath = path.join(__dirname, "README.md");

const code = fs.readFileSync(scriptPath, "utf8");
const iconSvg = fs.readFileSync(iconPath, "utf8");
const readme = fs.readFileSync(readmePath, "utf8");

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
assert.match(code, /@crontab\s+\* \* once \* \*/m, "@crontab must be present");
assert.match(code, /@connect\s+\*/m, "@connect * must be present for user-configured domains");
assert.match(code, /==UserConfig==/, "UserConfig block must be present");

// Ensure zero hardcoded third-party panel domains in script metadata or defaults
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

// 3. Stale notice domain -> discovers active domains (excluding comments) -> checks in cleanly
console.log("3. Testing notice page detection, domain discovery, and anti-405 check-in...");
{
	let checkinReq = null;
	const store = { "值机设置.domains": "https://old-notice.example.com/user" };
	const { result, notifications } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://old-notice.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://old-notice.example.com/user", responseText: SAMPLE_NOTICE_HTML });
			} else if (opts.url === "https://panel-a.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/user", responseText: "<html><title>首页</title></html>" });
			} else if (opts.url === "https://panel-a.example.com/user/checkin") {
				checkinReq = opts;
				opts.onload({
					status: 200,
					finalUrl: "https://panel-a.example.com/user/checkin",
					responseText: JSON.stringify({ ret: 1, msg: "获得了 1024 MB 流量" }),
				});
			} else {
				opts.onerror({ error: `unexpected request: ${opts.url}` });
			}
		},
	});
	assert.deepEqual(store.discoveredDomains, ["panel-a.example.com", "panel-b.example.com"]);
	assert.equal(store.lastWorkingDomain, "panel-a.example.com");
	assert.ok(result.includes("1024 MB"));
	assert.equal(notifications.length, 1);
	assert.ok(checkinReq && !checkinReq.headers["Content-Type"] && !checkinReq.data, "POST /user/checkin must not send Content-Type or body");
}

// 4. Already checked in today -> silent resolve when notifyOnAlreadyChecked is false
console.log("4. Testing already-checked-in silent handling...");
{
	const store = { "值机设置.domains": "panel-a.example.com" };
	const { result, notifications } = await runBackground({
		store,
		gmXhr: (opts) => {
			if (opts.url === "https://panel-a.example.com/user") {
				opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/user", responseText: "<html>ok</html>" });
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

// 5. Primary domain expired, fallback mirror logged in -> checks in on fallback
console.log("5. Testing fallback to logged-in mirror domain...");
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

// 6. All configured domains expired -> clickable login notification & CATRetryError(3600)
console.log("6. Testing login-expired notification and retry backoff...");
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
	notifications[0].onclick();
	assert.equal(openedTabs[0].url, "https://panel-a.example.com/auth/login");
}

// 7. All primary domains unreachable -> auto-discovers from optional noticeDomains
console.log("7. Testing optional noticeDomains auto-discovery fallback...");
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
				opts.onload({ status: 200, finalUrl: "https://panel-a.example.com/user", responseText: "<html>user</html>" });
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

// 8. Page context (Tampermonkey) registers menu commands cleanly
console.log("8. Testing page-context menu registration...");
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
