/* ทำไมนะ? — 🧊 ตู้เย็นเย็นได้ยังไง
   1) the refrigeration cycle (side cut-away): the compressor squeezes refrigerant vapour → it gets
      hot → the coils on the back let that heat out into the room and it turns liquid → through a
      very thin tube → in the pipes inside the freezer it evaporates, and evaporating takes heat
      from inside the cabinet → back to the compressor. A fridge doesn't make cold; it carries heat
      out. Fridge ≈ 4 °C, freezer −18 °C. Germs grow very slowly when it's cold → food lasts longer.
   2) the same idea on your arm: wet skin + blowing → the water evaporates and takes heat from the
      skin (sweating cools us the same way).
   3) the door: cold air is heavier, it pours out at the bottom of the open door while warm room air
      goes in at the top; the fridge then has to work harder (more electricity) to cool down again. */
(function () {
  const L = {
    k0: 'แตะปุ่ม เสียบปลั๊กตู้เย็น',
    k1: 'ตู้เย็นทำงานแล้ว น้ำยาทำความเย็นวิ่งวนอยู่ในท่อ ไม่หยุดเลย',
    k2: 'ในตู้เย็นลงเหลือราวสี่องศา ช่องแช่แข็งเย็นถึงลบสิบแปดองศา',
    k3: 'ลองแตะส่วนต่างๆ ของตู้เย็นดูสิ คอมเพรสเซอร์ แผงท่อด้านหลัง และท่อในช่องแช่แข็ง',
    pComp: 'คอมเพรสเซอร์ บีบอัดน้ำยาทำความเย็นที่เป็นไอ ให้ร้อนขึ้น แล้วดันให้วิ่งไปในท่อ',
    pCond: 'แผงท่อด้านหลังตู้อุ่นๆ น้ำยาที่ร้อนปล่อยความร้อนออกมาตรงนี้ แล้วกลายเป็นของเหลว',
    pEvap: 'ท่อในช่องแช่แข็ง น้ำยาผ่านท่อเล็กๆ มาแล้วกลายเป็นไอ ตอนกลายเป็นไอ มันดูดความร้อนจากในตู้ไป ในตู้จึงเย็น',
    k4: 'ตู้เย็นไม่ได้สร้างความเย็น มันขนความร้อนจากข้างในตู้ ไปทิ้งข้างนอก',
    k5: 'ของในตู้เย็นเสียช้า เพราะเชื้อโรคเติบโตช้ามากเมื่ออากาศเย็น',
    s0: 'แตะปุ่ม เอาน้ำมาแตะที่แขน',
    s1: 'แตะค้างที่ปุ่มเป่า เป่าลมที่แขนเปียก',
    s2: 'รู้สึกเย็นไหม น้ำกำลังกลายเป็นไอ ลอยหายไปในอากาศ',
    s3: 'น้ำจะกลายเป็นไอได้ ต้องใช้ความร้อน มันจึงดึงความร้อนไปจากผิวเรา แขนเราจึงเย็นลง',
    s4: 'ตอนเราร้อน เหงื่อออก แล้วเหงื่อกลายเป็นไอ ก็ช่วยให้ตัวเย็นแบบนี้แหละ',
    s5: 'ตู้เย็นใช้หลักเดียวกัน แต่ใช้น้ำยาทำความเย็น ที่กลายเป็นไอได้ง่ายกว่าน้ำมาก',
    o0: 'แตะประตูตู้เย็น เปิดดูข้างใน',
    o1: 'เห็นไหม อากาศเย็นหนักกว่า ไหลออกทางด้านล่างของประตู แล้วอากาศร้อนข้างนอก ก็ไหลเข้าไปแทนทางด้านบน',
    o2: 'ในตู้อุ่นขึ้นเรื่อยๆ แล้ว แตะปิดประตูเร็ว',
    o3: 'ปิดแล้ว ตู้เย็นต้องทำงานหนักขึ้น ใช้ไฟฟ้ามากขึ้น เพื่อทำให้เย็นอีกครั้ง',
    o4: 'หยิบของเสร็จ ปิดประตูทันทีนะ ช่วยประหยัดไฟ',
    o5: 'เปิดไว้อีกนิด ดูอากาศเย็นไหลออกมา',
    win: 'เก่งมาก!',
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  function poly(pts) {                      // polyline with cumulative lengths → at(u)
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const tot = cum[cum.length - 1];
    return {
      tot, uAt: (i) => cum[i] / tot,
      at(u) { const d = ((u % 1) + 1) % 1 * tot; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const k = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return { x: pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, y: pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k }; },
    };
  }
  function label(c, t, x, y, al) {
    c.font = '600 19px Mitr'; c.textAlign = al || 'center';
    const w = c.measureText(t).width + 16, x0 = al === 'left' ? x - 8 : al === 'right' ? x - w + 8 : x - w / 2;
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(x0, y - 20, w, 28, 12); c.fill();
    c.fillStyle = '#2d3436'; c.fillText(t, x, y);
  }
  function thermo(c, x, y, T) {
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.beginPath(); c.roundRect(x, y, 150, 50, 20); c.fill();
    c.fillStyle = T <= 5 ? '#2e86de' : T > 15 ? '#e1552a' : '#2d3436'; c.font = '700 26px Mitr'; c.textAlign = 'center';
    c.fillText('🌡️ ' + Math.round(T) + ' °C', x + 75, y + 35);
  }
  function wavy(c, x0, y0, x1, y1, ph, col) {
    c.strokeStyle = col; c.lineWidth = 4; c.beginPath();
    for (let k = 0; k <= 20; k++) { const u = k / 20, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, w = Math.sin(u * 12 + ph) * 6; k ? c.lineTo(x + Math.cos(a) * w, y + Math.sin(a) * w) : c.moveTo(x, y); }
    c.stroke();
  }
  function kitchen(c) {
    c.fillStyle = '#fdf1dc'; c.fillRect(-1000, -1500, 3000, 2140);
    c.fillStyle = '#d9b48a'; c.fillRect(-1000, 640, 3000, 1200);
  }

  // =====================================================================
  // 1) THE CYCLE
  // =====================================================================
  function cycle(api) {
    const pts = [[720, 600], [720, 520]];
    for (let k = 0; k < 9; k++) { const y = 520 - k * 50; pts.push([k % 2 ? 720 : 650, y], [k % 2 ? 650 : 720, y]); }
    const iCap = pts.length; pts.push([640, 96], [600, 96]);
    const iEvap = pts.length; for (let k = 0; k < 5; k++) { const y = 96 + k * 28; pts.push([k % 2 ? 600 : 540, y], [k % 2 ? 540 : 600, y]); }
    const iRet = pts.length; pts.push([600, 230], [636, 236], [636, 580], [680, 600]);
    const P = poly(pts), uCap = P.uAt(iCap), uEvap = P.uAt(iEvap), uRet = P.uAt(iRet);
    const S = { on: false, T: 30, Tf: 30, seen: {}, step: 0, t: 0 };
    let hum = null;
    api.steps(0, 3); api.caption(L.k0);
    api.buttons([{ id: 'plug', label: '🔌 เสียบปลั๊ก' }]);
    const hit = (p) => p.x > 640 && p.y > 548 && p.y < 640 && p.x < 790 ? 'pComp' : p.x > 636 && p.x < 740 && p.y > 60 && p.y < 545 ? 'pCond' : p.x > 300 && p.x < 620 && p.y > 70 && p.y < 230 ? 'pEvap' : null;
    function action(id) {
      if (id === 'plug' && !S.on) {
        S.on = true; S.step = 1; api.steps(1, 3); api.buttons([]); api.caption(L.k1); api.tone(180, 0.2, 'square', 0.05);
        hum = api.noiseLoop(110, 'lowpass', 2); hum.set(0.08);
      }
    }
    function down(p) {
      if (S.step < 2) return;
      const h = hit(p); if (!h) return;
      api.caption(L[h]); api.buzz(10); api.tone(700, 0.08, 'triangle', 0.08);
      if (!S.seen[h]) {
        S.seen[h] = 1;
        if (Object.keys(S.seen).length === 3) {
          S.step = 3; api.steps(3, 3);
          setTimeout(() => { api.caption(L.k4, true); api.sayChain([L.k4, L.k5, L.win]); api.win(); }, 7500);
        }
      }
    }
    function tick(dt) {
      S.t += dt;
      if (S.on) { S.T += (4 - S.T) * dt * 0.3; S.Tf += (-18 - S.Tf) * dt * 0.3; }
      if (S.step === 1 && S.T < 4.6) { S.step = 2; api.steps(2, 3); api.caption(L.k2, true); api.sayChain([L.k2, L.k3]); setTimeout(() => { if (S.step === 2) api.caption(L.k3, true); }, 6000); }
    }
    function colAt(u) {          // refrigerant colour: hot after the compressor, cooling in the back coils, cold after the thin tube
      if (u < uCap) { const k = u / uCap; return `rgb(${230 - k * 20},${70 + k * 90},${40 + k * 40})`; }
      if (u < uRet) return '#2e86de';
      return '#7fc8f0';
    }
    function draw(c, now) {
      kitchen(c);
      // cabinet: insulation walls, freezer on top
      c.fillStyle = '#f4f6f8'; c.strokeStyle = '#b8c4cc'; c.lineWidth = 6;
      c.beginPath(); c.roundRect(280, 56, 352, 584, 18); c.fill(); c.stroke();
      c.fillStyle = S.on ? '#e3f4ff' : '#f8fbfd'; c.fillRect(300, 74, 312, 154); c.fillRect(300, 246, 312, 376);
      c.fillStyle = '#d6dde3'; c.fillRect(300, 228, 312, 18);
      // shelves + food
      c.fillStyle = 'rgba(150,170,185,0.6)'; c.fillRect(300, 380, 312, 6); c.fillRect(300, 500, 312, 6);
      c.font = '54px serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.fillText('🥛', 360, 376); c.fillText('🍉', 450, 376); c.fillText('🥚', 360, 496); c.fillText('🥦', 470, 496); c.fillText('🧃', 380, 616); c.fillText('🍎', 470, 616);
      c.fillText('🧊', 360, 210); c.fillText('🍦', 440, 210);
      if (S.on && S.T < 25) { c.globalAlpha = clamp((25 - S.T) / 10, 0, 1); for (let k = 0; k < 3; k++) wavy(c, 420 + k * 40, 340 - k * 100, 560, 150, now / 200 + k, 'rgba(225,85,42,0.55)'); c.globalAlpha = 1; }
      // the loop of pipe
      c.strokeStyle = '#8a95a0'; c.lineWidth = 9; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
      c.strokeStyle = '#5c6670'; c.lineWidth = 3; c.beginPath(); c.moveTo(pts[iCap][0], pts[iCap][1]); c.lineTo(pts[iCap + 1][0], pts[iCap + 1][1]); c.stroke();
      if (S.on) for (let k = 0; k < 60; k++) { const u = (k / 60 + now / 9000) % 1, q = P.at(u); c.fillStyle = colAt(u); c.beginPath(); c.arc(q.x, q.y, 5.5, 0, 7); c.fill(); }
      // compressor
      c.fillStyle = '#2d3436'; c.beginPath(); c.roundRect(660, 560, 110, 66, [30, 30, 8, 8]); c.fill();
      if (S.on) { c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(675 + Math.sin(now / 40) * 2, 578, 20, 6); }
      // warm air off the back coils
      if (S.on) for (let k = 0; k < 4; k++) { const ph = (now / 1500 + k / 4) % 1; c.globalAlpha = Math.sin(ph * Math.PI) * 0.8; wavy(c, 690 + (k % 2) * 30, 480 - ph * 120 - k * 80, 690 + (k % 2) * 30 + 20, 400 - ph * 120 - k * 80, now / 150, '#e1552a'); }
      c.globalAlpha = 1;
      thermo(c, 300, 260, S.T); thermo(c, 460, 86, S.Tf);
      label(c, 'คอมเพรสเซอร์', 790, 540, 'left');
      label(c, 'แผงท่อด้านหลัง', 760, 300, 'left');
      label(c, 'ท่อในช่องแช่แข็ง', 560, 50);
      if (S.step === 2) { const pulse = 0.5 + 0.5 * Math.sin(now / 200); c.strokeStyle = `rgba(255,107,157,${pulse})`; c.lineWidth = 5; for (const [k, x, y, w, h] of [['pComp', 650, 550, 130, 86], ['pCond', 636, 60, 104, 485], ['pEvap', 520, 80, 100, 150]]) if (!S.seen[k]) { c.beginPath(); c.roundRect(x, y, w, h, 16); c.stroke(); } }
      if (!S.on) { c.font = '60px serif'; c.textAlign = 'center'; c.fillText('🔌', 830, 620); }
    }
    return { bg: '#fdf1dc', focus: [270, 900], tick, draw, down, action, destroy() { if (hum) hum.stop(); } };
  }

  // =====================================================================
  // 2) WET ARM + BLOWING
  // =====================================================================
  function skin(api) {
    const S = { step: 0, drops: [], cool: 0, blow: false, vap: [], t: 0 };
    let wind = null;
    api.steps(0, 3); api.caption(L.s0);
    api.buttons([{ id: 'wet', label: '💧 แตะน้ำที่แขน' }]);
    function action(id, holding) {
      if (id === 'wet' && S.step === 0) {
        S.step = 1; api.steps(1, 3); api.tone(900, 0.1, 'sine', 0.1);
        for (let i = 0; i < 22; i++) S.drops.push({ x: rnd(220, 760), y: rnd(352, 428), r: rnd(9, 15) });
        api.caption(L.s1); api.buttons([{ id: 'blow', label: '💨 เป่า (แตะค้าง)', hold: true }]);
      }
      if (id === 'blow') {
        S.blow = !!holding;
        if (holding && !wind) { wind = api.noiseLoop(900, 'bandpass', 0.7); wind.set(0.18); }
        if (!holding && wind) { wind.stop(); wind = null; }
      }
      if (id === 'redo') { S.step = 0; S.drops = []; S.cool = 0; api.steps(0, 3); api.caption(L.s0); api.buttons([{ id: 'wet', label: '💧 แตะน้ำที่แขน' }]); }
    }
    function tick(dt) {
      S.t += dt;
      let evap = 0;
      for (const d of S.drops) { const k = (S.blow ? 3.2 : 0.25) * dt; const was = d.r; d.r = Math.max(0, d.r - k); evap += was - d.r; if (was > d.r && Math.random() < dt * (S.blow ? 3 : 0.3)) S.vap.push({ x: d.x, y: d.y, a: 0.6 }); }
      S.drops = S.drops.filter(d => d.r > 0.5);
      S.cool = clamp(S.cool + evap * 0.02 - dt * 0.08, 0, 1);
      for (const v of S.vap) { v.y -= dt * 90; v.x += dt * (S.blow ? 120 : 10); v.a -= dt * 0.5; }
      S.vap = S.vap.filter(v => v.a > 0);
      if (S.step === 1 && S.blow && S.cool > 0.35) { S.step = 2; api.steps(2, 3); api.caption(L.s2); }
      if (S.step === 2 && !S.drops.length) {
        S.step = 3; api.steps(3, 3); if (wind) { wind.stop(); wind = null; } S.blow = false;
        api.caption(L.s3, true); api.sayChain([L.s3, L.s4, L.s5, L.win]); api.win();
        api.buttons([{ id: 'redo', label: '🔄 ลองอีกครั้ง', alt: true }]);
      }
    }
    function draw(c, now) {
      c.fillStyle = '#e8f6ff'; c.fillRect(-1000, -1500, 3000, 3200);
      // arm from the left, hand on the right
      c.fillStyle = '#f2c29b'; c.strokeStyle = '#d9a37c'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(-300, 330, 1080, 120, 60); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(820, 390, 80, 66, 0, 0, 7); c.fill(); c.stroke();
      for (const [dx, dy] of [[70, -46], [96, -16], [96, 16], [76, 44]]) { c.beginPath(); c.ellipse(820 + dx, 390 + dy, 34, 15, dy * 0.006, 0, 7); c.fill(); c.stroke(); }
      c.fillStyle = '#5bc0eb'; c.fillRect(-300, 320, 230, 140);                 // sleeve
      // cold glow on the skin
      if (S.cool > 0.05) { c.globalAlpha = S.cool; c.font = '30px serif'; c.textAlign = 'center'; for (let k = 0; k < 7; k++) c.fillText('❄️', 60 + k * 110, 318 - Math.abs(Math.sin(now / 500 + k)) * 14); c.globalAlpha = 1; }
      for (const d of S.drops) {
        c.fillStyle = 'rgba(120,190,240,0.75)'; c.beginPath(); c.arc(d.x, d.y, d.r, 0, 7); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.arc(d.x - d.r * 0.35, d.y - d.r * 0.35, d.r * 0.25, 0, 7); c.fill();
      }
      for (const v of S.vap) { c.strokeStyle = `rgba(150,170,190,${v.a})`; c.lineWidth = 4; c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(v.x + Math.sin(k + now / 200) * 5, v.y - k * 8); c.stroke(); }
      // the blowing face
      c.font = '90px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(S.blow ? '😗' : S.cool > 0.4 ? '😮' : '🙂', 140, 170);
      if (S.blow) for (let k = 0; k < 5; k++) { const u = (now / 400 + k / 5) % 1; c.strokeStyle = `rgba(150,190,220,${1 - u})`; c.lineWidth = 5; c.beginPath(); c.moveTo(200 + u * 400, 190 + k * 30 + u * 60); c.lineTo(250 + u * 400, 200 + k * 30 + u * 60); c.stroke(); }
      c.textBaseline = 'alphabetic';
      // coolness meter
      c.fillStyle = 'rgba(255,255,255,0.92)'; c.beginPath(); c.roundRect(620, 60, 320, 80, 24); c.fill();
      c.fillStyle = '#2d3436'; c.font = '600 20px Mitr'; c.textAlign = 'left'; c.fillText('แขนรู้สึก…', 640, 92);
      const g = c.createLinearGradient(640, 0, 920, 0); g.addColorStop(0, '#ff914d'); g.addColorStop(1, '#5bc0eb');
      c.fillStyle = '#eee'; c.beginPath(); c.roundRect(640, 104, 280, 22, 11); c.fill();
      c.fillStyle = g; c.beginPath(); c.roundRect(640, 104, Math.max(22, 280 * S.cool), 22, 11); c.fill();
      c.font = '600 16px Mitr'; c.fillStyle = '#2d3436'; c.fillText('อุ่น', 640, 158); c.textAlign = 'right'; c.fillText('เย็น ❄️', 920, 158);
    }
    return { bg: '#e8f6ff', focus: [60, 950], tick, draw, action, destroy() { if (wind) wind.stop(); } };
  }

  // =====================================================================
  // 3) DON'T KEEP THE DOOR OPEN
  // =====================================================================
  function door(api) {
    const S = { open: false, T: 4, step: 0, mist: [], warm: [], said2: false, t: 0 };
    let hum = null;
    api.steps(0, 3); api.caption(L.o0); api.buttons([]);
    const onFridge = (p) => p.x > 320 && p.x < 680 && p.y > 230 && p.y < 650;
    function down(p) {
      if (!onFridge(p)) return;
      if (!S.open) {
        S.open = true; api.tone(500, 0.1, 'triangle', 0.08); api.buzz(10);
        if (S.step === 0) { S.step = 1; api.steps(1, 3); api.caption(L.o1); }
      } else {
        S.open = false; api.noise(0.2, 300, 0.25, 'lowpass'); api.buzz(15);
        if (S.step === 1 && S.T >= 9) {
          S.step = 2; api.steps(3, 3); hum = api.noiseLoop(110, 'lowpass', 2); hum.set(0.1);
          api.caption(L.o3, true); api.sayChain([L.o3, L.o4, L.win]); api.win();
        } else if (S.step === 1) api.caption(L.o5);
      }
    }
    function tick(dt) {
      S.t += dt;
      if (S.open) S.T = Math.min(20, S.T + dt * 1.1);
      else if (S.step === 2) S.T = Math.max(4, S.T - dt * 0.8);
      if (hum && S.T <= 4.05) { hum.stop(); hum = null; }
      if (S.step === 1 && S.open && S.T >= 9 && !S.said2) { S.said2 = true; api.steps(2, 3); api.caption(L.o2); }
      if (S.open) {
        if (Math.random() < dt * 30) S.mist.push({ x: rnd(340, 660), y: rnd(560, 620), vx: rnd(-140, 140), vy: rnd(10, 40), a: 0.7 });
        if (Math.random() < dt * 10) S.warm.push({ x: rnd(120, 280), y: rnd(250, 330), a: 0 });
      }
      for (const m of S.mist) { m.x += m.vx * dt; m.y = Math.min(632, m.y + m.vy * dt); m.vx *= 1 + dt * 0.4; m.a -= dt * 0.35; }
      S.mist = S.mist.filter(m => m.a > 0);
      for (const w of S.warm) { w.x += dt * 110; w.a = Math.min(0.8, w.a + dt * 2); if (w.x > 380) w.a -= dt * 3; }
      S.warm = S.warm.filter(w => w.a > 0 && w.x < 520);
    }
    function draw(c, now) {
      kitchen(c);
      // body
      c.fillStyle = '#f4f6f8'; c.strokeStyle = '#b8c4cc'; c.lineWidth = 6;
      c.beginPath(); c.roundRect(330, 56, 340, 584, 18); c.fill(); c.stroke();
      c.strokeStyle = '#b8c4cc'; c.beginPath(); c.moveTo(330, 232); c.lineTo(670, 232); c.stroke();
      c.fillStyle = '#c9ced6'; c.fillRect(630, 120, 12, 70);                         // freezer handle
      if (S.open) {
        // inside
        c.fillStyle = '#fffbe6'; c.fillRect(346, 246, 308, 380);
        const g = c.createRadialGradient(500, 270, 10, 500, 270, 300); g.addColorStop(0, 'rgba(255,250,200,0.9)'); g.addColorStop(1, 'rgba(255,250,200,0)');
        c.fillStyle = g; c.fillRect(346, 246, 308, 380);
        c.fillStyle = 'rgba(150,170,185,0.6)'; c.fillRect(346, 380, 308, 6); c.fillRect(346, 500, 308, 6);
        c.font = '54px serif'; c.textAlign = 'center';
        c.fillText('🥛', 400, 376); c.fillText('🧀', 500, 376); c.fillText('🍰', 600, 376); c.fillText('🥚', 410, 496); c.fillText('🥕', 520, 496); c.fillText('🍇', 450, 616); c.fillText('🍋', 570, 616);
        // the door swung open, seen edge-on
        c.fillStyle = '#e6eaee'; c.strokeStyle = '#b8c4cc'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(330, 240); c.lineTo(250, 210); c.lineTo(250, 680); c.lineTo(330, 640); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#d0d6dc'; c.fillRect(262, 360, 56, 10); c.fillRect(262, 480, 56, 10);
      } else {
        c.fillStyle = '#c9ced6'; c.fillRect(630, 280, 12, 120);
        if (S.step === 0) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 6; c.beginPath(); c.roundRect(320, 236, 360, 414, 22); c.stroke(); c.font = '50px serif'; c.textAlign = 'center'; c.fillText('👆', 600, 470 + Math.sin(now / 200) * 8); }
      }
      // cold air pours out low, warm air goes in high
      for (const m of S.mist) { c.fillStyle = `rgba(170,215,255,${m.a})`; c.beginPath(); c.ellipse(m.x, m.y, 26, 12, 0, 0, 7); c.fill(); }
      for (const w of S.warm) { c.globalAlpha = Math.max(0, w.a); wavy(c, w.x - 50, w.y, w.x + 10, w.y, now / 150, '#e1552a'); c.beginPath(); c.moveTo(w.x + 14, w.y); c.lineTo(w.x, w.y - 8); c.lineTo(w.x, w.y + 8); c.fillStyle = '#e1552a'; c.fill(); }
      c.globalAlpha = 1;
      thermo(c, 700, 300, S.T);
      if (S.open) { label(c, 'อากาศร้อนเข้า ➜', 180, 230); label(c, '❄️ อากาศเย็นไหลออก ⬇', 130, 560, 'left'); }
      c.fillStyle = '#2d3436'; c.font = '600 16px Mitr'; c.textAlign = 'left'; c.fillText('⏩ เร่งเวลา', 712, 374);
      if (hum) { c.font = '34px serif'; c.textAlign = 'center'; c.fillText('⚡', 700, 610 + Math.sin(now / 80) * 3); }
    }
    return { bg: '#fdf1dc', focus: [120, 880], tick, draw, down, action() {}, destroy() { if (hum) hum.stop(); } };
  }

  window.TOPICS.push({
    id: 'fridge', emoji: '🧊', title: 'ตู้เย็นเย็นได้ยังไง', desc: 'ขนความร้อนออกไปทิ้ง แขนเปียกแล้วเย็น และทำไมต้องรีบปิดประตู',
    items: [
      { id: 'cycle', emoji: '🔌', title: 'ข้างในตู้เย็น' },
      { id: 'skin', emoji: '💧', title: 'แขนเปียกแล้วเย็น' },
      { id: 'door', emoji: '🚪', title: 'ปิดประตูนะ' },
    ],
    lines: () => Object.values(L),
    create(api, itemId) { return itemId === 'skin' ? skin(api) : itemId === 'door' ? door(api) : cycle(api); },
  });
})();
