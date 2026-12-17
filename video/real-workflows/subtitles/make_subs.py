# Bilingual subtitles for output/video/memoh-real-workflows-1080p60.mp4 (ZH line on top, EN line below, font 得意黑 / Smiley Sans).
# Each VO line keeps the time window from VO-cue-sheet.md; its chunks share that window in proportion to the English length.
# Run: python3 make_subs.py  ->  memoh-real-workflows.zh-en.ass, .en.srt, .zh.srt, cues.json
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 60

# (section start in the film, [(line start, line end, [(EN chunk, ZH chunk), ...]), ...])  times are seconds from the section start
SECTIONS = [
  (0, [  # 01 hook
    (0.6, 7.7, [("A lot of people ask what actually separates", "很多人问我 Memoh 这种 Agent 云电脑"),
                ("an agent cloud computer like Memoh from a regular chatbot.", "跟普通聊天机器人到底有什么区别？")]),
    (8.05, 15.85, [("Instead of talking theory,", "今天不讲概念"),
                   ("I’m going to break down the real workflows", "直接把我真实在跑的几个 Case 拆给你们看"),
                   ("I’ve been running for the past few weeks—", "都是我过去几周一直在用的")]),
    (16.2, 22.9, [("and I’ll show you the exact prompts I sent to Memoh", "顺便把我发给 Memoh 的原版提示词也贴出来"),
                  ("so you can copy them directly.", "你们可以直接抄作业")]),
    (23.25, 29.55, [("I actually tried building all of these on Grok Bot first", "其实这些场景 我之前全都在 Grok Bot 上折腾过"),
                    ("before switching over to Memoh.", "最后还是彻底切回了 Memoh")]),
    (29.9, 35.4, [("At the end of the video,", "视频最后"),
                  ("I’ll break down why I made the switch.", "我会算一笔账 聊聊为什么放弃 Grok Bot")]),
  ]),
  (38, [  # 02 case 1: flight monitor
    (0.6, 5.7, [("First up is my flight monitor bot,", "第一个是机票监控 Bot"),
                ("which has been running for weeks.", "我已经跑了好几周")]),
    (6.05, 13.15, [("For price tracking, reliable scheduling is everything—", "做价格监控 最核心的就是定时日程（Schedule）"),
                   ("you don’t want to manually prompt an AI every single day.", "你总不能每天手动去问 AI “今天降价了没”")]),
    (13.5, 15.9, [("Look at the prompt I sent:", "大家看我发给 Memoh 的提示词")]),
    (16.8, 26.2, [("I told Memoh to set a recurring schedule", "我直接让它定好定时任务"),
                  ("for 9 AM and 9 PM,", "每天早晚 9 点各跑一次"),
                  ("log the prices locally,", "把价格记在本地"),
                  ("and compare them against previous days.", "再和前几天的记录做比对")]),
    (26.55, 30.85, [("Once you send that,", "发完之后"),
                    ("Memoh sets up the cron schedule automatically.", "Memoh 会自己把定时调度配好")]),
    (31.2, 39.0, [("On cue, it wakes up, checks the routes,", "到点它就自动唤醒 去查航线"),
                  ("compares against the saved history,", "对比之前存下的记录"),
                  ("and pings me if there’s a drop.", "一旦降价就推送给我")]),
    (39.35, 44.05, [("Because everything lives in one persistent VM,", "因为所有文件和记忆都在同一台云电脑里"),
                    ("it never forgets yesterday’s baseline.", "它不会第二天就忘了昨天的价格")]),
  ]),
  (83, [  # 03 case 2: news trading bot
    (0.6, 5.3, [("The second case is a bit more hardcore:", "第二个 Case 硬核一点"),
                ("a news trading bot.", "是我搭的一个新闻交易 Bot")]),
    (5.65, 12.65, [("It hooks into a live news feed API,", "它接了实时新闻源的 API"),
                   ("scores breaking headlines in real time,", "突发新闻一来就实时打分"),
                   ("and sends trade signals.", "并给出交易信号")]),
    (13.0, 15.4, [("The biggest risk here is downtime.", "跑这种 Bot 最怕的就是断线")]),
    (15.75, 21.25, [("Run this on your Mac,", "如果在自己的 Mac 上跑"),
                    ("and it dies the moment you close the lid.", "电脑一合盖就挂了")]),
    (21.6, 28.3, [("Try it in a standard chat UI,", "换成普通的聊天界面"),
                  ("and it can’t stay online polling an API around the clock.", "它根本没法 24 小时常驻后台监听 API")]),
    (28.65, 31.85, [("With Memoh, you get an always-on cloud computer—", "而 Memoh 给你的是一台 24 小时保活的云电脑")]),
    (32.0, 40.2, [("even while my laptop is off and I’m asleep,", "哪怕我关机睡觉了"),
                  ("it’s still watching the feed", "它依然在云端盯着消息源"),
                  ("and pushing alerts the second something moves.", "一有异动就立刻推到我手机上")]),
    (41.4, 45.7, [("This also highlights one of my favorite features:", "这里还要重点夸一下我最喜欢的功能"),
                  ("Memoh’s File System.", "Memoh 的文件系统（File System）")]),
    (46.05, 49.95, [("I actually started building this trading bot", "其实这个交易 Bot"),
                    ("on another agent.", "我最早是在别的 Agent 上写的")]),
    (50.3, 59.3, [("When I moved over,", "切过来的时候"),
                  ("I simply imported all the existing automation scripts", "我直接把原来的自动化脚本"),
                  ("along with my previous conversation memories", "连同之前积累下来的对话记忆"),
                  ("straight into Memoh’s file system.", "一股脑全导入了 Memoh 的文件系统")]),
    (59.65, 65.15, [("Memoh read them and picked up right where I left off—", "Memoh 读完就无缝接手了"),
                    ("zero starting from scratch.", "完全不用从零开始重新调教")]),
    (70.4, 78.2, [("Going forward, I can also have it log", "而且以后我还可以让它"),
                  ("every historical trading signal", "把每一条交易信号"),
                  ("directly into the file system for easy review.", "自动存进文件系统 方便随时复盘")]),
    (78.55, 85.25, [("And we really encourage you", "我们也非常鼓励大家"),
                    ("to import your existing memories from other agents", "把你在其他平台积累的 Agent Memory"),
                    ("into Memoh’s file system", "直接导入 Memoh 的文件系统")]),
    (85.4, 89.7, [("so all your past context stays portable and ready to use.", "让你的历史资产真正留存下来 随时能用")]),
  ]),
  (173.5, [  # 04 case 3: docs and forms
    (0.6, 6.9, [("The third workflow is my favorite for day-to-day work,", "第三个是我日常办公用得最爽的场景"),
                ("and it’s all about hands-on operability.", "核心就四个字：可操作性")]),
    (7.25, 12.35, [("Normally, getting an AI to edit a Feishu or Lark doc", "以前想让 AI 帮你改一篇飞书文档"),
                   ("is a headache—", "有多麻烦？")]),
    (12.7, 19.0, [("you have to register an app, wrestle with CLIs,", "你得去开发者后台建应用 配飞书 CLI"),
                  ("configure OAuth scopes, and debug API permissions.", "搞权限审批 调接口 光配置就能折腾半小时")]),
    (19.35, 22.05, [("With Memoh, I skip the CLI completely.", "现在用 Memoh 我直接绕开飞书 CLI")]),
    (22.4, 27.5, [("I just drop the doc link and my instructions", "把文档链接和修改要求"),
                  ("straight into the chat.", "一股脑丢进对话框")]),
    (27.85, 37.25, [("Because Memoh lives inside a full cloud computer,", "因为 Memoh 运行在完整的云电脑环境里"),
                    ("it opens the page, navigates to the right section,", "它可以直接打开页面 定位到对应章节"),
                    ("makes the edits, and saves it.", "动手把内容改完 再保存")]),
    (39.9, 45.8, [("And here’s a bonus side case I love:", "顺带再分享一个我超爱用的 Side Case"),
                  ("auto-filling digital arrival cards before a trip.", "出国前自动填写电子入境卡")]),
    (46.15, 52.45, [("Typing out your passport number, flight details,", "每次出国都要反复抄护照号、航班号"),
                    ("and hotel address every time you fly is tedious.", "还有酒店地址 特别烦")]),
    (52.8, 61.4, [("Since I already keep my personal info stored locally", "因为我提前把这些个人信息"),
                  ("inside my Memoh VM,", "存在了自己的云电脑本地"),
                  ("I just drop the arrival card link in the chat—", "需要时直接把入境卡链接丢给它")]),
    (61.75, 69.55, [("Memoh opens the page, fills out every field automatically,", "它就能自动打开网页 逐项填完"),
                    ("and sends me a screenshot to double-check", "最后截图发给我核对"),
                    ("before hitting submit.", "确认无误再提交")]),
    (71.9, 78.2, [("Now, you might be wondering about privacy—", "这里大家最关心的肯定是隐私安全"),
                  ("and that’s the whole point of a dedicated cloud computer.", "而这正是专属云电脑的意义")]),
    (78.55, 81.65, [("Every account gets its own isolated virtual machine.", "每个账号都有一台完全隔离的专属云电脑")]),
    (82.0, 89.1, [("Your sensitive info stays", "你的护照、行程这类敏感信息"),
                  ("inside your private environment", "只留在你自己的私有环境里"),
                  ("instead of being handed over", "不用反复上传给"),
                  ("to random third-party form fillers.", "各种来路不明的第三方填表工具")]),
    (89.45, 92.55, [("You get full automation", "既能享受全自动填表"),
                    ("without compromising your privacy.", "又能把隐私牢牢攥在自己手里")]),
  ]),
  (267.5, [  # 05 why I switched
    (0.6, 7.3, [("Now, back to what I mentioned at the beginning:", "聊完这些案例 回到开头的问题"),
                ("I tried building all of these on Grok Bot.", "这几个场景我之前全在 Grok Bot 上试过")]),
    (7.65, 13.55, [("Why did I switch to Memoh?", "为什么最后全切到了 Memoh？"),
                   ("It comes down to two things: BYOK and pricing.", "核心原因就两个：BYOK 和价格")]),
    (13.9, 16.9, [("First, BYOK—Bring Your Own Key.", "第一是 BYOK（自带 API Key）")]),
    (17.25, 19.65, [("Different tasks call for different models.", "不同任务需要的模型完全不一样")]),
    (20.0, 24.3, [("For writing backend scripts or complex logic,", "写后台脚本、改复杂逻辑"),
                  ("I might want Claude;", "我可能想用 Claude")]),
    (24.5, 30.4, [("for writing, I prefer Gemini—", "写作我更喜欢用 Gemini"),
                  ("in fact, this very video script was written with Gemini;", "这期视频的稿件就是用 Gemini 写的")]),
    (30.6, 36.9, [("and for high-frequency polling", "而高频的定时任务"),
                  ("like flight checks or news filtering,", "比如机票监控、新闻初筛"),
                  ("a lightweight model is plenty.", "用轻量模型就完全够了")]),
    (37.25, 43.95, [("Memoh lets you plug in your own API keys", "Memoh 支持 BYOK 你可以直接填自己的 Key"),
                    ("and switch models freely per task—", "按任务自由切换模型"),
                    ("no vendor lock-in.", "不会被单一厂商锁死")]),
    (45.4, 46.9, [("Second, the cost.", "第二就是价格")]),
    (47.25, 50.75, [("If you only chat occasionally, you might not notice.", "如果你只是偶尔聊两句 可能感觉不出来")]),
    (51.1, 57.8, [("But the moment you run 24/7 always-on bots", "但一旦你开始跑 24 小时保活的 Bot"),
                  ("and recurring schedules,", "和每天定时触发的任务"),
                  ("Grok Bot gets expensive fast.", "Grok Bot 的成本会涨得很快")]),
    (58.15, 64.45, [("Pairing Memoh’s cloud computer with your own API keys", "Memoh 的云电脑加上你自己的 API Key"),
                    ("makes long-term automation dramatically more affordable.", "长期跑自动化任务 性价比高出一大截")]),
  ]),
  (334, [  # 06 closing
    (0.6, 13.9, [("If you want an AI that doesn’t just chat,", "如果你想让 AI 不只是陪你聊天"),
                 ("but actually runs schedules, monitors APIs 24/7,", "而是真正帮你盯日程 24 小时跑 API"),
                 ("manages your files, edits your docs,", "管理文件 直接动手改文档"),
                 ("and even fills out forms for you,", "甚至帮你填表单"),
                 ("give Memoh a try.", "强烈建议试试 Memoh")]),
    (14.25, 24.05, [("At Memoh, we want to keep you out of", "在 Memoh 我们希望你"),
                    ("complex settings and UI menus—", "尽量不用碰繁琐的设置和菜单"),
                    ("a single prompt should be all it takes", "一句提示词（Prompt）"),
                    ("to get everything done.", "就能把事情办完")]),
    (24.4, 33.4, [("We’ve also included plenty of ready-to-use", "我们的官方文档里也整理了"),
                  ("prompt examples in our docs,", "不少现成的提示词实例"),
                  ("along with all the templates from today’s video", "今天演示的所有模板"),
                  ("in the description.", "也都放在了简介里")]),
    (33.75, 42.35, [("Go give it a try,", "快去试试吧！"),
                    ("let me know what you’re building in the comments,", "欢迎在评论区聊聊你在做什么"),
                    ("and I’ll see you in the next one.", "我们下期见")]),
  ]),
]

def build_cues():
    lines = []
    for base, rows in SECTIONS:
        for a, b, chunks in rows:
            lines.append((base + a, base + b, chunks))
    cues = []
    for i, (a, b, chunks) in enumerate(lines):
        w = [max(len(en), 14) for en, _ in chunks]
        t = a
        for k, (en, zh) in enumerate(chunks):
            d = (b - a) * w[k] / sum(w)
            cues.append([round(t * FPS) / FPS, round((t + d) * FPS) / FPS, en, zh])
            t += d
        # let the last chunk of a line linger: close short gaps, give long gaps up to 0.4 s more reading time
        nxt = lines[i + 1][0] if i + 1 < len(lines) else None
        if nxt is not None:
            gap = nxt - b
            end = nxt - 2 / FPS if gap < 0.6 else b + min(0.4, gap - 0.3)
        else:
            end = b + 0.4
        cues[-1][1] = round(end * FPS) / FPS
    return cues

def ts_ass(t):
    cs = int(round(t * 100)); h, cs = divmod(cs, 360000); m, cs = divmod(cs, 6000); s, cs = divmod(cs, 100)
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"

def ts_srt(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

ASS_HEAD = """[Script Info]
Title: Memoh real workflows · ZH/EN subtitles
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: ZH,Smiley Sans,{zh_size},&H001F1517,&H001F1517,&H00FFFFFF,&H00FFFFFF,0,0,0,0,100,100,0,0,1,{zh_bord},0,2,80,80,{margin_v},1
Style: EN,Smiley Sans,{en_size},&H00473A3D,&H00473A3D,&H00FFFFFF,&H00FFFFFF,0,0,0,0,100,100,0.6,0,1,{en_bord},0,2,80,80,{margin_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
STYLE = dict(zh_size=54, en_size=40, zh_bord=5, en_bord=4.5, margin_v=30)

def dialogue(a, b, en, zh):
    return f"Dialogue: 0,{ts_ass(a)},{ts_ass(b)},ZH,,0,0,0,,{{\\blur3}}{zh}\\N{{\\rEN\\blur3}}{en}"

def write_ass(path, cues, shift=0.0, clip=None):
    out = [ASS_HEAD.format(**STYLE)]
    for a, b, en, zh in cues:
        a2, b2 = a - shift, b - shift
        if clip is not None:
            if b2 <= 0 or a2 >= clip: continue
            a2, b2 = max(0.0, a2), min(clip, b2)
        out.append(dialogue(a2, b2, en, zh))
    open(path, 'w', encoding='utf-8').write('\n'.join(out) + '\n')

if __name__ == '__main__':
    cues = build_cues()
    write_ass(os.path.join(HERE, 'memoh-real-workflows.zh-en.ass'), cues)
    for lang, idx in (('en', 2), ('zh', 3)):
        srt = []
        for n, c in enumerate(cues, 1):
            srt += [str(n), f"{ts_srt(c[0])} --> {ts_srt(c[1])}", c[idx], '']
        open(os.path.join(HERE, f'memoh-real-workflows.{lang}.srt'), 'w', encoding='utf-8').write('\n'.join(srt))
    if '--json' in os.sys.argv:  # cue boxes for layout checks only
        json.dump({'style': STYLE, 'cues': cues}, open(os.path.join(HERE, 'cues.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(len(cues), 'cues, last ends at', cues[-1][1])
