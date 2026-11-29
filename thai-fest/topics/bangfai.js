/* ประเพณีไทย — 🚀 บุญบั้งไฟ (Isan rocket festival, around May, before rice planting; Yasothon's is the
   best known). Belief: the rockets remind พญาแถน, the sky god, to send rain. The real rains come with
   the south-west monsoon, which begins around mid-May (TMD) — the game says so.
   1) แต่งบั้งไฟเอ้: decorate a parade rocket (body → พญานาค head → patterns → flags); decorated
      บั้งไฟเอ้ are for the procession, not for launching; drum the กลองยาว to parade it.
   2) จุดบั้งไฟ: an adult rocket maker lights it on the ฮ้าน (launch tower); gunpowder burns → hot
      gas out of the back pushes it up; the long tail keeps it straight (like a kite's tail); a team
      whose rocket goes badly gets thrown in the mud (part of the fun).
   3) ขอฝน: rocket → clouds → rain → plant the rice seedlings (ดำนา). */
(function () {
  const L = {
    warn: 'บั้งไฟจริงมีดินปืน อันตรายมาก เด็กห้ามทำและห้ามจุดเอง ดูอยู่ไกลๆ กับผู้ใหญ่นะ',
    d0: 'บุญบั้งไฟ เป็นประเพณีของชาวอีสาน จัดช่วงเดือนพฤษภาคม ก่อนเริ่มทำนา',
    d1: 'มาแต่งบั้งไฟสำหรับแห่กัน แตะปุ่มทีละขั้นเลย',
    dBody: 'เริ่มจากลำบั้งไฟ สมัยก่อนทำจากไม้ไผ่ลำใหญ่',
    dHead: 'ติดหัวพญานาค สัตว์ในตำนาน ที่คนอีสานเชื่อว่าเกี่ยวกับน้ำและฝน',
    dPat: 'ประดับลวดลายหลากสี ให้สวยงาม',
    dFlag: 'ปักธงทิว เสร็จแล้ว บั้งไฟที่ตกแต่งสวยงามแบบนี้ เรียกว่าบั้งไฟเอ้ ใช้สำหรับแห่ ไม่ได้เอาไปจุด',
    dDrum: 'แตะกลองยาว ตีจังหวะ แห่บั้งไฟไปรอบหมู่บ้าน ทุกคนฟ้อนเซิ้งกันสนุกสนาน',
    dDone: 'จังหวัดยโสธร มีงานบุญบั้งไฟที่มีชื่อเสียงมาก คนมาเที่ยวจากทั่วประเทศ',
    l0: 'นี่คือฮ้านบั้งไฟ ร้านสูงๆ ที่ใช้ตั้งบั้งไฟก่อนจุด เลือกหางบั้งไฟก่อน หางสั้นหรือหางยาว',
    l1: 'ผู้ใหญ่ที่เป็นช่างบั้งไฟ จะเป็นคนจุดชนวน ส่วนพวกเราดูอยู่ไกลๆ',
    l2: 'ชนวนติดแล้ว ข้างในบั้งไฟมีดินปืน เผาไหม้แล้วเกิดแก๊สร้อน พุ่งออกทางท้าย ดันบั้งไฟขึ้นไป',
    lShort: 'หางสั้นเกินไป บั้งไฟส่ายไปมา แล้วตกลงในทุ่ง',
    lMud: 'ตามประเพณี ทีมที่บั้งไฟขึ้นไม่สวย ต้องลงไปเล่นโคลน ทุกคนหัวเราะสนุกกัน ลองใหม่ด้วยหางยาวนะ',
    lLong: 'หางยาวช่วยให้บั้งไฟพุ่งตรง เหมือนหางว่าว ขึ้นไปสูงมาก',
    r0: 'ตามความเชื่อ ชาวบ้านจุดบั้งไฟขึ้นฟ้า เพื่อบอกพญาแถน เทวดาบนฟ้า ให้ส่งฝนลงมา แตะปุ่มเลย',
    r1: 'ฝนมาแล้ว นาที่แห้งมีน้ำเต็ม',
    r2: 'แตะในนา ปลูกต้นกล้าข้าว เรียกว่าดำนา',
    r3: 'ต้นข้าวโตเขียวขจี อีกหลายเดือนก็ได้เก็บเกี่ยว',
    r4: 'ความจริงแล้ว ฝนมาเพราะลมมรสุม ที่พัดเข้ามาราวกลางเดือนพฤษภาคม บุญบั้งไฟเป็นความเชื่อ และความสนุกของคนในหมู่บ้าน',
    win: 'เก่งมาก!',
  };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function person(c, x, y, s, o) {         // simple figure: feet at (x, y)
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = o.pants || '#2e86de'; c.fillRect(-16, -70, 14, 70); c.fillRect(2, -70, 14, 70);
    c.fillStyle = o.shirt; c.beginPath(); c.roundRect(-26, -150, 52, 86, 16); c.fill();
    if (o.arms) { c.strokeStyle = '#f2c29b'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-22, -136); c.lineTo(-46, -170 - o.arms * 20); c.moveTo(22, -136); c.lineTo(46, -170 + o.arms * 20); c.stroke(); }
    c.fillStyle = o.skin || '#f2c29b'; c.beginPath(); c.arc(0, -180, 30, 0, 7); c.fill();
    c.fillStyle = o.hair || '#2d3436'; c.beginPath(); c.arc(0, -188, 31, Math.PI, 0); c.fill();
    c.fillStyle = '#2d3436'; c.beginPath(); c.arc(-10, -180, 3.5, 0, 7); c.arc(10, -180, 3.5, 0, 7); c.fill();
    c.strokeStyle = '#2d3436'; c.lineWidth = 3; c.beginPath(); c.arc(0, -172, 10, 0.2, Math.PI - 0.2); c.stroke();
    c.restore();
  }
  function field(c, y, col) {
    c.fillStyle = col || '#c9b26b'; c.fillRect(-1000, y, 3000, 1600);
    c.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 30; i++) c.fillRect(-600 + i * 90, y + 20 + (i * 37) % 60, 50, 4);
  }

  // =====================================================================
  // 1) แต่งบั้งไฟเอ้ + แห่
  // =====================================================================
  function decor(api) {
    const PARTS = [
      { id: 'body', label: '🎋 ลำบั้งไฟ', say: L.dBody },
      { id: 'head', label: '🐉 หัวพญานาค', say: L.dHead },
      { id: 'pat', label: '🎨 ลวดลาย', say: L.dPat },
      { id: 'flag', label: '🚩 ธงทิว', say: L.dFlag },
    ];
    const S = { n: 0, beats: 0, ox: 0, tox: 0, bob: 0, done: false, pop: 0 };
    const NEED = 8;
    api.steps(0, 5); api.caption(L.d0, true); api.sayChain([L.d0, L.d1]);
    const next = () => api.buttons(S.n < PARTS.length ? [{ id: PARTS[S.n].id, label: PARTS[S.n].label }] : S.beats < NEED ? [{ id: 'drum', label: '🥁 ตีกลอง' }] : [{ id: 'redo', label: '🔄 แต่งใหม่', alt: true }]);
    next();
    function action(id) {
      if (id === 'redo') { Object.assign(S, { n: 0, beats: 0, ox: 0, tox: 0, done: false }); api.steps(0, 5); api.caption(L.d1); next(); return; }
      if (S.n < PARTS.length && id === PARTS[S.n].id) {
        api.caption(PARTS[S.n].say); S.n++; S.pop = 1; api.steps(S.n, 5); api.tone(600 + S.n * 120, 0.12, 'triangle', 0.12); api.buzz(10);
        if (S.n === PARTS.length) setTimeout(() => { if (!S.beats) api.caption(L.dDrum); }, 9000);
        next(); return;
      }
      if (id === 'drum' && S.beats < NEED) {
        S.beats++; S.tox += 140; S.bob = 1; api.tone(90, 0.25, 'sine', 0.35); api.noise(0.12, 200, 0.25, 'lowpass'); api.buzz(20);
        if (S.beats === 1) api.caption(L.dDrum, true);
        if (S.beats === NEED) { S.done = true; api.steps(5, 5); api.caption(L.dDone, true); api.sayChain([L.dDone, L.win]); api.win(); next(); }
      }
    }
    function tick(dt) { S.ox += (S.tox - S.ox) * Math.min(1, dt * 4); S.bob = Math.max(0, S.bob - dt * 2.5); S.pop = Math.max(0, S.pop - dt * 3); }
    function rocket(c, x, y) {
      if (S.n < 1) return;
      const L0 = x - 220, L1 = x + 200;
      c.fillStyle = '#d7b46a'; c.strokeStyle = '#a8843e'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(L0, y - 34, L1 - L0, 68, 30); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(120,90,40,0.5)'; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(L0 + k * 84, y - 34); c.lineTo(L0 + k * 84, y + 34); c.stroke(); }
      if (S.n >= 3) {
        const cols = ['#e8322b', '#ffd21f', '#2e6fd8', '#3fb34f', '#ff6b9d'];
        for (let k = 0; k < 14; k++) { c.fillStyle = cols[k % 5]; const px = L0 + 12 + k * 28; c.beginPath(); c.moveTo(px, y + 30); c.lineTo(px + 14, y - 30); c.lineTo(px + 28, y + 30); c.fill(); }
        c.fillStyle = '#ffd21f'; c.fillRect(L0 + 4, y - 6, L1 - L0 - 8, 12);
      }
      if (S.n >= 2) {               // พญานาค head facing right
        c.save(); c.translate(L1 + 6, y);
        c.fillStyle = '#2f9e44'; c.beginPath(); c.moveTo(-20, -40); c.quadraticCurveTo(60, -70, 110, -30); c.lineTo(130, 0); c.lineTo(110, 14); c.quadraticCurveTo(60, 30, -20, 40); c.fill();
        c.fillStyle = '#c92a2a'; c.beginPath(); c.moveTo(70, 4); c.lineTo(126, 2); c.lineTo(112, 14); c.quadraticCurveTo(80, 20, 70, 4); c.fill();
        c.fillStyle = '#ffd21f'; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(-10 + k * 22, -40 - k * 3); c.lineTo(4 + k * 22, -84 - k * 4); c.lineTo(14 + k * 22, -44 - k * 3); c.fill(); }   // crest
        c.fillStyle = '#fff'; c.beginPath(); c.arc(80, -22, 11, 0, 7); c.fill(); c.fillStyle = '#2d3436'; c.beginPath(); c.arc(83, -22, 5, 0, 7); c.fill();
        c.restore();
      }
      if (S.n >= 4) {
        const cols = ['#e8322b', '#ffd21f', '#2e6fd8', '#3fb34f'];
        for (let k = 0; k < 4; k++) { const fx = L0 + 40 + k * 100; c.strokeStyle = '#6b4a2b'; c.lineWidth = 4; c.beginPath(); c.moveTo(fx, y - 30); c.lineTo(fx, y - 130); c.stroke(); c.fillStyle = cols[k]; c.beginPath(); c.moveTo(fx, y - 130); c.lineTo(fx + 50, y - 116 + Math.sin(Date.now() / 200 + k) * 6); c.lineTo(fx, y - 100); c.fill(); }
      }
    }
    function draw(c, now) {
      c.fillStyle = '#9fdcff'; c.fillRect(-1000, -1500, 3000, 1900);
      c.fillStyle = '#ffd93d'; c.beginPath(); c.arc(860, 100, 46, 0, 7); c.fill();
      // village houses on stilts scroll past as we parade
      for (let i = -2; i < 9; i++) {
        const x = ((i * 300 - S.ox * 0.6) % 2700 + 2700) % 2700 - 600;
        c.fillStyle = '#8a5a2b'; for (const dx of [10, 60, 110]) c.fillRect(x + dx, 300, 10, 80);
        c.fillStyle = '#c8955a'; c.fillRect(x, 240, 130, 62);
        c.fillStyle = '#a0522d'; c.beginPath(); c.moveTo(x - 20, 242); c.lineTo(x + 65, 180); c.lineTo(x + 150, 242); c.fill();
      }
      field(c, 380, '#cdb77a');
      c.fillStyle = '#b39a5e'; c.fillRect(-1000, 470, 3000, 140);           // dirt road
      // the cart
      const cx = 470, cy = 470 - S.bob * 6;
      c.fillStyle = '#8a5a2b'; c.fillRect(cx - 260, cy - 30, 520, 30);
      for (const wx of [cx - 190, cx + 190]) { c.fillStyle = '#5c3d1e'; c.beginPath(); c.arc(wx, cy + 10, 40, 0, 7); c.fill(); c.strokeStyle = '#c8955a'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { const a = k * 0.785 + S.ox / 40; c.beginPath(); c.moveTo(wx + Math.cos(a) * 36, cy + 10 + Math.sin(a) * 36); c.lineTo(wx - Math.cos(a) * 36, cy + 10 - Math.sin(a) * 36); c.stroke(); } }
      c.save(); if (S.pop) { c.translate(cx, cy - 70); c.scale(1 + S.pop * 0.05, 1 + S.pop * 0.05); c.translate(-cx, -(cy - 70)); }
      rocket(c, cx, cy - 70); c.restore();
      if (S.n === 0) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 5; c.setLineDash([12, 8]); c.beginPath(); c.roundRect(cx - 230, cy - 110, 460, 80, 30); c.stroke(); c.setLineDash([]); }
      // dancers (เซิ้ง) + drummer in front once the parade starts
      if (S.n >= PARTS.length) {
        const shirts = ['#5f27cd', '#e8322b', '#1dd1a1'];
        for (let k = 0; k < 3; k++) { const b = Math.abs(Math.sin(now / 250 + k)) * (S.beats ? 14 : 4); person(c, 200 + k * 230, 690 - b, 0.9, { shirt: shirts[k], pants: '#2d3436', arms: Math.sin(now / 250 + k) }); }
        c.font = '70px serif'; c.textAlign = 'center'; c.fillText('🪘', 880, 600 - S.bob * 10);
      }
      c.fillStyle = '#e54b82'; c.font = '700 24px Mitr'; c.textAlign = 'center';
      if (S.n >= PARTS.length && S.beats < NEED) c.fillText('🥁 ' + S.beats + ' / ' + NEED, 500, 60);
    }
    return { bg: '#9fdcff', focus: [120, 960], tick, draw, action };
  }

  // =====================================================================
  // 2) จุดบั้งไฟ
  // =====================================================================
  function launch(api) {
    const GY = 540, TX = 500;
    const S = { tail: 0, st: 'choose', t: 0, x: TX, y: 220, ang: -Math.PI / 2, vx: 0, vy: 0, smoke: [], mud: [], cam: 0, ok: false, won: false };
    api.steps(0, 3); api.caption(L.l0);
    const choose = () => api.buttons([{ id: 'short', label: '〰️ หางสั้น' }, { id: 'long', label: '〰️〰️ หางยาว' }]);
    choose();
    let roar = null;
    function reset() { Object.assign(S, { st: 'choose', t: 0, x: TX, y: 220, ang: -Math.PI / 2, vx: 0, vy: 0, smoke: [], mud: [], cam: 0 }); }
    function action(id) {
      if ((id === 'short' || id === 'long') && (S.st === 'choose' || S.st === 'ready')) {
        S.tail = id === 'long' ? 300 : 70; S.st = 'ready'; api.steps(1, 3); api.tone(500, 0.1, 'triangle', 0.1);
        api.caption(L.l1); api.buttons([{ id: 'light', label: '🔥 ผู้ใหญ่จุดชนวน' }, { id: id === 'long' ? 'short' : 'long', label: id === 'long' ? '〰️ เปลี่ยนเป็นหางสั้น' : '〰️〰️ เปลี่ยนเป็นหางยาว', alt: true }]);
      }
      if (id === 'light' && S.st === 'ready') { S.st = 'fuse'; S.t = 0; api.buttons([]); api.noise(1.6, 3000, 0.12, 'highpass'); }
      if (id === 'again') { reset(); api.steps(0, 3); api.caption(L.l0); choose(); }
    }
    function tick(dt) {
      S.t += dt;
      if (S.st === 'fuse' && S.t > 1.6) { S.st = 'fly'; S.t = 0; api.caption(L.l2); api.buzz([40, 20, 40]); roar = api.noiseLoop(400, 'lowpass', 1); roar.set(0.35); }
      if (S.st === 'fly') {
        const burn = S.t < (S.tail > 100 ? 5 : 2.2);
        if (S.tail > 100) S.ang = -Math.PI / 2 + Math.sin(S.t * 3) * 0.03;
        else S.ang += Math.sin(S.t * 7) * dt * (2 + S.t * 5) + dt * 1.6;     // a short tail can't keep it pointing up
        if (burn) { S.vx += Math.cos(S.ang) * 700 * dt; S.vy += Math.sin(S.ang) * 700 * dt; if (Math.random() < dt * 40) S.smoke.push({ x: S.x - Math.cos(S.ang) * 70, y: S.y - Math.sin(S.ang) * 70, r: 14, a: 0.7 }); }
        else if (roar) { roar.stop(); roar = null; }
        S.vy += 260 * dt; S.vx *= 1 - dt * 0.4; S.vy *= 1 - dt * 0.4;
        S.x += S.vx * dt; S.y += S.vy * dt;
        if (S.tail > 100) {
          S.cam = Math.max(S.cam, 250 - S.y);
          if (S.t > 4.5 && !S.ok) { S.ok = true; api.steps(3, 3); api.caption(L.lLong, true); api.sayChain([L.lLong, L.win]); if (!S.won) { S.won = true; api.win(); } api.buttons([{ id: 'again', label: '🔄 จุดอีกครั้ง', alt: true }]); }
        } else if (S.y > GY - 10 && S.t > 1) {
          S.st = 'fell'; S.t = 0; S.y = GY - 10; if (roar) { roar.stop(); roar = null; }
          api.noise(0.4, 300, 0.3, 'lowpass'); api.steps(2, 3); api.caption(L.lShort);
        }
      }
      if (S.st === 'fell' && S.t > 3 && !S.mud.length) {
        api.caption(L.lMud); api.noise(0.6, 400, 0.3, 'lowpass');
        for (let k = 0; k < 3; k++) S.mud.push({ x: 220 + k * 70, y: 420, vy: -300 - k * 60, t: -k * 0.25, wet: 0 });
        setTimeout(() => api.buttons([{ id: 'again', label: '🔄 ลองใหม่' }]), 4000);
      }
      for (const m of S.mud) { m.t += dt; if (m.t < 0) continue; m.vy += 900 * dt; m.y = Math.min(595, m.y + m.vy * dt); if (m.y >= 595) m.wet = Math.min(1, m.wet + dt); }
      for (const s of S.smoke) { s.r += dt * 30; s.a -= dt * 0.25; }
      S.smoke = S.smoke.filter(s => s.a > 0);
    }
    function draw(c, now) {
      const g = c.createLinearGradient(0, -400, 0, GY); g.addColorStop(0, '#4fb0ff'); g.addColorStop(1, '#dff4ff');
      c.fillStyle = g; c.fillRect(-1000, -1500, 3000, 3200);
      c.save(); c.translate(0, S.cam);          // the camera follows a high rocket (S.cam = how far it has climbed past the view)
      field(c, GY);
      // ฮ้าน: a tall bamboo tower
      c.strokeStyle = '#a8843e'; c.lineWidth = 10;
      c.beginPath(); c.moveTo(TX - 70, GY); c.lineTo(TX - 22, 160); c.moveTo(TX + 70, GY); c.lineTo(TX + 22, 160); c.stroke();
      c.lineWidth = 6; for (let y = 200; y < GY; y += 60) { const w = 22 + (y - 160) / (GY - 160) * 48; c.beginPath(); c.moveTo(TX - w, y); c.lineTo(TX + w, y); c.stroke(); }
      // mud pond for the losing team
      c.fillStyle = '#6b4a2b'; c.beginPath(); c.ellipse(290, 590, 190, 36, 0, 0, 7); c.fill();
      for (const s of S.smoke) { c.fillStyle = `rgba(235,235,235,${s.a})`; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill(); }
      c.save(); c.translate(S.x, S.y); c.rotate(S.ang + Math.PI / 2);
      c.fillStyle = '#d7b46a'; c.strokeStyle = '#a8843e'; c.lineWidth = 3; c.beginPath(); c.roundRect(-14, -60, 28, 120, 8); c.fill(); c.stroke();
      c.fillStyle = '#e8322b'; c.beginPath(); c.moveTo(-14, -60); c.lineTo(0, -88); c.lineTo(14, -60); c.fill();
      if (S.tail) { c.strokeStyle = '#8a6a2b'; c.lineWidth = 6; c.beginPath(); c.moveTo(10, 50); c.lineTo(12, 50 + S.tail); c.stroke(); }
      if (S.st === 'fly' && S.t < (S.tail > 100 ? 5 : 2.2)) { c.fillStyle = '#ff914d'; c.beginPath(); c.moveTo(-10, 60); c.quadraticCurveTo(0, 120 + Math.random() * 40, 10, 60); c.fill(); c.fillStyle = '#ffd93d'; c.beginPath(); c.moveTo(-5, 60); c.quadraticCurveTo(0, 95, 5, 60); c.fill(); }
      if (S.st === 'fuse') { c.fillStyle = '#ffd93d'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(rnd(-12, 12), 64 + rnd(0, 20), 3, 0, 7); c.fill(); } }
      c.restore();
      c.restore();
      // crowd far away (fixed to the screen bottom)
      if (!S.cam) {
        const shirts = ['#ff9ff3', '#feca57', '#48dbfb', '#ff6b6b', '#1dd1a1'];
        for (let k = 0; k < 5; k++) { const cheer = S.ok ? Math.abs(Math.sin(now / 200 + k)) * 12 : 0; person(c, 760 + k * 52, 600 - cheer, 0.55, { shirt: shirts[k], arms: S.st === 'fly' ? 1 : 0 }); }
      }
      for (const m of S.mud) { if (m.t < 0) continue; person(c, m.x, m.y, 0.75, { shirt: '#feca57', pants: '#2d3436', arms: 1 }); if (m.wet) { c.fillStyle = `rgba(107,74,43,${m.wet * 0.85})`; c.fillRect(m.x - 22, m.y - 150, 44, 110); } }
      if (S.cam > 0) { c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.roundRect(40, 40, 200, 50, 20); c.fill(); c.fillStyle = '#2d3436'; c.font = '700 24px Mitr'; c.textAlign = 'center'; c.fillText('⬆️ สูงขึ้นเรื่อยๆ', 140, 74); }
    }
    return { bg: '#4fb0ff', focus: [140, 960], tick, draw, action, destroy() { if (roar) roar.stop(); } };
  }

  // =====================================================================
  // 3) ขอฝน → ดำนา
  // =====================================================================
  function rain(api) {
    const GY = 350;
    const CELLS = []; for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) CELLS.push({ x: 140 + k * 190, y: 395 + r * 112, w: 170, h: 96, plant: 0 });
    const S = { step: 0, rk: null, cloud: 0, water: 0, drops: [], planted: 0, grow: 0, t: 0 };
    api.steps(0, 3); api.caption(L.r0);
    api.buttons([{ id: 'go', label: '🚀 บั้งไฟขึ้นฟ้า' }]);
    function action(id) { if (id === 'go' && S.step === 0 && !S.rk) { S.rk = { y: GY - 10, t: 0 }; api.buttons([]); api.noise(1.5, 500, 0.25, 'lowpass'); } }
    function down(p) {
      if (S.step !== 2) return;
      for (const cl of CELLS) if (!cl.plant && p.x > cl.x && p.x < cl.x + cl.w && p.y > cl.y && p.y < cl.y + cl.h) {
        cl.plant = 0.01; S.planted++; api.noise(0.15, 700, 0.12, 'lowpass'); api.tone(700 + S.planted * 50, 0.08, 'triangle', 0.08); api.buzz(8);
        if (S.planted === CELLS.length) { S.step = 3; api.steps(3, 3); setTimeout(() => { api.caption(L.r3, true); api.sayChain([L.r3, L.r4, L.win]); api.win(); }, 1200); }
        return;
      }
    }
    function tick(dt) {
      S.t += dt;
      if (S.rk) { S.rk.t += dt; S.rk.y -= dt * 420; if (S.rk.y < -150) { S.rk = null; S.step = 1; api.steps(1, 3); } }
      if (S.step >= 1) S.cloud = Math.min(1, S.cloud + dt * 0.5);
      if (S.step === 1 && S.cloud >= 1) {
        if (Math.random() < dt * 80) S.drops.push({ x: rnd(-100, 1100), y: 120 });
        S.water = Math.min(1, S.water + dt * 0.18);
        if (S.water >= 1) { S.step = 2; api.steps(2, 3); api.caption(L.r1, true); api.sayChain([L.r1, L.r2]); }
      }
      for (const d of S.drops) d.y += dt * 600;
      S.drops = S.drops.filter(d => d.y < 700);
      for (const cl of CELLS) if (cl.plant) cl.plant = Math.min(1, cl.plant + dt * (S.step === 3 ? 0.35 : 0.08));
    }
    function draw(c, now) {
      const k = S.cloud;
      const g = c.createLinearGradient(0, 0, 0, GY);
      g.addColorStop(0, k ? `rgb(${143 - k * 40},${211 - k * 70},${255 - k * 60})` : '#8fd3ff'); g.addColorStop(1, '#e3f6ff');
      c.fillStyle = g; c.fillRect(-1000, -1500, 3000, 1500 + GY);
      if (k < 0.6) { c.fillStyle = '#ffd93d'; c.beginPath(); c.arc(850, 90, 44, 0, 7); c.fill(); }
      if (k > 0) for (const [x, y, s] of [[200, 90, 1.2], [520, 70, 1.4], [820, 100, 1.1]]) {
        c.fillStyle = `rgba(${200 - k * 80},${205 - k * 80},${215 - k * 80},${k})`;
        for (const [dx, dy, r] of [[-70, 10, 44], [-30, -14, 54], [20, -24, 60], [70, 0, 48], [0, 18, 52]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill(); }
      }
      c.fillStyle = '#7fb069'; c.fillRect(-1000, GY - 40, 3000, 60);           // tree line
      for (let i = 0; i < 12; i++) { c.fillStyle = '#5c9a3e'; c.beginPath(); c.arc(-200 + i * 120, GY - 40, 46, Math.PI, 0); c.fill(); }
      c.fillStyle = '#a7c47a'; c.fillRect(-1000, GY, 3000, 1400);
      for (const cl of CELLS) {
        c.fillStyle = '#b8955a'; c.fillRect(cl.x - 10, cl.y - 10, cl.w + 20, cl.h + 20);   // ridge (คันนา)
        c.fillStyle = S.water > 0 ? `rgb(${168 - S.water * 70},${130 - S.water * 10},${80 + S.water * 120})` : '#a8825a';
        c.fillRect(cl.x, cl.y, cl.w, cl.h);
        if (S.water < 0.5) { c.strokeStyle = 'rgba(80,50,20,0.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cl.x + 20, cl.y + 30); c.lineTo(cl.x + 70, cl.y + 50); c.lineTo(cl.x + 60, cl.y + 90); c.moveTo(cl.x + 70, cl.y + 50); c.lineTo(cl.x + 140, cl.y + 40); c.stroke(); }
        if (cl.plant) {
          c.strokeStyle = '#3fb34f'; c.lineWidth = 4;
          for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) {
            const x = cl.x + 20 + q * 32, y = cl.y + 32 + r * 28, h = 10 + cl.plant * 30;
            c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y - h); c.moveTo(x, y); c.lineTo(x + 6, y - h); c.moveTo(x, y); c.lineTo(x, y - h * 1.1); c.stroke();
          }
        } else if (S.step === 2) { c.strokeStyle = `rgba(255,107,157,${0.5 + 0.5 * Math.sin(now / 200)})`; c.lineWidth = 4; c.strokeRect(cl.x + 4, cl.y + 4, cl.w - 8, cl.h - 8); }
      }
      c.strokeStyle = 'rgba(78,168,222,0.8)'; c.lineWidth = 3; for (const d of S.drops) { c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x - 4, d.y + 16); c.stroke(); }
      if (S.rk) {
        c.fillStyle = '#d7b46a'; c.fillRect(492, S.rk.y - 50, 16, 70); c.fillStyle = '#e8322b'; c.beginPath(); c.moveTo(492, S.rk.y - 50); c.lineTo(500, S.rk.y - 70); c.lineTo(508, S.rk.y - 50); c.fill();
        c.strokeStyle = '#8a6a2b'; c.lineWidth = 4; c.beginPath(); c.moveTo(505, S.rk.y + 20); c.lineTo(506, S.rk.y + 180); c.stroke();
        c.fillStyle = 'rgba(235,235,235,0.7)'; for (let k2 = 0; k2 < 8; k2++) { c.beginPath(); c.arc(500 + Math.sin(k2 + now / 200) * 6, S.rk.y + 40 + k2 * 40, 10 + k2 * 2, 0, 7); c.fill(); }
      }
      if (S.step === 2) { c.fillStyle = '#2d3436'; c.font = '700 24px Mitr'; c.textAlign = 'center'; c.fillText('🌱 ' + S.planted + ' / ' + CELLS.length, 500, GY + 30); }
    }
    return { bg: '#8fd3ff', focus: [120, 900], tick, draw, down, action };
  }

  window.TOPICS.push({
    id: 'bangfai', emoji: '🚀', title: 'บุญบั้งไฟ', desc: 'ประเพณีอีสานเดือนพฤษภาคม แต่งบั้งไฟ จุดขึ้นฟ้า และขอฝนทำนา',
    warn: L.warn,
    items: [
      { id: 'decor', emoji: '🐉', title: 'แต่งบั้งไฟ' },
      { id: 'launch', emoji: '🚀', title: 'จุดบั้งไฟ' },
      { id: 'rain', emoji: '🌾', title: 'ขอฝนทำนา' },
    ],
    lines: () => Object.values(L),
    create(api, itemId) { return itemId === 'launch' ? launch(api) : itemId === 'rain' ? rain(api) : decor(api); },
  });
})();
