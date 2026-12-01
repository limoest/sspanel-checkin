// ==UserScript==
// @name         SSPanel 值机
// @namespace    https://github.com/limoest/sspanel-checkin
// @version      1.1.3
// @description  通用 SSPanel（SSPanel-UIM / Malio / Metron 等主题）面板每日自动签到脚本：支持每日随机时段值机防风控、断电休眠自动补签、多域名故障切换、公告页防误判、通知中心持久留存与双行流量通知。
// @author       limoest
// @homepageURL  https://github.com/limoest/sspanel-checkin
// @supportURL   https://github.com/limoest/sspanel-checkin/issues
// @updateURL    https://raw.githubusercontent.com/limoest/sspanel-checkin/main/sspanel-checkin.user.js
// @downloadURL  https://raw.githubusercontent.com/limoest/sspanel-checkin/main/sspanel-checkin.user.js
// @license      MIT
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iaW9zU2t5IiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMzOEJERjgiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDA3QUZGIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJnbG9zcyIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjRkZGRkZGIiBzdG9wLW9wYWNpdHk9IjAuMjIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI0NSUiIHN0b3AtY29sb3I9IiNGRkZGRkYiIHN0b3Atb3BhY2l0eT0iMCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPCEtLSBpT1Mgcm91bmRlZCBzcXVhcmUgYmFja2dyb3VuZCAtLT4KICA8cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSIxNSIgZmlsbD0idXJsKCNpb3NTa3kpIi8+CiAgPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTUiIGZpbGw9InVybCgjZ2xvc3MpIi8+CiAgPCEtLSBPcHRpY2FsbHkgY2VudGVyZWQgbWluaW1hbGlzdCBTRi1TeW1ib2xzLXN0eWxlIGFpcnBsYW5lICg0NSBkZWcgYXNjZW50KSAtLT4KICA8ZyB0cmFuc2Zvcm09InJvdGF0ZSg0NSAzMiAzMikgdHJhbnNsYXRlKDAgLTMuNSkiPgogICAgPCEtLSBTdWJ0bGUgc29mdCBzaGFkb3cgLS0+CiAgICA8cGF0aCBkPSJNMzIgMTMgQzM0LjQgMTMgMzUuMiAxNS4yIDM1LjIgMTggTDM1LjIgMjQuNSBMNDkuNCAzMy40IEM1MC44IDM0LjMgNTEgMzUuNSA1MC42IDM2LjggQzUwLjMgMzcuOCA0OS40IDM4LjMgNDguMiAzOC4wIEwzNS4yIDM0LjIgTDM0LjYgNDMuMiBMNDEuMiA0Ny40IEM0Mi4xIDQ4LjAgNDIuMSA0OS4xIDQxLjUgNDkuOSBDNDEuMSA1MC41IDQwLjMgNTAuNyAzOS40IDUwLjQgTDMyIDQ4LjQgTDI0LjYgNTAuNCBDMjMuNyA1MC43IDIyLjkgNTAuNSAyMi41IDQ5LjkgQzIxLjkgNDkuMSAyMS45IDQ4LjAgMjIuOCA0Ny40IEwyOS40IDQzLjIgTDI4LjggMzQuMiBMMTUuOCAzOC4wIEMxNC42IDM4LjMgMTMuNyAzNy44IDEzLjQgMzYuOCBDMTMgMzUuNSAxMy4yIDM0LjMgMTQuNiAzMy40IEwyOC44IDI0LjUgTDI4LjggMTggQzI4LjggMTUuMiAyOS42IDEzIDMyIDEzIFoiIGZpbGw9IiMwMDNEODAiIG9wYWNpdHk9IjAuMTYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMS42KSIvPgogICAgPCEtLSBDcmlzcCBwdXJlIHdoaXRlIGFpcnBsYW5lIC0tPgogICAgPHBhdGggZD0iTTMyIDEzIEMzNC40IDEzIDM1LjIgMTUuMiAzNS4yIDE4IEwzNS4yIDI0LjUgTDQ5LjQgMzMuNCBDNTAuOCAzNC4zIDUxIDM1LjUgNTAuNiAzNi44IEM1MC4zIDM3LjggNDkuNCAzOC4zIDQ4LjIgMzguMCBMMzUuMiAzNC4yIEwzNC42IDQzLjIgTDQxLjIgNDcuNCBDNDIuMSA0OC4wIDQyLjEgNDkuMSA0MS41IDQ5LjkgQzQxLjEgNTAuNSA0MC4zIDUwLjcgMzkuNCA1MC40IEwzMiA0OC40IEwyNC42IDUwLjQgQzIzLjcgNTAuNyAyMi45IDUwLjUgMjIuNSA0OS45IEMyMS45IDQ5LjEgMjEuOSA0OC4wIDIyLjggNDcuNCBMMjkuNCA0My4yIEwyOC44IDM0LjIgTDE1LjggMzguMCBDMTQuNiAzOC4zIDEzLjcgMzcuOCAxMy40IDM2LjggQzEzIDM1LjUgMTMuMiAzNC4zIDE0LjYgMzMuNCBMMjguOCAyNC41IEwyOC44IDE4IEMyOC44IDE1LjIgMjkuNiAxMyAzMiAxMyBaIiBmaWxsPSIjRkZGRkZGIi8+CiAgPC9nPgo8L3N2Zz4K
// @crontab      * * once * *
// @match        https://*/user*
// @match        https://*/auth/login*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM_notification
// @grant        GM_openInTab
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_log
// @grant        GM_registerMenuCommand
// @connect      *
// @storageName  SSPanelCheckin_v1
// ==/UserScript==

/* ==UserConfig==
值机设置:
  domains:
    title: 🌐 站点域名列表（必填）
    description: 填写你的 SSPanel 站点主域名与备用域名，多个域名用逗号或换行分隔（如 example.com, backup.example.com）
    type: textarea
    default: ""
  noticeDomains:
    title: 📢 域名发布页 / 公告页（可选）
    description: 当主/备域名失效时，可从此处填写的静态发布页自动解析最新域名（多个用逗号或换行分隔）
    type: text
    default: ""
  randomStartHour:
    title: 🎲 随机值机最早时间（点）
    description: 每天在该时段内随机抽取时间点自动值机，避免每天零点准时触发（设为与最晚时间相同则关闭随机等待）
    type: number
    default: 8
    min: 0
    max: 23
    unit: 点
  randomEndHour:
    title: 🎲 随机值机最晚时间（点）
    description: 默认 8 点～21 点之间随机值机；若随机时间点电脑处于休眠或关机，当天唤醒后会自动立即补签，绝不漏签
    type: number
    default: 21
    min: 0
    max: 23
    unit: 点
  userPath:
    title: 👤 用户中心路径
    description: 用于检测浏览器登录态并读取流量概览，标准 SSPanel 面板默认为 /user
    type: text
    default: "/user"
  loginPath:
    title: 🔑 登录页路径
    description: 未登录重定向识别与点击通知跳转目标，标准 SSPanel 面板默认为 /auth/login
    type: text
    default: "/auth/login"
  checkinPath:
    title: ✈️ 签到接口路径
    description: 标准 SSPanel-UIM / Malio / Metron 面板默认为 /user/checkin
    type: text
    default: "/user/checkin"
通知与提醒:
  notifyOnSuccess:
    title: 🎉 签到成功时推送桌面通知
    description: 每日首次签到成功获得流量时弹出系统通知（含今日已用与剩余流量）
    type: checkbox
    default: true
  notifyOnAlreadyChecked:
    title: 📋 今日已签到时也推送通知
    description: 默认关闭，避免重复打扰
    type: checkbox
    default: false
  notifyTimeoutSec:
    title: ⏱️ 通知自动清除秒数（0 为保留在通知中心）
    description: 默认 0，横幅收起后仍保留在系统通知中心随时可看；填正整数则按秒数自动删除通知
    type: number
    default: 0
    min: 0
    max: 3600
    unit: 秒
  autoOpenLoginTab:
    title: 🔐 登录过期时自动打开登录页
    description: 开启后登录态失效时自动弹出登录标签页（每 6 小时最多一次）；关闭则仅发通知，点击通知打开
    type: checkbox
    default: false
==/UserConfig== */

// ============================================================
// 常量配置
// ============================================================

// Chrome 通知原生支持 PNG（规避 SVG 触发 Unable to download all specified images 报错）
const NOTIFICATION_ICON_PNG = "data:image/png;base64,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";

const REQUEST_TIMEOUT_MS = 12000;
const CHECKIN_DELAY_MS = [1000, 3000];
const POST_CHECKIN_REFRESH_DELAY_MS = 800;
const NOTIFY_FLUSH_DELAY_MS = 500;
const CHECKIN_MAX_RETRIES = 2;
const LOGIN_RETRY_SECONDS = 3600;                 // 未登录时 1 小时后重试
const NETWORK_RETRY_SECONDS = 600;                // 网络故障时 10 分钟后重试
const NOTIFY_COOLDOWN_MS = 30 * 60 * 1000;        // 异常通知冷却 30 分钟
const AUTO_OPEN_COOLDOWN_MS = 6 * 60 * 60 * 1000; // 自动弹登录页冷却 6 小时

// ============================================================
// 工具函数
// ============================================================

function normalizeDomain(input) {
	if (!input || typeof input !== "string") return "";
	const cleaned = input
		.trim()
		.replace(/^https?:\/\//i, "")
		.replace(/[/?#].*$/, "")
		.replace(/:\d+$/, "")
		.toLowerCase();
	return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(cleaned) ? cleaned : "";
}

function normalizePath(input, fallback) {
	if (!input || typeof input !== "string") return fallback;
	const trimmed = input.trim();
	if (!trimmed) return fallback;
	return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function clampInt(val, min, max, fallback) {
	const n = Number(val);
	if (!Number.isFinite(n)) return fallback;
	const i = Math.floor(n);
	return Math.max(min, Math.min(max, i));
}

function parseDomainList(input) {
	if (Array.isArray(input)) return uniqueDomains(input);
	if (!input || typeof input !== "string") return [];
	return uniqueDomains(input.split(/[\s,，;；]+/));
}

function uniqueDomains(list) {
	const seen = new Set();
	const out = [];
	for (const item of list) {
		const d = normalizeDomain(item);
		if (d && !seen.has(d)) {
			seen.add(d);
			out.push(d);
		}
	}
	return out;
}

function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomDelay() {
	return CHECKIN_DELAY_MS[0] + Math.random() * (CHECKIN_DELAY_MS[1] - CHECKIN_DELAY_MS[0]);
}

function getTodayStr(now = new Date()) {
	const y = now.getFullYear();
	const m = String(now.getMonth() + 1).padStart(2, "0");
	const d = String(now.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

function formatTimeHHMMSS(ms) {
	const d = new Date(ms);
	const hh = String(d.getHours()).padStart(2, "0");
	const mm = String(d.getMinutes()).padStart(2, "0");
	const ss = String(d.getSeconds()).padStart(2, "0");
	return `${hh}:${mm}:${ss}`;
}

function makeRetryError(message, seconds) {
	if (typeof CATRetryError === "function") {
		return new CATRetryError(message, Math.max(5, seconds));
	}
	return new Error(message);
}

function logInfo(msg) {
	if (typeof GM_log === "function") GM_log(msg, "info");
}

function logWarn(msg) {
	if (typeof GM_log === "function") GM_log(msg, "warn");
}

/**
 * 发送桌面通知：
 * - 使用 64x64 PNG 图标避免 Chrome 通知接口报 Unable to download all specified images
 * - 默认不传 timeout（保留在系统通知中心随时可看，避免 6 秒自动抹除）
 */
function notify(title, text, options = {}) {
	if (typeof GM_notification !== "function") return;
	const payload = {
		title,
		text,
		image: NOTIFICATION_ICON_PNG,
	};
	const timeoutMs = Number(options.timeout || 0);
	if (timeoutMs > 0) {
		payload.timeout = timeoutMs;
	}
	if (typeof options.onclick === "function") {
		payload.onclick = options.onclick;
	}
	GM_notification(payload);
}

async function notifyAndFlush(title, text, options = {}) {
	notify(title, text, options);
	await sleep(NOTIFY_FLUSH_DELAY_MS);
}

function request(options) {
	return new Promise((resolve, reject) => {
		GM_xmlhttpRequest({
			timeout: REQUEST_TIMEOUT_MS,
			anonymous: false,
			...options,
			onload: (res) => resolve(res),
			onerror: (err) => reject(new Error(err?.error || "网络请求错误")),
			ontimeout: () => reject(new Error("请求超时")),
		});
	});
}

function readSettings() {
	const configDomains = parseDomainList(GM_getValue("值机设置.domains", ""));
	const pageDomains = parseDomainList(GM_getValue("pageAddedDomains", []));
	return {
		domains: uniqueDomains([...configDomains, ...pageDomains]),
		noticeDomains: parseDomainList(GM_getValue("值机设置.noticeDomains", "")),
		randomStartHour: clampInt(GM_getValue("值机设置.randomStartHour", 8), 0, 23, 8),
		randomEndHour: clampInt(GM_getValue("值机设置.randomEndHour", 21), 0, 23, 21),
		userPath: normalizePath(GM_getValue("值机设置.userPath", "/user"), "/user"),
		loginPath: normalizePath(GM_getValue("值机设置.loginPath", "/auth/login"), "/auth/login"),
		checkinPath: normalizePath(GM_getValue("值机设置.checkinPath", "/user/checkin"), "/user/checkin"),
		notifyOnSuccess: GM_getValue("通知与提醒.notifyOnSuccess", true),
		notifyOnAlready: GM_getValue("通知与提醒.notifyOnAlreadyChecked", false),
		notifyTimeoutMs: clampInt(GM_getValue("通知与提醒.notifyTimeoutSec", 0), 0, 3600, 0) * 1000,
		autoOpenLoginTab: GM_getValue("通知与提醒.autoOpenLoginTab", false),
	};
}

// ============================================================
// 每日随机值机调度（告别零点固定触发，休眠唤醒自动补签）
// ============================================================

function checkDailyRandomSchedule(cfg) {
	if (cfg.randomStartHour >= cfg.randomEndHour) {
		return { shouldRun: true };
	}

	const now = new Date();
	const nowMs = now.getTime();
	const today = getTodayStr(now);

	// 当天已成功值机（通常是用户手动点运行测试通知）→ 不等待，立刻执行
	if (GM_getValue("lastCheckinDate", "") === today) {
		return { shouldRun: true };
	}

	const plan = GM_getValue("dailyRandomPlan", null);

	// 当天首次触发：在 [randomStartHour, randomEndHour] 之间随机挑一个精确到秒的时间点
	if (!plan || plan.date !== today || typeof plan.targetMs !== "number") {
		const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();
		const windowStartMs = startOfDay + cfg.randomStartHour * 3600 * 1000;
		const windowSpanSec = (cfg.randomEndHour - cfg.randomStartHour) * 3600;
		const randomOffsetSec = Math.floor(Math.random() * windowSpanSec);
		const targetMs = windowStartMs + randomOffsetSec * 1000;
		const targetText = formatTimeHHMMSS(targetMs);

		GM_setValue("dailyRandomPlan", { date: today, targetMs, targetText });

		// 若打开电脑时已超过随机点（例如晚上才开机）→ 立刻补签，保证当天不漏签
		if (nowMs >= targetMs) {
			logInfo(`今日随机值机时间（${targetText}）已过，立即执行补签`);
			return { shouldRun: true };
		}

		const waitSec = Math.max(5, Math.ceil((targetMs - nowMs) / 1000));
		logInfo(`已为今日安排随机值机时间：${targetText}（约 ${Math.max(1, Math.round(waitSec / 60))} 分钟后自动执行；期间休眠唤醒会自动补签；再次点击运行可立即提前执行）`);
		return { shouldRun: false, waitSec, targetText };
	}

	// 已有今日排期且时间已到（包含休眠后晚点唤醒自动补签）→ 立刻执行
	if (nowMs >= plan.targetMs) {
		logInfo(`已到达今日随机值机时间（${plan.targetText || formatTimeHHMMSS(plan.targetMs)}），开始执行值机`);
		return { shouldRun: true };
	}

	// 已有今日排期但尚未到点却再次触发 → 说明用户手动点击了运行，直接提前执行
	logInfo(`检测到手动提前运行（原计划今日 ${plan.targetText || formatTimeHHMMSS(plan.targetMs)}），立即执行值机`);
	return { shouldRun: true };
}

// ============================================================
// HTML 解包与流量信息解析（适配 SSPanel / Malio / Metron）
// ============================================================

function decodeBase64Utf8(b64) {
	try {
		const binary = atob(b64);
		const bytes = new Uint8Array(binary.length);
		for (let i = 0; i < binary.length; i++) {
			bytes[i] = binary.charCodeAt(i);
		}
		if (typeof TextDecoder === "function") {
			return new TextDecoder("utf-8").decode(bytes);
		}
		return decodeURIComponent(
			Array.from(bytes, (b) => "%" + b.toString(16).padStart(2, "0")).join("")
		);
	} catch (_) {
		return "";
	}
}

/**
 * 若站点页面外层采用 var originBody = "<base64>" 包裹，自动还原为明文 HTML
 */
function unwrapHtml(rawHtml) {
	if (!rawHtml || typeof rawHtml !== "string") return "";
	const match = rawHtml.match(/var\s+originBody\s*=\s*["']([A-Za-z0-9+/=\s]+)["']/);
	if (!match) return rawHtml;
	const decoded = decodeBase64Utf8(match[1].replace(/\s+/g, ""));
	return decoded || rawHtml;
}

/**
 * 规范化紧凑流量格式，例如 "1.23 GB" -> "1.23GB"，"0 B" -> "0B"（避免通知横幅过宽折行）
 */
function formatTrafficValue(raw) {
	if (!raw || typeof raw !== "string") return "";
	const m = raw.trim().match(/^([0-9]+(?:\.[0-9]+)?)\s*([KMGTP]?i?B)$/i);
	if (!m) return raw.trim();
	return `${m[1]}${m[2].toUpperCase()}`;
}

/**
 * 从 SSPanel / Malio / Metron 的 /user HTML 中提取今日已用流量与剩余流量
 */
function parseTrafficInfo(rawHtml) {
	const html = unwrapHtml(rawHtml);
	if (!html) return null;

	let todayUsed = "";
	let remaining = "";

	// 1. 优先解析 Malio 标准图表参数 trafficDountChat(lastUsed, todayUsed, unusedTraffic, ...)
	const chartMatch = html.match(
		/trafficDountChat\s*\(\s*['"]([^'"]+)['"]\s*,\s*['"]([^'"]+)['"]\s*,\s*['"]([^'"]+)['"]/
	);
	if (chartMatch) {
		todayUsed = formatTrafficValue(chartMatch[2]);
		remaining = formatTrafficValue(chartMatch[3]);
	}

	// 2. 兜底解析页面卡片中的「剩余流量」
	if (!remaining) {
		const cardMatch = html.match(
			/(?:剩余流量|可用流量|Remaining\s*Traffic|Available\s*Traffic)[\s\S]{0,260}?card-body[^>]*>([\s\S]{0,140}?)<\/div>/i
		);
		if (cardMatch) {
			const plain = cardMatch[1].replace(/<[^>]+>/g, " ");
			const numMatch = plain.match(/([0-9]+(?:\.[0-9]+)?)\s*([KMGTP]?i?B)/i);
			if (numMatch) {
				remaining = formatTrafficValue(`${numMatch[1]}${numMatch[2]}`);
			}
		}
	}

	// 3. 兜底解析页面中的「今日已用」（兼容模板多行缩进空白）
	if (!todayUsed) {
		const todayMatch = html.match(
			/(?:今日已用|Today\s*Used)\s*[:：]\s*([0-9]+(?:\.[0-9]+)?)\s*([KMGTP]?i?B)/i
		);
		if (todayMatch) {
			todayUsed = formatTrafficValue(`${todayMatch[1]}${todayMatch[2]}`);
		}
	}

	if (!todayUsed && !remaining) return null;
	return { todayUsed, remaining };
}

/**
 * 构造第二行紧凑流量摘要（适配 macOS / Windows 系统通知宽度，避免折成第三行）：
 * 例如「🔥 今日 1.3GB · 💧 剩余 52.72GB」
 */
function formatTrafficLine(traffic) {
	if (!traffic) return "";
	if (traffic.todayUsed && traffic.remaining) {
		return `🔥 今日 ${traffic.todayUsed} · 💧 剩余 ${traffic.remaining}`;
	}
	if (traffic.todayUsed) return `🔥 今日已用 ${traffic.todayUsed}`;
	if (traffic.remaining) return `💧 剩余流量 ${traffic.remaining}`;
	return "";
}

/**
 * 整理第一行签到文案排版（如补全「2959 MB流量」中间的空格为「2959 MB 流量」）
 */
function formatCheckinMessage(msg) {
	return String(msg || "")
		.trim()
		.replace(/([0-9]+(?:\.[0-9]+)?)\s*([KMGTP]?i?B)(?=流量)/gi, "$1 $2 ");
}

/**
 * 构造简洁双行通知正文：
 * 第一行：带 Emoji 的签到结果（如「🎁 你获得了 2959 MB 流量」或「☁️ 您似乎已经签到过了...」）
 * 第二行：今日已用与剩余流量（如「🔥 今日 1.3GB · 💧 剩余 52.72GB」）
 */
function formatNotificationBody(msg, traffic, prefixEmoji = "") {
	const cleaned = formatCheckinMessage(msg);
	const line1 = prefixEmoji ? `${prefixEmoji} ${cleaned}` : cleaned;
	const line2 = formatTrafficLine(traffic);
	return line2 ? `${line1}\n${line2}` : line1;
}

function saveTrafficRecord(traffic) {
	if (!traffic) return;
	if (traffic.todayUsed) GM_setValue("lastTrafficToday", traffic.todayUsed);
	if (traffic.remaining) GM_setValue("lastTrafficRemaining", traffic.remaining);
}

// ============================================================
// 域名公告页检测与站点交互
// ============================================================

/**
 * 识别静态“最新域名”迁移公告页（防止旧域名对 /user 直接返回 200 导致假阳性误判为已登录）
 */
function isDomainNoticePage(html) {
	if (!html || typeof html !== "string") return false;
	return (
		(/最新域名/.test(html) && /const\s+DOMAINS\s*=/.test(html)) ||
		(/const\s+DOMAINS\s*=/.test(html) && /UPDATE_DATE/.test(html))
	);
}

/**
 * 从静态域名公告页解析当前启用的站点域名（自动忽略被注释的条目，且保留 https:// 中的 //）
 */
function parseDomainsFromNoticePage(html, excludeHosts = []) {
	if (!html || typeof html !== "string") return [];
	const excludeSet = new Set(uniqueDomains(excludeHosts));
	const uncommented = html
		.replace(/\/\*[\s\S]*?\*\//g, "")
		.replace(/(^|[\t ])\/\/[^\n]*/gm, "$1");

	const blockMatch = uncommented.match(/const\s+DOMAINS\s*=\s*\[([\s\S]*?)\];/);
	const source = blockMatch ? blockMatch[1] : uncommented;

	const found = [];
	const regex = /url\s*:\s*['"]https?:\/\/([^/'"]+)/gi;
	let match;
	while ((match = regex.exec(source)) !== null) {
		const d = normalizeDomain(match[1]);
		if (d && !excludeSet.has(d)) {
			found.push(d);
		}
	}
	return uniqueDomains(found);
}

async function discoverFromNoticePages(noticeDomains) {
	for (const host of noticeDomains) {
		try {
			const res = await request({
				method: "GET",
				url: `https://${host}/`,
			});
			if (res.status === 200 && isDomainNoticePage(res.responseText)) {
				const domains = parseDomainsFromNoticePage(res.responseText, noticeDomains);
				if (domains.length > 0) {
					logInfo(`从发布页 ${host} 同步到最新域名：${domains.join(", ")}`);
					GM_setValue("discoveredDomains", domains);
					return domains;
				}
			}
		} catch (e) {
			logWarn(`访问域名发布页 ${host} 失败：${e.message}`);
		}
	}
	return [];
}

async function checkDomainSession(domain, cfg) {
	const userUrl = `https://${domain}${cfg.userPath}`;
	try {
		const res = await request({
			method: "GET",
			url: userUrl,
		});
		const body = res.responseText || "";
		const finalUrl = res.finalUrl || userUrl;

		if (isDomainNoticePage(body)) {
			const discovered = parseDomainsFromNoticePage(body, [domain, ...cfg.noticeDomains]);
			return { state: "notice_page", domain, discovered };
		}

		let pathname = "";
		try {
			pathname = new URL(finalUrl).pathname;
		} catch (_) {
			pathname = finalUrl;
		}

		if (pathname.includes(cfg.loginPath)) {
			return { state: "need_login", domain, loginUrl: finalUrl };
		}

		if (res.status === 403 && /just a moment|cf-challenge|challenge-platform/i.test(body)) {
			return { state: "blocked", domain, reason: "触发 Cloudflare 人机验证" };
		}

		if (res.status === 200 && pathname.startsWith(cfg.userPath)) {
			return { state: "logged_in", domain, html: body };
		}

		return {
			state: "unexpected",
			domain,
			reason: `HTTP ${res.status} (${finalUrl})`,
		};
	} catch (e) {
		return { state: "unreachable", domain, reason: e.message };
	}
}

/**
 * 签到成功后重新读取一次 /user 以获取最新流量余额；若拉取失败则回退到签到前解析结果
 */
async function fetchLatestTraffic(domain, cfg, fallbackHtml) {
	try {
		await sleep(POST_CHECKIN_REFRESH_DELAY_MS);
		const res = await request({
			method: "GET",
			url: `https://${domain}${cfg.userPath}`,
		});
		if (res.status === 200 && res.responseText && !isDomainNoticePage(res.responseText)) {
			const fresh = parseTrafficInfo(res.responseText);
			if (fresh) return fresh;
		}
	} catch (e) {
		logWarn(`刷新签到后流量概览失败（将使用签到前数据）：${e.message}`);
	}
	return parseTrafficInfo(fallbackHtml);
}

/**
 * 发起 SSPanel 标准签到请求（不附带 Content-Type 和请求体，避免部分服务端返回 405）
 */
async function performCheckin(domain, cfg, immediate = false) {
	const maxTries = immediate ? 1 : CHECKIN_MAX_RETRIES;
	for (let attempt = 1; attempt <= maxTries; attempt++) {
		if (!immediate) {
			await sleep(randomDelay());
		}
		try {
			const res = await request({
				method: "POST",
				url: `https://${domain}${cfg.checkinPath}`,
				headers: {
					"Accept": "application/json, text/javascript, */*; q=0.01",
					"X-Requested-With": "XMLHttpRequest",
					"Referer": `https://${domain}${cfg.userPath}`,
					"Origin": `https://${domain}`,
				},
			});

			const finalUrl = res.finalUrl || "";
			if (finalUrl.includes(cfg.loginPath)) {
				return { state: "need_login", domain, loginUrl: finalUrl };
			}

			const body = res.responseText || "";
			if (isDomainNoticePage(body)) {
				return {
					state: "notice_page",
					domain,
					discovered: parseDomainsFromNoticePage(body, [domain, ...cfg.noticeDomains]),
				};
			}

			if (res.status === 200) {
				let data = null;
				try {
					data = JSON.parse(body);
				} catch (_) {
					logWarn(`签到响应非 JSON（第 ${attempt} 次）：${body.slice(0, 120)}`);
				}

				if (data && typeof data === "object") {
					const msg = typeof data.msg === "string" && data.msg.trim()
						? data.msg.trim()
						: JSON.stringify(data);
					if (data.ret === 1) {
						return { state: "success", domain, msg };
					}
					if (data.ret === 0 || /已签到|已经签到|already/i.test(msg)) {
						return { state: "already", domain, msg };
					}
					return { state: "failed", domain, msg };
				}
			}

			logWarn(`域名 ${domain} 签到返回 HTTP ${res.status}（第 ${attempt}/${maxTries} 次）`);
		} catch (e) {
			logWarn(`域名 ${domain} 签到异常（第 ${attempt}/${maxTries} 次）：${e.message}`);
		}
	}

	return { state: "failed", domain, msg: "签到请求多次失败" };
}

// ============================================================
// 运行模式 1：ScriptCat 后台定时模式（@crontab）
// ============================================================

async function runBackgroundTask() {
	const cfg = readSettings();
	const lastWorkingDomain = normalizeDomain(GM_getValue("lastWorkingDomain", ""));
	const cachedDiscovered = parseDomainList(GM_getValue("discoveredDomains", []));

	const queue = uniqueDomains([
		lastWorkingDomain,
		...cfg.domains,
		...cachedDiscovered,
	]);

	if (queue.length === 0 && cfg.noticeDomains.length > 0) {
		const fresh = await discoverFromNoticePages(cfg.noticeDomains);
		for (const d of fresh) queue.push(d);
	}

	if (queue.length === 0) {
		const tip = "请先在脚本「配置」中填写你的 SSPanel 站点域名（如 example.com）";
		logWarn(tip);
		await notifyAndFlush(
			"⚙️ SSPanel 值机尚未配置",
			"🌐 请先在脚本配置中填写站点域名\n💡 支持多个备用域名，用逗号分隔",
			{ timeout: cfg.notifyTimeoutMs }
		);
		throw makeRetryError(tip, LOGIN_RETRY_SECONDS);
	}

	// 检查每日随机值机时间（避免每天零点准时触发被风控，同时休眠唤醒自动补签）
	const schedule = checkDailyRandomSchedule(cfg);
	if (!schedule.shouldRun) {
		throw makeRetryError(
			`等待今日随机值机时间 ${schedule.targetText}`,
			schedule.waitSec
		);
	}

	const tried = new Set();
	let firstLoginTarget = null;
	let lastError = "";
	let lastErrorReason = "";
	let didDiscoverNotice = false;

	const enqueueDomains = (domains) => {
		for (const d of uniqueDomains(domains)) {
			if (!tried.has(d) && !queue.includes(d)) {
				queue.push(d);
			}
		}
	};

	while (queue.length > 0) {
		const domain = queue.shift();
		if (tried.has(domain)) continue;
		tried.add(domain);

		logInfo(`正在检查站点：${domain}`);
		const session = await checkDomainSession(domain, cfg);

		if (session.state === "notice_page") {
			logWarn(`站点 ${domain} 已变为最新域名公告页，跳过`);
			if (session.discovered.length > 0) {
				didDiscoverNotice = true;
				GM_setValue("discoveredDomains", session.discovered);
				enqueueDomains(session.discovered);
			}
			continue;
		}

		if (session.state === "need_login") {
			logWarn(`站点 ${domain} 未登录（已跳转至登录页）`);
			if (!firstLoginTarget) {
				firstLoginTarget = {
					domain,
					loginUrl: session.loginUrl || `https://${domain}${cfg.loginPath}`,
				};
			}
			continue;
		}

		if (session.state === "logged_in") {
			logInfo(`站点 ${domain} 已登录，开始执行值机签到...`);
			const result = await performCheckin(domain, cfg, false);

			if (result.state === "success" || result.state === "already") {
				const traffic = result.state === "success"
					? await fetchLatestTraffic(domain, cfg, session.html)
					: parseTrafficInfo(session.html);

				GM_setValue("lastWorkingDomain", domain);
				GM_setValue("lastCheckinDate", getTodayStr());
				GM_setValue("lastCheckinMsg", result.msg);
				GM_setValue("lastCheckinState", result.state);
				saveTrafficRecord(traffic);

				const prefix = result.state === "success" ? "🎁" : "☁️";
				const bodyText = formatNotificationBody(result.msg, traffic, prefix);
				const trafficSummary = formatTrafficLine(traffic);
				logInfo(
					trafficSummary
						? `值机完成（${domain}）：${formatCheckinMessage(result.msg)} | ${trafficSummary}`
						: `值机完成（${domain}）：${formatCheckinMessage(result.msg)}`
				);

				if (result.state === "success" && cfg.notifyOnSuccess) {
					await notifyAndFlush("🛫 SSPanel 值机成功", bodyText, { timeout: cfg.notifyTimeoutMs });
				} else if (result.state === "already" && cfg.notifyOnAlready) {
					await notifyAndFlush("🛬 今日已完成值机", bodyText, { timeout: cfg.notifyTimeoutMs });
				}
				return trafficSummary
					? `${domain}: ${result.msg} (${trafficSummary})`
					: `${domain}: ${result.msg}`;
			}

			if (result.state === "need_login") {
				logWarn(`站点 ${domain} 签到时登录态失效`);
				if (!firstLoginTarget) {
					firstLoginTarget = {
						domain,
						loginUrl: result.loginUrl || `https://${domain}${cfg.loginPath}`,
					};
				}
				continue;
			}

			if (result.state === "notice_page" && result.discovered.length > 0) {
				didDiscoverNotice = true;
				GM_setValue("discoveredDomains", result.discovered);
				enqueueDomains(result.discovered);
				continue;
			}

			lastError = `[${domain}] ${result.msg}`;
			lastErrorReason = result.msg;
			logWarn(`签到未成功：${lastError}`);
			continue;
		}

		lastError = `[${domain}] ${session.reason}`;
		lastErrorReason = session.reason;
		logWarn(`站点不可用：${lastError}`);

		if (queue.length === 0 && !firstLoginTarget && cfg.noticeDomains.length > 0 && !didDiscoverNotice) {
			didDiscoverNotice = true;
			const fresh = await discoverFromNoticePages(cfg.noticeDomains);
			enqueueDomains(fresh);
		}
	}

	if (firstLoginTarget) {
		const { domain, loginUrl } = firstLoginTarget;
		const now = Date.now();
		const lastNotifyAt = Number(GM_getValue("lastLoginNotifyAt", 0));

		if (now - lastNotifyAt > NOTIFY_COOLDOWN_MS) {
			GM_setValue("lastLoginNotifyAt", now);
			await notifyAndFlush(
				"🔐 SSPanel 登录已过期",
				`👆 点击打开 ${domain} 重新登录\n💡 记得勾选 Remember Me 保持登录`,
				{
					timeout: cfg.notifyTimeoutMs,
					onclick: () => GM_openInTab(loginUrl, { active: true }),
				}
			);
		}

		if (cfg.autoOpenLoginTab) {
			const lastOpenAt = Number(GM_getValue("lastLoginTabOpenAt", 0));
			if (now - lastOpenAt > AUTO_OPEN_COOLDOWN_MS) {
				GM_setValue("lastLoginTabOpenAt", now);
				GM_openInTab(loginUrl, { active: true });
			}
		}

		throw makeRetryError(
			`未登录（${domain}），请在浏览器登录并勾选 Remember Me`,
			LOGIN_RETRY_SECONDS
		);
	}

	const now = Date.now();
	const lastErrNotifyAt = Number(GM_getValue("lastErrorNotifyAt", 0));
	if (now - lastErrNotifyAt > NOTIFY_COOLDOWN_MS) {
		GM_setValue("lastErrorNotifyAt", now);
		const shortReason = lastErrorReason && lastErrorReason.length <= 14 ? lastErrorReason : "网络异常";
		await notifyAndFlush(
			"⚠️ SSPanel 值机失败",
			`🌐 已配置站点均无法访问\n🔧 ${shortReason} · 请检查网络或域名`,
			{ timeout: cfg.notifyTimeoutMs }
		);
	}

	throw makeRetryError(
		`所有配置站点均不可访问：${lastError || "未知错误"}`,
		NETWORK_RETRY_SECONDS
	);
}

// ============================================================
// 运行模式 2：Tampermonkey / Violentmonkey 页面兼容模式
// ============================================================

function isWebPageContext() {
	try {
		return (
			typeof location !== "undefined" &&
			(location.protocol === "https:" || location.protocol === "http:") &&
			Boolean(location.hostname)
		);
	} catch (_) {
		return false;
	}
}

function getCurrentPageHtml() {
	try {
		return typeof document !== "undefined" && document.documentElement
			? document.documentElement.innerHTML
			: "";
	} catch (_) {
		return "";
	}
}

function initPageMode() {
	const host = normalizeDomain(location.hostname);
	if (!host) return;
	const cfg = readSettings();
	const isTracked = cfg.domains.includes(host);

	if (typeof GM_registerMenuCommand === "function") {
		GM_registerMenuCommand(
			isTracked ? "➖ 从 SSPanel 值机列表移除当前站点" : "➕ 将当前站点加入 SSPanel 值机列表",
			() => {
				const list = parseDomainList(GM_getValue("pageAddedDomains", []));
				const updated = list.includes(host)
					? list.filter((d) => d !== host)
					: uniqueDomains([...list, host]);
				GM_setValue("pageAddedDomains", updated);
				notify(
					"✈️ 值机站点已更新",
					updated.includes(host) ? `➕ 已添加 ${host}` : `➖ 已移除 ${host}`,
					{ timeout: cfg.notifyTimeoutMs }
				);
			}
		);

		GM_registerMenuCommand("✈️ 立即值机签到", async () => {
			const res = await performCheckin(host, cfg, true);
			if (res.state === "success" || res.state === "already") {
				const pageHtml = getCurrentPageHtml();
				const traffic = res.state === "success"
					? await fetchLatestTraffic(host, cfg, pageHtml)
					: parseTrafficInfo(pageHtml);

				GM_setValue("lastWorkingDomain", host);
				GM_setValue("lastCheckinDate", getTodayStr());
				GM_setValue("lastCheckinMsg", res.msg);
				GM_setValue("lastCheckinState", res.state);
				saveTrafficRecord(traffic);

				notify(
					res.state === "success" ? "🛫 SSPanel 值机成功" : "🛬 今日已完成值机",
					formatNotificationBody(res.msg, traffic, res.state === "success" ? "🎁" : "☁️"),
					{ timeout: cfg.notifyTimeoutMs }
				);
			} else if (res.state === "need_login") {
				notify("🔐 请先登录站点", `👆 请在 ${host} 登录后再签到`, { timeout: cfg.notifyTimeoutMs });
			} else {
				notify("⚠️ 值机签到失败", `🌐 ${host} 签到未成功\n🔧 ${res.msg}`, { timeout: cfg.notifyTimeoutMs });
			}
		});

		GM_registerMenuCommand("📊 查看最近值机记录", () => {
			const d = GM_getValue("lastCheckinDate", "暂无记录");
			const msg = GM_getValue("lastCheckinMsg", "无");
			const state = GM_getValue("lastCheckinState", "");
			const prefix = state === "success" ? "🎁" : state === "already" ? "☁️" : "";
			const todayUsed = GM_getValue("lastTrafficToday", "");
			const remaining = GM_getValue("lastTrafficRemaining", "");
			const traffic = todayUsed || remaining ? { todayUsed, remaining } : null;
			notify(
				`📋 最近值机记录 · ${d}`,
				formatNotificationBody(msg, traffic, prefix),
				{ timeout: cfg.notifyTimeoutMs }
			);
		});
	}

	// 在已加入列表的站点 /user 页面打开时，自动执行每日一次签到
	if (isTracked && location.pathname.startsWith(cfg.userPath)) {
		const today = getTodayStr();
		const dateKey = `pageCheckinDate:${host}`;
		if (GM_getValue(dateKey, "") !== today) {
			setTimeout(async () => {
				const res = await performCheckin(host, cfg, true);
				if (res.state === "success" || res.state === "already") {
					const pageHtml = getCurrentPageHtml();
					const traffic = res.state === "success"
						? await fetchLatestTraffic(host, cfg, pageHtml)
						: parseTrafficInfo(pageHtml);

					GM_setValue(dateKey, today);
					GM_setValue("lastWorkingDomain", host);
					GM_setValue("lastCheckinDate", today);
					GM_setValue("lastCheckinMsg", res.msg);
					GM_setValue("lastCheckinState", res.state);
					saveTrafficRecord(traffic);

					if (res.state === "success" && cfg.notifyOnSuccess) {
						notify(
							"🛫 SSPanel 值机成功",
							formatNotificationBody(res.msg, traffic, "🎁"),
							{ timeout: cfg.notifyTimeoutMs }
						);
					}
				}
			}, 1500);
		}
	}
}

// ============================================================
// 入口分发
// ============================================================

if (isWebPageContext()) {
	initPageMode();
	return Promise.resolve("page-mode-ready");
}

return runBackgroundTask();
