/* ทำไมนะ? — 🚽 ชักโครกทำงานยังไง
   1) cut-away flush: press the button → a chain lifts the rubber flapper → the tank's water rushes
      into the bowl through the rim → the big rush of water pushes everything over the trap's
      weir and down the waste pipe → the flapper drops shut → mains water refills the tank, the
      float rises with the water and shuts the fill valve when the tank is full. Some water always
      stays in the trap. Dual-flush: the small button uses less water (for pee).
   2) คอห่าน (the trap): the water held in the U-bend blocks smelly gas from the sewer pipe. A floor
      drain that isn't used for a long time dries out and starts to smell — pour water in to fix it.
   3) what may be flushed: only pee, poo and toilet paper (it breaks up in water). Wet wipes don't
      break up and clog the pipes; toys, food scraps and plasters go in the bin. */
(function () {
  const L = {
    f0: 'อึเสร็จแล้ว แตะปุ่มบนถังน้ำ กดชักโครกเลย',
    f1: 'โซ่ดึงฝายางที่ก้นถังให้ยกขึ้น น้ำในถังไหลลงโถอย่างแรง ผ่านรูรอบขอบโถ',
    f2: 'น้ำจำนวนมากล้นข้ามคอห่าน พาทั้งน้ำและอึ ไหลลงท่อ ไปที่ถังบำบัดน้ำเสีย',
    f3: 'น้ำในถังหมดแล้ว ฝายางปิดลง น้ำประปาไหลเข้าถังใหม่ ลูกลอยลอยสูงขึ้นตามน้ำ',
    f4: 'ลูกลอยขึ้นไปสุด ไปดันวาล์วให้ปิด น้ำประปาก็หยุดไหล',
    f5: 'น้ำส่วนหนึ่งค้างอยู่ในคอห่านเสมอ คอยกันกลิ่นเหม็นจากท่อ',
    f6: 'ชักโครกสองปุ่ม ปุ่มเล็กใช้น้ำน้อยกว่า สำหรับฉี่ ปุ่มใหญ่สำหรับอึ ช่วยกันประหยัดน้ำนะ',
    t0: 'นี่คือคอห่าน ท่อที่โค้งเป็นรูปตัวยู ใต้ชักโครกและใต้ท่อระบายน้ำที่พื้น',
    t1: 'น้ำที่ขังอยู่ในคอห่าน กั้นกลิ่นเหม็นจากท่อน้ำเสียไว้ ไม่ให้ขึ้นมาในห้อง',
    t2: 'แตะปุ่ม ทำให้น้ำในคอห่านแห้ง ดูซิว่าจะเกิดอะไรขึ้น',
    t3: 'แย่แล้ว ไม่มีน้ำกั้น กลิ่นเหม็นลอยขึ้นมาในห้องเลย',
    t4: 'ท่อระบายน้ำที่ไม่ได้ใช้นานๆ น้ำในคอห่านจะแห้ง แก้ได้ง่ายๆ แค่เทน้ำลงไป',
    t5: 'น้ำกลับมากั้นแล้ว กลิ่นเหม็นขึ้นมาไม่ได้อีก',
    w0: 'ลากของไปทิ้งลงชักโครก ดูซิว่าอะไรทิ้งได้ อะไรต้องทิ้งถังขยะ',
    wdone: 'ชักโครกทิ้งได้แค่ ฉี่ อึ และกระดาษชำระ นอกนั้นทิ้งถังขยะนะ',
    win: 'เก่งมาก!',
  };
  const THINGS = [
    { id: 'tp', em: '🧻', ok: true, name: 'กระดาษชำระ', say: 'กระดาษชำระยุ่ยในน้ำได้ ทิ้งลงชักโครกได้' },
    { id: 'poo', em: '💩', ok: true, name: 'อึ', say: 'อึ ทิ้งลงชักโครกได้ แล้วกดน้ำตามด้วยนะ' },
    { id: 'wipe', em: null, ok: false, name: 'ทิชชู่เปียก', say: 'ทิชชู่เปียกไม่ยุ่ยในน้ำ จะไปอุดตันท่อ ต้องทิ้งถังขยะ' },
    { id: 'toy', em: '🧸', ok: false, name: 'ของเล่น', say: 'ของเล่นทำให้ท่ออุดตัน ห้ามทิ้งลงชักโครกนะ' },
    { id: 'food', em: '🍗', ok: false, name: 'เศษอาหาร', say: 'เศษอาหารทิ้งถังขยะ ไม่ทิ้งลงชักโครก' },
    { id: 'plaster', em: '🩹', ok: false, name: 'พลาสเตอร์', say: 'พลาสเตอร์ปิดแผลไม่ยุ่ยในน้ำ ทิ้งถังขยะนะ' },
  ];
  const near = (p, q, r) => Math.hypot(p.x - q.x, p.y - q.y) < r;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  function along(pts, u) {                  // point at fraction u of a polyline
    let tot = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    let d = clamp(u, 0, 1) * tot;
    for (let i = 0; i < seg.length; i++) {
      if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] ? Math.min(1, d / seg[i]) : 0; return { x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, y: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k }; }
      d -= seg[i];
    }
    return { x: pts[0][0], y: pts[0][1] };
  }
  function label(c, t, x, y, al) {
    c.font = '600 19px Mitr'; c.textAlign = al || 'center';
    const w = c.measureText(t).width + 16, x0 = al === 'left' ? x - 8 : al === 'right' ? x - w + 8 : x - w / 2;
    c.fillStyle = 'rgba(255,255,255,0.88)'; c.beginPath(); c.roundRect(x0, y - 20, w, 28, 12); c.fill();
    c.fillStyle = '#2d3436'; c.fillText(t, x, y);
  }
  function wall(c) {
    c.fillStyle = '#e8f4f8'; c.fillRect(-1000, -1500, 3000, 2140);
    c.fillStyle = 'rgba(0,0,0,0.04)'; for (let x = -1000; x < 2000; x += 80) c.fillRect(x, -1500, 2, 2140);
    for (let y = 0; y < 560; y += 80) c.fillRect(-1000, y, 3000, 2);
    c.fillStyle = '#b8c4cc'; c.fillRect(-1000, 560, 3000, 1200);
  }

  // =====================================================================
  // 1) THE FLUSH (cut-away)
  // =====================================================================
  function flush(api) {
    const TK = { x0: 560, x1: 860, y0: 70, y1: 250 };              // tank
    const BTN = { x: 740, y: 36 };
    const BOWL = [[250, 308], [580, 308], [560, 360], [510, 420], [455, 450], [400, 452], [330, 425], [275, 370]];
    // the trapway leaves the bottom of the bowl, climbs BEHIND the bowl's back wall to the weir, then drops to the floor outlet
    const TRAP = [[440, 448], [470, 480], [540, 470], [565, 385], [590, 385], [605, 470], [605, 620]];
    const WEIR = 402, REST = 402, HIGH = 340, LOW = 444;
    const S = { ph: 'idle', T: 1, flap: 0, bowl: REST, poo: 0, rim: [], wash: [], said: {}, t: 0, valve: 0 };
    let gurgle = null;
    api.steps(0, 4); api.buttons([]); api.caption(L.f0);
    const fullY = TK.y0 + 40, emptyY = TK.y1 - 10;
    const waterY = () => emptyY - (emptyY - fullY) * S.T;
    function start() {
      if (S.ph !== 'idle') return;
      S.ph = 'open'; S.t = 0; api.steps(1, 4); api.caption(L.f1); api.buzz(20);
      api.tone(300, 0.08, 'square', 0.06);
      gurgle = api.noiseLoop(500, 'lowpass', 1); gurgle.set(0.25);
    }
    function down(p) { if (near(p, BTN, 80)) start(); }
    function tick(dt) {
      S.t += dt;
      if (S.ph === 'open') {
        S.flap = Math.min(1, S.flap + dt * 4);
        S.T = Math.max(0, S.T - dt / 2.2);
        S.bowl = Math.max(HIGH, S.bowl - dt * 50);
        if (Math.random() < dt * 60) S.rim.push({ u: 0, k: Math.random() });
        if (S.T < 0.35) { S.ph = 'drain'; S.t = 0; api.steps(2, 4); api.caption(L.f2); if (gurgle) gurgle.set(0.4, 300); }
      } else if (S.ph === 'drain') {
        S.T = Math.max(0, S.T - dt / 2.2);
        S.bowl = Math.min(LOW, S.bowl + dt * 90);
        S.poo = Math.min(1, S.poo + dt / 2.4);
        if (Math.random() < dt * 50) S.wash.push({ u: 0, o: rnd(-10, 10) });
        if (S.poo >= 1 && S.T <= 0.02) {
          S.ph = 'refill'; S.t = 0; api.steps(3, 4); if (gurgle) { gurgle.stop(); gurgle = null; }
          gurgle = api.noiseLoop(1800, 'bandpass', 2); gurgle.set(0.05);
          setTimeout(() => { if (S.ph === 'refill') api.caption(L.f3); }, 900);
        }
      } else if (S.ph === 'refill') {
        S.flap = Math.max(0, S.flap - dt * 3);
        S.T = Math.min(1, S.T + dt / 7);
        S.bowl = Math.max(REST, S.bowl - dt * 14);
        if (S.T >= 1) {
          S.ph = 'done'; S.valve = 1; api.steps(4, 4); if (gurgle) { gurgle.stop(); gurgle = null; }
          api.tone(660, 0.12, 'triangle', 0.1);
          api.caption(L.f4, true); api.sayChain([L.f4, L.f5, L.f6, L.win]); api.win();
          api.buttons([{ id: 'redo', label: '🔄 ชักโครกอีกครั้ง', alt: true }]);
        }
      }
      for (const r of S.rim) r.u += dt * 1.6;
      S.rim = S.rim.filter(r => r.u < 1);
      for (const w of S.wash) w.u += dt * 0.9;
      S.wash = S.wash.filter(w => w.u < 1);
    }
    function draw(c, now) {
      wall(c);
      // mains water pipe from the wall into the fill valve
      c.strokeStyle = '#9aa7b3'; c.lineWidth = 16; c.lineCap = 'round';
      c.beginPath(); c.moveTo(960, 420); c.lineTo(900, 420); c.lineTo(900, 300); c.lineTo(830, 300); c.lineTo(830, TK.y1); c.stroke();
      if (S.ph === 'refill') { c.fillStyle = '#4ea8de'; for (let k = 0; k < 6; k++) { const u = ((now / 600) + k / 6) % 1, q = along([[960, 420], [900, 420], [900, 300], [830, 300], [830, 250]], u); c.beginPath(); c.arc(q.x, q.y, 5, 0, 7); c.fill(); } }
      // the bowl (white china), cut in half
      c.fillStyle = '#fbfbfb'; c.strokeStyle = '#c6ced6'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(220, 300); c.lineTo(635, 300); c.lineTo(635, 560); c.lineTo(330, 560); c.quadraticCurveTo(230, 480, 220, 300); c.fill(); c.stroke();
      // bowl inside + water
      c.save(); c.beginPath(); BOWL.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath();
      c.fillStyle = '#eef5f9'; c.fill(); c.clip();
      c.fillStyle = 'rgba(78,168,222,0.75)'; c.fillRect(200, S.bowl, 420, 300);
      c.restore();
      c.strokeStyle = '#c6ced6'; c.lineWidth = 5; c.beginPath(); BOWL.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.stroke();
      // rim channel
      c.fillStyle = '#dfe6ec'; c.fillRect(240, 300, 360, 14);
      // the trap (คอห่าน) + waste pipe
      c.strokeStyle = '#c6ced6'; c.lineWidth = 50; c.lineJoin = 'round'; c.lineCap = 'butt';
      c.beginPath(); TRAP.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
      c.strokeStyle = '#eef5f9'; c.lineWidth = 38; c.stroke();
      c.save(); c.beginPath(); c.rect(380, S.ph === 'drain' ? 0 : Math.max(S.bowl, WEIR), 260, 400); c.clip();
      c.strokeStyle = 'rgba(78,168,222,0.75)'; c.lineWidth = 38;
      c.beginPath(); TRAP.slice(0, S.ph === 'drain' ? 7 : 4).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
      c.restore();
      c.fillStyle = 'rgba(78,168,222,0.85)'; for (const w of S.wash) { const q = along(TRAP, w.u); c.beginPath(); c.arc(q.x + w.o * 0.5, q.y, 7, 0, 7); c.fill(); }
      // the poo rides the water down
      c.font = '46px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      if (S.poo < 1) { const q = S.poo > 0 ? along(TRAP, S.poo) : { x: 410, y: S.bowl - 14 + Math.sin(now / 400) * 3 }; c.fillText('💩', q.x, q.y); }
      c.textBaseline = 'alphabetic';
      // the tank
      c.fillStyle = '#fbfbfb'; c.strokeStyle = '#c6ced6'; c.lineWidth = 8;
      c.beginPath(); c.roundRect(TK.x0, TK.y0, TK.x1 - TK.x0, TK.y1 - TK.y0, 14); c.fill(); c.stroke();
      c.fillStyle = '#f0f3f6'; c.beginPath(); c.roundRect(TK.x0 - 10, TK.y0 - 22, TK.x1 - TK.x0 + 20, 26, 10); c.fill(); c.stroke();   // lid
      c.fillStyle = 'rgba(78,168,222,0.6)'; c.fillRect(TK.x0 + 6, waterY(), TK.x1 - TK.x0 - 12, TK.y1 - 6 - waterY());
      // overflow tube
      c.fillStyle = '#b8c4cc'; c.fillRect(682, TK.y0 + 20, 16, TK.y1 - TK.y0 - 30);
      // tank → bowl pipe
      c.fillStyle = '#c6ced6'; c.fillRect(630, TK.y1, 44, 50); c.fillRect(560, 284, 114, 26);
      if (S.ph === 'open' || S.ph === 'drain') { c.fillStyle = 'rgba(78,168,222,0.85)'; c.fillRect(638, TK.y1, 28, 44); c.fillRect(566, 288, 102, 18); }
      for (const r of S.rim) { const x = 575 - r.u * 300, y = 318 + r.u * 30 + r.k * 30; c.fillStyle = 'rgba(78,168,222,0.85)'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }
      // flapper on a hinge + chain to the lever under the button
      const fa = -S.flap * 1.1;
      c.save(); c.translate(625, TK.y1 - 8); c.rotate(fa);
      c.fillStyle = '#e1552a'; c.beginPath(); c.roundRect(0, -8, 56, 16, 8); c.fill(); c.restore();
      const fx = 625 + Math.cos(fa) * 46, fy = TK.y1 - 8 + Math.sin(fa) * 46;
      const press = S.ph === 'open' ? 1 : 0;
      c.strokeStyle = '#6b6b6b'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(fx, fy); c.lineTo(670, TK.y0 + 10 - press * 18); c.stroke(); c.setLineDash([]);
      c.strokeStyle = '#8a95a0'; c.lineWidth = 8; c.beginPath(); c.moveTo(670, TK.y0 + 10 - press * 18); c.lineTo(BTN.x, TK.y0 + 6); c.stroke();
      // fill valve + float arm
      c.fillStyle = '#9aa7b3'; c.fillRect(818, 120, 24, TK.y1 - 120);
      const fyBall = Math.min(waterY(), TK.y1 - 40);
      c.strokeStyle = '#6b6b6b'; c.lineWidth = 6; c.beginPath(); c.moveTo(830, 130); c.lineTo(760, fyBall - 10); c.stroke();
      c.fillStyle = '#ffd93d'; c.strokeStyle = '#d4a017'; c.lineWidth = 3; c.beginPath(); c.arc(752, fyBall, 22, 0, 7); c.fill(); c.stroke();
      if (S.ph === 'refill') { c.fillStyle = 'rgba(78,168,222,0.85)'; for (let k = 0; k < 4; k++) { const y = 130 + ((now / 4 + k * 30) % 120); if (y > waterY()) continue; c.beginPath(); c.arc(848, y, 4, 0, 7); c.fill(); } }
      // button
      const pulse = S.ph === 'idle' ? 0.5 + 0.5 * Math.sin(now / 200) : 0;
      c.fillStyle = '#c9ced6'; c.beginPath(); c.arc(BTN.x - 22, BTN.y + 2, 16, 0, 7); c.fill();
      c.fillStyle = S.ph === 'open' ? '#e54b82' : '#ff6b9d'; c.beginPath(); c.arc(BTN.x + 14, BTN.y + (press ? 4 : 0), 24, 0, 7); c.fill();
      if (pulse) { c.strokeStyle = `rgba(229,75,130,${pulse})`; c.lineWidth = 5; c.beginPath(); c.arc(BTN.x + 14, BTN.y, 40, 0, 7); c.stroke(); c.fillStyle = '#e54b82'; c.font = '700 40px Mitr'; c.textAlign = 'center'; c.fillText('👇', BTN.x + 14, BTN.y - 52 + Math.sin(now / 200) * 6); }
      // labels
      label(c, 'ถังพักน้ำ', 610, TK.y0 + 30, 'left');
      label(c, 'ลูกลอย', 700, fyBall + 52);
      label(c, 'ฝายาง', 560, TK.y1 + 40, 'right');
      label(c, 'คอห่าน', 645, 410, 'left');
      label(c, 'ไปท่อน้ำเสีย ⬇', 645, 540, 'left');
      label(c, 'น้ำประปา', 940, 400, 'right');
      if (S.valve) { c.font = '30px serif'; c.textAlign = 'center'; c.fillText('✋', 866, 120); }
    }
    const scene = { bg: '#e8f4f8', focus: [200, 960], tick, draw, down, destroy() { if (gurgle) gurgle.stop(); } };
    scene.action = (id) => { if (id === 'redo') { scene.destroy(); Object.assign(scene, flush(api)); } };
    return scene;
  }

  // =====================================================================
  // 2) THE TRAP (คอห่าน) blocks sewer smells
  // =====================================================================
  function trap(api) {
    // U-bend: left leg x=330, bottom arc centre (430, 430) r 100, right leg x=530 up to the weir, then over to the drop pipe x=700
    const GAS = [[700, 720], [700, 280], [600, 240], [530, 300], [530, 430], [500, 510], [430, 530], [360, 510], [330, 430], [330, 150], [330, 60]];
    const WATER_REST = 320, DRY = 560;
    const S = { step: 0, wl: WATER_REST, target: WATER_REST, gas: [], stink: 0, pour: [] };
    api.steps(0, 3); api.caption(L.t0, true); api.sayChain([L.t0, L.t1, L.t2]);
    api.buttons([{ id: 'dry', label: '🌵 ทำให้น้ำแห้ง' }]);
    function action(id) {
      if (id === 'dry' && S.step === 0) { S.step = 1; S.target = DRY; api.steps(1, 3); api.buttons([]); setTimeout(() => { api.caption(L.t3, true); api.sayChain([L.t3, L.t4]); api.buttons([{ id: 'pour', label: '🚿 เทน้ำลงไป' }]); }, 2500); }
      if (id === 'pour' && S.step === 1) { S.step = 2; S.target = WATER_REST; api.steps(2, 3); api.buttons([]); api.noise(1.4, 800, 0.2, 'lowpass'); for (let i = 0; i < 40; i++) S.pour.push({ x: 330 + rnd(-14, 14), y: -40 - i * 18 }); }
      if (id === 'redo') { S.step = 0; S.target = DRY; S.wl = WATER_REST; S.target = WATER_REST; api.steps(0, 3); api.caption(L.t2); api.buttons([{ id: 'dry', label: '🌵 ทำให้น้ำแห้ง' }]); }
    }
    // u where the gas path meets the water on the right leg (gas stops there)
    function blockU() {
      if (S.wl >= 520) return 2;
      // segment 3→4 is the right leg, x=530 from y 300 down to 430
      const tot = [], P = GAS; let acc = 0; for (let i = 1; i < P.length; i++) { acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); tot.push(acc); }
      const yHit = clamp(S.wl, 300, 430), before = tot[2] + (yHit - 300);
      return before / acc;
    }
    function tick(dt) {
      S.wl += clamp(S.target - S.wl, -dt * 140, dt * 260);
      if (Math.random() < dt * 8) S.gas.push({ u: 0, o: rnd(-12, 12), a: 1 });
      const bu = blockU();
      for (const g of S.gas) { g.u += dt * 0.12; if (g.u > bu) { g.u = bu; g.a -= dt * 1.2; } }
      S.gas = S.gas.filter(g => g.a > 0 && g.u < 1);
      const escaping = S.gas.filter(g => g.u > 0.93).length;
      S.stink += ((escaping > 0 ? 1 : 0) - S.stink) * Math.min(1, dt * 1.5);
      for (const p of S.pour) p.y += dt * 700;
      S.pour = S.pour.filter(p => p.y < S.wl);
      if (S.step === 2 && S.wl <= WATER_REST + 2 && !S.pour.length) {
        S.step = 3; api.steps(3, 3); api.caption(L.t5, true); api.sayChain([L.t5, L.win]); api.win();
        api.buttons([{ id: 'redo', label: '🔄 ลองอีกครั้ง', alt: true }]);
      }
    }
    function pipe(c, w, col) {
      c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'butt';
      c.beginPath(); c.moveTo(330, 150); c.lineTo(330, 430); c.arc(430, 430, 100, Math.PI, 0, true); c.lineTo(530, 300); c.quadraticCurveTo(530, 250, 600, 250); c.quadraticCurveTo(700, 250, 700, 330); c.lineTo(700, 760); c.stroke();
    }
    function draw(c, now) {
      c.fillStyle = '#e8f4f8'; c.fillRect(-1000, -1500, 3000, 1650);
      c.fillStyle = '#9c8a74'; c.fillRect(-1000, 150, 3000, 1600);          // under the floor
      c.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 40; i++) c.fillRect((i * 137) % 1400 - 200, 180 + (i * 89) % 520, 18, 10);
      c.fillStyle = '#b8c4cc'; c.fillRect(-1000, 130, 3000, 22);            // floor tiles
      // floor drain grate
      c.fillStyle = '#8a95a0'; c.beginPath(); c.roundRect(280, 124, 100, 18, 6); c.fill();
      c.strokeStyle = '#5c6670'; c.lineWidth = 3; for (let x = 290; x < 380; x += 14) { c.beginPath(); c.moveTo(x, 127); c.lineTo(x, 139); c.stroke(); }
      pipe(c, 92, '#8a95a0'); pipe(c, 74, '#dfe6ec');
      // the water seal: the pipe stroked blue only below the water line
      c.save(); c.beginPath(); c.rect(250, S.wl, 330, 400); c.clip(); pipe(c, 74, 'rgba(78,168,222,0.85)'); c.restore();
      if (S.wl < 520) { c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(296, S.wl - 2, 68, 4); c.fillRect(496, S.wl - 2, 68, 4); }
      c.fillStyle = 'rgba(78,168,222,0.9)'; for (const p of S.pour) { c.beginPath(); c.arc(p.x, p.y, 6, 0, 7); c.fill(); }
      // smelly gas
      for (const g of S.gas) {
        const q = along(GAS, g.u);
        c.fillStyle = `rgba(120,170,60,${0.55 * g.a})`; c.beginPath(); c.arc(q.x + g.o, q.y + Math.sin(now / 300 + g.o) * 4, 13, 0, 7); c.fill();
      }
      if (S.stink > 0.05) {
        c.globalAlpha = S.stink;
        c.strokeStyle = 'rgba(110,160,50,0.8)'; c.lineWidth = 6;
        for (let k = 0; k < 3; k++) { const x = 300 + k * 30; c.beginPath(); for (let y = 120; y > 20; y -= 5) c.lineTo(x + Math.sin(y / 14 + now / 300 + k) * 10, y); c.stroke(); }
        c.globalAlpha = 1;
      }
      c.font = '76px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(S.stink > 0.4 ? '🤢' : '🙂', 140, 70); c.textBaseline = 'alphabetic';
      label(c, 'คอห่าน (น้ำกั้นกลิ่น)', 430, 600);
      label(c, 'ท่อน้ำเสีย 🦨', 735, 560, 'left');
      label(c, 'ท่อระบายน้ำที่พื้น', 400, 112, 'left');
    }
    return { bg: '#e8f4f8', focus: [80, 900], tick, draw, action };
  }

  // =====================================================================
  // 3) WHAT MAY BE FLUSHED?
  // =====================================================================
  function what(api) {
    const T = { x: 330, y: 230 }, BIN = { x: 760, y: 270 };
    const tray = THINGS.map((t, i) => ({ ...t, hx: 150 + i * 140, hy: 470, x: 150 + i * 140, y: 470, tested: null, anim: null }));
    const S = { drag: null, tested: 0, done: false, swirl: 0 };
    api.steps(0, THINGS.length); api.buttons([]); api.caption(L.w0);
    function down(p) { for (const t of tray) if (!t.anim && t.tested === null && near(p, t, 60)) { S.drag = t; return; } }
    function move(p) { if (S.drag) { S.drag.x = p.x; S.drag.y = p.y; } }
    function up() {
      const t = S.drag; S.drag = null; if (!t) return;
      if (near(t, T, 170)) {
        t.tested = t.ok; S.tested++; api.steps(S.tested, THINGS.length);
        if (t.ok) { t.anim = { k: 'flush', u: 0 }; S.swirl = 1; api.noise(1.2, 600, 0.22, 'lowpass'); api.buzz(20); }
        else { t.anim = { k: 'bin', u: 0, x0: t.x, y0: t.y }; api.tone(220, 0.18, 'sine', 0.12); api.buzz(8); }
        api.caption(t.say);
        if (S.tested === THINGS.length && !S.done) { S.done = true; setTimeout(() => { api.caption(L.wdone, true); api.sayChain([L.wdone, L.win]); api.win(); }, 4500); }
      } else { t.x = t.hx; t.y = t.hy; }
    }
    function tick(dt) {
      S.swirl = Math.max(0, S.swirl - dt * 0.6);
      for (const t of tray) if (t.anim) {
        t.anim.u = Math.min(1, t.anim.u + dt * (t.anim.k === 'flush' ? 0.8 : 1.2));
        if (t.anim.k === 'flush') { const a = t.anim.u * 12; t.x = T.x + Math.cos(a) * 60 * (1 - t.anim.u); t.y = T.y + 30 + Math.sin(a) * 20 * (1 - t.anim.u); }
        else { const u = t.anim.u; t.x = t.anim.x0 + (BIN.x - t.anim.x0) * u; t.y = t.anim.y0 + (BIN.y - 60 - t.anim.y0) * u - Math.sin(u * Math.PI) * 160; }
      }
    }
    function wipe(c, x, y, s) {
      c.save(); c.translate(x, y); c.scale(s, s);
      c.fillStyle = '#7fc8f0'; c.beginPath(); c.roundRect(-40, -26, 80, 52, 12); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, -6, 26, 9, 0, 0, 7); c.fill();
      c.fillStyle = '#2e86de'; c.font = '700 13px Mitr'; c.textAlign = 'center'; c.fillText('ทิชชู่เปียก', 0, 18);
      c.restore();
    }
    function draw(c, now) {
      wall(c);
      c.font = '240px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🚽', T.x, T.y + 40);
      if (S.swirl > 0) { c.strokeStyle = `rgba(78,168,222,${S.swirl})`; c.lineWidth = 6; c.beginPath(); for (let a = 0; a < 18; a += 0.3) c.lineTo(T.x + Math.cos(a + now / 100) * (60 - a * 3), T.y + 30 + Math.sin(a + now / 100) * (16 - a * 0.8)); c.stroke(); }
      c.font = '150px serif'; c.fillText('🗑️', BIN.x, BIN.y);
      label(c, 'ชักโครก', T.x, 60); label(c, 'ถังขยะ', BIN.x, 150);
      if (!S.drag && !S.done) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 5; c.setLineDash([12, 8]); c.beginPath(); c.arc(T.x, T.y + 30, 150, 0, 7); c.stroke(); c.setLineDash([]); }
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.roundRect(70, 410, 860, 130, 30); c.fill();
      for (const t of tray) {
        if (t === S.drag) continue;
        if (t.anim && t.anim.k === 'flush' && t.anim.u >= 1) continue;
        const s = t.anim && t.anim.k === 'flush' ? 1 - t.anim.u * 0.8 : t.anim && t.anim.u >= 1 ? 0.6 : 1;
        if (t.em) { c.font = (66 * s) + 'px serif'; c.fillText(t.em, t.x, t.y); } else wipe(c, t.x, t.y, s);
        if (!t.anim) { c.fillStyle = '#2d3436'; c.font = '600 16px Mitr'; c.fillText(t.name, t.hx, t.hy + 50); }
        if (t.tested !== null) { c.font = '28px serif'; c.fillText(t.tested ? '✅' : '❌', t.hx + 42, t.hy - 36); }
      }
      if (S.drag) { const t = S.drag; if (t.em) { c.font = '80px serif'; c.fillText(t.em, t.x, t.y); } else wipe(c, t.x, t.y, 1.2); }
      c.textBaseline = 'alphabetic';
    }
    return { bg: '#e8f4f8', focus: [70, 930], tick, draw, down, move, up, action() {} };
  }

  window.TOPICS.push({
    id: 'toilet', emoji: '🚽', title: 'ชักโครกทำงานยังไง', desc: 'กดแล้วน้ำไปไหน คอห่านกันกลิ่น และอะไรทิ้งได้บ้าง',
    items: [
      { id: 'flush', emoji: '🚽', title: 'กดชักโครก' },
      { id: 'trap', emoji: '〰️', title: 'คอห่าน' },
      { id: 'what', emoji: '🧻', title: 'ทิ้งอะไรได้' },
    ],
    lines: () => [...Object.values(L), ...THINGS.map(t => t.say)],
    create(api, itemId) { return itemId === 'trap' ? trap(api) : itemId === 'what' ? what(api) : flush(api); },
  });
})();
