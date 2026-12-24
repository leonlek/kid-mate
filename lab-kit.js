/* Shared shell for the "curious kid" games (robot, earth, microscope): page chrome,
   mode chips, a letterboxed canvas, spoken captions, buttons, sounds, confetti and
   the update pill. A game calls LabKit.start({...}) once. */
window.LabKit = (function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const CSS = `
  :root{--brand:#ff6b9d;--brand-dark:#e54b82;--gold:#ffd93d;--ink:#2d3436}
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{margin:0;padding:0;height:100%;overflow:hidden;font-family:'Mitr',-apple-system,sans-serif;color:var(--ink);
    background:linear-gradient(#b5e8ff,#d9f3c9 70%,#7ed957);user-select:none;-webkit-user-select:none}
  .app{display:grid;grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:minmax(0,1fr);height:100vh;height:100dvh;
    padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
  .home{position:fixed;top:calc(6px + env(safe-area-inset-top));left:calc(6px + env(safe-area-inset-left));width:52px;height:52px;border-radius:50%;background:#fff;
    border:3px solid var(--brand);box-shadow:0 4px 0 var(--brand-dark);display:flex;align-items:center;justify-content:center;font-size:26px;text-decoration:none;z-index:5}
  .top{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:6px 8px 8px 68px;min-height:66px;align-items:center}
  .top::-webkit-scrollbar{display:none}
  .chip{flex:none;min-height:50px;min-width:50px;padding:4px 14px;border-radius:999px;border:3px solid #ffd6e4;background:#fff;font:600 16px 'Mitr',sans-serif;color:var(--ink);
    box-shadow:0 4px 0 rgba(0,0,0,.15);cursor:pointer;white-space:nowrap;touch-action:manipulation}
  .chip:active,.chip.holding{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.15)}
  .chip.on{background:var(--brand);border-color:var(--brand-dark);color:#fff}
  .chip.big{min-height:64px;min-width:64px;font-size:20px}
  .chip.go{background:#2ecc71;border-color:#1f9d55;color:#fff}
  .chip:disabled{opacity:.4}
  .stage{position:relative;margin:0 8px;border:3px solid #fff;border-radius:22px;overflow:hidden;min-height:0;touch-action:none}
  .stage canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
  .panel{display:flex;flex-direction:column;gap:7px;padding:7px 8px 8px;min-width:0;min-height:0}
  .cap{display:flex;gap:8px;align-items:center;background:#fffef9;border:3px solid #ffd6e4;border-radius:20px;padding:6px 8px 6px 12px}
  .cap p{margin:0;flex:1;font-size:15px;line-height:1.35;max-height:4.1em;overflow-y:auto}
  .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center}
  .row:empty{display:none}
  .confetti{position:fixed;top:-30px;z-index:20;font-size:24px;pointer-events:none;animation:fall 1.8s linear forwards}
  @keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}
  @media (orientation:landscape) and (max-height:540px){
    .app{grid-template-columns:minmax(0,1fr) minmax(250px,36%);grid-template-rows:auto minmax(0,1fr)}
    .top{grid-column:1/3}
    .stage{margin:0 0 8px 8px}
    .panel{padding:0 8px 8px;overflow-y:auto}
    .cap p{font-size:14px}
    .chip.big{min-height:56px;min-width:56px}
  }`;

  let game, cv, cx, ac = null, chain = 0, capText = '', W = 1000, H = 700, scale = 1, ox = 0, oy = 0, last = 0;

  function ensureAudio() {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (ac && ac.state !== 'running') ac.resume().catch(() => {});
    return ac;
  }
  const device = (t) => {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(t); u.lang = 'th-TH'; speechSynthesis.speak(u);
  };
  function hush() { chain++; VoiceClips.say('', ensureAudio(), () => {}); if (window.speechSynthesis) speechSynthesis.cancel(); }
  async function say(...parts) {
    hush(); const my = chain;
    VoiceClips.preload(parts, ensureAudio());
    for (const p of parts) { if (my !== chain) return; await VoiceClips.say(p, ac, device); }
  }
  // show a caption and read it; pass several lines to chain them
  function caption(...parts) { capText = parts; $('cap').textContent = parts.join(' '); $('cap').scrollTop = 0; say(...parts); }

  function tone(f, d = 0.12, type = 'sine', v = 0.12, when = 0, slide = 0) {
    if (!ensureAudio()) return;
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
  }
  function rumble(d = 1, v = 0.35, freq = 180) {
    if (!ensureAudio()) return;
    const n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.min(1, i / 2000) * (1 - i / n);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = v;
    s.connect(f); f.connect(g); g.connect(ac.destination); s.start();
  }
  const buzz = (p) => { if (navigator.vibrate) navigator.vibrate(p); };
  function confetti() {
    for (let i = 0; i < 24; i++) {
      const e = document.createElement('span'); e.className = 'confetti';
      e.textContent = ['🎉', '⭐', '🎈', '✨'][i % 4];
      e.style.left = Math.random() * 100 + 'vw'; e.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(e); setTimeout(() => e.remove(), 2600);
    }
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.15, i * 0.11));
  }

  // buttons: [{label, fn, on, cls, aria, disabled, hold: true → fn(true) on press, fn(false) on release}]
  function buttons(list, id = 'btns') {
    const el = $(id); el.innerHTML = '';
    for (const b of list) {
      const n = document.createElement('button');
      n.type = 'button'; n.className = 'chip' + (b.on ? ' on' : '') + (b.cls ? ' ' + b.cls : ''); n.textContent = b.label;
      if (b.aria) n.setAttribute('aria-label', b.aria);
      n.disabled = !!b.disabled;
      if (b.hold) {
        let held = false;
        const up = () => { if (!held) return; held = false; n.classList.remove('holding'); b.fn(false); };
        n.addEventListener('pointerdown', (e) => { e.preventDefault(); ensureAudio(); held = true; n.classList.add('holding'); try { n.setPointerCapture(e.pointerId); } catch (_) {} b.fn(true); });
        n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up);
        n.addEventListener('contextmenu', (e) => e.preventDefault());
      } else n.onclick = () => { ensureAudio(); tone(660, 0.05, 'sine', 0.05); buzz(8); b.fn(); };
      el.appendChild(n);
    }
  }

  function fit() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) {
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    }
    scale = Math.min(r.width / W, r.height / H); ox = (r.width - W * scale) / 2; oy = (r.height - H * scale) / 2;
    cx.setTransform(d * scale, 0, 0, d * scale, d * ox, d * oy);
  }
  // the whole visible area in game units (for backgrounds that bleed past W×H)
  const view = () => ({ x: -ox / scale, y: -oy / scale, w: W + 2 * ox / scale, h: H + 2 * oy / scale });
  const point = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left - ox) / scale, (e.clientY - r.top - oy) / scale]; };

  function emoji(ch, x, y, size, rot = 0) {
    cx.save(); cx.translate(x, y); cx.rotate(rot);
    cx.font = size + 'px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#000'; cx.fillText(ch, 0, 0);
    cx.restore();
  }
  function label(t, x, y, size = 30, color = '#2d3436', bg = 'rgba(255,255,255,.92)') {
    cx.font = '600 ' + size + "px 'Mitr', sans-serif"; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    if (bg) { const w = cx.measureText(t).width + size; cx.fillStyle = bg; cx.beginPath(); cx.roundRect(x - w / 2, y - size * 0.8, w, size * 1.6, size * 0.8); cx.fill(); }
    cx.fillStyle = color; cx.fillText(t, x, y);
  }

  /* cfg: {modes: [[id, label]], size: [w, h], mode(id), tick(dt, t), draw(cx, t), down/move/up(x, y), lines()} */
  function start(cfg) {
    game = cfg; [W, H] = cfg.size || [1000, 700];
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    document.body.innerHTML = `<a class="home" href="../" aria-label="กลับหน้าหลัก">🏠</a>
      <div class="app"><div class="top" id="modes"></div><div class="stage"><canvas id="cv"></canvas></div>
      <div class="panel"><div class="cap"><p id="cap"></p><button class="chip" id="again" type="button" aria-label="ฟังอีกครั้ง">🔊</button></div>
      <div class="row" id="btns"></div><div class="row" id="btns2"></div></div></div>`;
    cv = $('cv'); cx = cv.getContext('2d');
    $('again').onclick = () => { ensureAudio(); if (capText) say(...capText); };
    let down = false;
    cv.addEventListener('pointerdown', (e) => { e.preventDefault(); ensureAudio(); down = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {} if (game.down) game.down(...point(e)); });
    cv.addEventListener('pointermove', (e) => { if (down && game.move) game.move(...point(e)); });
    const up = (e) => { if (!down) return; down = false; if (game.up) game.up(...point(e)); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    document.addEventListener('gesturestart', (e) => e.preventDefault());
    document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });

    let mode = null;
    const setMode = (id) => {
      mode = id; buttons([], 'btns'); buttons([], 'btns2');
      buttons(cfg.modes.map(([m, l]) => ({ label: l, on: m === id, fn: () => setMode(m) })), 'modes');
      cfg.mode(id);
    };
    const tick = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      fit(); const v = view(); cx.clearRect(v.x, v.y, v.w, v.h);
      if (cfg.tick) cfg.tick(dt, now / 1000);
      cfg.draw(cx, now / 1000);
      requestAnimationFrame(tick);
    };
    VoiceClips.lines(cfg.lines);
    setMode(cfg.first || cfg.modes[0][0]);
    requestAnimationFrame(tick);
    updates();
    return { setMode };
  }

  // "tap to update" pill when a new version is deployed (never reloads mid-play by itself)
  function updates() {
    if (!('serviceWorker' in navigator)) return;
    const sw = navigator.serviceWorker; let reloading = false, shown = false;
    if (sw.controller) sw.addEventListener('controllerchange', () => { if (!reloading) { reloading = true; location.reload(); } });
    const offer = (w) => {
      if (shown || !w || !sw.controller) return; shown = true;
      const b = document.createElement('button');
      b.className = 'chip on'; b.textContent = '✨ มีเวอร์ชันใหม่ · แตะอัปเดต';
      b.style.cssText = 'position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:99999';
      b.onclick = () => { b.disabled = true; b.textContent = '⏳ กำลังอัปเดต…'; w.postMessage({ type: 'skipWaiting' }); };
      document.body.appendChild(b);
    };
    const track = (w) => { if (!w) return; if (w.state === 'installed') offer(w); else w.addEventListener('statechange', () => { if (w.state === 'installed') offer(w); }); };
    sw.getRegistration().then((r) => {
      if (!r) return;
      if (r.waiting) offer(r.waiting);
      track(r.installing);
      r.addEventListener('updatefound', () => track(r.installing));
      document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
    }).catch(() => {});
  }

  return { start, say, hush, caption, buttons, tone, rumble, buzz, confetti, emoji, label, view, ensureAudio };
})();
