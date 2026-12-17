# Memoh 真实案例视频 · 配音时间表

成片 `output/video/memoh-real-workflows-1080p60.mp4`：1920×1080，60fps，6:20.5，无声。每句的时间窗按英文正常语速（约 150 词/分）排；读完提前收住没关系，超出时间就告诉我，我按实际配音重新对时间轴。

## 01 · 开场钩子

| 时间 | EN | 中文 | 画面 |
|---|---|---|---|
| 0:00.6–0:07.7（7.1s） | A lot of people ask what actually separates an agent cloud computer like Memoh from a regular chatbot. | 很多人问我，Memoh 这种 Agent 云电脑，跟普通聊天机器人到底有什么区别？ | 手绘：聊天框 vs 云电脑（终端、浏览器、文件、时钟），吉祥物落在屏幕上 |
| 0:08.1–0:15.8（7.8s） | Instead of talking theory, I'm going to break down the real workflows I've been running for the past few weeks— | 今天不讲概念，直接把我自己过去几周一直在真实运行的几个 Case 拆给你们看， | 推镜进屏幕，快切 3 个在跑的 Bot：Fare Watch 定时任务 + prices.csv、News Desk 终端日志、Ops Desk 浏览器改文档 |
| 0:16.2–0:22.9（6.7s） | and I'll show you the exact prompts I sent to Memoh so you can copy them directly. | 顺便把我发给 Memoh 的原版提示词也贴出来，你们可以直接抄作业。 | （16.2 起仍是 Ops Desk）19.2 切到机票提示词原文，点复制，弹出 Copied |
| 0:23.2–0:29.6（6.3s） | I actually tried building all of these on Grok Bot first before switching over to Memoh. | 其实这些场景，我之前全都在 Grok Bot 上折腾过，但最后还是彻底切回了 Memoh。 | 手绘：Grok Bot → Memoh |
| 0:29.9–0:35.4（5.5s） | At the end of the video, I'll break down why I made the switch. | 视频最后，我也会结合这几个案例，跟大家算一笔账，聊聊为什么放弃 Grok Bot。 | 手绘路线图：Case 1 / 2 / 3 / Why I switched，圈出最后一站 |

## 02 · 案例一：机票监控（定时日程）

| 时间 | EN | 中文 | 画面 |
|---|---|---|---|
| 0:38.6–0:43.7（5.1s） | First up is my flight monitor bot, which has been running for weeks. | 第一个是我跑了好几周的机票监控 Bot。 | 章节卡 Case 1 · Flight price monitor；Telegram 降价提醒滑入 |
| 0:44.0–0:51.1（7.1s） | For price tracking, reliable scheduling is everything—you don't want to manually prompt an AI every single day. | 做价格监控，最核心的功能就是定时日程（Schedule）——你不可能每天自己手动去问 AI “今天机票降价了没”。 | 手绘：周一到周日每天手动问 → 划掉；换成 9:00 / 21:00 两个时钟 |
| 0:51.5–0:53.9（2.4s） | Look at the prompt I sent: | 大家看我发给 Memoh 的提示词， | Memoh 新会话，粘贴提示词 |
| 0:54.8–1:04.2（9.4s） | I told Memoh to set a recurring schedule for 9 AM and 9 PM, log the prices locally, and compare them against previous days. | 我直接让它定好每天早晚 9 点的定时任务，并且要求它把历史价格存下来做比对。 | 提示词里三处依次高亮（早晚 9 点 / 本地记录 / 对比昨天），点击发送 |
| 1:04.5–1:08.8（4.3s） | Once you send that, Memoh sets up the cron schedule automatically. | 发完之后，Memoh 会自己把定时调度配好。 | Create schedule（0 9,21 * * *）+ Write prices.csv，Bot 回复 |
| 1:09.2–1:17.0（7.8s） | On cue, it wakes up, checks the routes, compares against the saved history, and pings me if there's a drop. | 到点它就自动唤醒、去查航线、对比昨天的记录，达到阈值就推送给我。 | 打开 Schedule 面板，时间跳到次日 09:00；运行会话里查航线、写 CSV、Telegram 推送 |
| 1:17.3–1:22.0（4.7s） | Because everything lives in one persistent VM, it never forgets yesterday's baseline. | 因为所有文件和记忆都在同一台云电脑里，它不会像普通对话那样第二天就忘了昨天的价格是多少。 | 推近 prices.csv：圈出昨天 $669 和今天 $589（−12%） |

## 03 · 案例二：新闻交易 Bot（保活 + 文件系统）

| 时间 | EN | 中文 | 画面 |
|---|---|---|---|
| 1:23.6–1:28.3（4.7s） | The second case is a bit more hardcore: a news trading bot. | 第二个 Case 硬核一点，是我搭的一个新闻交易 Bot。 | 章节卡 Case 2 · News trading bot |
| 1:28.7–1:35.7（7.0s） | It hooks into a live news feed API, scores breaking headlines in real time, and sends trade signals. | 它接了实时消息源的 API，一旦有突发利好或利空，立刻分析情绪并给出交易信号。 | 手绘：新闻源 → 打分仪表（82）→ 交易信号；Telegram newsliquid 消息滑入 |
| 1:36.0–1:38.4（2.4s） | The biggest risk here is downtime. | 跑这种 Bot 最怕什么？最怕断线。 | 手写大字 downtime |
| 1:38.8–1:44.2（5.5s） | Run this on your Mac, and it dies the moment you close the lid. | 如果你在自己 Mac 上跑，电脑一合盖就挂了； | 手绘笔记本跑着 listener.py → 合盖 → 打叉 |
| 1:44.6–1:51.3（6.7s） | Try it in a standard chat UI, and it can't stay online polling an API around the clock. | 用普通聊天机器人，它根本没法 24 小时常驻后台去监听 API。 | 手绘聊天窗口：“只在你发消息时回答” zZz；时钟打叉 |
| 1:51.7–1:54.8（3.2s） | With Memoh, you get an always-on cloud computer— | 但 Memoh 给每个账号配的是一台真正保活的云电脑—— | 手绘云电脑 + 心电图，always on |
| 1:55.0–2:03.2（8.2s） | even while my laptop is off and I'm asleep, it's still watching the feed and pushing alerts the second something moves. | 哪怕我关机睡觉，它依然在云端稳稳盯着消息源，一有异动立刻推到我手机上。 | 月亮、合上的电脑、zZz；凌晨 02:01 手机弹出通知 |
| 2:04.4–2:08.7（4.3s） | This also highlights one of my favorite features: Memoh's File System. | 这里还要重点夸一下 Memoh 的文件系统（File System）。 | Memoh 切到 Files，圈出并标注 File System |
| 2:09.1–2:12.9（3.9s） | I actually started building this trading bot on another agent. | 其实这个新闻交易 Bot 我最早是在别的 Agent 上写的， | 手绘卡片“from my old agent”：脚本 + 记忆文件 |
| 2:13.3–2:22.3（9.0s） | When I moved over, I simply imported all the existing automation scripts along with my previous conversation memories straight into Memoh's file system. | 切过来的时候，我直接把原来的自动化脚本文件，连同我之前和它交流积累下来的历史记忆，一股脑全导入进了 Memoh 的文件系统里。 | 文件逐个飞进 /news-bot 目录，Folder uploaded，圈出 imported as-is |
| 2:22.7–2:28.2（5.5s） | Memoh read them and picked up right where I left off—zero starting from scratch. | Memoh 直接读完就能无缝接手，完全不用从零开始重新调教。 | 粘贴并发送提示词；Read 4 个文件 → Run in background，Bot 回复 |
| 2:33.4–2:41.2（7.8s） | Going forward, I can also have it log every historical trading signal directly into the file system for easy review. | 而且以后每收到一条高分交易信号，我都可以让它自动存进文件系统里做历史归档，方便随时复盘。 | 终端日志命中 82 分 → 推送 + 归档；打开 signals/2026-12-12.jsonl |
| 2:41.6–2:48.2（6.7s） | And we really encourage you to import your existing memories from other agents into Memoh's file system | 我们也非常鼓励大家，直接把你在其他平台积累的 Agent Memory 导入到 Memoh 的文件系统里， | 手绘：两个其他 Agent 的文件 → 飞进 Memoh 的文件夹 |
| 2:48.4–2:52.7（4.3s） | so all your past context stays portable and ready to use. | 让你的历史资产真正留存下来。 | ✓ portable ✓ ready to use |

## 04 · 案例三：改飞书文档 + 填入境卡（可操作性 & 隐私）

| 时间 | EN | 中文 | 画面 |
|---|---|---|---|
| 2:54.1–3:00.4（6.3s） | The third workflow is my favorite for day-to-day work, and it's all about hands-on operability. | 第三个是我日常办公用得最爽的场景，核心就四个字：可操作性。 | 章节卡 Case 3 · Docs & forms |
| 3:00.8–3:05.8（5.1s） | Normally, getting an AI to edit a Feishu or Lark doc is a headache— | 以前你想让 AI 帮你改一篇飞书文档，有多麻烦？ | 手绘：文档 → 头疼的小人 |
| 3:06.2–3:12.5（6.3s） | you have to register an app, wrestle with CLIs, configure OAuth scopes, and debug API permissions. | 你得去开发者后台建应用、配飞书 CLI、搞权限审批、调接口，光配置就能折腾半小时。 | 四个步骤框依次出现，~30 min of setup |
| 3:12.8–3:15.6（2.7s） | With Memoh, I skip the CLI completely. | 现在用 Memoh，我直接绕开飞书 CLI， | 整排步骤被划掉：with Memoh: skip the CLI |
| 3:15.9–3:21.0（5.1s） | I just drop the doc link and my instructions straight into the chat. | 把文档链接和修改要求一股脑丢给它。 | 粘贴文档链接和修改要求，发送 |
| 3:21.3–3:30.8（9.4s） | Because Memoh lives inside a full cloud computer, it opens the page, navigates to the right section, makes the edits, and saves it. | 因为 Memoh 运行在完整的云电脑环境里，它可以直接打开页面、定位到对应章节、动手把内容改完保存。 | 右侧云电脑浏览器打开文档：状态改 Completed、补备注、改写英文简介、保存 |
| 3:33.4–3:39.3（5.9s） | And here's a bonus side case I love: auto-filling digital arrival cards before a trip. | 顺带再分享一个我自己超爱用的 Side Case：出国旅行前自动化填写入境卡。 | 手绘 BONUS：护照、飞机 |
| 3:39.7–3:45.9（6.3s） | Typing out your passport number, flight details, and hotel address every time you fly is tedious. | 每次出国填电子入境卡，都要反复抄护照号、航班号、酒店地址，特别烦。 | 手绘：一叠表格反复手写 every trip, again |
| 3:46.3–3:54.9（8.6s） | Since I already keep my personal info stored locally inside my Memoh VM, I just drop the arrival card link in the chat— | 在 Memoh 里，因为我提前把这些个人信息存在了自己的云电脑本地，需要时直接把入境卡链接丢给它， | Files 里的 personal/travel-profile.md（敏感信息打码），粘贴入境卡提示词 |
| 3:55.2–4:03.1（7.8s） | Memoh opens the page, fills out every field automatically, and sends me a screenshot to double-check before hitting submit. | 它就能自动打开网页、逐项填完，最后截图让我确认提交。 | 浏览器打开表单逐项填写，截图，“Not submitted · waiting for you” |
| 4:05.4–4:11.7（6.3s） | Now, you might be wondering about privacy—and that's the whole point of a dedicated cloud computer. | 这里大家最关心的肯定是隐私安全—— | 手绘 privacy?；带锁的专属云电脑 |
| 4:12.1–4:15.2（3.1s） | Every account gets its own isolated virtual machine. | 因为 Memoh 给每个账号分配的都是完全独立的专属云电脑， | 两侧别人的电脑被墙隔开：yours alone, isolated |
| 4:15.5–4:22.6（7.1s） | Your sensitive info stays inside your private environment instead of being handed over to random third-party form fillers. | 你的护照、行程这类敏感信息只留在你自己的私有虚拟机环境里，不用反复上传给各种来路不明的第三方填表工具。 | 私有环境里的护照和资料，发往第三方填表网站的箭头被打叉，stays here |
| 4:22.9–4:26.1（3.1s） | You get full automation without compromising your privacy. | 既能享受全自动填表的爽感，又能把数据隐私牢牢攥在自己手里。 | ✓ full automation ✓ privacy intact |

## 05 · 为什么放弃 Grok Bot（BYOK + 价格）

| 时间 | EN | 中文 | 画面 |
|---|---|---|---|
| 4:28.1–4:34.8（6.7s） | Now, back to what I mentioned at the beginning: I tried building all of these on Grok Bot. | 聊完这些案例，回到开头的问题：这几个场景我之前全在 Grok Bot 上试过， | 手绘 Why I switched：Grok Bot → Memoh |
| 4:35.1–4:41.1（5.9s） | Why did I switch to Memoh? It comes down to two things: BYOK and pricing. | 为什么最后全切到了 Memoh？核心原因就两个：BYOK 和 价格。 | ① BYOK ② pricing |
| 4:41.4–4:44.4（3.0s） | First, BYOK—Bring Your Own Key. | 第一是 BYOK（自带 API Key）。 | Settings → Providers → Add Provider，填 API Key，Provider saved |
| 4:44.8–4:47.1（2.4s） | Different tasks call for different models. | 像我刚才演示的几个场景，对模型的需求其实完全不一样—— | 输入框里点开模型菜单 |
| 4:47.5–4:51.8（4.3s） | For writing backend scripts or complex logic, I might want Claude; | 写后台脚本、改复杂逻辑我可能想用 Claude； | 批注指向 Claude Opus |
| 4:52.0–4:57.9（5.9s） | for writing, I prefer Gemini—in fact, this very video script was written with Gemini; | 写作我更喜欢用 Gemini，比如这期视频的稿件就是用的 Gemini； | 批注指向 Gemini Pro |
| 4:58.1–5:04.4（6.3s） | and for high-frequency polling like flight checks or news filtering, a lightweight model is plenty. | 但像机票监控、新闻初筛这种高频定时任务，用轻量模型就完全够了。 | 批注指向 Gemini Flash：a lightweight model is plenty |
| 5:04.8–5:11.4（6.7s） | Memoh lets you plug in your own API keys and switch models freely per task—no vendor lock-in. | Memoh 支持 BYOK，你可以直接填自己的 Key，按任务自由切模型，不会被单一生态锁死。 | 手绘钥匙圈（OpenAI / Anthropic / Google / DeepSeek），no vendor lock-in |
| 5:12.9–5:14.4（1.5s） | Second, the cost. | 第二就是价格账。 | ② the cost |
| 5:14.8–5:18.2（3.5s） | If you only chat occasionally, you might not notice. | 如果你只是偶尔聊两句，可能感觉不出来； | quick chat：now and then, you won’t notice |
| 5:18.6–5:25.3（6.7s） | But the moment you run 24/7 always-on bots and recurring schedules, Grok Bot gets expensive fast. | 但一旦你开始跑 24 小时保活的新闻交易 Bot、每天定时触发的监控任务，Grok Bot 那边长期跑下来的成本会非常高。 | Grok Bot 价格卡：$30 / $100 / $200，共享的每周额度被定时任务耗光，超出要预付充值 |
| 5:25.6–5:31.9（6.3s） | Pairing Memoh's cloud computer with your own API keys makes long-term automation dramatically more affordable. | 而在 Memoh 这边，一台专属云电脑加上你自己的 API Key，长期跑自动化任务的性价比高出一大截。 | Memoh Go $5/月：8 核 16 GB 云电脑 + 自己的 Key |

## 06 · 结尾 CTA

| 时间 | EN | 中文 | 画面 |
|---|---|---|---|
| 5:34.6–5:47.9（13.3s） | If you want an AI that doesn't just chat, but actually runs schedules, monitors APIs 24/7, manages your files, edits your docs, and even fills out forms for you, give Memoh a try. | 如果你想让 AI 不只是陪你聊天，而是真正 24 小时帮你盯日程、跑 API、管理文件系统、直接动手改文档甚至填表单，强烈建议试试 Memoh。 | 手绘清单逐条打勾，give Memoh a try |
| 5:48.2–5:58.1（9.8s） | At Memoh, we want to keep you out of complex settings and UI menus—a single prompt should be all it takes to get everything done. | 在 Memoh，我们希望用户尽量减少使用繁琐的设置和操作界面——一句提示词（Prompt）就能解决全部问题。 | 设置和菜单涂鸦被打叉；输入框里打一句话：one prompt. that’s it. |
| 5:58.4–6:07.4（9.0s） | We've also included plenty of ready-to-use prompt examples in our docs, along with all the templates from today's video in the description. | 我们的官方文档里也整理了不少现成的提示词实例，今天演示的所有模板同样放在了简介里， | 打开 See what Memoh can do 示例库；all four templates are in the description ↓ |
| 6:07.8–6:16.4（8.6s） | Go give it a try, let me know what you're building in the comments, and I'll see you in the next one. | 快去试试吧！有任何问题欢迎在评论区交流，我们下期见。 | 片尾 logo 卡：Memoh / memoh.ai，what are you building? |
