/* ทำไมนะ? — 🎈 ลูกโป่ง
   1) blowing it up: lots of tiny bits of air bump into the rubber and push it outwards; too much and
      the rubber tears (pop). Let go of the neck → air rushes out one way and the balloon shoots the
      other way, like a rocket (action → reaction).
   2) why some float: a balloon blown up by mouth holds air (+ the rubber) → a bit heavier than the
      air around it → it sinks slowly; helium is much lighter than air → it rises to the ceiling.
      Don't release balloons outdoors (litter, animals eat them); never breathe the gas in them.
   3) hot-air balloon: the burner heats the air inside; hot air expands and some spills out of the
      mouth, so less air is left inside → lighter than the cold air outside → it rises; when the air
      cools it comes down. First people carried by a Montgolfier-brothers balloon: Paris, 1783.
   4) static: rubbing a balloon on hair moves tiny bits of electricity (electrons) from the hair to
      the balloon → hair rises towards it, light paper bits jump up to it. */
(function () {
  const L = {
    bwarn: 'เศษลูกโป่งที่แตก ห้ามเอาเข้าปาก ติดคอได้ ให้ผู้ใหญ่เก็บทิ้งนะ',
    b0: 'แตะค้างที่ปุ่มเป่า เป่าลมเข้าลูกโป่ง',
    b1: 'ลมที่เป่าเข้าไป คืออากาศเล็กๆ จำนวนมาก วิ่งชนผนังลูกโป่ง ดันให้ยางยืดออก',
    b2: 'ลูกโป่งใหญ่แล้ว ลองแตะปุ่ม ปล่อยมือ ดูซิ',
    bpop: 'ปัง! ลมเยอะเกินไป ยางยืดจนขาด ลองใหม่นะ',
    b3: 'ลมพุ่งออกทางปากลูกโป่ง ดันลูกโป่งให้พุ่งไปทางตรงข้าม เหมือนจรวดเลย',
    b4: 'จรวดจริงก็ทำงานแบบนี้ ปล่อยแก๊สพุ่งออกด้านหลัง ตัวจรวดจึงพุ่งไปข้างหน้า',
    h0: 'ลูกโป่งสองลูก ลูกสีชมพูเป่าด้วยปาก ลูกสีฟ้าเติมแก๊สฮีเลียม ลองปล่อยทีละลูก',
    hAir: 'ลูกโป่งที่เป่าด้วยปาก ข้างในเป็นอากาศ รวมกับยางแล้วหนักกว่าอากาศรอบๆ จึงค่อยๆ ตกลงพื้น',
    hHe: 'แก๊สฮีเลียมเบากว่าอากาศมาก ลูกโป่งจึงลอยขึ้นไปติดเพดาน',
    h1: 'อย่าปล่อยลูกโป่งขึ้นฟ้านะ มันจะตกลงมาเป็นขยะ สัตว์อาจกินเข้าไป',
    h2: 'และห้ามสูดแก๊สในลูกโป่งนะ อันตราย',
    a0: 'บอลลูนลมร้อน แตะค้างที่ปุ่มไฟ ให้คนขับเปิดหัวเผา ทำให้อากาศข้างในร้อน',
    a1: 'อากาศร้อนขยายตัว ล้นออกทางปากบอลลูน ข้างในจึงเหลืออากาศน้อยลง เบากว่าอากาศเย็นข้างนอก บอลลูนจึงลอยขึ้น',
    a2: 'สูงถึงก้อนเมฆแล้ว ปล่อยปุ่มไฟ ให้อากาศค่อยๆ เย็นลง บอลลูนจะค่อยๆ ลง',
    a3: 'ลงจอดเรียบร้อย อากาศข้างในเย็นลงก็หนักขึ้น บอลลูนจึงลงมา',
    a4: 'บอลลูนลมร้อนของพี่น้องมงกอลฟิเย ชาวฝรั่งเศส พาคนขึ้นฟ้าเป็นครั้งแรก เมื่อปีหนึ่งพันเจ็ดร้อยแปดสิบสาม',
    c0: 'ลากลูกโป่ง ถูไปมาบนผม เร็วๆ',
    c1: 'ถูแล้ว ลูกโป่งมีไฟฟ้าสถิต ยกลูกโป่งขึ้นช้าๆ ดูผมสิ',
    c2: 'ผมลุกตามลูกโป่ง ไฟฟ้าสถิตดึงเส้นผมให้เข้าหา',
    c3: 'ลองเอาลูกโป่งไปใกล้เศษกระดาษบนโต๊ะดูซิ',
    c4: 'เศษกระดาษกระโดดขึ้นมาติดลูกโป่ง ไฟฟ้าสถิตดูดของเบาๆ ได้',
    c5: 'ตอนถู ไฟฟ้าเล็กๆ จากเส้นผมย้ายไปอยู่บนลูกโป่ง เรียกว่าไฟฟ้าสถิต ตอนถอดเสื้อกันหนาวแล้วได้ยินเสียงเปรี๊ยะ ก็คือไฟฟ้าสถิตเหมือนกัน',
    win: 'เก่งมาก!',
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  function balloon(c, x, y, r, col, ang, sq) {      // (x, y) = centre; the knot points along ang (default down)
    c.save(); c.translate(x, y); c.rotate((ang == null ? Math.PI / 2 : ang) - Math.PI / 2);
    c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, r * (sq || 0.86), r, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(-r * 0.1, r * 0.98); c.lineTo(r * 0.1, r * 0.98); c.lineTo(r * 0.14, r * 1.12); c.lineTo(-r * 0.14, r * 1.12); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.ellipse(-r * 0.35, -r * 0.4, r * 0.14, r * 0.26, -0.5, 0, 7); c.fill();
    c.restore();
  }
  function room(c) {
    c.fillStyle = '#fff6e8'; c.fillRect(-1000, -1500, 3000, 2140);
    c.fillStyle = '#ffe0b8'; c.fillRect(-1000, 40, 3000, 8);
    c.fillStyle = '#c99b6d'; c.fillRect(-1000, 640, 3000, 1200);
  }

  // =====================================================================
  // 1) BLOW IT UP, THEN LET GO
  // =====================================================================
  function blow(api) {
    const S = { st: 'blow', size: 0.05, hold: false, mol: [], x: 500, y: 330, vx: 0, vy: 0, ang: Math.PI / 2, bits: [], said: {}, t: 0, flown: false };
    let air = null;
    for (let i = 0; i < 70; i++) S.mol.push({ a: rnd(0, 7), r: Math.random(), v: rnd(1, 3) });
    const R = () => 40 + S.size * 190;
    api.steps(0, 3); api.caption(L.b0);
    // both buttons from the start: rebuilding the row while 💨 is held would lose the hold
    const btns = () => api.buttons([{ id: 'blow', label: '💨 เป่า (แตะค้าง)', hold: true }, { id: 'go', label: '🚀 ปล่อยมือ', alt: true }]);
    btns();
    function fresh() { Object.assign(S, { st: 'blow', size: 0.05, x: 500, y: 330, vx: 0, vy: 0, ang: Math.PI / 2, bits: [] }); S.said.big = false; btns(); api.caption(L.b0); }
    function action(id, holding) {
      if (id === 'blow') {
        S.hold = !!holding && S.st === 'blow';
        if (S.hold && !air) { air = api.noiseLoop(600, 'bandpass', 0.8); air.set(0.12); }
        if (!S.hold && air) { air.stop(); air = null; }
      }
      if (id === 'go' && S.st === 'blow' && S.size <= 0.55) { api.caption(L.b0); return; }
      if (id === 'go' && S.st === 'blow') {
        S.st = 'fly'; S.t = 0; if (air) { air.stop(); air = null; } S.hold = false;
        api.buttons([]); api.steps(2, 3); api.caption(L.b3);
        air = api.noiseLoop(380, 'bandpass', 3); air.set(0.2);
      }
      if (id === 'new') fresh();
    }
    function tick(dt) {
      S.t += dt;
      if (S.st === 'blow' && S.hold) {
        const was = S.size; S.size += dt * 0.16;
        if (was < 0.3 && S.size >= 0.3 && !S.said.mol) { S.said.mol = 1; api.steps(1, 3); api.caption(L.b1); }
        if (was <= 0.55 && S.size > 0.55 && !S.said.big) { S.said.big = 1; setTimeout(() => { if (S.st === 'blow') api.caption(L.b2); }, S.said.b2 ? 0 : 6500); S.said.b2 = 1; }
        if (S.size >= 1) {
          S.st = 'pop'; S.hold = false; if (air) { air.stop(); air = null; }
          api.noise(0.25, 2000, 0.6, 'highpass'); api.buzz([30, 20, 30]);
          for (let i = 0; i < 14; i++) { const a = rnd(0, 7), v = rnd(200, 500); S.bits.push({ x: S.x + Math.cos(a) * 80, y: S.y + Math.sin(a) * 80, vx: Math.cos(a) * v, vy: Math.sin(a) * v, rot: rnd(0, 7) }); }
          api.caption(L.bpop); api.buttons([{ id: 'new', label: '🎈 ลูกโป่งใหม่' }]);
        }
      }
      if (S.st === 'fly') {
        S.ang += rnd(-1, 1) * dt * 9;
        const push = 1400 * Math.max(0, S.size);
        S.vx += -Math.cos(S.ang) * push * dt; S.vy += -Math.sin(S.ang) * push * dt;   // neck points along ang → it goes the other way
        S.vx *= 1 - dt * 2.2; S.vy *= 1 - dt * 2.2;
        S.x += S.vx * dt; S.y += S.vy * dt;
        const r = R();
        if (S.x < r) { S.x = r; S.vx = Math.abs(S.vx); } if (S.x > 1000 - r) { S.x = 1000 - r; S.vx = -Math.abs(S.vx); }
        if (S.y < 60 + r) { S.y = 60 + r; S.vy = Math.abs(S.vy); } if (S.y > 630 - r) { S.y = 630 - r; S.vy = -Math.abs(S.vy); }
        S.size = Math.max(0, S.size - dt * 0.2);
        if (air) air.set(0.06 + S.size * 0.3, 300 + S.size * 300);
        if (S.size <= 0.02) {
          S.st = 'down'; if (air) { air.stop(); air = null; }
          api.steps(3, 3);
          if (!S.flown) { S.flown = true; api.caption(L.b4, true); api.sayChain([L.b4, L.win]); api.win(); }
          api.buttons([{ id: 'new', label: '🎈 ลูกโป่งใหม่', alt: true }]);
        }
      }
      if (S.st === 'down') S.y = Math.min(560, S.y + dt * 200);
      for (const b of S.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 900 * dt; b.vx *= 0.97; b.rot += dt * 6; if (b.y > 570) { b.y = 570; b.vy = 0; b.vx = 0; } }
      for (const m of S.mol) { m.a += dt * m.v * (0.6 + S.size); }
    }
    function draw(c, now) {
      room(c);
      const r = R();
      if (S.st === 'blow') {
        // a hand + mouth below the balloon
        c.font = '110px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(S.hold ? '😗' : '🙂', S.x, Math.min(S.y + r + 90, 560));
        c.textBaseline = 'alphabetic';
      }
      if (S.st !== 'pop') {
        const rr = S.st === 'down' ? 30 : r;
        balloon(c, S.x, S.y, rr, '#ff6b9d', S.ang, S.st === 'down' ? 0.5 : 0.86);
        if (S.st === 'blow' && S.size > 0.12) {
          const n = Math.round(10 + S.size * 60);
          for (let i = 0; i < n; i++) {
            const m = S.mol[i], rad = (0.2 + 0.7 * Math.abs(Math.sin(m.a * 1.7 + m.r * 9))) * r * 0.78;
            const x = S.x + Math.cos(m.a + m.r * 6) * rad * 0.86, y = S.y + Math.sin(m.a * 1.3 + m.r * 6) * rad;
            c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fill();
          }
          if (S.hold) { c.strokeStyle = 'rgba(229,75,130,0.8)'; c.lineWidth = 4; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; c.beginPath(); c.moveTo(S.x + Math.cos(a) * r * 0.75, S.y + Math.sin(a) * r * 0.86); c.lineTo(S.x + Math.cos(a) * r * 1.05, S.y + Math.sin(a) * r * 1.18); c.stroke(); } }
        }
        if (S.st === 'fly') {
          c.strokeStyle = 'rgba(200,220,240,0.9)'; c.lineWidth = 6;
          for (let k = 0; k < 4; k++) { const d = r * 1.15 + k * 22 + (now / 20) % 22; const ax = S.x + Math.cos(S.ang) * d, ay = S.y + Math.sin(S.ang) * d; c.beginPath(); c.moveTo(ax - Math.sin(S.ang) * 10, ay + Math.cos(S.ang) * 10); c.lineTo(ax + Math.sin(S.ang) * 10, ay - Math.cos(S.ang) * 10); c.stroke(); }
        }
      }
      for (const b of S.bits) { c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.fillStyle = '#ff6b9d'; c.fillRect(-14, -6, 28, 12); c.restore(); }
      if (S.st === 'blow') {
        c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(40, 40, 60, 260, 24); c.fill();
        c.fillStyle = S.size > 0.85 ? '#e1552a' : '#ff6b9d'; c.beginPath(); c.roundRect(52, 288 - 236 * S.size, 36, 236 * S.size, 14); c.fill();
        c.font = '30px serif'; c.textAlign = 'center'; c.fillText('🎈', 70, 336);
      }
    }
    return { bg: '#fff6e8', focus: [40, 960], tick, draw, action, destroy() { if (air) air.stop(); } };
  }

  // =====================================================================
  // 2) AIR vs HELIUM
  // =====================================================================
  function float(api) {
    const ANCHOR = { x: 500, y: 560 };
    const S = { b: [{ id: 'air', col: '#ff6b9d', x: 420, y: 330, free: false, vy: 0, t: 0 }, { id: 'he', col: '#5bc0eb', x: 580, y: 300, free: false, vy: 0, t: 0 }], n: 0 };
    api.steps(0, 2); api.caption(L.h0);
    const btns = () => api.buttons(S.b.filter(b => !b.free).map(b => ({ id: b.id, label: b.id === 'air' ? '✂️ ปล่อยลูกชมพู' : '✂️ ปล่อยลูกฟ้า' })).concat(S.n === 2 ? [{ id: 'redo', label: '🔄 ผูกใหม่', alt: true }] : []));
    btns();
    function action(id) {
      if (id === 'redo') { Object.assign(S.b[0], { x: 420, y: 330, free: false, vy: 0 }); Object.assign(S.b[1], { x: 580, y: 300, free: false, vy: 0 }); S.n = 0; api.steps(0, 2); api.caption(L.h0); btns(); return; }
      const b = S.b.find(q => q.id === id); if (!b || b.free) return;
      b.free = true; b.t = 0; S.n++; api.steps(S.n, 2); api.tone(700, 0.08, 'triangle', 0.1); api.buzz(8);
      api.caption(id === 'air' ? L.hAir : L.hHe);
      if (S.n === 2) setTimeout(() => { api.caption(L.h1, true); api.sayChain([L.h1, L.h2, L.win]); api.win(); }, 6500);
      btns();
    }
    function tick(dt) {
      for (const b of S.b) {
        if (!b.free) { b.t += dt; continue; }
        b.t += dt;
        const r = 70;
        if (b.id === 'air') { b.vy = Math.min(60, b.vy + dt * 40); b.y = Math.min(600 - r - 8, b.y + b.vy * dt); if (b.y < 600 - r - 8) b.x += Math.sin(b.t * 1.5) * dt * 30 - dt * 40; }
        else { b.vy = Math.max(-130, b.vy - dt * 120); b.y = Math.max(48 + r + 6, b.y + b.vy * dt); if (b.y <= 48 + r + 6) b.vy = 0; b.x += Math.sin(b.t) * dt * 12; }
      }
    }
    function draw(c, now) {
      room(c);
      // table + weight
      c.fillStyle = '#c99b6d'; c.fillRect(-1000, 600, 3000, 1000);           // floor a bit higher here, so the fallen balloon stays above the caption
      c.fillStyle = '#8a5a2b'; c.fillRect(380, 560, 240, 18); c.fillRect(400, 578, 16, 22); c.fillRect(584, 578, 16, 22);
      c.fillStyle = '#5c6670'; c.beginPath(); c.roundRect(470, 530, 60, 34, 8); c.fill();
      for (const b of S.b) {
        const sway = b.free ? 0 : Math.sin(now / 700 + (b.id === 'he' ? 1 : 0)) * 8;
        const bx = b.x + sway, by = b.y + (b.id === 'he' && !b.free ? Math.sin(now / 500) * 4 : 0);
        c.strokeStyle = '#6b6b6b'; c.lineWidth = 2; c.beginPath(); c.moveTo(bx, by + 78);
        if (b.free) c.quadraticCurveTo(bx + 10, by + 140, bx - 6, by + 190); else c.quadraticCurveTo((bx + ANCHOR.x) / 2 + 20, (by + ANCHOR.y) / 2, ANCHOR.x, ANCHOR.y - 30);
        c.stroke();
        balloon(c, bx, by, 70, b.col);
        c.fillStyle = '#2d3436'; c.font = '600 18px Mitr'; c.textAlign = 'center';
        c.fillText(b.id === 'air' ? 'ลมจากปาก' : 'ฮีเลียม', bx, by + 6);
      }
    }
    return { bg: '#fff6e8', focus: [200, 800], tick, draw, action };
  }

  // =====================================================================
  // 3) HOT-AIR BALLOON
  // =====================================================================
  function hot(api) {
    const GY = 600;
    const S = { H: 0, burn: false, alt: 0, v: 0, step: 0, mol: [], out: [], up: false, t: 0 };
    for (let i = 0; i < 44; i++) S.mol.push({ a: rnd(0, 7), r: Math.random(), v: rnd(0.6, 1.4) });
    let roar = null;
    api.steps(0, 3); api.caption(L.a0);
    api.buttons([{ id: 'burn', label: '🔥 เปิดไฟ (แตะค้าง)', hold: true }]);
    function action(id, holding) {
      if (id === 'burn') {
        S.burn = !!holding;
        if (S.burn && !roar) { roar = api.noiseLoop(260, 'lowpass', 1); roar.set(0.25); }
        if (!S.burn && roar) { roar.stop(); roar = null; }
      }
      if (id === 'redo') { Object.assign(S, { H: 0, alt: 0, v: 0, step: 0, up: false }); api.steps(0, 3); api.caption(L.a0); api.buttons([{ id: 'burn', label: '🔥 เปิดไฟ (แตะค้าง)', hold: true }]); }
    }
    function tick(dt, now) {
      S.t += dt;
      S.H = clamp(S.H + (S.burn ? dt * 0.28 : -dt * 0.07), 0, 1);
      const lift = (S.H - 0.45) * 160;                     // + = up
      S.v += (lift - S.v) * dt * 1.2;
      S.alt = clamp(S.alt + S.v * dt / 450, 0, 1);
      if (S.alt <= 0 && S.v < 0) S.v = 0;
      if (S.alt >= 1 && S.v > 0) S.v = 0;
      if (S.step === 0 && S.alt > 0.03) { S.step = 1; api.steps(1, 3); api.caption(L.a1); }
      if (S.step === 1 && S.alt > 0.85) { S.step = 2; api.steps(2, 3); api.caption(L.a2); }
      if (S.step === 2 && S.alt <= 0) {
        S.step = 3; api.steps(3, 3); api.caption(L.a3, true); api.sayChain([L.a3, L.a4, L.win]); api.win();
        api.buttons([{ id: 'burn', label: '🔥 เปิดไฟ (แตะค้าง)', hold: true }, { id: 'redo', label: '🔄 บินอีกครั้ง', alt: true }]);
      }
      if (S.H > 0.4 && Math.random() < dt * S.H * 10) S.out.push({ x: rnd(-20, 20), y: 0, a: 0.8 });
      for (const o of S.out) { o.y += dt * 60; o.x += o.x * dt; o.a -= dt * 0.8; }
      S.out = S.out.filter(o => o.a > 0);
      for (const m of S.mol) m.a += dt * m.v * (1 + S.H * 3);
      if (roar) roar.set(0.25);
    }
    function draw(c, now) {
      const camY = S.alt * 520;                  // the ground slides down as we climb
      const g = c.createLinearGradient(0, -200, 0, GY);
      g.addColorStop(0, '#6cc4ff'); g.addColorStop(1, '#dff4ff');
      c.fillStyle = g; c.fillRect(-1000, -1500, 3000, 3200);
      for (const [x, y, s] of [[160, 120, 1], [820, 80, 0.8], [600, -60, 1.1]]) {
        c.fillStyle = 'rgba(255,255,255,0.92)';
        for (const [dx, dy, r] of [[-60, 10, 40], [-20, -12, 50], [30, -20, 54], [76, 4, 40], [10, 16, 46]]) { c.beginPath(); c.arc(x + dx * s, y + camY * 0.6 + dy * s, r * s, 0, 7); c.fill(); }
      }
      c.fillStyle = '#7ed957'; c.fillRect(-1000, GY + camY, 3000, 1500);
      c.fillStyle = '#5fb83c'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(-200 + i * 130, GY + camY + 4, 50, Math.PI, 0); c.fill(); }
      const bx = 500, y = (GY - 34) - S.alt * (GY - 34 - 440);   // basket top; the camera climbs with it (camY)
      const ey = y - 220;                        // envelope centre
      // envelope with stripes; tinted warmer as it heats
      c.save();
      c.beginPath(); c.moveTo(bx - 40, y - 90); c.bezierCurveTo(bx - 190, ey + 40, bx - 170, ey - 170, bx, ey - 170); c.bezierCurveTo(bx + 170, ey - 170, bx + 190, ey + 40, bx + 40, y - 90); c.closePath();
      c.fillStyle = '#ffd93d'; c.fill(); c.clip();
      for (const [x0, col] of [[-150, '#ff6b9d'], [-60, '#5bc0eb'], [30, '#ff6b9d'], [120, '#5bc0eb']]) { c.fillStyle = col; c.fillRect(bx + x0, ey - 200, 36, 400); }
      c.fillStyle = `rgba(255,90,40,${S.H * 0.35})`; c.fillRect(bx - 200, ey - 200, 400, 400);
      // air bits inside: fewer and faster when hot
      const n = Math.round(44 - S.H * 18);
      for (let i = 0; i < n; i++) { const m = S.mol[i]; c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.arc(bx + Math.sin(m.a + m.r * 9) * 120, ey - 20 + Math.cos(m.a * 1.3 + m.r * 7) * 110, 5, 0, 7); c.fill(); }
      c.restore();
      for (const o of S.out) { c.fillStyle = `rgba(255,255,255,${o.a})`; c.beginPath(); c.arc(bx + o.x, y - 84 + o.y, 5, 0, 7); c.fill(); }
      // ropes + basket + pilot
      c.strokeStyle = '#6b4a2b'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx - 40, y - 90); c.lineTo(bx - 30, y - 20); c.moveTo(bx + 40, y - 90); c.lineTo(bx + 30, y - 20); c.stroke();
      if (S.burn) { c.fillStyle = '#ff914d'; c.beginPath(); c.moveTo(bx - 12, y - 40); c.quadraticCurveTo(bx, y - 110 - Math.random() * 20, bx + 12, y - 40); c.fill(); c.fillStyle = '#ffd93d'; c.beginPath(); c.moveTo(bx - 6, y - 40); c.quadraticCurveTo(bx, y - 80, bx + 6, y - 40); c.fill(); }
      c.fillStyle = '#9aa7b3'; c.fillRect(bx - 14, y - 44, 28, 10);
      c.font = '40px serif'; c.textAlign = 'center'; c.fillText('🧑‍✈️', bx, y - 10);
      c.fillStyle = '#a0522d'; c.beginPath(); c.roundRect(bx - 38, y - 22, 76, 56, 8); c.fill();
      c.strokeStyle = '#7a3e1f'; c.lineWidth = 2; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(bx - 38, y - 22 + k * 14); c.lineTo(bx + 38, y - 22 + k * 14); c.stroke(); }
      // heat meter
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(40, 40, 60, 260, 24); c.fill();
      const hg = c.createLinearGradient(0, 290, 0, 50); hg.addColorStop(0, '#5bc0eb'); hg.addColorStop(1, '#e1552a');
      c.fillStyle = hg; c.beginPath(); c.roundRect(52, 288 - 236 * S.H, 36, Math.max(8, 236 * S.H), 14); c.fill();
      c.strokeStyle = '#2d3436'; c.lineWidth = 3; c.beginPath(); c.moveTo(46, 288 - 236 * 0.45); c.lineTo(94, 288 - 236 * 0.45); c.stroke();
      c.font = '30px serif'; c.fillText('🌡️', 70, 336);
    }
    return { bg: '#6cc4ff', focus: [40, 960], tick, draw, action, destroy() { if (roar) roar.stop(); } };
  }

  // =====================================================================
  // 4) STATIC ELECTRICITY
  // =====================================================================
  function stat(api) {
    const HEAD = { x: 240, y: 400, r: 95 };
    const S = { b: { x: 560, y: 220 }, drag: false, q: 0, last: null, step: 0, lift: 0, bits: [], stuck: 0 };
    for (let i = 0; i < 9; i++) S.bits.push({ x: 690 + (i % 5) * 50 + rnd(-8, 8), y: 588 - Math.floor(i / 5) * 4, hx: 0, hy: 0, on: false, col: ['#ffd93d', '#7ed957', '#5bc0eb', '#ff914d'][i % 4] });
    for (const b of S.bits) { b.hx = b.x; b.hy = b.y; }
    const strands = []; for (let k = 0; k < 22; k++) strands.push(Math.PI * (1.05 + 0.9 * k / 21));
    api.steps(0, 3); api.buttons([]); api.caption(L.c0);
    function down(p) { if (Math.hypot(p.x - S.b.x, p.y - S.b.y) < 110) { S.drag = true; S.last = p; } }
    function move(p) {
      if (!S.drag) return;
      const dx = p.x - S.last.x, dy = p.y - S.last.y; S.last = p;
      S.b.x = clamp(p.x, 80, 940); S.b.y = clamp(p.y, 90, 560);
      if (Math.hypot(S.b.x - HEAD.x, S.b.y - (HEAD.y - 70)) < 140 && S.q < 1) {
        S.q = Math.min(1, S.q + Math.hypot(dx, dy) * 0.0009);
        if (Math.random() < 0.15) api.noise(0.05, 4000, 0.05, 'highpass');
        if (S.q >= 1 && S.step === 0) { S.step = 1; api.steps(1, 3); api.tone(900, 0.12, 'triangle', 0.1); api.caption(L.c1); }
      }
    }
    function up() { S.drag = false; }
    function tick(dt) {
      const d = Math.hypot(S.b.x - HEAD.x, S.b.y - HEAD.y);
      const pull = S.q * clamp((420 - d) / 260, 0, 1);
      S.lift += (pull - S.lift) * Math.min(1, dt * 6);
      if (S.step === 1 && S.lift > 0.45 && S.b.y < HEAD.y - 120) { S.step = 2; api.steps(2, 3); api.caption(L.c2, true); api.sayChain([L.c2, L.c3]); }
      for (const b of S.bits) {
        if (!b.on && S.q > 0.5 && Math.hypot(S.b.x - b.x, S.b.y - b.y) < 170) { b.on = true; b.ox = rnd(-50, 50); b.oy = rnd(40, 80); S.stuck++; api.tone(1200 + S.stuck * 60, 0.05, 'sine', 0.06); }
        if (b.on) { const tx = S.b.x + b.ox, ty = S.b.y + b.oy; b.x += (tx - b.x) * Math.min(1, dt * 14); b.y += (ty - b.y) * Math.min(1, dt * 14); }
      }
      if (S.step === 2 && S.stuck >= 6) {
        S.step = 3; api.steps(3, 3); api.caption(L.c4, true); api.sayChain([L.c4, L.c5, L.win]); api.win();
        api.buttons([{ id: 'redo', label: '🔄 ลองอีกครั้ง', alt: true }]);
      }
    }
    function action(id) {
      if (id === 'redo') { S.q = 0; S.step = 0; S.stuck = 0; S.b = { x: 560, y: 220 }; for (const b of S.bits) { b.on = false; b.x = b.hx; b.y = b.hy; } api.steps(0, 3); api.caption(L.c0); api.buttons([]); }
    }
    function draw(c, now) {
      room(c);
      c.fillStyle = '#8a5a2b'; c.fillRect(640, 600, 340, 18); c.fillRect(660, 618, 16, 30); c.fillRect(940, 618, 16, 30);
      // body + head
      c.fillStyle = '#ffd93d'; c.beginPath(); c.roundRect(HEAD.x - 90, HEAD.y + 80, 180, 220, 50); c.fill();
      c.fillStyle = '#f2c29b'; c.beginPath(); c.arc(HEAD.x, HEAD.y, HEAD.r, 0, 7); c.fill();
      c.fillStyle = '#2d3436'; c.beginPath(); c.arc(HEAD.x - 30, HEAD.y + 6, 7, 0, 7); c.arc(HEAD.x + 30, HEAD.y + 6, 7, 0, 7); c.fill();
      c.strokeStyle = '#2d3436'; c.lineWidth = 4; c.beginPath(); c.arc(HEAD.x, HEAD.y + 30, S.lift > 0.3 ? 14 : 20, 0.2, Math.PI - 0.2); c.stroke();
      // hair: each strand bends toward the balloon as the charge pulls
      c.strokeStyle = '#4a3020'; c.lineWidth = 5; c.lineCap = 'round';
      for (const a of strands) {
        const rx = HEAD.x + Math.cos(a) * HEAD.r * 0.96, ry = HEAD.y + Math.sin(a) * HEAD.r * 0.96;
        const rest = { x: Math.cos(a) * 0.6, y: 0.8 };
        const tb = { x: S.b.x - rx, y: S.b.y - ry }, tl = Math.hypot(tb.x, tb.y) || 1;
        const k = S.lift * (0.6 + 0.4 * Math.sin(a * 7 + now / 300) * 0.2);
        let dx = rest.x * (1 - k) + tb.x / tl * k, dy = rest.y * (1 - k) + tb.y / tl * k; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
        const len = 60 + S.lift * 40;
        c.beginPath(); c.moveTo(rx, ry); c.quadraticCurveTo(rx + Math.cos(a) * 30, ry + Math.sin(a) * 30, rx + dx * len, ry + dy * len); c.stroke();
      }
      for (const b of S.bits) { c.save(); c.translate(b.x, b.y); c.rotate(b.hx); c.fillStyle = b.col; c.fillRect(-9, -6, 18, 12); c.restore(); }
      balloon(c, S.b.x, S.b.y, 80, '#b388ff');
      const nq = Math.round(S.q * 12);
      c.fillStyle = '#fff'; c.font = '700 26px Mitr'; c.textAlign = 'center';
      for (let i = 0; i < nq; i++) { const a = i / 12 * 6.283; c.fillText('−', S.b.x + Math.cos(a) * 46, S.b.y + 9 + Math.sin(a) * 52); }
      // charge meter
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(700, 50, 260, 70, 24); c.fill();
      c.fillStyle = '#2d3436'; c.font = '600 18px Mitr'; c.textAlign = 'left'; c.fillText('⚡ ไฟฟ้าสถิต', 716, 78);
      c.fillStyle = '#eee'; c.beginPath(); c.roundRect(716, 88, 228, 18, 9); c.fill();
      c.fillStyle = '#b388ff'; c.beginPath(); c.roundRect(716, 88, Math.max(18, 228 * S.q), 18, 9); c.fill();
      if (S.step === 0 && !S.drag) { c.fillStyle = '#e54b82'; c.font = '700 40px Mitr'; c.textAlign = 'center'; c.fillText('⬅', (S.b.x + HEAD.x) / 2 + 40, (S.b.y + HEAD.y - 80) / 2 + Math.sin(now / 200) * 6); }
      if (S.step === 2) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 4; c.setLineDash([10, 8]); c.beginPath(); c.roundRect(660, 540, 300, 70, 20); c.stroke(); c.setLineDash([]); }
    }
    return { bg: '#fff6e8', focus: [100, 970], tick, draw, down, move, up, action };
  }

  window.TOPICS.push({
    id: 'balloon', emoji: '🎈', title: 'ลูกโป่ง', desc: 'เป่าแล้วปล่อย ลอยหรือตก บอลลูนลมร้อน และไฟฟ้าสถิต',
    items: [
      { id: 'blow', emoji: '💨', title: 'เป่าแล้วปล่อย', warn: L.bwarn },
      { id: 'float', emoji: '🎈', title: 'ลอยหรือตก' },
      { id: 'hot', emoji: '🔥', title: 'บอลลูนลมร้อน' },
      { id: 'static', emoji: '⚡', title: 'ไฟฟ้าสถิต' },
    ],
    lines: () => Object.values(L),
    create(api, itemId) { return itemId === 'float' ? float(api) : itemId === 'hot' ? hot(api) : itemId === 'static' ? stat(api) : blow(api); },
  });
})();
