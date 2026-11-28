// ==UserScript==
// @name         SSPanel 值机
// @namespace    https://github.com/limoest/sspanel-checkin
// @version      1.1.2
// @description  通用 SSPanel（SSPanel-UIM / Malio / Metron 等主题）面板每日自动签到脚本：支持后台定时值机、多域名故障切换、公告页防误判、签到结果与今日已用/剩余流量双行通知。
// @author       limoest
// @homepageURL  https://github.com/limoest/sspanel-checkin
// @supportURL   https://github.com/limoest/sspanel-checkin/issues
// @updateURL    https://raw.githubusercontent.com/limoest/sspanel-checkin/main/sspanel-checkin.user.js
// @downloadURL  https://raw.githubusercontent.com/limoest/sspanel-checkin/main/sspanel-checkin.user.js
// @license      MIT
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0ic2t5IiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwZjE3MmEiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMWUzYTVmIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJwbGFuZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmZmZmIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2JhZTZmZCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iY2hlY2tCYWRnZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMzRkMzk5Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzEwYjk4MSIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPCEtLSBSb3VuZGVkIGRhcmsgc2t5IGJhY2tncm91bmQgLS0+CiAgPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTYiIGZpbGw9InVybCgjc2t5KSIvPgogIDwhLS0gU3VidGxlIGNvbnRyYWlsIGFsb25nIDQ1LWRlZ3JlZSBmbGlnaHQgYXhpcyAtLT4KICA8bGluZSB4MT0iOSIgeTE9IjUxIiB4Mj0iMTUiIHkyPSI0NSIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utd2lkdGg9IjIuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIwLjc1Ii8+CiAgPGxpbmUgeDE9IjEyIiB5MT0iNTQiIHgyPSIxNi41IiB5Mj0iNDkuNSIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utd2lkdGg9IjEuNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIwLjQ1Ii8+CiAgPGxpbmUgeDE9IjYiIHkxPSI0OCIgeDI9IjEwLjUiIHkyPSI0My41IiBzdHJva2U9IiMzOGJkZjgiIHN0cm9rZS13aWR0aD0iMS42IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuNDUiLz4KICA8IS0tIEdlb21ldHJpY2FsbHkgc3ltbWV0cmljIGFpcnBsYW5lIHBvaW50aW5nIE5FIC0tPgogIDxwYXRoIGQ9Ik00OCAxMiBRNDkuNSAxMy41IDQ2IDE3IEwzNyAyNiBMNDEgNDYgTDM4IDQ4IEwzMSAzMyBMMjUgMzkgTDI1IDQ3IEwyMyA0OSBMMjAgNDIgTDE3IDQzIEwxOCA0MCBMMTEgMzcgTDEzIDM1IEwyMSAzNSBMMjcgMjkgTDEyIDIyIEwxNCAxOSBMMzQgMjMgTDQzIDE0IFE0Ni41IDEwLjUgNDggMTIgWiIgZmlsbD0idXJsKCNwbGFuZSkiLz4KICA8IS0tIEVtZXJhbGQgY2hlY2staW4gYmFkZ2UgLS0+CiAgPGNpcmNsZSBjeD0iNTAuNSIgY3k9IjUwLjUiIHI9IjkuNSIgZmlsbD0idXJsKCNjaGVja0JhZGdlKSIgc3Ryb2tlPSIjMGYxNzJhIiBzdHJva2Utd2lkdGg9IjIuNSIvPgogIDxwYXRoIGQ9Ik00Ni4yIDUwLjYgTDQ5LjIgNTMuNiBMNTUgNDcuNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=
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
  autoOpenLoginTab:
    title: 🔐 登录过期时自动打开登录页
    description: 开启后登录态失效时自动弹出登录标签页（每 6 小时最多一次）；关闭则仅发通知，点击通知打开
    type: checkbox
    default: false
==/UserConfig== */

// ============================================================
// 常量配置
// ============================================================

const REQUEST_TIMEOUT_MS = 12000;
const CHECKIN_DELAY_MS = [1000, 3000];
const POST_CHECKIN_REFRESH_DELAY_MS = 800;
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

function getTodayStr() {
	const now = new Date();
	const y = now.getFullYear();
	const m = String(now.getMonth() + 1).padStart(2, "0");
	const d = String(now.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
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

function notify(title, text, options = {}) {
	if (typeof GM_notification !== "function") return;
	GM_notification({
		title,
		text,
		timeout: options.timeout || 8000,
		onclick: options.onclick,
	});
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
		userPath: normalizePath(GM_getValue("值机设置.userPath", "/user"), "/user"),
		loginPath: normalizePath(GM_getValue("值机设置.loginPath", "/auth/login"), "/auth/login"),
		checkinPath: normalizePath(GM_getValue("值机设置.checkinPath", "/user/checkin"), "/user/checkin"),
		notifyOnSuccess: GM_getValue("通知与提醒.notifyOnSuccess", true),
		notifyOnAlready: GM_getValue("通知与提醒.notifyOnAlreadyChecked", false),
		autoOpenLoginTab: GM_getValue("通知与提醒.autoOpenLoginTab", false),
	};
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
		notify(
			"⚙️ SSPanel 值机尚未配置",
			"🌐 请先在脚本配置中填写站点域名\n💡 支持多个备用域名，用逗号分隔",
			{ timeout: 10000 }
		);
		throw makeRetryError(tip, LOGIN_RETRY_SECONDS);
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
					notify("🛫 SSPanel 值机成功", bodyText, { timeout: 6000 });
				} else if (result.state === "already" && cfg.notifyOnAlready) {
					notify("🛬 今日已完成值机", bodyText, { timeout: 4000 });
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
			notify(
				"🔐 SSPanel 登录已过期",
				`👆 点击打开 ${domain} 重新登录\n💡 记得勾选 Remember Me 保持登录`,
				{
					timeout: 15000,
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
		notify(
			"⚠️ SSPanel 值机失败",
			`🌐 已配置站点均无法访问\n🔧 ${shortReason} · 请检查网络或域名`,
			{ timeout: 10000 }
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
					updated.includes(host) ? `➕ 已添加 ${host}` : `➖ 已移除 ${host}`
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
					formatNotificationBody(res.msg, traffic, res.state === "success" ? "🎁" : "☁️")
				);
			} else if (res.state === "need_login") {
				notify("🔐 请先登录站点", `👆 请在 ${host} 登录后再签到`);
			} else {
				notify("⚠️ 值机签到失败", `🌐 ${host} 签到未成功\n🔧 ${res.msg}`);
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
				{ timeout: 8000 }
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
							{ timeout: 6000 }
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
