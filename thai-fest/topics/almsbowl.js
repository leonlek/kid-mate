/* ประเพณีไทย — 🙏 ตักบาตร (giving morning alms). Monks walk barefoot early in the morning; people
   offer ready-to-eat (cooked) food, because monks don't cook for themselves — no raw food.
   We take our shoes off to show respect, put the food in gently, then sit and put our hands
   together while the monk gives a blessing. กรวดน้ำ: pour water slowly in an unbroken stream while
   wishing the merit to parents, grandparents and loved ones, then pour it at the foot of a tree.
   1) เตรียมของ: choose what goes on the tray. 2) ตักบาตร: the morning alms round. 3) กรวดน้ำ. */
(function () {
  const L = {
    e0: 'เตรียมของใส่บาตร ลากของกินที่เหมาะ ใส่ลงในถาด',
    edone: 'ครบแล้ว ของใส่บาตรต้องเป็นอาหารที่ทำสุกแล้ว พร้อมกิน เพราะพระไม่ได้ทำอาหารเอง',
    g0: 'ตอนเช้าตรู่ พระเดินบิณฑบาตด้วยเท้าเปล่า เราถอดรองเท้าก่อนนะ แตะที่รองเท้าเลย',
    g1: 'ถอดรองเท้าแล้ว เพื่อแสดงความเคารพ พระกำลังเดินมา',
    g2: 'พระเปิดฝาบาตรแล้ว แตะของในถาด ใส่บาตรทีละอย่าง เบาๆ',
    g3: 'ใส่ครบแล้ว แตะปุ่ม นั่งลงพนมมือ',
    g4: 'พระสวดให้พร เราตั้งใจฟัง',
    g5: 'ตักบาตรตอนเช้า คือการแบ่งปันอาหาร และทำบุญ',
    w0: 'กรวดน้ำ แตะค้างที่ปุ่ม ค่อยๆ รินน้ำลงในแก้ว ไม่ให้สายน้ำขาด',
    w1: 'ระหว่างริน ตั้งใจส่งบุญที่ทำ ให้คุณพ่อคุณแม่ ปู่ย่าตายาย และทุกคนที่เรารัก',
    w2: 'รินต่ออีกนิด ค่อยๆ ไม่ให้สายน้ำขาด',
    w3: 'น้ำเต็มแล้ว แตะปุ่ม นำน้ำไปเทที่โคนต้นไม้',
    w4: 'เทน้ำกรวดที่โคนต้นไม้ หรือบนพื้นดิน เป็นการส่งบุญให้ถึง',
    win: 'เก่งมาก!',
  };
  const THINGS = [
    { id: 'rice', em: '🍚', ok: true, name: 'ข้าวสวย', say: 'ข้าวสวยร้อนๆ ใส่บาตรได้' },
    { id: 'curry', em: '🍛', ok: true, name: 'กับข้าว', say: 'กับข้าวที่ทำสุกแล้ว ใส่ถุงหรือกล่อง ใส่บาตรได้' },
    { id: 'banana', em: '🍌', ok: true, name: 'กล้วย', say: 'ผลไม้อย่างกล้วย ใส่บาตรได้' },
    { id: 'milk', em: '🥛', ok: true, name: 'นม', say: 'นมกล่องหรือน้ำดื่ม ใส่บาตรได้' },
    { id: 'raw', em: '🥩', ok: false, name: 'เนื้อดิบ', say: 'ของดิบใส่บาตรไม่ได้ ต้องเป็นอาหารที่ทำสุกแล้ว พร้อมกิน' },
    { id: 'toy', em: '🧸', ok: false, name: 'ของเล่น', say: 'ของเล่นไม่ใช่ของใส่บาตร เราใส่บาตรด้วยอาหาร' },
  ];
  const near = (p, q, r) => Math.hypot(p.x - q.x, p.y - q.y) < r;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function monk(c, x, y, s, bowlOpen) {     // feet at (x, y); the bowl held in front
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e2b08a'; c.fillRect(-22, -12, 16, 12); c.fillRect(6, -12, 16, 12);     // bare feet
    c.fillStyle = '#e8892b'; c.beginPath(); c.moveTo(-40, -8); c.lineTo(-34, -170); c.quadraticCurveTo(0, -190, 34, -170); c.lineTo(40, -8); c.fill();
    c.strokeStyle = '#c96f17'; c.lineWidth = 4; c.beginPath(); c.moveTo(-32, -166); c.lineTo(30, -50); c.stroke();
    c.fillStyle = '#e2b08a'; c.beginPath(); c.arc(0, -206, 30, 0, 7); c.fill();
    c.fillStyle = '#2d3436'; c.beginPath(); c.arc(-10, -206, 3, 0, 7); c.arc(10, -206, 3, 0, 7); c.fill();
    c.strokeStyle = '#2d3436'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, -198, 8, 0.3, Math.PI - 0.3); c.stroke();
    // บาตร: dark round bowl in a strap
    c.fillStyle = '#2d3436'; c.beginPath(); c.arc(-44, -104, 34, 0, 7); c.fill();
    c.fillStyle = '#4a4f55'; c.beginPath(); c.ellipse(-44, -132, 26, 7, 0, 0, 7); c.fill();
    if (!bowlOpen) { c.fillStyle = '#6b7680'; c.beginPath(); c.ellipse(-44, -136, 30, 9, 0, 0, 7); c.fill(); c.fillRect(-48, -146, 8, 10); }
    c.fillStyle = '#e2b08a'; c.beginPath(); c.arc(-14, -110, 10, 0, 7); c.fill();
    c.restore();
  }
  function kid(c, x, y, s, o) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (o.kneel) {
      c.fillStyle = '#2e86de'; c.beginPath(); c.roundRect(-40, -40, 80, 40, 14); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-28, -120, 56, 84, 16); c.fill();
      c.fillStyle = '#f2c29b'; c.beginPath(); c.moveTo(-4, -110); c.lineTo(0, -140); c.lineTo(4, -110); c.fill();
      c.translate(0, 60);
    } else {
      c.fillStyle = '#2e86de'; c.fillRect(-16, -70, 14, 70); c.fillRect(2, -70, 14, 70);
      c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-26, -150, 52, 86, 16); c.fill();
    }
    c.fillStyle = '#f2c29b'; c.beginPath(); c.arc(0, -180, 30, 0, 7); c.fill();
    c.fillStyle = '#2d3436'; c.beginPath(); c.arc(0, -188, 31, Math.PI, 0); c.fill();
    if (o.eyesShut) { c.strokeStyle = '#2d3436'; c.lineWidth = 3; c.beginPath(); c.moveTo(-15, -180); c.lineTo(-6, -180); c.moveTo(6, -180); c.lineTo(15, -180); c.stroke(); }
    else { c.fillStyle = '#2d3436'; c.beginPath(); c.arc(-10, -180, 3.5, 0, 7); c.arc(10, -180, 3.5, 0, 7); c.fill(); }
    c.strokeStyle = '#2d3436'; c.lineWidth = 3; c.beginPath(); c.arc(0, -172, 9, 0.2, Math.PI - 0.2); c.stroke();
    c.restore();
  }
  function dawn(c, GY) {
    const g = c.createLinearGradient(0, 0, 0, GY);
    g.addColorStop(0, '#9ec9ef'); g.addColorStop(0.7, '#ffd9b0'); g.addColorStop(1, '#ffc48a');
    c.fillStyle = g; c.fillRect(-1000, -1500, 3000, 1500 + GY);
    c.fillStyle = 'rgba(255,190,90,0.9)'; c.beginPath(); c.arc(880, GY - 60, 50, 0, 7); c.fill();
  }
  function tray(c, x, y, r) {
    c.fillStyle = '#c0392b'; c.beginPath(); c.ellipse(x, y + 8, r, r * 0.3, 0, 0, 7); c.fill();
    c.fillStyle = '#f1c40f'; c.beginPath(); c.ellipse(x, y, r, r * 0.3, 0, 0, 7); c.fill();
    c.fillStyle = '#d4a017'; c.beginPath(); c.ellipse(x, y, r * 0.82, r * 0.22, 0, 0, 7); c.fill();
  }

  // =====================================================================
  // 1) เตรียมของ
  // =====================================================================
  function prep(api) {
    const T = { x: 500, y: 220 };
    const items = THINGS.map((t, i) => ({ ...t, hx: 140 + i * 144, hy: 470, x: 140 + i * 144, y: 470, res: null, slot: 0 }));
    const S = { drag: null, n: 0, inTray: 0, done: false };
    api.steps(0, THINGS.length); api.buttons([]); api.caption(L.e0);
    function down(p) { for (const t of items) if (t.res === null && near(p, t, 60)) { S.drag = t; return; } }
    function move(p) { if (S.drag) { S.drag.x = p.x; S.drag.y = p.y; } }
    function up() {
      const t = S.drag; S.drag = null; if (!t) return;
      if (near(t, T, 190)) {
        t.res = t.ok; S.n++; api.steps(S.n, THINGS.length); api.caption(t.say);
        if (t.ok) { const k = S.inTray++; t.x = T.x - 120 + k * 80; t.y = T.y - 20; api.tone(880, 0.12, 'triangle', 0.12); api.buzz(15); }
        else { t.x = t.hx; t.y = t.hy; api.tone(220, 0.18, 'sine', 0.12); api.buzz(8); }
        if (S.n === THINGS.length && !S.done) { S.done = true; setTimeout(() => { api.caption(L.edone, true); api.sayChain([L.edone, L.win]); api.win(); }, 4500); }
      } else { t.x = t.hx; t.y = t.hy; }
    }
    function draw(c, now) {
      c.fillStyle = '#fff3d6'; c.fillRect(-1000, -1500, 3000, 3200);
      c.fillStyle = '#d9a066'; c.fillRect(-1000, 400, 3000, 1200);
      tray(c, T.x, T.y + 30, 220);
      if (!S.drag && !S.done) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 5; c.setLineDash([12, 8]); c.beginPath(); c.ellipse(T.x, T.y + 30, 240, 90, 0, 0, 7); c.stroke(); c.setLineDash([]); }
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.roundRect(60, 410, 880, 140, 30); c.fill();
      c.textAlign = 'center'; c.textBaseline = 'middle';
      for (const t of items) {
        if (t === S.drag) continue;
        c.font = '66px serif'; c.fillText(t.em, t.x, t.y);
        if (t.res !== true) { c.fillStyle = '#2d3436'; c.font = '600 16px Mitr'; c.fillText(t.name, t.hx, t.hy + 50); }
        if (t.res === false) { c.font = '28px serif'; c.fillText('❌', t.hx + 42, t.hy - 36); }
        if (t.res === true) { c.font = '26px serif'; c.fillText('✅', t.x + 30, t.y - 34); }
      }
      if (S.drag) { c.font = '80px serif'; c.fillText(S.drag.em, S.drag.x, S.drag.y); }
      c.textBaseline = 'alphabetic';
    }
    return { bg: '#fff3d6', focus: [60, 940], draw, down, move, up, action() {} };
  }

  // =====================================================================
  // 2) ตักบาตร
  // =====================================================================
  function give(api) {
    const GY = 545, KID = { x: 300, y: GY }, STOP = 600;
    const FOOD = ['🍚', '🍛', '🍌', '🥛'].map((em, i) => ({ em, x: 230 + i * 50, y: 428, st: 0, t: 0 }));
    const S = { step: 0, shoes: false, mx: 1150, walk: false, open: false, kneel: false, chant: 0, n: 0, t: 0, leave: false };
    api.steps(0, 4); api.buttons([]); api.caption(L.g0);
    const bowl = () => ({ x: S.mx - 44 * 0.95, y: GY - 136 * 0.95 });
    function down(p) {
      if (S.step === 0 && p.x > 220 && p.x < 380 && p.y > 500 && p.y < 610) {
        S.shoes = true; S.step = 1; S.walk = true; api.steps(1, 4); api.caption(L.g1); api.tone(600, 0.1, 'triangle', 0.1); api.buzz(10);
        return;
      }
      if (S.step === 2) for (const f of FOOD) if (!f.st && near(p, f, 50)) {
        f.st = 1; f.t = 0; f.x0 = f.x; f.y0 = f.y; api.tone(700 + S.n * 80, 0.1, 'triangle', 0.1); api.buzz(8);
        return;
      }
    }
    function action(id) {
      if (id === 'sit' && S.step === 3) {
        S.kneel = true; S.step = 4; api.buttons([]); api.steps(4, 4); S.chant = 0.01;
        api.caption(L.g4);
        // a soft chanting hum
        [196, 196, 220, 196, 175, 196].forEach((f, i) => setTimeout(() => api.tone(f, 0.9, 'sine', 0.07), i * 800));
        setTimeout(() => { api.caption(L.g5, true); api.sayChain([L.g5, L.win]); api.win(); S.leave = true; S.kneel = false; }, 5200);
      }
    }
    function tick(dt) {
      S.t += dt;
      if (S.walk) { S.mx = Math.max(STOP, S.mx - dt * 110); if (S.mx <= STOP) { S.walk = false; S.open = true; S.step = 2; api.steps(2, 4); api.caption(L.g2); api.tone(500, 0.1, 'sine', 0.08); } }
      for (const f of FOOD) if (f.st === 1) {
        f.t = Math.min(1, f.t + dt * 1.6); const b = bowl();
        f.x = f.x0 + (b.x - f.x0) * f.t; f.y = f.y0 + (b.y - 20 - f.y0) * f.t - Math.sin(f.t * Math.PI) * 120;
        if (f.t >= 1) {
          f.st = 2; S.n++; api.noise(0.12, 500, 0.12, 'lowpass');
          if (S.n === FOOD.length) { S.open = false; S.step = 3; api.caption(L.g3); api.buttons([{ id: 'sit', label: '🙏 นั่งพนมมือ' }]); }
        }
      }
      if (S.leave) S.mx -= dt * 90;
    }
    function draw(c, now) {
      dawn(c, GY);
      for (let i = -2; i < 8; i++) { const x = i * 200; c.fillStyle = ['#f6d1a8', '#f9e4c8', '#e8c39e'][((i % 3) + 3) % 3]; c.fillRect(x, 200, 196, 240); c.fillStyle = '#8a5a2b'; c.fillRect(x + 70, 340, 56, 100); }
      c.fillStyle = '#9aa7b3'; c.fillRect(-1000, 440, 3000, 1400);
      c.fillStyle = '#cfd6dd'; c.fillRect(-1000, GY - 20, 3000, 1400);          // footpath
      // kid with the tray
      kid(c, KID.x, KID.y, 1, { kneel: S.kneel || S.step === 4, eyesShut: S.step === 4 && !S.leave });
      if (S.step < 4) { tray(c, 300, 458, 110); for (const f of FOOD) if (f.st === 0) { c.font = '44px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(f.em, f.x, f.y); } }
      c.textBaseline = 'alphabetic';
      // shoes
      c.font = '50px serif'; c.textAlign = 'center';
      if (!S.shoes) { c.fillText('👟', 285, 563); c.fillText('👟', 320, 563); c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 5; c.beginPath(); c.roundRect(230, 515, 140, 70, 24); c.stroke(); }
      else { c.fillText('👟', 140, 585); c.fillText('👟', 175, 585); }
      monk(c, S.mx, GY, 0.95, S.open);
      for (const f of FOOD) if (f.st === 1) { c.font = '44px serif'; c.textBaseline = 'middle'; c.fillText(f.em, f.x, f.y); c.textBaseline = 'alphabetic'; }
      if (S.step === 2) for (const f of FOOD) if (!f.st) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 3; c.beginPath(); c.arc(f.x, f.y, 28, 0, 7); c.stroke(); }
      if (S.step === 4 && !S.leave) { c.font = '44px serif'; c.fillText('🙏', KID.x, KID.y - 120); for (let k = 0; k < 3; k++) { c.fillStyle = `rgba(255,217,61,${0.5 + 0.5 * Math.sin(now / 300 + k)})`; c.font = '30px serif'; c.fillText('✨', S.mx - 80 + k * 60, GY - 260 - k * 10); } }
    }
    return { bg: '#ffd9b0', focus: [100, 900], tick, draw, down, action };
  }

  // =====================================================================
  // 3) กรวดน้ำ
  // =====================================================================
  function pour(api) {
    const GY = 560, CUP = { x: 420, y: 500 }, TREE = { x: 800, y: GY };
    const S = { step: 0, hold: false, fill: 0, said: {}, gap: 0, move: 0, bloom: 0, wet: 0 };
    let trickle = null;
    api.steps(0, 2); api.caption(L.w0);
    api.buttons([{ id: 'pour', label: '💧 รินน้ำ (แตะค้าง)', hold: true }]);
    function action(id, holding) {
      if (id === 'pour') {
        const was = S.hold; S.hold = !!holding && S.step === 0;
        if (S.hold && !trickle) { trickle = api.noiseLoop(2200, 'bandpass', 3); trickle.set(0.06); }
        if (!S.hold && trickle) { trickle.stop(); trickle = null; }
        if (was && !S.hold && S.step === 0 && S.fill > 0.05 && S.fill < 1) api.caption(L.w2);
      }
      if (id === 'tree' && S.step === 1) { S.step = 2; api.buttons([]); }
    }
    function tick(dt) {
      if (S.hold) {
        S.fill = Math.min(1, S.fill + dt / 7);
        if (S.fill > 0.25 && !S.said.w1) { S.said.w1 = 1; api.caption(L.w1); }
        if (S.fill >= 1) { S.step = 1; S.hold = false; if (trickle) { trickle.stop(); trickle = null; } api.steps(1, 2); api.caption(L.w3); api.buttons([{ id: 'tree', label: '🌳 เทที่โคนต้นไม้' }]); }
      }
      if (S.step === 2) {
        S.move = Math.min(1, S.move + dt * 0.8);
        if (S.move >= 1) { S.wet = Math.min(1, S.wet + dt * 0.8); S.bloom = Math.min(1, S.bloom + dt * 0.6); }
        if (S.bloom >= 1 && !S.said.done) { S.said.done = 1; api.steps(2, 2); api.caption(L.w4, true); api.sayChain([L.w4, L.win]); api.win(); }
      }
    }
    function draw(c, now) {
      c.fillStyle = '#fff3d6'; c.fillRect(-1000, -1500, 3000, 1500 + GY);
      c.fillStyle = '#9bd36a'; c.fillRect(-1000, GY, 3000, 1200);
      // tree
      c.fillStyle = '#8a5a2b'; c.fillRect(TREE.x - 22, GY - 260, 44, 260);
      c.fillStyle = '#5fb83c'; for (const [dx, dy, r] of [[-70, -280, 80], [10, -330, 96], [80, -270, 80], [0, -240, 80]]) { c.beginPath(); c.arc(TREE.x + dx, GY + dy, r, 0, 7); c.fill(); }
      if (S.bloom > 0) for (let k = 0; k < 14; k++) { const a = k * 2.4, r = 40 + (k * 37) % 70; c.globalAlpha = S.bloom; c.font = (22 + 8 * S.bloom) + 'px serif'; c.textAlign = 'center'; c.fillText('🌼', TREE.x + Math.cos(a) * r * 1.3, GY - 290 + Math.sin(a) * r * 0.8); }
      c.globalAlpha = 1;
      if (S.wet > 0) { c.fillStyle = `rgba(90,70,40,${S.wet * 0.5})`; c.beginPath(); c.ellipse(TREE.x - 40, GY + 6, 70 * S.wet, 14, 0, 0, 7); c.fill(); }
      // kneeling child holding the jug
      kid(c, 250, GY, 1.1, { kneel: true, eyesShut: S.hold });
      const cx = S.step === 2 ? CUP.x + (TREE.x - 90 - CUP.x) * S.move : CUP.x, cy = S.step === 2 ? CUP.y - Math.sin(S.move * Math.PI) * 80 : CUP.y;
      // jug (เต้าน้ำ): round body, spout toward the cup
      if (S.step < 2) {
        c.save(); c.translate(330, 360); c.rotate(S.hold ? 0.55 : 0.15);
        c.fillStyle = '#b8955a'; c.strokeStyle = '#8a6a3b'; c.lineWidth = 3;
        c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.stroke();
        c.fillRect(-10, -62, 20, 26); c.beginPath(); c.moveTo(30, -20); c.lineTo(78, -36); c.lineTo(80, -28); c.lineTo(36, -6); c.fill();
        c.restore();
        if (S.hold) { c.strokeStyle = 'rgba(78,168,222,0.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(CUP.x - 10, 338); c.lineTo(CUP.x - 6, cy - 10 - 60 * S.fill * 0); c.stroke(); }
      }
      // the cup
      c.save(); c.translate(cx, cy); if (S.step === 2 && S.move >= 1) c.rotate(-1.2);
      c.fillStyle = 'rgba(220,240,255,0.7)'; c.strokeStyle = '#9ab'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-30, -70); c.lineTo(-24, 0); c.lineTo(24, 0); c.lineTo(30, -70); c.closePath(); c.fill(); c.stroke();
      const f = S.step === 2 ? 1 - S.wet : S.fill;
      if (f > 0) { c.fillStyle = 'rgba(78,168,222,0.8)'; c.beginPath(); const top = -66 * f; c.moveTo(-24 - (top / -70) * 6, top); c.lineTo(-24, 0); c.lineTo(24, 0); c.lineTo(24 + (top / -70) * 6, top); c.closePath(); c.fill(); }
      c.restore();
      if (S.step === 2 && S.move >= 1 && S.wet < 1) { c.strokeStyle = 'rgba(78,168,222,0.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(cx + 50, cy - 40); c.quadraticCurveTo(cx + 70, cy, cx + 60, GY); c.stroke(); }
      // fill meter
      if (S.step === 0) { c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(300, 40, 400, 26, 13); c.fill(); c.fillStyle = '#4ea8de'; c.beginPath(); c.roundRect(304, 44, 392 * S.fill, 18, 9); c.fill(); }
    }
    return { bg: '#fff3d6', focus: [120, 920], tick, draw, action, destroy() { if (trickle) trickle.stop(); } };
  }

  window.TOPICS.push({
    id: 'alms', emoji: '🙏', title: 'ตักบาตร', desc: 'ตักบาตรตอนเช้า เตรียมของ ใส่บาตร นั่งรับพร และกรวดน้ำ',
    items: [
      { id: 'prep', emoji: '🍚', title: 'เตรียมของ' },
      { id: 'give', emoji: '🙏', title: 'ตักบาตร' },
      { id: 'pour', emoji: '💧', title: 'กรวดน้ำ' },
    ],
    lines: () => [...Object.values(L), ...THINGS.map(t => t.say)],
    create(api, itemId) { return itemId === 'give' ? give(api) : itemId === 'pour' ? pour(api) : prep(api); },
  });
})();
