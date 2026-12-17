# Outbound proxy for Bot workspaces: tweet copy

配图：`output/light/proxy-light.png`（源文件 `cards/proxy.html`）
视频：`output/video/memoh-proxy-explainer.mp4`（10 秒，源文件 `video/proxy-explainer/src/proxy-explainer.template.html`）

---

## A · 主推文（配静态图）

New: set an outbound proxy for each of your Bots.

Your agent's outbound traffic from its cloud computer goes through a proxy you choose, with optional username/password and TLS.

What it's good for:

🔒 APIs that only accept allowlisted IPs: give your agent a known exit IP.

🏢 Your company's proxy: reach services that only accept traffic from your network.

🌐 Region-specific access: send a Bot's traffic out through a proxy in another location.

Set it per Bot in Workspace settings.

---

## B · 短版（< 280，单推）

New: outbound proxy for Bot workspaces.

Route your agent's cloud-computer traffic through a proxy you choose: a known exit IP for allowlists, your company network, or another region. One setting per Bot.

---

## V · 配视频的推文（视频 10 秒）

Some APIs only let in allowlisted IPs. Now your Bot can come from one.

New: set an outbound proxy per Bot, and its traffic leaves from your proxy's IP.

Workspace settings → Outbound proxy.

---

## C · 中文版

新功能：你的 Bot 现在支持设置出站代理了。

Agent 在云电脑里发出的网络请求，会走你配置的代理出网。支持用户名密码认证和 TLS。

几个常见用途：
🔒 只认 IP 白名单的服务：让 Bot 用你指定的出口 IP 访问
🏢 公司代理：访问只接受公司网络流量的服务
🌐 有地区限制的接口：让 Bot 从指定位置出网

在 Bot 的「工作区 → 出站代理」里设置，每个 Bot 单独生效。

---

## D · 一句话（配图副标题）

Your agent. Your exit IP.

---

## 用例说明（供图示参考，不必全部写进推文）

| 场景 | 原理 |
|------|------|
| IP 白名单 API | 代理的出口 IP 固定，API 侧只需把这个 IP 加进白名单 |
| 公司代理 | Bot 流量走公司提供的代理出网，能访问只放行公司网络的服务 |
| 地区限制服务 | 把代理设到目标地区的节点，访问地区专属的接口 |
| 分散出口 | 不同 Bot 走不同代理，避免所有请求挤在同一个出口 IP 上触发限速 |

---

## Alt text

**静态图：** Feature card for outbound proxy on Memoh. Headline reads "Your agent. Your exit IP." Left: a flow diagram from a Memoh Bot workspace through an Outbound Proxy box, fanning out to three destinations: IP Allowlist (padlock), Corp Network (building) and Regional Access (globe). Right: the configuration form with Proxy Address, Username, Password, a TLS toggle with TLS Server Name, and status pills applying, applied and next start. Footer: "Set it per Bot in Workspace settings."

**视频：** A 10-second animation. A request from a Memoh Bot's default IP reaches a Partner API whose allowlist contains 192.0.2.44 and 203.0.113.10, and is blocked. An Outbound proxy dialog opens, 203.0.113.10:1080 is typed in, saved and applied. The dialog shrinks into a proxy node between the Bot and the API. The request goes into the proxy as the default IP and comes out as 203.0.113.10, matches the allowlist and is allowed. Closing line: "Your agent. Your exit IP. Set it per Bot in Workspace settings."

---

## 功能事实核对（2026-12-11 从 app.memoh.net 前端包核实）

- 每个 Bot 独立设置，API: `/bots/{bot_id}/container/egress-proxy`
- 表单字段：address（`host:port`，必填）、username（可选）、password（可选）、TLS 开关、TLS Server Name（可选 SNI）
- 状态：applying →（applied 已生效 | next_start 下次启动工作区时生效），出错时为 fault。所以不要写"立即生效"
- 官方 zh 界面描述：「让这个 Bot 的出站流量从某个可用位置出网」
- 支持的代理协议（HTTP / SOCKS5 等）前端没有限定，只校验 `host:port` 格式。所有版本都没写协议，确认后可以补上
- 视频和图里的 IP 用的是 RFC 5737 文档专用地址（192.0.2.x、203.0.113.x），不是真实地址
