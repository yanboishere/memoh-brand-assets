# memoh-brand-assets

Brand visuals for [Memoh](https://memoh.ai): post cards, posters, memes, animations, videos and the mascot.

Cards are 1600×900 HTML pages built on `cards/brand.css` (Space Grotesk and JetBrains Mono, both SIL OFL), rendered at 2× to 3200×1800 PNG. A row says so when an asset has another size.

## Asset index

| Section | What's in it | Main folders |
|---|---|---|
| [Mascot and icons](#mascot-and-icons) | Mascot PNGs, the Aqua Splash recolour, app icons | `assets/`, `icon/`, `output/icon/` |
| [Launch thread](#launch-thread) | The eight launch posts and their demo GIFs | `cards/`, `gifs/`, `output/light/`, `output/dark/` |
| [Announcements](#announcements) | Milestones, a service notice, the Pro giveaway, the Q&A board | `cards/`, `output/light/` |
| [Product Q&A](#product-qa) | Q&A cards 0 to 13 | `cards/`, `output/light/`, `output/dark/` |
| [Posters](#posters) | One-off posters for holidays, releases and campaigns | `cards/`, `output/light/`, `output/poster/` |
| [Memes](#memes) | Mascot head swaps and meme edits | `meme/`, `output/meme/` |
| [Animations and videos](#animations-and-videos) | Short animations and the real-workflows film | `video/`, `output/video/` |
| [App screenshots](#app-screenshots) | Screenshots of the Memoh app | `output/real/` |
| [Deprecated](#deprecated) | First-generation cards, not for publishing | `cards-v1/`, `output/v1/` |

### Mascot and icons

| Asset | What it is | Source | Files |
|---|---|---|---|
| Mascot | The purple Memoh mascot, 1817×1601. `logo-solid.png` has a white screen and is the one to use in compositions. `logo.png` has a transparent screen and is only for footer signatures. | — | [`assets/logo-solid.png`](assets/logo-solid.png)<br>[`assets/logo.png`](assets/logo.png) |
| Mascot in Aqua Splash | The mascot recoloured in PANTONE 14-4812 Aqua Splash, Pantone's Color of the Year 2027: #85CED1 (screen value), shade #57ABBA. Same shape as the purple one. | — | [`assets/memoh-logo-aqua-splash.png`](assets/memoh-logo-aqua-splash.png)<br>[`assets/memoh-logo-aqua-splash-transparent-screen.png`](assets/memoh-logo-aqua-splash-transparent-screen.png) |
| App icon | Rounded-square app icon with the mascot, 256 to 2048 px. | [`icon/icon.html`](icon/icon.html) | [`output/icon/`](output/icon/) `memoh-icon-256.png` … `memoh-icon-2048.png` |
| App icon in Aqua Splash | The app icon in Aqua Splash colours, 256 to 2048 px. | [`icon/icon-aqua-splash.html`](icon/icon-aqua-splash.html) | [`output/icon/`](output/icon/) `memoh-icon-aqua-splash-256.png` … `memoh-icon-aqua-splash-2048.png` |

### Launch thread

`render.js` renders `cards/card1.html` … `card16.html` to `output/light/thread-N-light.png` and `output/dark/thread-N-dark.png`. The demo GIFs are recorded from `gifs/gifN.html` by `record.js`, with frame sequences in `frames/N/`. Screenshots of the app that went with the thread are under [App screenshots](#app-screenshots).

| Post | What it is | Source | Files |
|---|---|---|---|
| 1 | Launch post: "Now officially live." Every agent gets its own computer. | [`cards/card1.html`](cards/card1.html) | [`output/light/thread-1-light.png`](output/light/thread-1-light.png)<br>[`output/dark/thread-1-dark.png`](output/dark/thread-1-dark.png) |
| 2 | "Deploy Claude Code & Codex" on a Memoh cloud computer through ACP. The card is a still of the demo animation. | [`cards/card2.html`](cards/card2.html)<br>[`gifs/gif2.html`](gifs/gif2.html) | [`output/light/thread-2-light.png`](output/light/thread-2-light.png)<br>[`output/dark/thread-2-dark.png`](output/dark/thread-2-dark.png)<br>[`output/light/thread-2-demo-light.gif`](output/light/thread-2-demo-light.gif)<br>[`output/dark/thread-2-demo-dark.gif`](output/dark/thread-2-demo-dark.gif) |
| 3 | "Bring your own agent." Claude Code or Codex through ACP, on your own subscription or on models from Memoh. | [`cards/card3.html`](cards/card3.html) | [`output/light/thread-3-light.png`](output/light/thread-3-light.png)<br>[`output/dark/thread-3-dark.png`](output/dark/thread-3-dark.png) |
| 3, animated | "What can a cloud agent actually do? Watch it work." A visible desktop and a headed browser. Animation only. | [`gifs/gif3.html`](gifs/gif3.html) | [`output/light/thread-3-demo-light.gif`](output/light/thread-3-demo-light.gif)<br>[`output/dark/thread-3-demo-dark.gif`](output/dark/thread-3-demo-dark.gif) |
| 4 | "Agents that never sleep." The same agent on Telegram, Discord, WeChat and the web. The card is a still of the demo animation. | [`cards/card4.html`](cards/card4.html)<br>[`gifs/gif4.html`](gifs/gif4.html) | [`output/light/thread-4-light.png`](output/light/thread-4-light.png)<br>[`output/dark/thread-4-dark.png`](output/dark/thread-4-dark.png)<br>[`output/light/thread-4-demo-light.gif`](output/light/thread-4-demo-light.gif)<br>[`output/dark/thread-4-demo-dark.gif`](output/dark/thread-4-demo-dark.gif) |
| 5 | Pricing: Memoh Cloud from $5/mo, with an 8-core CPU, 16 GB RAM and 40 GB of storage. | [`cards/card5.html`](cards/card5.html)<br>[`gifs/gif5.html`](gifs/gif5.html) | [`output/light/thread-5-light.png`](output/light/thread-5-light.png)<br>[`output/dark/thread-5-dark.png`](output/dark/thread-5-dark.png)<br>[`output/light/thread-5-demo-light.gif`](output/light/thread-5-demo-light.gif) |
| 6 | "Why is it this cheap? No tricks." Own data centers, automated operations, efficient server reuse. | [`cards/card6.html`](cards/card6.html) | [`output/light/thread-6-light.png`](output/light/thread-6-light.png)<br>[`output/dark/thread-6-dark.png`](output/dark/thread-6-dark.png) |
| 7 | "Need more power? Two bigger machines." Pro ($60/mo) and Premium ($150/mo) side by side. | [`cards/card7.html`](cards/card7.html) | [`output/light/thread-7-light.png`](output/light/thread-7-light.png)<br>[`output/dark/thread-7-dark.png`](output/dark/thread-7-dark.png) |
| 8 | "Join the waitlist." Early access: log in to join. | [`cards/card8.html`](cards/card8.html) | [`output/light/thread-8-light.png`](output/light/thread-8-light.png) |

### Announcements

`render.js` also covers cards 9 to 16 (as `thread-9` … `thread-16`); the PNGs here are named by topic.

| Asset | What it is | Source | Files |
|---|---|---|---|
| Telegram 1,000 | Our Telegram community reached 1,000 members. | [`cards/card9.html`](cards/card9.html) | [`output/light/tg-1000-light.png`](output/light/tg-1000-light.png) |
| Maintenance notice | Service notice: daily maintenance from 04:00 to 04:30 GMT+8. | [`cards/card10.html`](cards/card10.html) | [`output/light/maintenance-light.png`](output/light/maintenance-light.png) |
| Premium subscribers | "We have Premium subscribers." A thank-you to the first subscribers. | [`cards/card11.html`](cards/card11.html) | [`output/light/premium-light.png`](output/light/premium-light.png) |
| Twitter 1,000 | "One thousand of you." 1,000 followers on X, as a counter. | [`cards/card12.html`](cards/card12.html) | [`output/light/twitter-1000-light.png`](output/light/twitter-1000-light.png) |
| Access reopens | "Now boarding the waitlist." Boarding-pass style. `export/access-pass-card/` is a standalone copy with its own render; `onboard.zip` packs its HTML and logos. | [`cards/card13.html`](cards/card13.html)<br>[`export/access-pass-card/`](export/access-pass-card/) | [`output/light/reopen-light.png`](output/light/reopen-light.png) |
| Check your email | "check the email plz": the mascot with an envelope. | [`cards/card14.html`](cards/card14.html) | [`output/light/check-email-light.png`](output/light/check-email-light.png) |
| Pro giveaway | "Share your Memoh story. We'd give you Pro." Quote the post to enter; entries closed Oct 14. `giveaway-light-v1.png` is the earlier version. | [`cards/card15.html`](cards/card15.html) | [`output/light/giveaway-light.png`](output/light/giveaway-light.png)<br>[`output/light/giveaway-light-v1.png`](output/light/giveaway-light-v1.png)<br>[`copy/pro-giveaway-tweet.md`](copy/pro-giveaway-tweet.md) |
| Q&A board | Whiteboard Q&A: "What is a Bot? How many can I create?" Blank whiteboard and blackboard versions for new questions. | [`cards/card16.html`](cards/card16.html) | [`output/light/qa-bot-light.png`](output/light/qa-bot-light.png)<br>[`output/light/qa-blank-light.png`](output/light/qa-blank-light.png)<br>[`output/light/qa-blank-blackboard-light.png`](output/light/qa-blank-blackboard-light.png)<br>[`copy/qa-bot-tweet.md`](copy/qa-bot-tweet.md) |

### Product Q&A

The cards share `cards/qa.css` and are rendered by `render-cards.js`. Answers are condensed from the Memoh Help Center. Thread copy for cards 0 to 7: [`copy/product-qa-thread.md`](copy/product-qa-thread.md).

| Card | Question → answer | Source | Files |
|---|---|---|---|
| 0 | Cover: "New to Memoh? Start here. Seven questions, answered." | [`cards/qa-0-cover.html`](cards/qa-0-cover.html) | [`output/light/qa-0-cover-light.png`](output/light/qa-0-cover-light.png)<br>[`output/dark/qa-0-cover-dark.png`](output/dark/qa-0-cover-dark.png) |
| 1 | How is this different from renting a VPS? → It comes with an agent inside. | [`cards/qa-1-vps.html`](cards/qa-1-vps.html) | [`output/light/qa-1-vps-light.png`](output/light/qa-1-vps-light.png)<br>[`output/dark/qa-1-vps-dark.png`](output/dark/qa-1-vps-dark.png) |
| 2 | Does my agent stop when I close my laptop? → No. It runs in the cloud. | [`cards/qa-2-always-on.html`](cards/qa-2-always-on.html) | [`output/light/qa-2-always-on-light.png`](output/light/qa-2-always-on-light.png)<br>[`output/dark/qa-2-always-on-dark.png`](output/dark/qa-2-always-on-dark.png) |
| 3 | Where can I talk to my agent? → Wherever you already chat. | [`cards/qa-3-channels.html`](cards/qa-3-channels.html) | [`output/light/qa-3-channels-light.png`](output/light/qa-3-channels-light.png)<br>[`output/dark/qa-3-channels-dark.png`](output/dark/qa-3-channels-dark.png) |
| 4 | Can I use my own Claude Code or Codex? → Yes. Bring your own agent. | [`cards/qa-4-byo-agent.html`](cards/qa-4-byo-agent.html) | [`output/light/qa-4-byo-agent-light.png`](output/light/qa-4-byo-agent-light.png)<br>[`output/dark/qa-4-byo-agent-dark.png`](output/dark/qa-4-byo-agent-dark.png) |
| 5 | Will my files survive updates and rebuilds? → Yes, if they're in /data. | [`cards/qa-5-data.html`](cards/qa-5-data.html) | [`output/light/qa-5-data-light.png`](output/light/qa-5-data-light.png)<br>[`output/dark/qa-5-data-dark.png`](output/dark/qa-5-data-dark.png) |
| 6 | What happens when I run out of credits? → Nothing is lost. | [`cards/qa-6-credits.html`](cards/qa-6-credits.html) | [`output/light/qa-6-credits-light.png`](output/light/qa-6-credits-light.png)<br>[`output/dark/qa-6-credits-dark.png`](output/dark/qa-6-credits-dark.png) |
| 7 | Can one Bot see another Bot's files? → No. Every Bot is walled off. | [`cards/qa-7-isolation.html`](cards/qa-7-isolation.html) | [`output/light/qa-7-isolation-light.png`](output/light/qa-7-isolation-light.png)<br>[`output/dark/qa-7-isolation-dark.png`](output/dark/qa-7-isolation-dark.png) |
| 8 | What's inside an agent's cloud computer? → A whole computer, its own. | [`cards/qa-8-inside.html`](cards/qa-8-inside.html) | [`output/light/qa-8-inside-light.png`](output/light/qa-8-inside-light.png) |
| 9 | How do I watch or take over the agent's desktop? → Watch it work. Take over anytime. | [`cards/qa-9-take-over.html`](cards/qa-9-take-over.html) | [`output/light/qa-9-take-over-light.png`](output/light/qa-9-take-over-light.png) |
| 10 | How do I install packages and apps for my agent? → Open the Supermarket. | [`cards/qa-10-supermarket.html`](cards/qa-10-supermarket.html) | [`output/light/qa-10-supermarket-light.png`](output/light/qa-10-supermarket-light.png) |
| 11 | Where are my files stored? → In each Bot's own workspace. | [`cards/qa-11-files.html`](cards/qa-11-files.html) | [`output/light/qa-11-files-light.png`](output/light/qa-11-files-light.png) |
| 12 | What does the persistent disk size refer to? → Just /data, not the rootfs. | [`cards/qa-12-disk-size.html`](cards/qa-12-disk-size.html) | [`output/light/qa-12-disk-size-light.png`](output/light/qa-12-disk-size-light.png) |
| 13 | Can I use the rootfs as persistent storage? → No. The rootfs is disposable. | [`cards/qa-13-rootfs.html`](cards/qa-13-rootfs.html) | [`output/light/qa-13-rootfs-light.png`](output/light/qa-13-rootfs-light.png) |

### Posters

| Poster | What it is | Source | Files |
|---|---|---|---|
| Programmers' Day | October 24: "To everyone who builds." 1024 on key caps. | [`cards/day-1024.html`](cards/day-1024.html) | [`output/light/day-1024-light.png`](output/light/day-1024-light.png) |
| Release notes | "UPDATE": Grok Build as a first-party agent, copy and paste on the cloud desktop, cleaner task sessions, more cache hits. | [`cards/release.html`](cards/release.html) | [`output/light/release-light.png`](output/light/release-light.png)<br>[`copy/release-tweet.md`](copy/release-tweet.md) |
| Feedback gift | "Now tell us what's broken. You can get:" one extra month for September subscribers, and a month of Go for up to 50 useful critiques. | [`cards/gift-v2.html`](cards/gift-v2.html) | [`output/light/gift-v2-light.png`](output/light/gift-v2-light.png)<br>[`output/dark/gift-v2-dark.png`](output/dark/gift-v2-dark.png)<br>[`copy/feedback-gift-tweet.md`](copy/feedback-gift-tweet.md) |
| Feedback gift, first version | The first English and Chinese versions of the same post ("Thank you. Now tell us what's broken." / 谢谢你们，也请批评我们。). Replaced by gift-v2. | [`cards/gift-en.html`](cards/gift-en.html)<br>[`cards/gift-zh.html`](cards/gift-zh.html) | [`output/light/gift-en-light.png`](output/light/gift-en-light.png)<br>[`output/dark/gift-en-dark.png`](output/dark/gift-en-dark.png)<br>[`output/light/gift-zh-light.png`](output/light/gift-zh-light.png)<br>[`output/dark/gift-zh-dark.png`](output/dark/gift-zh-dark.png) |
| 1,000 followers on X | "@memoh_ai just passed 1,000 followers on X." Rosette badge. | [`cards/x-1000.html`](cards/x-1000.html) | [`output/light/x-1000-light.png`](output/light/x-1000-light.png)<br>[`output/dark/x-1000-dark.png`](output/dark/x-1000-dark.png) |
| BYOK forecast | "Locked into one model? Forecast: scattered nerfs." A model's week as a weather forecast, next to a rack of API keys (OpenAI, Anthropic, Google, DeepSeek). | [`cards/byok-forecast.html`](cards/byok-forecast.html) | [`output/light/byok-forecast-light.png`](output/light/byok-forecast-light.png)<br>[`copy/byok-tweet.md`](copy/byok-tweet.md) |
| Gateway mode | "Lost your chat history and memory in gateway mode? Let Memoh handle it." Before and after. | [`cards/gateway-history.html`](cards/gateway-history.html) | [`output/light/gateway-history-light.png`](output/light/gateway-history-light.png) |
| Outbound proxy | "Your agent. Your exit IP." A per-Bot outbound proxy, set in Workspace settings. The 10 s explainer is under [Animations and videos](#animations-and-videos). | [`cards/proxy.html`](cards/proxy.html) | [`output/light/proxy-light.png`](output/light/proxy-light.png)<br>[`copy/egress-proxy-tweet.md`](copy/egress-proxy-tweet.md) |
| Aqua Splash | "Pantone picked Aqua Splash for 2027. Memoh took a dip." A paint chip and the aqua mascot. | [`cards/aqua-splash-post.html`](cards/aqua-splash-post.html) | [`output/light/aqua-splash-post-light.png`](output/light/aqua-splash-post-light.png) |
| GTA VI homage | Cover-art collage: six scenes around a MEMOH-over-AI logo. 16:9 at 3200×1800 and 4:5 at 2160×2700. | [`cards/gta-poster.html`](cards/gta-poster.html)<br>[`cards/gta-poster-4x5.html`](cards/gta-poster-4x5.html) | [`output/poster/gta-poster.png`](output/poster/gta-poster.png)<br>[`output/poster/gta-poster-4x5.png`](output/poster/gta-poster-4x5.png) |

### Memes

| Meme | What it is | Source | Files |
|---|---|---|---|
| Band | A band photo with every head swapped for the mascot. | — | [`output/meme/band-memoh.png`](output/meme/band-memoh.png) |
| Say it again for $5 | Head swap with a "say it again for only $5!" caption. | — | [`output/meme/billie-memoh.png`](output/meme/billie-memoh.png) |
| Once again asking | The mascot on the "once again asking" meme. | [`meme/once-again.html`](meme/once-again.html) | [`output/meme/once-again-asking.png`](output/meme/once-again-asking.png) |
| Gym bro | Video: the mascot head tracked onto the "remember your gym bro" sword clip. | — | [`output/meme/gym-bro-memoh.mp4`](output/meme/gym-bro-memoh.mp4) |
| SSS tier list | A subscription tier list with a new SSS row: Memoh at $5. | — | [`output/meme/tier-list-sss-memoh.png`](output/meme/tier-list-sss-memoh.png) |
| MCP bell curve | The Model Context Protocol bell-curve meme with Grok Bot swapped for Memoh: both ends read "Im just use Memoh". The logo-only version swaps only the icon. 1080×1080. | — | [`output/meme/bell-curve-memoh.png`](output/meme/bell-curve-memoh.png)<br>[`output/meme/bell-curve-memoh-logo-only.png`](output/meme/bell-curve-memoh-logo-only.png) |

### Animations and videos

All are 1920×1080 at 60 fps, without sound. The launch demo GIFs are listed under [Launch thread](#launch-thread).

| Video | What it is | Source | Files |
|---|---|---|---|
| Memoh Pay is back | 3 s: a card tap, a tick, then the receipt. "Memoh Pay, powered by Stripe." | [`video/pay-back/`](video/pay-back/): `memoh-pay-back.html` (self-contained), `src/` (template and `build.py`) | [`output/video/memoh-pay-back.mp4`](output/video/memoh-pay-back.mp4)<br>[`output/video/memoh-pay-back.png`](output/video/memoh-pay-back.png) (last frame) |
| Outbound proxy explainer | 10 s: what the per-Bot outbound proxy does. | [`video/proxy-explainer/`](video/proxy-explainer/): `memoh-proxy-explainer.html` (self-contained), `src/` | [`output/video/memoh-proxy-explainer.mp4`](output/video/memoh-proxy-explainer.mp4)<br>[`output/video/memoh-proxy-explainer-final.png`](output/video/memoh-proxy-explainer-final.png) (last frame) |
| Real workflows film | 6:20 film for the "real Memoh workflows" script: a flight-price monitor, a news-trading bot, a Feishu doc edit and an arrival card, then why the presenter moved from Grok Bot to Memoh (BYOK and pricing). A mock Memoh app in the light theme plus hand-drawn explainers. | [`video/real-workflows/`](video/real-workflows/): HyperFrames project, [`VO-cue-sheet.md`](video/real-workflows/VO-cue-sheet.md), [`subtitles/`](video/real-workflows/subtitles/) (ZH/EN `.ass`, `.srt`, `make_subs.py`) | [`output/video/memoh-real-workflows-1080p60.mp4`](output/video/memoh-real-workflows-1080p60.mp4) (clean)<br>[`output/video/memoh-real-workflows-1080p60-zh-en-subs.mp4`](output/video/memoh-real-workflows-1080p60-zh-en-subs.mp4) (Chinese and English subtitles burned in, Smiley Sans / 得意黑) |

### App screenshots

| Set | What it is | Source | Files |
|---|---|---|---|
| Launch thread screenshots | The Memoh app in the dark theme: chat, desktop, agents, channels, schedule, container, overview, and the Pro and Premium plans. | [`shots.js`](shots.js) | [`output/real/`](output/real/) `thread1-chat.png` … `thread7b-premium.png` |
| Page inventory | Screenshots of app pages taken while choosing the shots above. | [`probe.js`](probe.js), [`probe2.js`](probe2.js) | [`output/real/probe/`](output/real/probe/) |

### Deprecated

| Asset | What it is | Source | Files |
|---|---|---|---|
| First-generation launch cards | The first version of the launch thread. It uses SF Pro and Apple emoji, so don't publish it. | [`cards-v1/`](cards-v1/), [`render-v1.js`](render-v1.js) | [`output/v1/`](output/v1/) `thread-1-v1.png` … `thread-7-v1.png` |

## Folders

- `cards/`: card sources plus shared CSS: `brand.css` (design tokens), `qa.css` (Product Q&A), `gift.css` (feedback gift)
- `icon/`, `meme/`: sources for the app icons and the once-again meme
- `gifs/`, `frames/`: animated launch cards and their frame sequences
- `video/`: animations and videos (self-contained HTML with build scripts, and the HyperFrames project for the film)
- `assets/`: mascot PNGs. `home.html` and `site.css` are a saved copy of the memoh.ai page shell and its CSS, kept for reference.
- `output/light/`, `output/dark/`: card renders, ready to post
- `output/icon/`, `output/meme/`, `output/poster/`, `output/video/`: icons, memes, art posters and videos
- `output/real/`: app screenshots. `output/v1/`: deprecated renders.
- `copy/`: post copy, alt text and notes
- `export/access-pass-card/`: standalone copy of the "Access reopens" card
- `diag.js`, `diag2.js` and the `.txt` files at the root are debugging leftovers from the first build.

## Render

```bash
npm i
node render.js                        # card1..16
node render-cards.js                  # Product Q&A + named one-off cards, light
THEME=dark node render-cards.js       # dark versions
node render-cards.js qa-9-take-over   # just the cards you list
node record.js                        # launch demo GIFs
```

The GTA posters aren't in `render-cards.js`: open them at 1600×900 (16:9) or 1080×1350 (4:5) and screenshot at 2×.

Animations: `python3 video/pay-back/src/build.py` and `python3 video/proxy-explainer/src/build.py` rebuild the self-contained HTML (needs fontTools and Pillow, with SpaceGrotesk.ttf and JetBrainsMono.ttf in `~/.fonts` or `FONTS_DIR`). Each page has `window.seek(ms)`; the MP4s were captured frame by frame at 60 fps.

Real workflows film ([HyperFrames](https://github.com/heygen-com/hyperframes) 0.10.40; Inter and JetBrains Mono must be installed, Smiley Sans ships in the project):

```bash
cd video/real-workflows
npx --yes hyperframes@0.10.40 preview                                         # live preview
npx --yes hyperframes@0.10.40 render -c compositions/s01-hook.html --fps 60   # one scene; render all 12, join them in index.html order
python3 subtitles/make_subs.py                                                # rebuild the ZH/EN .ass and .srt
ffmpeg -i film.mp4 -vf "ass=subtitles/memoh-real-workflows.zh-en.ass:fontsdir=assets/fonts" film-subs.mp4
```
