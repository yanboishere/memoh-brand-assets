# memoh-brand-assets

## 目录

- [素材总览](#素材总览)
  - [吉祥物和图标](#吉祥物和图标)
  - [上线推文串](#上线推文串)
  - [公告](#公告)
  - [产品问答系列](#产品问答系列)
  - [海报](#海报)
  - [梗图](#梗图)
  - [动画和视频](#动画和视频)
  - [产品截图](#产品截图)
  - [已弃用](#已弃用)
- [文件夹说明](#文件夹说明)
- [渲染](#渲染)

[Memoh](https://memoh.ai) 的品牌素材：推文配图、海报、梗图、动画、视频和吉祥物。

卡片是 1600×900 的 HTML 页面，样式基于 `cards/brand.css`（字体为 Space Grotesk 和 JetBrains Mono，均为 SIL OFL 授权），按 2 倍渲染成 3200×1800 的 PNG。尺寸不同的素材会在对应行里注明。

## 素材总览

下面每张表的“制作日期”是定稿当天（北京时间），依据源文件和成品文件的修改时间。带 * 的没有留下文件时间，写的是首次传进仓库的日期，实际制作不晚于这一天。

| 分类 | 内容 | 主要文件夹 |
|---|---|---|
| [吉祥物和图标](#吉祥物和图标) | 吉祥物 PNG、Aqua Splash 配色版、App 图标 | `assets/`、`icon/`、`output/icon/` |
| [上线推文串](#上线推文串) | 上线时的 8 条推文配图和演示 GIF | `cards/`、`gifs/`、`output/light/`、`output/dark/` |
| [公告](#公告) | 里程碑、维护通知、Pro 赠送活动、问答白板第 1 到 3 期 | `cards/`、`output/light/` |
| [产品问答系列](#产品问答系列) | 问答卡片第 0 到 13 张 | `cards/`、`output/light/`、`output/dark/` |
| [海报](#海报) | 节日、版本更新和活动的单张海报 | `cards/`、`output/light/`、`output/poster/` |
| [梗图](#梗图) | 吉祥物换头和梗图改图 | `meme/`、`output/meme/` |
| [动画和视频](#动画和视频) | 短动画、剪报宣传短片和真实工作流长片 | `video/`、`output/video/` |
| [产品截图](#产品截图) | Memoh App 的界面截图 | `output/real/` |
| [已弃用](#已弃用) | 第一代卡片，不要再发布 | `cards-v1/`、`output/v1/` |

### 吉祥物和图标

| 素材 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| 吉祥物 | 2026-10-07\* | 紫色的 Memoh 吉祥物，1817×1601。`logo-solid.png` 的屏幕是白色的，合成画面时用它；`logo.png` 的屏幕是透明的，只用于页脚署名。 | — | [`assets/logo-solid.png`](assets/logo-solid.png)<br>[`assets/logo.png`](assets/logo.png) |
| 吉祥物（Aqua Splash 配色） | 2026-12-02 | 用 Pantone 2027 年度代表色 PANTONE 14-4812 Aqua Splash 重新上色的吉祥物：#85CED1（屏幕显示值），暗部 #57ABBA。造型和紫色版完全一样。 | — | [`assets/memoh-logo-aqua-splash.png`](assets/memoh-logo-aqua-splash.png)<br>[`assets/memoh-logo-aqua-splash-transparent-screen.png`](assets/memoh-logo-aqua-splash-transparent-screen.png) |
| App 图标 | 2026-10-07\* | 带吉祥物的圆角方形 App 图标，256 到 2048 px。 | [`icon/icon.html`](icon/icon.html) | [`output/icon/`](output/icon/) `memoh-icon-256.png` … `memoh-icon-2048.png` |
| App 图标（Aqua Splash 配色） | 2026-12-02 | Aqua Splash 配色的 App 图标，256 到 2048 px。 | [`icon/icon-aqua-splash.html`](icon/icon-aqua-splash.html) | [`output/icon/`](output/icon/) `memoh-icon-aqua-splash-256.png` … `memoh-icon-aqua-splash-2048.png` |

### 上线推文串

`render.js` 把 `cards/card1.html` … `card18.html` 渲染成 `output/light/thread-N-light.png` 和 `output/dark/thread-N-dark.png`。演示 GIF 由 `record.js` 从 `gifs/gifN.html` 录制，逐帧序列在 `frames/N/`。配套的 App 截图见[产品截图](#产品截图)。

| 推文 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| 1 | 2026-10-07\* | 上线公告：“Now officially live.” 每个 Agent 都有自己的电脑。 | [`cards/card1.html`](cards/card1.html) | [`output/light/thread-1-light.png`](output/light/thread-1-light.png)<br>[`output/dark/thread-1-dark.png`](output/dark/thread-1-dark.png) |
| 2 | 2026-10-07\* | “Deploy Claude Code & Codex”：通过 ACP 把 Claude Code 和 Codex 部署到 Memoh 云电脑上。这张卡是演示动画的静帧。 | [`cards/card2.html`](cards/card2.html)<br>[`gifs/gif2.html`](gifs/gif2.html) | [`output/light/thread-2-light.png`](output/light/thread-2-light.png)<br>[`output/dark/thread-2-dark.png`](output/dark/thread-2-dark.png)<br>[`output/light/thread-2-demo-light.gif`](output/light/thread-2-demo-light.gif)<br>[`output/dark/thread-2-demo-dark.gif`](output/dark/thread-2-demo-dark.gif) |
| 3 | 2026-10-07\* | “Bring your own agent.” 通过 ACP 接入 Claude Code 或 Codex，用你自己的订阅，或者用 Memoh 提供的模型。 | [`cards/card3.html`](cards/card3.html) | [`output/light/thread-3-light.png`](output/light/thread-3-light.png)<br>[`output/dark/thread-3-dark.png`](output/dark/thread-3-dark.png) |
| 3（动画） | 2026-10-07\* | “What can a cloud agent actually do? Watch it work.” 可视化桌面和有界面的浏览器。只有动画版。 | [`gifs/gif3.html`](gifs/gif3.html) | [`output/light/thread-3-demo-light.gif`](output/light/thread-3-demo-light.gif)<br>[`output/dark/thread-3-demo-dark.gif`](output/dark/thread-3-demo-dark.gif) |
| 4 | 2026-10-07\* | “Agents that never sleep.” 同一个 Agent 同时在 Telegram、Discord、微信和网页上。这张卡是演示动画的静帧。 | [`cards/card4.html`](cards/card4.html)<br>[`gifs/gif4.html`](gifs/gif4.html) | [`output/light/thread-4-light.png`](output/light/thread-4-light.png)<br>[`output/dark/thread-4-dark.png`](output/dark/thread-4-dark.png)<br>[`output/light/thread-4-demo-light.gif`](output/light/thread-4-demo-light.gif)<br>[`output/dark/thread-4-demo-dark.gif`](output/dark/thread-4-demo-dark.gif) |
| 5 | 2026-10-07\* | 价格：Memoh Cloud 每月 5 美元起，8 核 CPU、16 GB 内存、40 GB 存储。 | [`cards/card5.html`](cards/card5.html)<br>[`gifs/gif5.html`](gifs/gif5.html) | [`output/light/thread-5-light.png`](output/light/thread-5-light.png)<br>[`output/dark/thread-5-dark.png`](output/dark/thread-5-dark.png)<br>[`output/light/thread-5-demo-light.gif`](output/light/thread-5-demo-light.gif) |
| 6 | 2026-10-07\* | “Why is it this cheap? No tricks.” 自建数据中心、自动化运维、服务器高效复用。 | [`cards/card6.html`](cards/card6.html) | [`output/light/thread-6-light.png`](output/light/thread-6-light.png)<br>[`output/dark/thread-6-dark.png`](output/dark/thread-6-dark.png) |
| 7 | 2026-10-07\* | “Need more power? Two bigger machines.” Pro（每月 60 美元）和 Premium（每月 150 美元）的配置对比。 | [`cards/card7.html`](cards/card7.html) | [`output/light/thread-7-light.png`](output/light/thread-7-light.png)<br>[`output/dark/thread-7-dark.png`](output/dark/thread-7-dark.png) |
| 8 | 2026-10-07\* | “Join the waitlist.” 抢先体验：登录即可加入等候名单。 | [`cards/card8.html`](cards/card8.html) | [`output/light/thread-8-light.png`](output/light/thread-8-light.png) |

### 公告

`render.js` 同样会渲染第 9 到 18 张卡（输出为 `thread-9` … `thread-18`），下表里的 PNG 按主题命名。

| 素材 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| Telegram 1000 人 | 2026-10-07\* | Telegram 社群成员达到 1000 人。 | [`cards/card9.html`](cards/card9.html) | [`output/light/tg-1000-light.png`](output/light/tg-1000-light.png) |
| 维护通知 | 2026-10-07\* | 服务通知：每天 04:00 到 04:30（GMT+8）例行维护。 | [`cards/card10.html`](cards/card10.html) | [`output/light/maintenance-light.png`](output/light/maintenance-light.png) |
| Premium 订阅用户 | 2026-10-07\* | “We have Premium subscribers.” 感谢第一批订阅用户。 | [`cards/card11.html`](cards/card11.html) | [`output/light/premium-light.png`](output/light/premium-light.png) |
| Twitter 1000 关注 | 2026-10-07\* | “One thousand of you.” X 上的关注数达到 1000，计数器样式。 | [`cards/card12.html`](cards/card12.html) | [`output/light/twitter-1000-light.png`](output/light/twitter-1000-light.png) |
| 名额重新开放 | 2026-09-27 | “Now boarding the waitlist.” 登机牌样式。`export/access-pass-card/` 是带独立渲染图的单独副本，`onboard.zip` 打包了其中的 HTML 和 logo。 | [`cards/card13.html`](cards/card13.html)<br>[`export/access-pass-card/`](export/access-pass-card/) | [`output/light/reopen-light.png`](output/light/reopen-light.png) |
| 查收邮件 | 2026-10-07\* | “check the email plz”：吉祥物拿着信封。 | [`cards/card14.html`](cards/card14.html) | [`output/light/check-email-light.png`](output/light/check-email-light.png) |
| Pro 赠送活动 | 2026-10-07\* | “Share your Memoh story. We'd give you Pro.” 引用这条推文即可参加，10 月 14 日截止。`giveaway-light-v1.png` 是早期版本。 | [`cards/card15.html`](cards/card15.html) | [`output/light/giveaway-light.png`](output/light/giveaway-light.png)<br>[`output/light/giveaway-light-v1.png`](output/light/giveaway-light-v1.png)<br>[`copy/pro-giveaway-tweet.md`](copy/pro-giveaway-tweet.md) |
| 问答白板 #1 | 2026-10-11\* | 白板问答：“What is a Bot? How many can I create?” 另有空白的白板和黑板版本，可以填新问题。 | [`cards/card16.html`](cards/card16.html) | [`output/light/qa-bot-light.png`](output/light/qa-bot-light.png)<br>[`output/light/qa-blank-light.png`](output/light/qa-blank-light.png)<br>[`output/light/qa-blank-blackboard-light.png`](output/light/qa-blank-blackboard-light.png)<br>[`copy/qa-bot-tweet.md`](copy/qa-bot-tweet.md) |
| 问答白板 #2 | 2026-10-28 | 白板问答：“How do I watch or take over the agent’s desktop?” | [`cards/card17.html`](cards/card17.html) | [`output/light/qa-desktop-light.png`](output/light/qa-desktop-light.png)<br>[`copy/qa-desktop-tweet.md`](copy/qa-desktop-tweet.md) |
| 问答白板 #3 | 2026-11-04 | 白板问答：“How do I install packages and apps for my agent?” | [`cards/card18.html`](cards/card18.html) | [`output/light/qa-packages-light.png`](output/light/qa-packages-light.png)<br>[`copy/qa-packages-tweet.md`](copy/qa-packages-tweet.md) |

### 产品问答系列

卡片共用 `cards/qa.css`，由 `render-cards.js` 渲染，答案整理自 Memoh 帮助中心。第 0 到 7 张的推文串文案见 [`copy/product-qa-thread.md`](copy/product-qa-thread.md)。

| 卡片 | 制作日期 | 问题 → 回答 | 源文件 | 成品文件 |
|---|---|---|---|---|
| 0 | 2026-10-11 | 封面：“New to Memoh? Start here. Seven questions, answered.” | [`cards/qa-0-cover.html`](cards/qa-0-cover.html) | [`output/light/qa-0-cover-light.png`](output/light/qa-0-cover-light.png)<br>[`output/dark/qa-0-cover-dark.png`](output/dark/qa-0-cover-dark.png) |
| 1 | 2026-10-11 | 和租一台 VPS 有什么区别？→ 里面自带一个 Agent。 | [`cards/qa-1-vps.html`](cards/qa-1-vps.html) | [`output/light/qa-1-vps-light.png`](output/light/qa-1-vps-light.png)<br>[`output/dark/qa-1-vps-dark.png`](output/dark/qa-1-vps-dark.png) |
| 2 | 2026-10-11 | 合上笔记本，我的 Agent 会停吗？→ 不会，它运行在云端。 | [`cards/qa-2-always-on.html`](cards/qa-2-always-on.html) | [`output/light/qa-2-always-on-light.png`](output/light/qa-2-always-on-light.png)<br>[`output/dark/qa-2-always-on-dark.png`](output/dark/qa-2-always-on-dark.png) |
| 3 | 2026-10-11 | 在哪里和我的 Agent 对话？→ 在你已经在用的聊天工具里。 | [`cards/qa-3-channels.html`](cards/qa-3-channels.html) | [`output/light/qa-3-channels-light.png`](output/light/qa-3-channels-light.png)<br>[`output/dark/qa-3-channels-dark.png`](output/dark/qa-3-channels-dark.png) |
| 4 | 2026-10-11 | 能用我自己的 Claude Code 或 Codex 吗？→ 可以，自带 Agent。 | [`cards/qa-4-byo-agent.html`](cards/qa-4-byo-agent.html) | [`output/light/qa-4-byo-agent-light.png`](output/light/qa-4-byo-agent-light.png)<br>[`output/dark/qa-4-byo-agent-dark.png`](output/dark/qa-4-byo-agent-dark.png) |
| 5 | 2026-10-11 | 更新或重建后，我的文件还在吗？→ 在，只要放在 /data 里。 | [`cards/qa-5-data.html`](cards/qa-5-data.html) | [`output/light/qa-5-data-light.png`](output/light/qa-5-data-light.png)<br>[`output/dark/qa-5-data-dark.png`](output/dark/qa-5-data-dark.png) |
| 6 | 2026-10-11 | credits 额度用完了会怎样？→ 什么都不会丢。 | [`cards/qa-6-credits.html`](cards/qa-6-credits.html) | [`output/light/qa-6-credits-light.png`](output/light/qa-6-credits-light.png)<br>[`output/dark/qa-6-credits-dark.png`](output/dark/qa-6-credits-dark.png) |
| 7 | 2026-10-11 | 一个 Bot 能看到另一个 Bot 的文件吗？→ 不能，每个 Bot 都相互隔离。 | [`cards/qa-7-isolation.html`](cards/qa-7-isolation.html) | [`output/light/qa-7-isolation-light.png`](output/light/qa-7-isolation-light.png)<br>[`output/dark/qa-7-isolation-dark.png`](output/dark/qa-7-isolation-dark.png) |
| 8 | 2026-10-21 | Agent 的云电脑里有什么？→ 一整台属于它自己的电脑。 | [`cards/qa-8-inside.html`](cards/qa-8-inside.html) | [`output/light/qa-8-inside-light.png`](output/light/qa-8-inside-light.png) |
| 9 | 2026-10-28 | 怎么旁观或接管 Agent 的桌面？→ 你能实时旁观，也能随时接管。 | [`cards/qa-9-take-over.html`](cards/qa-9-take-over.html) | [`output/light/qa-9-take-over-light.png`](output/light/qa-9-take-over-light.png) |
| 10 | 2026-11-04 | 怎么给 Agent 安装软件包和应用？→ 打开 Supermarket。 | [`cards/qa-10-supermarket.html`](cards/qa-10-supermarket.html) | [`output/light/qa-10-supermarket-light.png`](output/light/qa-10-supermarket-light.png) |
| 11 | 2026-11-09 | 我的文件存在哪里？→ 存在每个 Bot 自己的工作区里。 | [`cards/qa-11-files.html`](cards/qa-11-files.html) | [`output/light/qa-11-files-light.png`](output/light/qa-11-files-light.png) |
| 12 | 2026-11-11 | 持久化磁盘大小指的是什么？→ 只算 /data，不含 rootfs。 | [`cards/qa-12-disk-size.html`](cards/qa-12-disk-size.html) | [`output/light/qa-12-disk-size-light.png`](output/light/qa-12-disk-size-light.png) |
| 13 | 2026-11-24 | 能把 rootfs 当持久化存储用吗？→ 不能，rootfs 是临时的，要保留的东西放在 /data。 | [`cards/qa-13-rootfs.html`](cards/qa-13-rootfs.html) | [`output/light/qa-13-rootfs-light.png`](output/light/qa-13-rootfs-light.png) |

### 海报

| 海报 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| 程序员节 | 2026-10-24 | 10 月 24 日：“To everyone who builds.” 键帽拼出 1024。 | [`cards/day-1024.html`](cards/day-1024.html) | [`output/light/day-1024-light.png`](output/light/day-1024-light.png) |
| 版本更新 | 2026-10-19 | “UPDATE”：Grok Build 成为官方支持的 Agent，云桌面支持复制粘贴，任务会话更清爽，缓存命中更多。 | [`cards/release.html`](cards/release.html) | [`output/light/release-light.png`](output/light/release-light.png)<br>[`copy/release-tweet.md`](copy/release-tweet.md) |
| 反馈有礼 | 2026-10-12 | “Now tell us what's broken. You can get:” 9 月订阅用户多送一个月，最多 50 位提出有价值批评的用户各得一个月 Go 套餐。 | [`cards/gift-v2.html`](cards/gift-v2.html) | [`output/light/gift-v2-light.png`](output/light/gift-v2-light.png)<br>[`output/dark/gift-v2-dark.png`](output/dark/gift-v2-dark.png)<br>[`copy/feedback-gift-tweet.md`](copy/feedback-gift-tweet.md) |
| 反馈有礼（第一版） | 2026-10-12 | 同一条公告最早的英文版和中文版（“Thank you. Now tell us what's broken.” / “谢谢你们，也请批评我们。”），已被 gift-v2 取代。 | [`cards/gift-en.html`](cards/gift-en.html)<br>[`cards/gift-zh.html`](cards/gift-zh.html) | [`output/light/gift-en-light.png`](output/light/gift-en-light.png)<br>[`output/dark/gift-en-dark.png`](output/dark/gift-en-dark.png)<br>[`output/light/gift-zh-light.png`](output/light/gift-zh-light.png)<br>[`output/dark/gift-zh-dark.png`](output/dark/gift-zh-dark.png) |
| X 关注 1000 | 2026-10-19 | “@memoh_ai just passed 1,000 followers on X.” 徽章样式。 | [`cards/x-1000.html`](cards/x-1000.html) | [`output/light/x-1000-light.png`](output/light/x-1000-light.png)<br>[`output/dark/x-1000-dark.png`](output/dark/x-1000-dark.png) |
| BYOK 天气预报 | 2026-11-26 | “Locked into one model? Forecast: scattered nerfs.” 把只用一个模型的一周画成天气预报，旁边是一排 API Key（OpenAI、Anthropic、Google、DeepSeek）。 | [`cards/byok-forecast.html`](cards/byok-forecast.html) | [`output/light/byok-forecast-light.png`](output/light/byok-forecast-light.png)<br>[`copy/byok-tweet.md`](copy/byok-tweet.md) |
| Gateway 模式 | 2026-12-05 | “Lost your chat history and memory in gateway mode? Let Memoh handle it.” 前后对比。 | [`cards/gateway-history.html`](cards/gateway-history.html) | [`output/light/gateway-history-light.png`](output/light/gateway-history-light.png) |
| 出站代理 | 2026-12-11 | “Your agent. Your exit IP.” 每个 Bot 可以单独设置出站代理，在工作区设置里配置。10 秒解说动画见[动画和视频](#动画和视频)。 | [`cards/proxy.html`](cards/proxy.html) | [`output/light/proxy-light.png`](output/light/proxy-light.png)<br>[`copy/egress-proxy-tweet.md`](copy/egress-proxy-tweet.md) |
| Aqua Splash | 2026-12-02 | “Pantone picked Aqua Splash for 2027. Memoh took a dip.” 色卡和 Aqua 配色的吉祥物。 | [`cards/aqua-splash-post.html`](cards/aqua-splash-post.html) | [`output/light/aqua-splash-post-light.png`](output/light/aqua-splash-post-light.png) |
| 拼贴海报 | 2026-11-20（16:9）<br>2026-11-21（4:5） | 六个场景拼贴在一起，围绕着叠在 AI 上的 MEMOH 标志。16:9 为 3200×1800，4:5 为 2160×2700。 | [`cards/gta-poster.html`](cards/gta-poster.html)<br>[`cards/gta-poster-4x5.html`](cards/gta-poster-4x5.html) | [`output/poster/gta-poster.png`](output/poster/gta-poster.png)<br>[`output/poster/gta-poster-4x5.png`](output/poster/gta-poster-4x5.png) |

### 梗图

| 梗图 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| 乐队 | 2026-10-07\* | 乐队合照，每个人的头都换成了吉祥物。 | — | [`output/meme/band-memoh.png`](output/meme/band-memoh.png) |
| 再说一遍只要 5 美元 | 2026-10-07\* | 换头图，配文 “say it again for only $5!”。 | — | [`output/meme/billie-memoh.png`](output/meme/billie-memoh.png) |
| Once again asking | 2026-10-07\* | 吉祥物版的 “once again asking” 梗图。 | [`meme/once-again.html`](meme/once-again.html) | [`output/meme/once-again-asking.png`](output/meme/once-again-asking.png) |
| 健身兄弟 | 2026-10-11 | 视频：把吉祥物的头跟踪贴到 “remember your gym bro” 挥剑片段上。 | — | [`output/meme/gym-bro-memoh.mp4`](output/meme/gym-bro-memoh.mp4) |
| SSS 档位表 | 2026-10-11 | 订阅服务档位表，新加一行 SSS：Memoh，5 美元。 | — | [`output/meme/tier-list-sss-memoh.png`](output/meme/tier-list-sss-memoh.png) |
| MCP 钟形曲线 | 2026-12-03 | Model Context Protocol 钟形曲线梗图，两端都写着 “Im just use Memoh”。1080×1080。`bell-curve-memoh-logo-only.png` 只换了图标、图上的字没改，不要发。 | — | [`output/meme/bell-curve-memoh.png`](output/meme/bell-curve-memoh.png)<br>[`output/meme/bell-curve-memoh-logo-only.png`](output/meme/bell-curve-memoh-logo-only.png) |

### 动画和视频

除特别注明外，均为 1920×1080、60 fps、无声。上线推文串的演示 GIF 见[上线推文串](#上线推文串)。

| 视频 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| Memoh Pay 恢复支付 | 2026-12-10 | 3 秒：点击银行卡、打勾、出现收据。“Memoh Pay, powered by Stripe.” | [`video/pay-back/`](video/pay-back/)：`memoh-pay-back.html`（单文件，可直接打开）、`src/`（模板和 `build.py`） | [`output/video/memoh-pay-back.mp4`](output/video/memoh-pay-back.mp4)<br>[`output/video/memoh-pay-back.png`](output/video/memoh-pay-back.png)（最后一帧） |
| 出站代理解说 | 2026-12-11 | 10 秒：讲清每个 Bot 的出站代理是做什么的。 | [`video/proxy-explainer/`](video/proxy-explainer/)：`memoh-proxy-explainer.html`（单文件，可直接打开）、`src/` | [`output/video/memoh-proxy-explainer.mp4`](output/video/memoh-proxy-explainer.mp4)<br>[`output/video/memoh-proxy-explainer-final.png`](output/video/memoh-proxy-explainer-final.png)（最后一帧） |
| Memoh 剪报 | 2026-12-15 | 21 秒：报纸剪报风格的快剪，每张剪报里的 “Memoh” 都用黄色荧光笔划出（“Memoh did it at the buffet”“Memoh wins for the third time” 等），最后落在 THE MEMOH TIMES 头版的 “Memoh is live”。1920×1080、30 fps，带鼓点配乐。 | — | [`output/video/memoh-clippings-web.mp4`](output/video/memoh-clippings-web.mp4) |
| 真实工作流长片 | 2026-12-16 | 6 分 20 秒，配合“Memoh 真实工作流”脚本：机票价格监控、新闻交易 Bot、飞书文档修改和入境卡填写，最后讲为什么从 Grok Bot 换到 Memoh（BYOK 和价格）。亮色主题的 Memoh 界面模拟，加手绘讲解。 | [`video/real-workflows/`](video/real-workflows/)：HyperFrames 工程、[`VO-cue-sheet.md`](video/real-workflows/VO-cue-sheet.md)（配音提示表）、[`subtitles/`](video/real-workflows/subtitles/)（中英 `.ass`、`.srt` 和 `make_subs.py`） | [`output/video/memoh-real-workflows-1080p60.mp4`](output/video/memoh-real-workflows-1080p60.mp4)（无字幕）<br>[`output/video/memoh-real-workflows-1080p60-zh-en-subs.mp4`](output/video/memoh-real-workflows-1080p60-zh-en-subs.mp4)（中英字幕已烧录，得意黑字体） |

### 产品截图

| 素材 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| 上线推文串截图 | 2026-10-07\* | 暗色主题的 Memoh App：对话、桌面、Agents、渠道、定时任务、容器、概览，以及 Pro 和 Premium 套餐。 | [`shots.js`](shots.js) | [`output/real/`](output/real/) `thread1-chat.png` … `thread7b-premium.png` |
| 页面盘点 | 2026-10-07\* | 挑选上面那些截图时拍下的各页面截图。 | [`probe.js`](probe.js)、[`probe2.js`](probe2.js) | [`output/real/probe/`](output/real/probe/) |

### 已弃用

| 素材 | 制作日期 | 内容 | 源文件 | 成品文件 |
|---|---|---|---|---|
| 第一代上线卡片 | 2026-10-07\* | 上线推文串的第一版，用了 SF Pro 字体和 Apple emoji，不要再发布。 | [`cards-v1/`](cards-v1/)、[`render-v1.js`](render-v1.js) | [`output/v1/`](output/v1/) `thread-1-v1.png` … `thread-7-v1.png` |

## 文件夹说明

- `cards/`：卡片源文件和共用样式：`brand.css`（设计 token）、`qa.css`（产品问答）、`gift.css`（反馈有礼）
- `icon/`、`meme/`：App 图标和 once-again 梗图的源文件
- `gifs/`、`frames/`：上线推文的动画卡片和逐帧序列
- `video/`：动画和视频的源文件（可直接打开的单文件 HTML 和构建脚本，以及长片的 HyperFrames 工程）
- `assets/`：吉祥物 PNG。`home.html` 和 `site.css` 是 memoh.ai 页面框架和 CSS 的存档，留作参考。
- `output/light/`、`output/dark/`：卡片成品图，可以直接发
- `output/icon/`、`output/meme/`、`output/poster/`、`output/video/`：图标、梗图、艺术海报和视频
- `output/real/`：App 截图。`output/v1/`：已弃用的成品图。
- `copy/`：推文文案、替代文本（alt text）和备注
- `export/access-pass-card/`：“名额重新开放”卡片的单独副本
- 根目录的 `diag.js`、`diag2.js` 和几个 `.txt` 文件是第一次搭建时留下的调试文件。

## 渲染

```bash
npm i
node render.js                        # card1..18
node render-cards.js                  # 产品问答 + 单张海报，亮色
THEME=dark node render-cards.js       # 暗色版
node render-cards.js qa-9-take-over   # 只渲染指定的卡片
node record.js                        # 上线推文的演示 GIF
```

拼贴海报不在 `render-cards.js` 里：按 1600×900（16:9）或 1080×1350（4:5）打开页面，用 2 倍分辨率截图。

动画：`python3 video/pay-back/src/build.py` 和 `python3 video/proxy-explainer/src/build.py` 会重新生成单文件 HTML（需要 fontTools 和 Pillow，并把 SpaceGrotesk.ttf、JetBrainsMono.ttf 放在 `~/.fonts` 或 `FONTS_DIR` 指定的目录里）。页面提供 `window.seek(ms)`，MP4 是按 60 fps 逐帧截图导出的。

真实工作流长片（[HyperFrames](https://github.com/heygen-com/hyperframes) 0.10.40；本机需要装有 Inter 和 JetBrains Mono，得意黑已经放在工程里）：

```bash
cd video/real-workflows
npx --yes hyperframes@0.10.40 preview                                         # 实时预览
npx --yes hyperframes@0.10.40 render -c compositions/s01-hook.html --fps 60   # 渲染一个场景；12 个场景都渲染后，按 index.html 的顺序拼接
python3 subtitles/make_subs.py                                                # 重新生成中英 .ass 和 .srt
ffmpeg -i film.mp4 -vf "ass=subtitles/memoh-real-workflows.zh-en.ass:fontsdir=assets/fonts" film-subs.mp4
```
