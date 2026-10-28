# Memoh · Product Q&A thread — tweet copy

Campaign: an eight-post X thread that answers seven common product questions, one image per post, plus a closing reply.
Every answer is condensed from the Memoh Help Center (memoh.ai/help). No new numbers or claims were added.

Pairs with the posters in `output/light/qa-0-cover-light.png` … `qa-7-isolation-light.png` (sources `cards/qa-*.html`, render with `node render-cards.js`).

Two later standalone Q&A cards use the same layout but have no thread copy here: `qa-8-inside` ("What's inside an agent's cloud computer?") and `qa-9-take-over` ("How do I watch or take over the agent's desktop?").

---

## 0 · Main post — image `qa-0-cover-light.png`

New to Memoh? Here are seven questions from our Help Center, each answered in one image.

Full answers: memoh.ai/help

> Alt text: Memoh Product Q&A cover. Headline: Seven questions, answered. A list of the seven questions in this thread, with the Memoh mascot in the corner.

---

## 1 · Reply — image `qa-1-vps-light.png`

1/ How is this different from renting a VPS?

A bare VPS hands you an empty system: environment, desktop and ops are all on you. Memoh comes ready, with a desktop, a browser and an agent that does the work.

Just need a bare server? A VPS is still the right tool.

> Alt text: Question: How is this different from renting a VPS? Answer: It comes with an agent inside. A table compares a bare VPS with Memoh. Desktop and browser: you install them, or pre-installed. Getting tasks done: you do it by hand, or the agent does it. Chat apps, schedules, memory: you wire them up, or built in. Maintenance and monitoring: all on you, or the platform's job.

---

## 2 · Reply — image `qa-2-always-on-light.png`

2/ Does my agent stop when I close my laptop?

No. Tasks run on the agent's own cloud computer, not on your device. Tidy the inbox overnight, watch a repo for releases, write the morning brief: it all happens on schedule.

Results reach you on the channel you choose.

> Alt text: Question: Does my agent stop when I close my laptop? Answer: No. It runs in the cloud. An example overnight timeline: the laptop lid is closed from 23:30 to 08:30 while the agent keeps running. It tidies your inbox at 01:00, flags a new release at 04:00 and writes your brief at 07:00.

---

## 3 · Reply — image `qa-3-channels-light.png`

3/ Where can I talk to my agent?

The web and desktop apps, plus Telegram, Discord, Slack, LINE, WeChat, WeChat Official Account, WeCom, QQ, Feishu and DingTalk.

Channels are just doors. Behind every one is the same agent with the same memory.

> Alt text: Question: Where can I talk to my agent? Answer: Wherever you already chat. Twelve channels (web app, desktop app, Telegram, Discord, Slack, LINE, WeChat, WeChat Official Account, WeCom, QQ, Feishu, DingTalk) all connect to the same Memoh agent, labeled one agent, one memory.

---

## 4 · Reply — image `qa-4-byo-agent-light.png`

4/ Can I use my own Claude Code or Codex?

Yes. Claude Code, Codex or any ACP agent runs on your cloud computer with your own subscription, and uses no credits. Prefer not to bring one? Use Memoh's agent with models from Memoh.

Switching never loses your context or files.

> Alt text: Question: Can I use my own Claude Code or Codex? Answer: Yes. Bring your own agent. Four agent options: Memoh, using models from Memoh paid in credits; Claude Code and Codex, on your own subscription with no credits used; and any ACP agent, on your own setup with no credits used. All of them sit on one cloud computer with one set of workspace files.

---

## 5 · Reply — image `qa-5-data-light.png`

5/ Will my files survive updates and rebuilds?

Yes, if they're in /data. That volume is always kept. The rest of the system disk (the rootfs) can be replaced by image updates and rebuilds.

The storage on your plan is /data space, so keep anything important there.

> Alt text: Question: Will my files survive updates and rebuilds? Answer: Yes, if they're in /data. Before and after an image update or rebuild: the rootfs is replaced with a fresh copy, while /data, which holds your files and projects, Claude Code and Codex configs, and dependency caches, is kept.

---

## 6 · Reply — image `qa-6-credits-light.png`

6/ What happens when I run out of credits?

New requests to models from Memoh pause. Your cloud computer, files, memory and scheduled tasks are all kept.

To keep going: top up, upgrade, wait for your next billing cycle, or switch to your own agent.

> Alt text: Question: What happens when I run out of credits? Answer: Nothing is lost. A credits meter reads zero. New requests to models from Memoh pause. Your cloud computer, files, memory and scheduled tasks are kept exactly as they were.

---

## 7 · Reply — image `qa-7-isolation-light.png`

7/ Can one Bot see another Bot's files?

No. Every Bot runs in its own isolated environment. File systems and networks are invisible to each other, even between your own Bots.

An agent can only operate its own cloud computer.

> Alt text: Question: Can one Bot see another Bot's files? Answer: No. Every Bot is walled off. Three Bots in separate locked rooms: two of yours, Reminders and Dev, and another user's Research Bot. Each has its own desktop, files, network and memory.

---

## 8 · Closing reply (no image)

Got a question we didn't cover? Reply here, or browse the full Help Center: memoh.ai/help

---

## Notes (中文)

- **来源**：每条答案都是从 memoh.ai Help Center 英文原文压缩改写的（我从官网 JS 包里提取了全部 51 条 FAQ）。图里没有新编的数字。第 2 张时间线上的 01:00 / 04:00 / 07:00 只是示例，图上已标 `AN EXAMPLE NIGHT`。
- **卡片与 Help Center 条目对照**（方便核对，括号里是条目 id）：
  - qa-1 → How is this different from renting a VPS? (`vs-vps`)
  - qa-2 → Do tasks run while I'm offline? / scheduled tasks / proactive messages (`run-while-offline`, `create-scheduled-task`, `proactive-messages`)
  - qa-3 → Which chat channels does Memoh support? / Do conversations sync across channels? (`supported-channels`, `cross-channel-sync`)
  - qa-4 → Can I bring my own agent? / switching agents / credits (`bring-your-own-agent`, `switch-agents`, `what-are-credits`)
  - qa-5 → rootfs and persistent disk (`rootfs-persistence`, `persistent-disk-size`, `files-and-storage`)
  - qa-6 → What happens when I run out of credits? (`out-of-credits`)
  - qa-7 → Are agents' cloud computers isolated? (`isolation`, `what-is-a-bot`)
- **发之前请确认三件事**：
  1. `memoh.ai/help` 在浏览器里能正常打开，但服务器返回的是 HTTP 404（单页应用的回退页）。X 抓链接预览和搜索引擎收录可能因此失败，建议让前端查一下，或者推文里改用 `memoh.ai`。
  2. Help Center 有一处说法前后不一致：`why-affordable` 写 "Our own data centers"，`server-locations` 写 "Servers run in the data centers of several mainstream cloud providers"。这套图没有用这条，但旧的 thread-6 卡写了 "Our own data centers / no cloud markup"，对外口径最好统一。
  3. 渠道按 Help Center 目前列的 10 个第三方平台加 Web 和桌面端，共 12 个；官网首页写的是 "And more"。以后新增渠道要同步改 `qa-3-channels.html`。
- **字数**：每条都在 280 以内（链接按 X 规则算 23 个字符），标准账号可以直接发。
- **发法**：0 是主推配封面，1–7 依次回复成串，每条配对应的图，8 收尾不配图。每张图的 alt text 已写好，上传时贴进 "Add description"。
- **中文版**：Help Center 每条都有官方中文翻译，需要的话可以直接出一版中文卡（标题用 Noto Sans SC 配 Space Grotesk）。
