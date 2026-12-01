<p align="center">
  <img src="./icon.svg" width="84" height="84" alt="SSPanel 值机 Icon" />
</p>

# ✈️ SSPanel 值机

一款轻量、通用的 **SSPanel（SSPanel-UIM / Malio / Metron 等主题）** 面板每日自动签到用户脚本。

专为 **ScriptCat（脚本猫）** 后台定时值机设计，同时兼容 **Tampermonkey（篡改猴）** / **Violentmonkey（暴力猴）** 页面自动签到。

## ✨ 支持的站点模板

适用于基于 **SSPanel / SSPanel-UIM** 及其衍生前端主题（如 **Malio**、**Metron**、**Material** 等）构建的站点：

- 用户中心路径为 `/user`（未登录时重定向至 `/auth/login`）
- 每日签到接口为 `POST /user/checkin`（返回标准 JSON `{ ret, msg }`）
- 路径均可在可视化配置面板中按需自定义

## ✨ 核心特性

- **⏰ 每日随机时段值机 & 唤醒补签**：在 ScriptCat 中通过 `@crontab * * once * *` 搭配每日随机排期（默认 `8:00 ～ 21:00` 随机抽取精确到秒的时间点），避免每天零点准时触发被判定为机器人；若随机时间点电脑处于休眠或关机，当天唤醒后会立刻自动补签，绝不漏签。
- **🌐 多备用域名轮询 & 公告页防误判**：支持配置多个主域名与备用域名自动切换；若旧域名变更为静态「最新域名公告页」（直接返回 HTTP 200 而不跳转登录页），脚本会自动识别并跳过，同时自动从公告页中解析新域名并加入重试队列。
- **🔐 兼容极验 GeeTest / Turnstile 等人机验证站点**：现代 SSPanel 面板普遍在登录页启用了人机验证、二步验证（TOTP）或邮箱验证，传统后台模拟密码 POST 登录已失效。本脚本采用安全复用浏览器登录态（Cookie）的方式——只需手动登录一次并勾选 **Remember Me** 即可长期自动值机；登录失效时弹出桌面通知，**点击通知直达登录页**。
- **🎯 零侵入、防 405 签到请求**：严格对齐 SSPanel / Malio 标准签到协议（`POST /user/checkin`，不附加多余的 `Content-Type` 与请求体，避免触发服务端 405 拒绝），准确区分「签到成功」「今日已签到」「登录态失效」与「网络故障」。
- **📊 持久留存的双行流量通知**：签到完成后自动解析面板 `/user` 页面的流量概览（兼容明文 HTML 与 Base64 壳包裹页面），默认保留在系统通知中心不自动销毁，内置 64×64 PNG 飞机图标，以紧凑双行展示签到结果与 `🔥 今日 ... · 💧 剩余 ...`。
- **🎛️ 中文可视化配置面板**：内置 `==UserConfig==` 配置项，可在脚本管理器中直接填写自己的站点域名列表、可选域名发布页、自定义接口路径及通知策略，无需修改代码。
- **🧩 双模式兼容**：在 ScriptCat 中作为后台定时脚本自动运行；在 Tampermonkey / Violentmonkey 中打开已配置的 `/user` 页面时自动完成当日签到，并提供「立即值机签到」「添加/移除当前站点」「查看最近记录」油猴菜单。

## 📦 安装与使用

1. 在浏览器安装 **ScriptCat（脚本猫，推荐，支持纯后台定时运行）**，或 Tampermonkey / Violentmonkey。
2. 点击以下任意链接一键安装脚本：
   - **GitHub 直连安装**：[sspanel-checkin.user.js](https://raw.githubusercontent.com/limoest/sspanel-checkin/main/sspanel-checkin.user.js)
   - **国内加速安装**：[sspanel-checkin.user.js（镜像通道）](https://gh-proxy.org/https://raw.githubusercontent.com/limoest/sspanel-checkin/main/sspanel-checkin.user.js)
   - **Release 本地文件下载**：前往 [Releases](https://github.com/limoest/sspanel-checkin/releases) 下载 `sspanel-checkin.user.js` 拖入脚本管理器安装。
3. **配置你的站点域名**：
   - **ScriptCat**：在脚本列表中点击「SSPanel 值机」右侧的 **⚙️ 配置** 按钮，在「站点域名列表」中填入你的 SSPanel 站点域名（支持逗号或换行填多个备用域名，如 `example.com`），保存即可。
   - **Tampermonkey / Violentmonkey**：打开你的 SSPanel 用户中心页面（`/user`），点击扩展图标 → **「➕ 将当前站点加入值机列表」** 即可。
4. 在浏览器中正常登录一次你的站点（完成人机验证，并**勾选 `Remember Me`**）。
5. 在 ScriptCat 中点击一次「运行」测试，看到签到成功通知后即完成配置。

## 🔒 隐私与安全

- 本脚本**不内置任何第三方具体站点域名**，也**不采集、不存储、不传输**任何账号密码。
- 仅复用浏览器对用户所配置域名的合法登录会话（Cookie）调用签到接口，不绕过任何人机验证。
- 全部请求仅发往用户自行配置的域名，无任何第三方统计或中转服务。

## 🧪 本地测试

```bash
node test.mjs
```

## 📄 License

[MIT](./LICENSE)
