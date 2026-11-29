/* ประเพณีไทย — 🕯️ แห่เทียนพรรษา. Buddhist Lent (วันเข้าพรรษา) is the day after อาสาฬหบูชา, the full
   moon of the 8th Thai month — usually July. Monks stay at one temple for the 3 rainy-season months
   (so they don't trample the young rice while travelling); long ago, with no electricity, people
   offered big candles so the monks had light to chant and study for the whole 3 months.
   Ubon Ratchathani's candle festival is the best known. Two kinds of candle: ติดพิมพ์ (wax patterns
   pressed from moulds and stuck on) and แกะสลัก (carved).
   1) หล่อเทียน: wax chunks → an adult melts them → an adult pours into a mould with a wick → it cools
      and goes hard → open the mould. (item warning: hot wax)
   2) ตกแต่ง: stick wax flowers on (ติดพิมพ์), then carve patterns with a finger (แกะสลัก).
   3) แห่เทียน: parade the candle float to the temple and offer it to the monks. */
(function () {
  const L = {
    mwarn: 'ขี้ผึ้งที่ละลายร้อนมาก ต้องให้ผู้ใหญ่ต้มและเทนะ',
    m0: 'แตะก้อนขี้ผึ้ง ใส่ลงในหม้อ',
    m1: 'ผู้ใหญ่ต้มขี้ผึ้ง แตะค้างที่ปุ่มไฟ ให้ขี้ผึ้งละลาย',
    m2: 'ขี้ผึ้งละลายเป็นของเหลวแล้ว แตะปุ่ม ให้ผู้ใหญ่เทลงแม่พิมพ์',
    m3: 'ในแม่พิมพ์มีไส้เทียนอยู่ตรงกลาง รอให้ขี้ผึ้งเย็น แล้วแข็งตัว',
    m4: 'แข็งแล้ว แตะแม่พิมพ์ แกะออกมา',
    m5: 'ได้ต้นเทียนแล้ว ขี้ผึ้งโดนความร้อนละลายเป็นของเหลว พอเย็นลงก็แข็งเหมือนเดิม',
    c0: 'เทียนพรรษามีสองแบบ แบบแรก ติดพิมพ์ แตะที่ต้นเทียน ติดลายดอกไม้ขี้ผึ้ง',
    c1: 'แบบที่สอง แกะสลัก ลากนิ้วบนต้นเทียน แกะเป็นลวดลาย',
    c2: 'สวยมาก ช่างเทียนตัวจริงใช้เวลาทำเป็นเดือนๆ ที่จังหวัดอุบลราชธานี มีงานแห่เทียนพรรษาที่ยิ่งใหญ่ทุกปี',
    p0: 'วันเข้าพรรษา ราวเดือนกรกฎาคม ชาวบ้านแห่เทียนพรรษาไปถวายที่วัด แตะค้างที่ปุ่ม เริ่มแห่เลย',
    p1: 'ขบวนแห่มีรถต้นเทียนสวยงาม มีคนฟ้อนรำ และตีกลอง',
    p2: 'ถึงวัดแล้ว ถวายเทียนพรรษาให้พระ',
    p3: 'ช่วงเข้าพรรษา พระสงฆ์จะอยู่ประจำวัดสามเดือนในหน้าฝน ไม่เดินทางไปไหน จะได้ไม่เหยียบต้นข้าวที่ชาวบ้านปลูก',
    p4: 'สมัยก่อนยังไม่มีไฟฟ้า เทียนพรรษาให้แสงสว่าง ให้พระสวดมนต์และอ่านหนังสือได้ตลอดสามเดือน',
    win: 'เก่งมาก!',
  };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const WAX = '#f4c430', WAX_D = '#d9a514', WAX_L = '#ffe58a';
  function person(c, x, y, s, o) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = o.pants || '#2e86de'; c.fillRect(-16, -70, 14, 70); c.fillRect(2, -70, 14, 70);
    c.fillStyle = o.shirt; c.beginPath(); c.roundRect(-26, -150, 52, 86, 16); c.fill();
    if (o.arms != null) { c.strokeStyle = '#f2c29b'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-22, -136); c.lineTo(-48, -160 - o.arms * 24); c.moveTo(22, -136); c.lineTo(48, -160 + o.arms * 24); c.stroke(); }
    c.fillStyle = '#f2c29b'; c.beginPath(); c.arc(0, -180, 30, 0, 7); c.fill();
    c.fillStyle = o.hair || '#2d3436'; c.beginPath(); c.arc(0, -188, 31, Math.PI, 0); c.fill();
    c.fillStyle = '#2d3436'; c.beginPath(); c.arc(-10, -180, 3.5, 0, 7); c.arc(10, -180, 3.5, 0, 7); c.fill();
    c.strokeStyle = '#2d3436'; c.lineWidth = 3; c.beginPath(); c.arc(0, -172, 10, 0.2, Math.PI - 0.2); c.stroke();
    c.restore();
  }
  function monk(c, x, y, s) {               // saffron robe, shaved head; feet at (x, y)
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e8892b'; c.beginPath(); c.moveTo(-34, 0); c.lineTo(-30, -150); c.quadraticCurveTo(0, -168, 30, -150); c.lineTo(34, 0); c.fill();
    c.strokeStyle = '#c96f17'; c.lineWidth = 4; c.beginPath(); c.moveTo(-28, -146); c.lineTo(26, -40); c.stroke();
    c.fillStyle = '#e2b08a'; c.beginPath(); c.arc(0, -184, 28, 0, 7); c.fill();
    c.fillStyle = '#2d3436'; c.beginPath(); c.arc(-9, -184, 3, 0, 7); c.arc(9, -184, 3, 0, 7); c.fill();
    c.strokeStyle = '#2d3436'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, -176, 8, 0.3, Math.PI - 0.3); c.stroke();
    c.fillStyle = '#e2b08a'; c.fillRect(-20, -10, 14, 10); c.fillRect(6, -10, 14, 10);
    c.restore();
  }
  function flower(c, x, y, r) {
    c.fillStyle = WAX_L; for (let k = 0; k < 6; k++) { const a = k * 1.047; c.beginPath(); c.ellipse(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.45, r * 0.25, a, 0, 7); c.fill(); }
    c.fillStyle = WAX_D; c.beginPath(); c.arc(x, y, r * 0.28, 0, 7); c.fill();
  }

  // =====================================================================
  // 1) หล่อเทียน
  // =====================================================================
  function cast(api) {
    const POT = { x: 300, y: 470 }, MOULD = { x: 720, y0: 210, y1: 610, w: 110 };
    const S = { step: 0, chunks: [0, 1, 2, 3, 4].map(i => ({ x: 90 + i * 44, y: 570 - (i % 2) * 20, in: false })), melt: 0, heat: false, pour: 0, fill: 0, cool: 0, open: 0, steam: [], t: 0 };
    let fire = null;
    api.steps(0, 4); api.caption(L.m0); api.buttons([]);
    function action(id, holding) {
      if (id === 'heat') {
        S.heat = !!holding && S.step === 1;
        if (S.heat && !fire) { fire = api.noiseLoop(300, 'lowpass', 1); fire.set(0.12); }
        if (!S.heat && fire) { fire.stop(); fire = null; }
      }
      if (id === 'pour' && S.step === 2) { S.step = 3; S.t = 0; api.buttons([]); api.noise(2.5, 500, 0.12, 'lowpass'); }
    }
    function down(p) {
      if (S.step === 0) {
        for (const ch of S.chunks) if (!ch.in && Math.hypot(p.x - ch.x, p.y - ch.y) < 48) {
          ch.in = true; api.tone(400 + S.chunks.filter(q => q.in).length * 80, 0.08, 'triangle', 0.1); api.buzz(8);
          if (S.chunks.every(q => q.in)) { S.step = 1; api.steps(1, 4); api.caption(L.m1); api.buttons([{ id: 'heat', label: '🔥 ต้ม (แตะค้าง)', hold: true }]); }
          return;
        }
      }
      if (S.step === 5 && p.x > MOULD.x - 90 && p.x < MOULD.x + 90 && p.y > MOULD.y0 - 20 && p.y < MOULD.y1 + 20) {
        S.step = 6; api.steps(4, 4); api.tone(700, 0.15, 'triangle', 0.12); api.buzz(15);
        api.caption(L.m5, true); api.sayChain([L.m5, L.win]); api.win();
      }
    }
    function tick(dt) {
      S.t += dt;
      if (S.heat) S.melt = Math.min(1, S.melt + dt * 0.25);
      if (S.step === 1 && S.melt >= 1) { S.step = 2; S.heat = false; if (fire) { fire.stop(); fire = null; } api.steps(2, 4); api.caption(L.m2); api.buttons([{ id: 'pour', label: '🫗 ผู้ใหญ่เทลงแม่พิมพ์' }]); }
      if (S.step === 3) {
        S.pour = Math.min(1, S.pour + dt * 1.5);
        if (S.pour >= 1) S.fill = Math.min(1, S.fill + dt * 0.33);
        if (S.fill >= 1) { S.step = 4; S.t = 0; api.steps(3, 4); api.caption(L.m3); }
      }
      if (S.step === 4) { S.pour = Math.max(0, S.pour - dt * 1.5); S.cool = Math.min(1, S.cool + dt / 7); if (S.cool >= 1) { S.step = 5; api.caption(L.m4); } }
      if (S.step === 6) S.open = Math.min(1, S.open + dt * 1.5);
      const hot = (S.melt > 0.3 && S.step <= 3) || (S.step === 4 && S.cool < 0.8);
      if (hot && Math.random() < dt * 8) S.steam.push({ x: S.step >= 3 ? MOULD.x + rnd(-30, 30) : POT.x + rnd(-50, 50), y: S.step >= 3 ? MOULD.y0 : POT.y - 50, a: 0.5 });
      for (const s of S.steam) { s.y -= dt * 50; s.a -= dt * 0.35; }
      S.steam = S.steam.filter(s => s.a > 0);
    }
    function draw(c, now) {
      c.fillStyle = '#fbeee0'; c.fillRect(-1000, -1500, 3000, 2160);
      c.fillStyle = '#c99b6d'; c.fillRect(-1000, 660, 3000, 1000);
      // stove
      c.fillStyle = '#5c6670'; c.beginPath(); c.roundRect(POT.x - 110, POT.y + 60, 220, 120, 14); c.fill();
      if (S.heat) for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#ffd93d' : '#ff914d'; c.beginPath(); const x = POT.x - 70 + k * 28; c.moveTo(x - 10, POT.y + 62); c.quadraticCurveTo(x, POT.y + 20 - Math.random() * 16, x + 10, POT.y + 62); c.fill(); }
      // the pot, tilting over the mould while pouring
      c.save();
      const px = POT.x + (MOULD.x - 130 - POT.x) * S.pour, py = POT.y - (POT.y - (MOULD.y0 - 90)) * S.pour;
      c.translate(px, py); c.rotate(S.pour * 0.9);
      c.fillStyle = '#9aa7b3'; c.strokeStyle = '#6b7680'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(-90, -40, 180, 100, [6, 6, 30, 30]); c.fill(); c.stroke();
      c.fillRect(-130, -36, 40, 12);
      if (S.melt > 0 && S.fill < 1) { c.fillStyle = `rgba(244,180,40,${0.4 + S.melt * 0.6})`; c.fillRect(-82, -30 + (1 - S.melt) * 30 + S.fill * 50, 164, 60 - S.fill * 50); }
      c.restore();
      for (const ch of S.chunks) {
        if (ch.in && S.melt > 0.6) continue;
        const x = ch.in ? POT.x - 50 + S.chunks.indexOf(ch) * 25 : ch.x, y = ch.in ? POT.y - 34 + (S.melt * 20) : ch.y;
        const sz = ch.in ? 30 * (1 - S.melt * 0.8) : 40;
        c.fillStyle = WAX; c.strokeStyle = WAX_D; c.lineWidth = 3; c.beginPath(); c.roundRect(x - sz / 2, y - sz / 2, sz, sz * 0.8, 6); c.fill(); c.stroke();
        if (!ch.in && S.step === 0) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke(); }
      }
      // stream of wax
      if (S.pour >= 1 && S.fill < 1 && S.step === 3) { c.strokeStyle = '#f4b428'; c.lineWidth = 10; c.beginPath(); c.moveTo(MOULD.x - 10, MOULD.y0 - 60); c.lineTo(MOULD.x - 4, MOULD.y1 - (MOULD.y1 - MOULD.y0) * S.fill); c.stroke(); }
      // the mould: two halves; the candle inside
      const half = MOULD.w / 2, gap = S.open * 110;
      if (S.fill > 0) {
        const top = MOULD.y1 - (MOULD.y1 - MOULD.y0 - 10) * S.fill;
        c.fillStyle = S.cool < 1 ? `rgb(${244},${Math.round(180 + S.cool * 16)},${Math.round(40 + S.cool * 8)})` : WAX;
        c.fillRect(MOULD.x - half + 8, top, MOULD.w - 16, MOULD.y1 - top);
        if (S.step === 6) { c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(MOULD.x - half + 14, top + 10, 14, MOULD.y1 - top - 20); }
      }
      c.strokeStyle = '#2d3436'; c.lineWidth = 3; c.beginPath(); c.moveTo(MOULD.x, MOULD.y0 - 30); c.lineTo(MOULD.x, MOULD.y1 - 4); c.stroke();     // wick
      c.fillStyle = 'rgba(150,160,170,0.92)'; c.strokeStyle = '#6b7680'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(MOULD.x - half - gap - 4, MOULD.y0, 16, MOULD.y1 - MOULD.y0, 6); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(MOULD.x + half + gap - 12, MOULD.y0, 16, MOULD.y1 - MOULD.y0, 6); c.fill(); c.stroke();
      c.fillStyle = '#6b7680'; c.fillRect(MOULD.x - half - 20, MOULD.y1, MOULD.w + 40, 14);
      if (S.step === 5) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 6; c.beginPath(); c.roundRect(MOULD.x - 90, MOULD.y0 - 20, 180, MOULD.y1 - MOULD.y0 + 40, 24); c.stroke(); }
      for (const s of S.steam) { c.strokeStyle = `rgba(160,160,160,${s.a})`; c.lineWidth = 4; c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(s.x + Math.sin(k + now / 200) * 6, s.y - k * 9); c.stroke(); }
      if (S.step === 4) { c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(820, 300, 150, 50, 20); c.fill(); c.fillStyle = '#2d3436'; c.font = '700 24px Mitr'; c.textAlign = 'center'; c.fillText('⏳ ' + (S.cool < 0.5 ? 'ร้อน' : 'อุ่น'), 895, 334); }
      if (S.step === 1 || S.step === 2) { c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(POT.x - 100, 300, 200, 26, 13); c.fill(); c.fillStyle = '#f4b428'; c.beginPath(); c.roundRect(POT.x - 96, 304, 192 * S.melt, 18, 9); c.fill(); }
    }
    return { bg: '#fbeee0', focus: [60, 940], tick, draw, down, action, destroy() { if (fire) fire.stop(); } };
  }

  // =====================================================================
  // 2) ติดพิมพ์ + แกะสลัก
  // =====================================================================
  function decor(api) {
    const C = { x0: 400, x1: 600, y0: 150, y1: 640 };
    const S = { step: 0, fl: [], cuts: [], drag: null, cells: new Set(), t: 0 };
    const NEED_FL = 8, COLS = 5, ROWS = 12, NEED_CUT = 0.35;
    api.steps(0, 2); api.caption(L.c0); api.buttons([]);
    const onC = (p) => p.x > C.x0 && p.x < C.x1 && p.y > C.y0 && p.y < C.y1;
    function down(p) {
      if (!onC(p)) return;
      if (S.step === 0) {
        S.fl.push({ x: p.x, y: p.y, r: rnd(24, 32), s: 0 }); api.tone(600 + S.fl.length * 50, 0.08, 'triangle', 0.1); api.buzz(8);
        if (S.fl.length >= NEED_FL) { S.step = 1; api.steps(1, 2); api.caption(L.c1); }
      } else if (S.step === 1) { S.drag = [{ x: p.x, y: p.y }]; S.cuts.push(S.drag); }
    }
    function move(p) {
      if (!S.drag || S.step !== 1) return;
      const q = { x: clamp(p.x, C.x0 + 6, C.x1 - 6), y: clamp(p.y, C.y0 + 6, C.y1 - 6) };
      const l = S.drag[S.drag.length - 1]; if (Math.hypot(q.x - l.x, q.y - l.y) < 6) return;
      S.drag.push(q);
      S.cells.add(Math.floor((q.x - C.x0) / (C.x1 - C.x0) * COLS) + ',' + Math.floor((q.y - C.y0) / (C.y1 - C.y0) * ROWS));
      if (Math.random() < 0.2) api.noise(0.05, 2500, 0.05, 'highpass');
      if (S.cells.size / (COLS * ROWS) >= NEED_CUT && S.step === 1) {
        S.step = 2; S.drag = null; api.steps(2, 2); api.caption(L.c2, true); api.sayChain([L.c2, L.win]); api.win();
        api.buttons([{ id: 'redo', label: '🔄 ทำต้นใหม่', alt: true }]);
      }
    }
    function up() { S.drag = null; }
    function action(id) { if (id === 'redo') { S.step = 0; S.fl = []; S.cuts = []; S.cells = new Set(); api.steps(0, 2); api.caption(L.c0); api.buttons([]); } }
    function tick(dt) { for (const f of S.fl) f.s = Math.min(1, f.s + dt * 5); }
    function draw(c, now) {
      c.fillStyle = '#fff3d6'; c.fillRect(-1000, -1500, 3000, 3200);
      c.fillStyle = '#d9a066'; c.fillRect(-1000, 640, 3000, 1000);
      // base + candle
      c.fillStyle = '#c0392b'; c.beginPath(); c.roundRect(C.x0 - 50, C.y1 - 10, C.x1 - C.x0 + 100, 40, 10); c.fill();
      const g = c.createLinearGradient(C.x0, 0, C.x1, 0); g.addColorStop(0, WAX_D); g.addColorStop(0.35, WAX_L); g.addColorStop(1, WAX_D);
      c.fillStyle = g; c.beginPath(); c.roundRect(C.x0, C.y0, C.x1 - C.x0, C.y1 - C.y0, [24, 24, 4, 4]); c.fill();
      c.strokeStyle = '#2d3436'; c.lineWidth = 4; c.beginPath(); c.moveTo(500, C.y0); c.lineTo(500, C.y0 - 30); c.stroke();
      c.save(); c.beginPath(); c.roundRect(C.x0, C.y0, C.x1 - C.x0, C.y1 - C.y0, [24, 24, 4, 4]); c.clip();
      for (const cut of S.cuts) {
        c.lineCap = 'round'; c.lineJoin = 'round';
        c.strokeStyle = '#b8860b'; c.lineWidth = 12; c.beginPath(); cut.forEach((q, i) => i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y)); c.stroke();
        c.strokeStyle = '#fff2b3'; c.lineWidth = 4; c.beginPath(); cut.forEach((q, i) => i ? c.lineTo(q.x - 3, q.y - 3) : c.moveTo(q.x - 3, q.y - 3)); c.stroke();
      }
      c.restore();
      for (const f of S.fl) flower(c, f.x, f.y, f.r * f.s);
      if (S.step === 0) { c.fillStyle = '#e54b82'; c.font = '700 24px Mitr'; c.textAlign = 'center'; c.fillText('🌸 ' + S.fl.length + ' / ' + NEED_FL, 500, 100); }
      if (S.step === 1) { c.fillStyle = '#e54b82'; c.font = '700 24px Mitr'; c.textAlign = 'center'; c.fillText('🔪 ' + Math.min(100, Math.round(S.cells.size / (COLS * ROWS) / NEED_CUT * 100)) + ' %', 500, 100); }
      if (S.step < 2) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 5; c.setLineDash([12, 8]); c.beginPath(); c.roundRect(C.x0 - 14, C.y0 - 14, C.x1 - C.x0 + 28, C.y1 - C.y0 + 28, 30); c.stroke(); c.setLineDash([]); }
      // a little แม่พิมพ์ (pattern mould) beside it
      c.fillStyle = '#8a5a2b'; c.beginPath(); c.roundRect(130, 440, 160, 100, 14); c.fill();
      for (let k = 0; k < 2; k++) flower(c, 175 + k * 70, 490, 26);
      c.fillStyle = '#2d3436'; c.font = '600 18px Mitr'; c.textAlign = 'center'; c.fillText('แม่พิมพ์ลาย', 210, 570);
    }
    return { bg: '#fff3d6', focus: [120, 880], tick, draw, down, move, up, action };
  }

  // =====================================================================
  // 3) แห่เทียน
  // =====================================================================
  function parade(api) {
    const DIST = 2400;
    const S = { x: 0, v: 0, go: false, step: 0, beat: 0, t: 0 };
    let drum = 0;
    api.steps(0, 2); api.caption(L.p0);
    api.buttons([{ id: 'go', label: '🥁 แห่ (แตะค้าง)', hold: true }]);
    function action(id, holding) {
      if (id === 'go') S.go = !!holding && S.step === 0;
    }
    function tick(dt) {
      S.t += dt;
      S.v += ((S.go ? 160 : 0) - S.v) * Math.min(1, dt * 3);
      if (S.step === 0) S.x = Math.min(DIST, S.x + S.v * dt);
      if (S.v > 20) { drum += dt; if (drum > 0.5) { drum = 0; api.tone(95, 0.2, 'sine', 0.3); api.noise(0.08, 220, 0.18, 'lowpass'); } }
      if (S.x > 500 && !S.said1) { S.said1 = true; api.caption(L.p1); }
      if (S.step === 0 && S.x >= DIST) {
        S.step = 1; S.go = false; S.t = 0; api.steps(1, 2); api.buttons([]);
        api.caption(L.p2, true); api.sayChain([L.p2, L.p3, L.p4, L.win]);
        setTimeout(() => { S.step = 2; api.steps(2, 2); api.win(); api.buttons([{ id: 'again', label: '🔄 แห่อีกครั้ง', alt: true }]); }, 4000);
      }
    }
    const scene = { bg: '#9fdcff', focus: [100, 900], tick, action, draw };
    scene.action = (id, holding) => { if (id === 'again') { Object.assign(scene, parade(api)); return; } action(id, holding); };
    function draw(c, now) {
      c.fillStyle = '#9fdcff'; c.fillRect(-1000, -1500, 3000, 1900);
      for (const [x, y] of [[150, 90], [600, 60], [900, 120]]) { c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [dx, dy, r] of [[-40, 6, 30], [0, -8, 38], [40, 4, 30]]) { c.beginPath(); c.arc(((x - S.x * 0.1) % 1300 + 1300) % 1300 - 150 + dx, y + dy, r, 0, 7); c.fill(); } }
      // the temple at the end of the street
      const tx = DIST - S.x + 760;
      if (tx < 1500) {
        c.fillStyle = '#fbeee0'; c.fillRect(tx - 160, 220, 320, 200);
        c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(tx - 200, 230); c.lineTo(tx, 80); c.lineTo(tx + 200, 230); c.fill();
        c.fillStyle = '#2e6fd8'; c.beginPath(); c.moveTo(tx - 150, 170); c.lineTo(tx, 60); c.lineTo(tx + 150, 170); c.lineTo(tx + 120, 170); c.lineTo(tx, 90); c.lineTo(tx - 120, 170); c.fill();
        c.fillStyle = '#f1c40f'; c.beginPath(); c.moveTo(tx - 200, 230); c.quadraticCurveTo(tx - 215, 200, tx - 230, 196); c.lineTo(tx - 205, 222); c.fill(); c.beginPath(); c.moveTo(tx + 200, 230); c.quadraticCurveTo(tx + 215, 200, tx + 230, 196); c.lineTo(tx + 205, 222); c.fill();
        c.fillStyle = '#8a5a2b'; c.fillRect(tx - 40, 320, 80, 100);
        c.fillStyle = '#e9d8b0'; for (let k = 0; k < 3; k++) c.fillRect(tx - 120 + k * 10, 420 + k * 14, 240 - k * 20, 14);
        if (S.step >= 1) { monk(c, tx - 70, 420, 0.85); monk(c, tx + 70, 420, 0.85); }
      }
      // shophouses scrolling
      for (let i = -2; i < 10; i++) {
        const x = ((i * 220 - S.x) % 2640 + 2640) % 2640 - 500;
        if (x > tx - 380 && x < tx + 220) continue;
        c.fillStyle = ['#f6d1a8', '#f9e4c8', '#e8c39e'][((i % 3) + 3) % 3]; c.fillRect(x, 200, 214, 230);
        c.fillStyle = '#7fb4d9'; c.fillRect(x + 30, 240, 50, 60); c.fillRect(x + 130, 240, 50, 60);
        c.fillStyle = ['#e8322b', '#ffd21f', '#2e6fd8'][((i % 3) + 3) % 3]; c.fillRect(x, 190, 214, 12);
      }
      c.fillStyle = '#9aa7b3'; c.fillRect(-1000, 430, 3000, 1400);
      c.fillStyle = '#fff'; for (let i = -1; i < 12; i++) c.fillRect(((i * 160 - S.x) % 1920 + 1920) % 1920 - 300, 600, 80, 8);
      // dancers in front, the float behind
      const b = S.v > 20 ? 1 : 0;
      const shirts = ['#ff6b9d', '#ffd93d', '#5bc0eb'];
      for (let k = 0; k < 3; k++) person(c, 560 + k * 120, 640 - Math.abs(Math.sin(now / 250 + k)) * 12 * b, 0.85, { shirt: shirts[k], pants: '#8e44ad', arms: b ? Math.sin(now / 250 + k) : 0 });
      const fx = 260, fy = 560;
      c.fillStyle = '#e54b82'; c.beginPath(); c.roundRect(fx - 200, fy - 40, 400, 80, 16); c.fill();
      c.fillStyle = '#ffd93d'; for (let k = 0; k < 10; k++) { c.beginPath(); c.arc(fx - 180 + k * 40, fy - 40, 14, Math.PI, 0); c.fill(); }
      for (const wx of [fx - 140, fx + 140]) { c.fillStyle = '#2d3436'; c.beginPath(); c.arc(wx, fy + 44, 30, 0, 7); c.fill(); c.fillStyle = '#9aa7b3'; c.beginPath(); c.arc(wx, fy + 44, 12, 0, 7); c.fill(); }
      // the candle on the float
      const g = c.createLinearGradient(fx - 50, 0, fx + 50, 0); g.addColorStop(0, WAX_D); g.addColorStop(0.35, WAX_L); g.addColorStop(1, WAX_D);
      c.fillStyle = g; c.beginPath(); c.roundRect(fx - 50, fy - 330, 100, 290, [20, 20, 0, 0]); c.fill();
      for (let k = 0; k < 6; k++) flower(c, fx - 20 + (k % 2) * 40, fy - 300 + k * 44, 18);
      c.strokeStyle = '#2d3436'; c.lineWidth = 3; c.beginPath(); c.moveTo(fx, fy - 330); c.lineTo(fx, fy - 350); c.stroke();
      c.fillStyle = '#f1c40f'; c.beginPath(); c.moveTo(fx - 90, fy - 40); c.quadraticCurveTo(fx - 150, fy - 120, fx - 110, fy - 170); c.quadraticCurveTo(fx - 100, fy - 100, fx - 60, fy - 40); c.fill();
      c.beginPath(); c.moveTo(fx + 90, fy - 40); c.quadraticCurveTo(fx + 150, fy - 120, fx + 110, fy - 170); c.quadraticCurveTo(fx + 100, fy - 100, fx + 60, fy - 40); c.fill();
      // progress strip
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(300, 24, 400, 26, 13); c.fill();
      c.fillStyle = '#e54b82'; c.beginPath(); c.roundRect(304, 28, 392 * S.x / DIST, 18, 9); c.fill();
      c.font = '30px serif'; c.textAlign = 'center'; c.fillText('🛕', 724, 50);
    }
    return scene;
  }

  window.TOPICS.push({
    id: 'candle', emoji: '🕯️', title: 'แห่เทียนพรรษา', desc: 'วันเข้าพรรษาเดือนกรกฎาคม หล่อเทียน แกะลาย แล้วแห่ไปถวายวัด',
    items: [
      { id: 'cast', emoji: '🫕', title: 'หล่อเทียน', warn: L.mwarn },
      { id: 'decor', emoji: '🌸', title: 'ตกแต่งเทียน' },
      { id: 'parade', emoji: '🥁', title: 'แห่เทียน' },
    ],
    lines: () => Object.values(L),
    create(api, itemId) { return itemId === 'decor' ? decor(api) : itemId === 'parade' ? parade(api) : cast(api); },
  });
})();
