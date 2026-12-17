/* Memoh cases film: shared builders and animation helpers.
   Every scene builds its DOM once, then places tweens at absolute seconds on one paused GSAP timeline,
   so any frame is a pure function of timeline time (HyperFrames seeks frame by frame). */
(function () {
  const K = (window.K = {});
  const NS = 'http://www.w3.org/2000/svg';
  K.C = { ink: '#1d1b24', violet: '#7c3aed', violet2: '#6d28d9', soft: '#ede7fb', dim: '#6b6880', paper: '#f8f5ee' };

  // ---------- boot ----------
  K.ready = (fn) => {
    const faces = ['400 40px "Smiley Sans"', '400 14px Inter', '500 14px Inter', '600 14px Inter', '700 14px Inter',
      '400 12px "JetBrains Mono"', '700 12px "JetBrains Mono"'];
    return Promise.all(faces.map((f) => document.fonts.load(f).catch(() => null)))
      .then(() => document.fonts.ready)
      .then(() => K.withLayout(fn));
  };
  // Scenes that start later are mounted inside hosts the runtime keeps at display:none, where every
  // measurement reads 0. Show those ancestors while the scene builds, then put their styles back.
  K.withLayout = (fn) => {
    const forced = [];
    document.querySelectorAll('.stage').forEach((el) => {
      for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
        if (getComputedStyle(n).display === 'none') { forced.push([n, n.getAttribute('style')]); n.style.setProperty('display', 'block', 'important'); }
      }
    });
    try { return fn(); } finally {
      for (const [n, s] of forced.reverse()) { if (s === null) n.removeAttribute('style'); else n.setAttribute('style', s); }
    }
  };
  K.html = (s) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };
  K.q = (root, sel) => root.querySelector(sel);
  K.qa = (root, sel) => [...root.querySelectorAll(sel)];

  // ---------- glyphs ----------
  K.icon = (name, size = 16, sw = 1.75, cls = '') =>
    `<svg class="ic ${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${(window.ICONS || {})[name] || ''}</svg>`;
  K.brand = (name, size = 16) =>
    `<svg class="ic brand" viewBox="0 0 24 24" width="${size}" height="${size}"><path fill="currentColor" d="${(window.BRANDS || {})[name] || ''}"/></svg>`;
  K.emo = (cp, size = 17) => `<img class="emo" src="assets/emoji/${cp}.svg" width="${size}" height="${size}" alt="">`;

  // ---------- app shell ----------
  K.NAV = [['chat', 'message-circle', 'Chat'], ['files', 'files', 'Files'], ['schedule', 'calendar', 'Schedule'], ['market', 'blocks', 'Supermarket']];
  K.app = (c) => `
  <div class="app">
    <aside class="sb">
      <div class="traffic"><i></i><i></i><i></i></div>
      <div class="sb-head"><div class="bot-sw"><span class="avatar" style="background:${c.color || '#3a3a3a'}">${c.initials || ''}</span><span class="bn">${c.bot || ''}</span>${K.icon('chevron-down', 14)}</div></div>
      <nav class="sb-nav">${K.NAV.map(([k, ic, l]) => `<span class="nav-btn" data-nav="${k}" data-on="${k === (c.view || 'chat') ? 1 : 0}">${K.icon(ic, 17, 1.75)}<span class="lbl">${l}</span></span>`).join('')}<span class="grow"></span><span class="nav-btn">${K.icon('search', 17, 2)}</span></nav>
      <div class="sb-body">${c.sidebar || ''}</div>
      <div class="sb-foot"><div class="examples">${K.icon('sparkles', 15)}<span>See what Memoh can do</span></div><div class="user"><span class="avatar u">Y</span><span>yanbo</span></div></div>
    </aside>
    <section class="main">
      <div class="tabs">${c.tabs || ''}</div>
      <div class="split"><div class="chat">${c.chat || ''}</div>${c.ws || ''}</div>
      ${c.over || ''}
    </section>
  </div>`;
  K.sessions = (groups) => groups.map(([g, items]) => `<div class="grp">${g}</div>` +
    items.map(([t, tm, on, cls]) => `<div class="sess ${cls || ''}" data-on="${on ? 1 : 0}"><span class="st">${t}</span><span class="tm">${tm || ''}</span></div>`).join('')).join('');
  K.tabs = (list) => list.map(([t, ic, on, cls]) => `<span class="tab ${cls || ''}" data-on="${on ? 1 : 0}">${ic ? K.icon(ic, 13) : ''}<span>${t}</span>${on ? K.icon('x', 11, 2, 'tx') : ''}</span>`).join('') +
    `<span class="tab plus">${K.icon('plus', 14)}</span>`;
  K.chat = (c) => `
    <div class="msgs">${c.welcome ? `<div class="welcome">${c.welcome}</div>` : ''}<div class="col">${c.msgs || ''}</div></div>
    <div class="composer-wrap"><div class="col"><div class="composer" data-focus="${c.focus ? 1 : 0}">
      <div class="c-text"><span class="c-ph" style="opacity:${c.value && c.pasted ? 0 : 1}">${c.ph || 'Ask anything'}</span><div class="c-val" style="display:${c.value && !c.pasted ? 'none' : 'block'}">${c.value || ''}</div><i class="c-sel"></i></div>
      <div class="c-row"><span class="c-btn">${K.icon('plus', 16)}</span><span class="c-model">${c.modelIcon || ''}<span class="mn">${c.model || 'Default'}</span>${K.icon('chevron-down', 12)}</span><span class="grow"></span><span class="c-btn">${K.icon('mic', 15)}</span><span class="c-send" data-on="0">${K.icon('arrow-up', 16, 2.2)}</span></div>
    </div></div></div>`;
  K.user = (h, cls = '') => `<div class="m-user ${cls}"><div class="bubble">${h}</div></div>`;
  // drop the highlight wrappers from a prompt (keeps links and code)
  K.unhl = (h) => { const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('.hl').forEach((x) => x.replaceWith(...x.childNodes)); return d.innerHTML; };
  // long prompts collapse to a few lines with a Show more link, like the real app's collapsible user text
  K.userLong = (h, cls = '') => `<div class="m-user ${cls}"><div class="bubble long"><div class="bl-txt">${h}</div><div class="bl-more">Show more</div></div></div>`;
  K.bot = (h, cls = '') => `<div class="m-bot ${cls}">${h}</div>`;
  K.tool = (verb, obj, cls = '') => `<div class="tool ${cls}"><span class="ti"><span class="spin">${K.icon('loader-circle', 14, 2.2)}</span><span class="done">${K.icon('check', 14, 2.6)}</span></span><span class="tv">${verb}</span><b>${obj || ''}</b></div>`;
  K.ws = (tabs, body) => `<div class="ws"><div class="ws-tabs">${tabs.map(([t, ic, on]) => `<span class="ws-tab" data-on="${on ? 1 : 0}">${K.icon(ic, 13)}<span>${t}</span></span>`).join('')}<span class="grow"></span>${K.icon('ellipsis', 15)}</div><div class="ws-body">${body}</div></div>`;
  K.browser = (url, page) => `<div class="browser"><div class="bbar"><span class="bnav">${K.icon('arrow-left', 14)}${K.icon('arrow-right', 14)}${K.icon('rotate-cw', 13)}</span><div class="url">${K.icon('lock', 11, 2.2)}<span class="u">${url}</span></div></div><div class="page">${page}</div></div>`;
  K.tree = (rows) => `<div class="tree">${rows.map(([depth, kind, name, meta, cls]) => {
    const dir = kind === 'dir' || kind === 'dirc';
    const ic = kind === 'dir' ? K.icon('folder-open', 15, 1.75, 'fo') : kind === 'dirc' ? K.icon('folder', 15, 1.75, 'fo') : K.icon(kind === 'code' ? 'file-code' : kind === 'json' ? 'file-json' : kind === 'csv' ? 'file-spreadsheet' : 'file-text', 15);
    return `<div class="tr ${dir ? 'dir' : ''} ${cls || ''}" style="padding-left:${8 + depth * 16}px">${kind === 'dir' ? K.icon('chevron-down', 12) : kind === 'dirc' ? K.icon('chevron-right', 12) : '<span style="width:12px"></span>'}${ic}<span class="nm">${name}</span>${meta ? `<span class="meta">${meta}</span>` : ''}</div>`;
  }).join('')}</div>`;

  // ---------- Telegram phone ----------
  const statusIcons = `<span style="display:flex;gap:6px;align-items:center"><svg width="18" height="11" viewBox="0 0 18 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="#000"/><rect x="5" y="5" width="3" height="6" rx="1" fill="#000"/><rect x="10" y="2.5" width="3" height="8.5" rx="1" fill="#000"/><rect x="15" y="0" width="3" height="11" rx="1" fill="#000"/></svg><svg width="27" height="12" viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="#000" stroke-opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2" fill="#000"/><rect x="25" y="4" width="2" height="4" rx="1" fill="#000" fill-opacity=".45"/></svg></span>`;
  K.phone = (c) => `<div class="phone"><div class="scr">
      <div class="tg-wall"></div>
      <div class="tg-head"><span class="tg-back">${K.icon('chevron-right', 22, 2.4)}<span>Chats</span></span><div class="tg-who"><div class="tg-name">${c.name}</div><div class="tg-sub">bot</div></div><span class="tg-av" style="background:${c.color}">${c.initials}</span></div>
      <div class="tg-status"><span>${c.time || '9:41'}</span>${statusIcons}</div>
      <div class="tg-body">${c.msgs || ''}</div>
      <div class="tg-input">${K.icon('paperclip', 24, 1.6)}<div class="box">Message</div>${K.icon('mic', 24, 1.6)}</div>
      ${c.banner || ''}
    </div><div class="island"></div></div>`;
  K.tgFare = (time = '09:02') => `<div class="tg-msg">
      <div>${K.emo('1f514')} <b>Fare alert</b> (economy round trip · 1 adult · Google Flights reference)</div>
      <div style="margin-top:7px"><b>Shanghai → Milan / Paris</b> (under $650 · 3 matches)</div>
      <div style="margin-top:3px">${K.emo('2708')} Shanghai (PVG) ⇄ Milan (MXP)</div>
      <div class="sub">2027-02-06 → 2027-02-20 (14 days) · any airline</div>
      <div class="sub">${K.emo('1f4b0', 16)} <b>$589</b> <span class="lnk">View</span> · <b style="color:#16a34a">↓12% vs yesterday</b></div>
      <div style="margin-top:3px">${K.emo('2708')} Shanghai (PVG) ⇄ Paris (CDG)</div>
      <div class="sub">2027-02-10 → 2027-02-24 (14 days) · any airline</div>
      <div class="sub">${K.emo('1f4b0', 16)} <b>$612</b> <span class="lnk">View</span></div>
      <div style="margin-top:3px">${K.emo('2708')} Shanghai (PVG) ⇄ Milan (MXP)</div>
      <div class="sub">2027-02-13 → 2027-02-28 (15 days) · any airline</div>
      <div class="sub">${K.emo('1f4b0', 16)} <b>$634</b> <span class="lnk">View</span><span class="tg-t">${time}</span></div>
    </div>`;
  K.tgNews = (time = '02:01') => `<div class="tg-msg">
      <div class="tag">#newsliquid</div>
      <div><b>82 · A · ${K.emo('1f4c8', 16)} Bullish · MKTNews · 12-12 ${time}</b></div>
      <div style="margin-top:7px">【Iran says oil tanker hit a sea mine and caught fire south of Strait of Hormuz】Iran’s Revolutionary Guard navy said a supertanker carrying more than 2 million barrels of crude hit a sea mine and caught fire overnight while sailing on an unauthorized route south of the Strait of Hormuz. The vessel’s engine room was severely damaged and it was abandoned off the southern coast, the Guard said.</div>
      <div style="margin-top:7px">Tickers: CL XYZ-CL BTC<span class="tg-t">${time}</span></div>
    </div>
    <div class="tg-kb"><span>${K.emo('1f4c8', 16)} Long xyz:CL</span><span>${K.emo('1f4c9', 16)} Short xyz:CL</span><span>${K.emo('1f4c8', 16)} Long BTC</span><span>${K.emo('1f4c9', 16)} Short BTC</span></div>`;

  // ---------- doc page in the cloud computer's browser (both states present; scenes toggle them) ----------
  K.docPage = (after) => {
    const A = after ? 1 : 0, B = after ? 0 : 1;
    return `<div class="doc">
      <div class="doc-top">${K.icon('file-text', 13)}<span>Product</span>${K.icon('chevron-right', 11)}<span>Iteration</span><span class="grow"></span><span class="doc-saved" style="opacity:${A}">Saved</span><span class="doc-share">Share</span></div>
      <div class="doc-body"><div class="doc-scroll">
        <div class="doc-title">Product iteration · Week 50</div>
        <div class="doc-meta"><span class="d-meta-b" style="opacity:${B}">Last edited by yanbo · yesterday</span><span class="d-meta-a" style="position:absolute;left:34px;opacity:${A}">Edited by Memoh · just now</span></div>
        <div class="doc-h2">Highlights</div>
        <p class="doc-p">Bots can now route traffic through an outbound proxy, set per Bot.</p>
        <p class="doc-p">Scheduled runs now keep their own session history.</p>
        <div class="doc-h2 d-sec">Weekly Progress</div>
        <div class="doc-row"><span class="doc-item">Payments restored</span><span style="position:relative;width:86px;height:22px"><span class="chip wip d-wip" style="position:absolute;right:0;top:0;opacity:${B}">In progress</span><span class="chip ok d-ok" style="position:absolute;right:0;top:0;opacity:${A}">Completed</span></span></div>
        <div class="doc-row"><span class="doc-item">Outbound proxy for workspaces</span><span class="chip ok">Completed</span></div>
        <div class="doc-row"><span class="doc-item">Arrival-card flow polish</span><span class="chip rev">In review</span></div>
        <div class="doc-note"><span class="d-note" style="opacity:${A}">Note: Now live on Memoh Pay, powered by Stripe.</span></div>
        <div class="doc-h3">About Memoh (EN)</div>
        <p class="doc-p"><span class="d-old" style="opacity:${B}">Memoh is a agent platform which let every agents to have their own cloud computer, so it can running all the time and remember things.</span><span class="d-new" style="position:absolute;left:0;top:0;opacity:${A}">Memoh gives every agent its own cloud computer, so it keeps working around the clock and remembers what matters.</span></p>
      </div></div></div>`;
  };


  K.tgBanner = (name, initials, color, title, body, when = 'now') => `<div class="banner"><span class="b-ico" style="background:${color}">${initials}</span><div style="flex:1;min-width:0"><div class="b-top">${name}<span>${when}</span></div><div style="font-weight:600;margin-top:1px">${title}</div><div style="color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${body}</div></div></div>`;
  K.toast = (text, icon = 'circle-check') => `<div class="toast" style="position:absolute;z-index:45;height:38px;display:flex;align-items:center;gap:8px;padding:0 14px;border-radius:10px;background:#ffffff;border:1px solid #e5e2e0;box-shadow:0 10px 24px rgba(25,24,22,.14);color:#191816;font:500 13px Inter,sans-serif;white-space:nowrap"><span style="color:#16a34a">${K.icon(icon, 15, 2.2)}</span>${text}</div>`;

  // ---------- animation helpers ----------
  K.in = (tl, el, t, d = 0.35, y = 10) => tl.fromTo(el, { opacity: 0, y }, { opacity: 1, y: 0, duration: d, ease: 'power2.out' }, t);
  K.out = (tl, el, t, d = 0.3) => tl.to(el, { opacity: 0, duration: d, ease: 'power1.in' }, t);
  K.fade = (tl, el, t, d = 0.35) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d, ease: 'power1.out' }, t);
  K.pop = (tl, el, t, d = 0.45, from = 0.6) => tl.fromTo(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration: d, ease: 'back.out(1.6)' }, t);
  K.set = (tl, el, attrs, t) => tl.set(el, { attr: attrs }, t);

  // split text into word spans (keeps inline markup such as <b> and <code>)
  K.words = (el) => {
    const spans = [];
    K.qa(el, 'code, .lnk').forEach((c) => c.classList.add('w'));
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest('code, .lnk') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const n of nodes) {
      const parts = n.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      for (const p of parts) {
        if (!p) continue;
        if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); continue; }
        const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); spans.push(s);
      }
      n.parentNode.replaceChild(frag, n);
    }
    // order spans as they appear in the document
    return K.qa(el, '.w');
  };
  // stream a block word by word; returns the duration used
  K.stream = (tl, el, t, wps = 16) => {
    const ws = K.words(el);
    const d = Math.max(0.2, ws.length / wps);
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.01 }, t);
    tl.fromTo(ws, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: 'none', stagger: d / ws.length }, t);
    return d;
  };
  // tool row: appears, spins, then shows a check
  K.toolRun = (tl, row, t, d = 0.8) => {
    K.in(tl, row, t, 0.25, 6);
    const spin = K.q(row, '.spin'), done = K.q(row, '.done');
    tl.fromTo(spin, { rotation: 0, opacity: 1 }, { rotation: 360 * Math.max(1, Math.round(d / 0.7)), duration: d, ease: 'none' }, t);
    tl.set(spin, { opacity: 0 }, t + d);
    tl.fromTo(done, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.22, ease: 'back.out(2)' }, t + d);
  };
  // paste into a composer: placeholder off, text on, selection flash, send armed
  K.paste = (tl, comp, t) => {
    const ph = K.q(comp, '.c-ph'), val = K.q(comp, '.c-val'), sel = K.q(comp, '.c-sel'), send = K.q(comp, '.c-send');
    tl.set(ph, { opacity: 0 }, t);
    tl.set(val, { display: 'block' }, t);
    tl.fromTo(val, { opacity: 0 }, { opacity: 1, duration: 0.12 }, t);
    tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: 0.08 }, t);
    tl.to(sel, { opacity: 0, duration: 0.5 }, t + 0.35);
    K.set(tl, comp, { 'data-focus': 1 }, t);
    K.set(tl, send, { 'data-on': 1 }, t);
  };
  // send: composer clears, send disarmed
  K.send = (tl, comp, t) => {
    const ph = K.q(comp, '.c-ph'), val = K.q(comp, '.c-val'), send = K.q(comp, '.c-send');
    tl.to(send, { scale: 0.85, duration: 0.08 }, t).to(send, { scale: 1, duration: 0.12 }, t + 0.08);
    tl.set(val, { display: 'none' }, t + 0.12);
    tl.set(ph, { opacity: 1 }, t + 0.12);
    K.set(tl, send, { 'data-on': 0 }, t + 0.12);
  };
  // one-line typing (clip reveal in character steps) with an optional caret that rides the edge
  K.type = (tl, el, t, cps = 26) => {
    const n = el.textContent.length;
    const d = n / cps;
    tl.fromTo(el, { clipPath: 'inset(-30% 100% -30% 0)' }, { clipPath: 'inset(-30% 0% -30% 0)', duration: d, ease: `steps(${n})` }, t);
    return d;
  };

  // ---------- camera (app is 1280x720 logical) ----------
  // A full shot (s <= 1.5) frames the app as a window in the top 900 px so the subtitle band below stays clear; zooms fill the frame.
  K.FULL = { x: 192, y: 36, scale: 1.2 };
  K.full = (x, y) => [K.FULL.x + x * K.FULL.scale, K.FULL.y + y * K.FULL.scale];
  K.camVals = (s, cx, cy) => {
    if (s <= 1.5) return { x: K.FULL.x, y: K.FULL.y, scale: K.FULL.scale, borderRadius: 12 };
    let x = 960 - cx * s, y = 540 - cy * s;
    x = Math.min(0, Math.max(1920 - 1280 * s, x));
    y = Math.min(0, Math.max(1080 - 720 * s, y));
    return { x, y, scale: s, borderRadius: 0 };
  };
  K.camSet = (app, s = 1.5, cx = 640, cy = 360) => gsap.set(app, Object.assign({ transformOrigin: '0 0' }, K.camVals(s, cx, cy)));
  K.camTo = (tl, app, s, cx, cy, t, d = 0.9, ease = 'power2.inOut') => tl.to(app, Object.assign({ duration: d, ease }, K.camVals(s, cx, cy)), t);

  // logical (app-space) box of an element inside an .app, from layout offsets, so camera and layer transforms don't matter
  K.pos = (el, app) => {
    let x = 0, y = 0;
    for (let n = el; n && n !== app; n = n.offsetParent) { x += n.offsetLeft + (n !== el ? n.clientLeft : 0); y += n.offsetTop + (n !== el ? n.clientTop : 0); }
    const w = el.offsetWidth, h = el.offsetHeight;
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  };

  // ---------- cursor ----------
  K.cursor = (parent) => {
    const c = K.html(`<svg class="cur" viewBox="0 0 24 24" width="24" height="24"><path d="M5.5 3.2 19 11.1l-6.1 1.7-3.3 5.6z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>`);
    const r = K.html('<div class="ripple"></div>');
    parent.appendChild(r); parent.appendChild(c);
    c._ripple = r;
    return c;
  };
  K.curAt = (cur, x, y) => { gsap.set(cur, { x, y, transformOrigin: '5px 3px' }); };
  K.curTo = (tl, cur, x, y, t, d = 0.7) => tl.to(cur, { x, y, duration: d, ease: 'power2.inOut' }, t);
  K.click = (tl, cur, x, y, t) => {
    tl.to(cur, { scale: 0.8, duration: 0.07 }, t).to(cur, { scale: 1, duration: 0.12 }, t + 0.07);
    tl.set(cur._ripple, { x: x + 6, y: y + 4 }, t);
    tl.fromTo(cur._ripple, { opacity: 0.9, scale: 0.3 }, { opacity: 0, scale: 1.3, duration: 0.45, ease: 'power2.out' }, t);
  };

  // ---------- hand-drawn (rough.js, seeded) ----------
  K.seed = 101;
  K.svg = (parent, w = 1920, h = 1080) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('class', 'ink');
    parent.appendChild(s);
    s._rc = rough.svg(s);
    return s;
  };
  const ROUGH = { roughness: 1.4, bowing: 1.1, stroke: '#1d1b24', strokeWidth: 3.2, fillWeight: 1.8, hachureGap: 9 };
  K.R = (svg, kind, args, o = {}) => {
    const n = svg._rc[kind](...args, Object.assign({}, ROUGH, { seed: K.seed++ }, o));
    svg.appendChild(n);
    return n;
  };
  K.g = (svg) => { const g = document.createElementNS(NS, 'g'); svg.appendChild(g); return g; };
  // draw-on: every stroked path traces itself; filled paths fade in
  K.draw = (tl, nodes, t, d = 0.6, stagger = 0) => {
    [].concat(nodes).forEach((n, i) => {
      const paths = n.tagName === 'path' ? [n] : K.qa(n, 'path');
      const tt = t + i * stagger;
      paths.forEach((p) => {
        const stroke = p.getAttribute('stroke');
        if (!stroke || stroke === 'none') { tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: d * 0.6 }, tt + d * 0.3); return; }
        const L = Math.ceil(p.getTotalLength()) + 4;
        p.style.strokeDasharray = `${L} ${L}`;
        tl.fromTo(p, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: d, ease: 'power1.inOut' }, tt);
      });
    });
    return t + d + stagger * Math.max(0, [].concat(nodes).length - 1);
  };
  // handwritten text: write on left to right
  K.write = (tl, el, t, d = 0.6) => tl.fromTo(el, { clipPath: 'inset(-40% 105% -40% -5%)' }, { clipPath: 'inset(-40% -5% -40% -5%)', duration: d, ease: 'power1.inOut' }, t);
  K.hw = (parent, text, x, y, size = 48, cls = '', extra = '') => {
    const el = K.html(`<div class="hw ${cls}" style="left:${x}px;top:${y}px;font-size:${size}px;${extra}">${text}</div>`);
    parent.appendChild(el);
    return el;
  };

  K.beat = (parent) => { const d = K.html('<div class="layer"></div>'); parent.appendChild(d); return { d, sv: K.svg(d) }; };
  // doodles: each returns an array of rough nodes, ready for K.draw
  const D = (K.D = {});
  D.arrow = (svg, x1, y1, x2, y2, bend = 0.18, o = {}) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
    const cx = mx - dy * bend, cy = my + dx * bend;
    const a = Math.atan2(y2 - cy, x2 - cx), L = o.head || 26;
    const body = K.R(svg, 'path', [`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`], o);
    const head = K.R(svg, 'path', [`M${x2 - L * Math.cos(a - 0.45)} ${y2 - L * Math.sin(a - 0.45)} L${x2} ${y2} L${x2 - L * Math.cos(a + 0.45)} ${y2 - L * Math.sin(a + 0.45)}`], o);
    return [body, head];
  };
  D.underline = (svg, x, y, w, o = {}) => [K.R(svg, 'path', [`M${x} ${y} C${x + w * 0.3} ${y - 6} ${x + w * 0.7} ${y + 7} ${x + w} ${y - 2}`], Object.assign({ stroke: '#7c3aed', strokeWidth: 5 }, o))];
  D.loop = (svg, cx, cy, rx, ry, o = {}) => [K.R(svg, 'ellipse', [cx, cy, rx * 2, ry * 2], Object.assign({ stroke: '#7c3aed', strokeWidth: 4, roughness: 2 }, o))];
  D.check = (svg, x, y, s = 40, o = {}) => [K.R(svg, 'path', [`M${x} ${y + s * 0.5} L${x + s * 0.38} ${y + s * 0.88} L${x + s} ${y}`], Object.assign({ stroke: '#16a34a', strokeWidth: 6 }, o))];
  D.cross = (svg, x, y, s = 40, o = {}) => [K.R(svg, 'line', [x, y, x + s, y + s], Object.assign({ stroke: '#dc2626', strokeWidth: 6 }, o)), K.R(svg, 'line', [x + s, y, x, y + s], Object.assign({ stroke: '#dc2626', strokeWidth: 6 }, o))];
  D.laptop = (svg, x, y, w, o = {}) => {
    const h = w * 0.62;
    return [K.R(svg, 'rectangle', [x, y, w, h], o), K.R(svg, 'rectangle', [x + w * 0.06, y + h * 0.08, w * 0.88, h * 0.8], Object.assign({ strokeWidth: 2 }, o)),
      K.R(svg, 'polygon', [[[x - w * 0.12, y + h + 4], [x + w * 1.12, y + h + 4], [x + w * 1.02, y + h + w * 0.08], [x - w * 0.02, y + h + w * 0.08]]], o)];
  };
  D.laptopShut = (svg, x, y, w, o = {}) => [K.R(svg, 'polygon', [[[x - w * 0.12, y], [x + w * 1.12, y], [x + w * 1.02, y + w * 0.08], [x - w * 0.02, y + w * 0.08]]], o),
    K.R(svg, 'line', [x - w * 0.08, y - 8, x + w * 1.08, y - 8], o)];
  D.window = (svg, x, y, w, h, o = {}) => [K.R(svg, 'rectangle', [x, y, w, h], o), K.R(svg, 'line', [x, y + 34, x + w, y + 34], Object.assign({ strokeWidth: 2.4 }, o)),
    K.R(svg, 'circle', [x + 20, y + 17, 9], Object.assign({ strokeWidth: 2 }, o)), K.R(svg, 'circle', [x + 42, y + 17, 9], Object.assign({ strokeWidth: 2 }, o))];
  D.bubble = (svg, x, y, w, h, left = true, o = {}) => {
    const tx = left ? x + 24 : x + w - 24;
    return [K.R(svg, 'path', [`M${x + 14} ${y} H${x + w - 14} Q${x + w} ${y} ${x + w} ${y + 14} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${left ? tx + 16 : tx} L${left ? tx - 6 : tx + 10} ${y + h + 16} L${left ? tx : tx - 16} ${y + h} H${x + 14} Q${x} ${y + h} ${x} ${y + h - 14} V${y + 14} Q${x} ${y} ${x + 14} ${y} Z`], o)];
  };
  D.cloud = (svg, cx, cy, w, o = {}) => {
    const h = w * 0.5;
    return [K.R(svg, 'path', [`M${cx - w * 0.38} ${cy + h * 0.38} C${cx - w * 0.62} ${cy + h * 0.38} ${cx - w * 0.62} ${cy - h * 0.12} ${cx - w * 0.36} ${cy - h * 0.1} C${cx - w * 0.36} ${cy - h * 0.62} ${cx + w * 0.06} ${cy - h * 0.72} ${cx + w * 0.12} ${cy - h * 0.3} C${cx + w * 0.3} ${cy - h * 0.56} ${cx + w * 0.58} ${cy - h * 0.3} ${cx + w * 0.44} ${cy} C${cx + w * 0.64} ${cy + h * 0.06} ${cx + w * 0.6} ${cy + h * 0.38} ${cx + w * 0.4} ${cy + h * 0.38} Z`], o)];
  };
  D.monitor = (svg, x, y, w, o = {}) => {
    const h = w * 0.62;
    return [K.R(svg, 'rectangle', [x, y, w, h], o), K.R(svg, 'line', [x + w / 2, y + h, x + w / 2, y + h + 26], o), K.R(svg, 'line', [x + w / 2 - 50, y + h + 28, x + w / 2 + 50, y + h + 28], o)];
  };
  D.phone = (svg, x, y, w, o = {}) => {
    const h = w * 1.9;
    return [K.R(svg, 'rectangle', [x, y, w, h], o), K.R(svg, 'line', [x + w * 0.38, y + 12, x + w * 0.62, y + 12], Object.assign({ strokeWidth: 2.4 }, o))];
  };
  D.moon = (svg, cx, cy, r, o = {}) => [K.R(svg, 'path', [`M${cx + r * 0.2} ${cy - r} A${r} ${r} 0 1 0 ${cx + r} ${cy + r * 0.25} A${r * 0.78} ${r * 0.78} 0 1 1 ${cx + r * 0.2} ${cy - r} Z`], Object.assign({ fill: '#fde68a', fillStyle: 'solid' }, o))];
  D.clock = (svg, cx, cy, r, hh = 9, mm = 0, o = {}) => {
    const ha = (hh % 12 + mm / 60) / 12 * Math.PI * 2 - Math.PI / 2, ma = mm / 60 * Math.PI * 2 - Math.PI / 2;
    return [K.R(svg, 'circle', [cx, cy, r * 2], o), K.R(svg, 'line', [cx, cy, cx + Math.cos(ha) * r * 0.5, cy + Math.sin(ha) * r * 0.5], Object.assign({ strokeWidth: 4 }, o)),
      K.R(svg, 'line', [cx, cy, cx + Math.cos(ma) * r * 0.78, cy + Math.sin(ma) * r * 0.78], Object.assign({ strokeWidth: 3 }, o))];
  };
  D.folder = (svg, x, y, w, h, o = {}) => [K.R(svg, 'path', [`M${x} ${y + 14} Q${x} ${y} ${x + 14} ${y} H${x + w * 0.36} L${x + w * 0.44} ${y + 16} H${x + w - 12} Q${x + w} ${y + 16} ${x + w} ${y + 30} V${y + h - 12} Q${x + w} ${y + h} ${x + w - 12} ${y + h} H${x + 12} Q${x} ${y + h} ${x} ${y + h - 12} Z`], o)];
  D.file = (svg, x, y, w, h, lines = 3, o = {}) => {
    const out = [K.R(svg, 'path', [`M${x} ${y} H${x + w - 22} L${x + w} ${y + 22} V${y + h} H${x} Z`], o)];
    for (let i = 0; i < lines; i++) out.push(K.R(svg, 'line', [x + 14, y + 34 + i * 18, x + w - 16 - (i % 2) * 18, y + 34 + i * 18], Object.assign({ strokeWidth: 2.2, stroke: '#6b6880' }, o)));
    return out;
  };
  D.lock = (svg, cx, cy, s = 60, o = {}) => [K.R(svg, 'rectangle', [cx - s / 2, cy - s * 0.1, s, s * 0.8], Object.assign({ fill: '#ede7fb', fillStyle: 'hachure' }, o)),
    K.R(svg, 'path', [`M${cx - s * 0.3} ${cy - s * 0.1} V${cy - s * 0.38} A${s * 0.3} ${s * 0.3} 0 0 1 ${cx + s * 0.3} ${cy - s * 0.38} V${cy - s * 0.1}`], o)];
  D.gear = (svg, cx, cy, r, o = {}) => {
    const pts = [];
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, rr = i % 2 ? r : r * 1.28; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    return [K.R(svg, 'polygon', [pts], o), K.R(svg, 'circle', [cx, cy, r * 0.8], o)];
  };
  D.box = (svg, x, y, w, h, o = {}) => [K.R(svg, 'rectangle', [x, y, w, h], o)];
  D.newspaper = (svg, x, y, w, h, o = {}) => {
    const out = [K.R(svg, 'rectangle', [x, y, w, h], o), K.R(svg, 'line', [x + 22, y + 34, x + w - 22, y + 34], Object.assign({ strokeWidth: 6 }, o)),
      K.R(svg, 'rectangle', [x + 22, y + 60, w * 0.38, h * 0.32], Object.assign({ strokeWidth: 2.2, fill: '#ede7fb', fillStyle: 'hachure', hachureGap: 8 }, o))];
    for (let i = 0; i < 4; i++) out.push(K.R(svg, 'line', [x + w * 0.38 + 40, y + 70 + i * 22, x + w - 22, y + 70 + i * 22], Object.assign({ strokeWidth: 2, stroke: '#6b6880' }, o)));
    for (let i = 0; i < 4; i++) out.push(K.R(svg, 'line', [x + 22, y + 72 + h * 0.32 + i * 22, x + w - 22 - (i % 2) * 40, y + 72 + h * 0.32 + i * 22], Object.assign({ strokeWidth: 2, stroke: '#6b6880' }, o)));
    return out;
  };
  // semicircle gauge; returns { frame, needle } so the needle can be rotated around (cx, cy)
  D.gauge = (svg, cx, cy, r, o = {}) => {
    const frame = [K.R(svg, 'path', [`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`], o), K.R(svg, 'line', [cx - r - 14, cy, cx + r + 14, cy], o)];
    for (let i = 0; i <= 10; i++) { const a = Math.PI + (i / 10) * Math.PI, r1 = r - (i % 5 ? 14 : 26); frame.push(K.R(svg, 'line', [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r, cy + Math.sin(a) * r], Object.assign({ strokeWidth: i % 5 ? 2 : 3 }, o))); }
    const needle = [K.R(svg, 'line', [cx, cy, cx - r * 0.78, cy], Object.assign({ stroke: '#7c3aed', strokeWidth: 6 }, o)), K.R(svg, 'circle', [cx, cy, 22], Object.assign({ fill: '#7c3aed', fillStyle: 'solid', stroke: '#7c3aed' }, o))];
    return { frame, needle };
  };
  D.heartbeat = (svg, x, y, w, o = {}) => {
    const seg = w / 6; let d = `M${x} ${y}`;
    for (let i = 0; i < 3; i++) { const b = x + seg * (i * 2 + 0.6); d += ` L${b} ${y} L${b + seg * 0.18} ${y - 46} L${b + seg * 0.38} ${y + 38} L${b + seg * 0.56} ${y - 18} L${b + seg * 0.7} ${y} L${x + seg * (i * 2 + 2)} ${y}`; }
    return [K.R(svg, 'path', [d], Object.assign({ stroke: '#16a34a', strokeWidth: 5, roughness: 0.8 }, o))];
  };
  D.stars = (svg, pts, o = {}) => pts.map(([x, y, s]) => K.R(svg, 'path', [`M${x} ${y - s} L${x + s * 0.3} ${y - s * 0.3} L${x + s} ${y} L${x + s * 0.3} ${y + s * 0.3} L${x} ${y + s} L${x - s * 0.3} ${y + s * 0.3} L${x - s} ${y} L${x - s * 0.3} ${y - s * 0.3} Z`], Object.assign({ strokeWidth: 2.2, fill: '#fde68a', fillStyle: 'solid' }, o)));


  // ---------- paper chapter card ----------
  K.chapter = (stage, c) => {
    const L = K.html(`<div class="layer"><div class="paper"></div></div>`);
    stage.appendChild(L);
    const svg = K.svg(L);
    const no = K.hw(L, c.no, 170, 300, 52, 'v');
    const title = K.hw(L, c.title, 166, 360, 124);
    const tag = K.hw(L, c.tag, 214, 556, 50, 'l');
    const line = D.underline(svg, 172, 520, Math.round(title.offsetWidth + 24));
    const pillW = Math.round(tag.offsetWidth + 58);
    const pill = D.box(svg, 186, 548, pillW, 82, { strokeWidth: 3, stroke: '#7c3aed', fill: '#ede7fb', fillStyle: 'hachure', hachureGap: 12, fillWeight: 1.2 });
    const st = K.html(`<img class="sticker" src="assets/img/logo-solid.png" style="left:1380px;top:330px;width:340px">`);
    L.appendChild(st);
    return { layer: L, svg, no, title, tag, line, pill, sticker: st };
  };
  K.chapterIn = (tl, ch, t, fade = true) => {
    if (fade) tl.fromTo(ch.layer, { opacity: 0 }, { opacity: 1, duration: 0.25 }, t);
    K.write(tl, ch.no, t + 0.1, 0.35);
    K.write(tl, ch.title, t + 0.25, 0.7);
    K.draw(tl, ch.line, t + 0.75, 0.45);
    K.draw(tl, ch.pill, t + 0.9, 0.5);
    K.write(tl, ch.tag, t + 1.1, 0.45);
    tl.fromTo(ch.sticker, { opacity: 0, scale: 0.4, rotation: -18 }, { opacity: 1, scale: 1, rotation: 6, duration: 0.6, ease: 'back.out(1.8)' }, t + 0.5);
  };
})();
