'use strict';
const SAY = {
  cut: 'นี่คือโลกที่ผ่าครึ่ง แตะแต่ละชั้นดูสิ ว่าข้างในมีอะไร',
  crust: 'เปลือกโลก ชั้นที่เราอยู่ เป็นหินแข็ง หนาราว 5 ถึง 70 กิโลเมตร ถ้าโลกเป็นแอปเปิล ชั้นนี้บางเหมือนเปลือก',
  mantle: 'เนื้อโลก เป็นหินร้อนมาก ส่วนใหญ่ยังแข็ง แต่ค่อยๆ ไหลได้ช้าๆ เหมือนดินน้ำมัน หนาเกือบ 2,900 กิโลเมตร',
  outer: 'แก่นโลกชั้นนอก เป็นเหล็กเหลว ร้อนกว่า 4,000 องศา การไหลของมันทำให้โลกเป็นแม่เหล็ก เข็มทิศจึงชี้ทิศเหนือได้',
  inner: 'แก่นโลกชั้นใน ร้อนกว่า 5,000 องศา แต่เป็นเหล็กแข็ง เพราะถูกกดแรงมาก',
  drill: 'หลุมที่คนเจาะได้ลึกที่สุด ลึกราว 12 กิโลเมตร ยังไม่ทะลุเปลือกโลกเลย',
  volcano: 'ใต้ภูเขาไฟมีหินหลอมเหลว เรียกว่าแมกมา กดปุ่มไฟค้างไว้ ดูว่าจะเกิดอะไรขึ้น',
  erupt: 'ปะทุแล้ว เมื่อแมกมาออกมาข้างนอก เราเรียกว่าลาวา',
  cool: 'ลาวาเย็นตัวกลายเป็นหิน ภูเขาไฟจึงสูงขึ้น ประเทศไทยมีภูเขาไฟที่ดับแล้ว เช่น เขาพนมรุ้ง ที่จังหวัดบุรีรัมย์',
  safeV: 'ถ้าภูเขาไฟจะปะทุ ต้องรีบออกไปให้ไกล ตามที่ผู้ใหญ่บอก',
  quake: 'เปลือกโลกแบ่งเป็นแผ่นใหญ่หลายแผ่น กดปุ่มดันค้างไว้ แล้วปล่อยมือ',
  stuck: 'แผ่นหินติดกันอยู่ แรงดันสะสมมากขึ้นเรื่อยๆ',
  shake: 'หินเลื่อนทันที พื้นดินจึงสั่น นี่คือแผ่นดินไหว',
  weak: 'แรงยังน้อย พื้นยังไม่สั่น ลองกดค้างให้นานขึ้น',
  ask: 'ถ้าอยู่ในบ้านแล้วพื้นสั่น หนูจะทำอย่างไร',
  right: 'ถูกต้อง หมอบลง หาที่กำบังใต้โต๊ะแข็งแรง แล้วจับขาโต๊ะไว้',
  lift: 'ยังไม่ใช่ ตอนสั่นห้ามใช้ลิฟต์ และอย่าวิ่งลงบันได',
  window: 'ยังไม่ใช่ กระจกอาจแตก ต้องอยู่ห่างหน้าต่าง',
  sea: 'ถ้าแผ่นดินไหวแรงใต้ทะเล อาจเกิดคลื่นสึนามิ กดปุ่มดู',
  far: 'ในทะเลลึก คลื่นเตี้ยมาก แต่วิ่งเร็วราว 700 กิโลเมตรต่อชั่วโมง เกือบเท่าเครื่องบิน',
  back: 'น้ำทะเลลดลงผิดปกติ นี่คือสัญญาณเตือน รีบกดปุ่มพาทุกคนขึ้นที่สูง',
  big: 'ใกล้ฝั่งน้ำตื้น คลื่นช้าลง แต่สูงขึ้นมาก',
  safeS: 'ปลอดภัยแล้ว เก่งมาก เจอสัญญาณเตือน ต้องขึ้นที่สูงทันที และรอจนผู้ใหญ่บอกว่าปลอดภัย',
  wet: 'คราวหน้าอย่ารอนะ เห็นน้ำลดหรือพื้นสั่นแรง ให้รีบขึ้นที่สูงทันที',
};
let mode = 'cut';
// ---------------- cut-away Earth ----------------
const LAYERS = [['crust', 300, '#8d6e53', 'เปลือกโลก'], ['mantle', 282, '#e8632b', 'เนื้อโลก'], ['outer', 164, '#ffab2e', 'แก่นชั้นนอก'], ['inner', 58, '#fff1a8', 'แก่นชั้นใน']];
let pick = null, drill = 0, drilling = false;
// ---------------- volcano ----------------
let pressure = 0, heating = false, erupting = 0, grown = 0, bits = [];
// ---------------- quake ----------------
let stress = 0, pushing = false, shake = 0, slip = 0, asked = false;
// ---------------- tsunami ----------------
let sea = null, climbed = false;

function enter(m) {
  mode = m; pick = null; drill = 0; drilling = false; pressure = 0; heating = false; erupting = 0; bits = []; stress = 0; pushing = false; shake = 0; slip = 0; asked = false; sea = null; climbed = false;
  if (m === 'cut') {
    LabKit.caption(SAY.cut);
    LabKit.buttons([{ label: '⛏️ ลองเจาะ', cls: 'big', fn: () => { drilling = true; drill = 0; pick = null; LabKit.rumble(1.2, 0.3, 500); LabKit.caption(SAY.drill); } }]);
  }
  if (m === 'volcano') {
    LabKit.caption(SAY.volcano);
    LabKit.buttons([{ label: '🔥 กดค้าง', cls: 'big', hold: true, fn: (d) => { heating = d; } }]);
  }
  if (m === 'quake') { LabKit.caption(SAY.quake); pushButton(); }
  if (m === 'sea') {
    LabKit.caption(SAY.sea);
    seaButtons();
  }
}
function pushButton() {
  LabKit.buttons([{ label: '👉 ดันแผ่นหิน', cls: 'big', hold: true, fn: (d) => {
    pushing = d; asked = false; LabKit.buttons([], 'btns2');
    if (d) { slip = 0; LabKit.caption(SAY.stuck); return; }
    if (stress < 0.35) { LabKit.caption(SAY.weak); return; }
    shake = 1.2 + stress * 1.6; slip = stress; stress = 0;
    LabKit.rumble(shake, 0.3 + slip * 0.5); LabKit.buzz([200, 60, 200, 60, 300]); LabKit.caption(SAY.shake);
  } }]);
}
function askSafety() {
  asked = true; LabKit.caption(SAY.ask); LabKit.buttons([]);   // make room for the three answers
  const no = (t) => () => { LabKit.tone(200, 0.3, 'square', 0.08); LabKit.caption(t); };
  LabKit.buttons([
    { label: '🛗 ใช้ลิฟต์', cls: 'big', fn: no(SAY.lift) },
    { label: '🪑 มุดใต้โต๊ะ', cls: 'big', fn: () => { LabKit.confetti(); LabKit.caption(SAY.right); LabKit.buttons([], 'btns2'); pushButton(); } },
    { label: '🪟 ดูหน้าต่าง', cls: 'big', fn: no(SAY.window) },
  ], 'btns2');
}
function seaButtons() {
  LabKit.buttons([
    { label: '🌊 แผ่นดินไหวใต้ทะเล', cls: 'big', disabled: !!sea, fn: () => { sea = { t: 0, step: 0 }; climbed = false; shake = 1.2; LabKit.rumble(1.4, 0.6); seaButtons(); LabKit.caption(SAY.far); } },
    { label: '🏃 ขึ้นที่สูง', cls: 'big go', disabled: !sea || climbed, fn: () => { climbed = true; seaButtons(); LabKit.tone(880, 0.2); } },
  ]);
}

function tick(dt) {
  if (drilling) drill = Math.min(1, drill + dt / 2);
  if (mode === 'volcano') {
    if (heating && !erupting) pressure = Math.min(1, pressure + dt / 2.5); else if (!erupting) pressure = Math.max(0, pressure - dt / 6);
    if (pressure >= 1 && !erupting) { erupting = 4; grown = Math.min(3, grown + 1); LabKit.rumble(4, 0.7, 260); LabKit.buzz([300, 80, 300]); LabKit.caption(SAY.erupt); }
    if (erupting > 0) {
      erupting -= dt;
      if (erupting > 1) for (let i = 0; i < 4; i++) bits.push({ x: 500, y: peak(), vx: (Math.random() - 0.5) * 320, vy: -240 - Math.random() * 260, r: 6 + Math.random() * 10, life: 2.4, ash: Math.random() < 0.4 });
      if (erupting <= 0) { erupting = 0; pressure = 0; LabKit.caption(SAY.cool, SAY.safeV); }
    }
    for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += (b.ash ? 90 : 420) * dt; b.life -= dt; }
    bits = bits.filter((b) => b.life > 0 && b.y < 720);
  }
  if (mode === 'quake') {
    if (pushing) stress = Math.min(1, stress + dt / 3);
    if (shake > 0) { shake = Math.max(0, shake - dt); if (!shake && !asked) askSafety(); }
  }
  if (mode === 'sea') {
    shake = Math.max(0, shake - dt);
    if (sea) {
      sea.t += dt;
      // 0–6 s travelling, 6–11 s water draws back, 11–14 s the tall wave, then the result
      if (sea.step === 0 && sea.t > 6) { sea.step = 1; LabKit.caption(SAY.back); }
      if (sea.step === 1 && sea.t > 11.5) { sea.step = 2; LabKit.rumble(3, 0.5, 400); LabKit.caption(SAY.big); }
      if (sea.step === 2 && sea.t > 16) {
        sea = null; seaButtons();
        if (climbed) LabKit.confetti();
        LabKit.caption(climbed ? SAY.safeS : SAY.wet);
      }
    }
  }
}

const peak = () => 330 - grown * 30;
// height of the tsunami scene's sea bed / beach at x (same corners as the sand polygon)
const BED = [[-2000, 640], [0, 640], [420, 620], [690, 440], [800, 400], [870, 250], [3000, 240]];
function ground(x) { const i = BED.findIndex((p) => p[0] >= x), [x0, y0] = BED[i - 1] || BED[0], [x1, y1] = BED[i] || BED[BED.length - 1]; return x1 === x0 ? y1 : y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
function poly(cx, pts, fill) { cx.fillStyle = fill; cx.beginPath(); pts.forEach((p, i) => (i ? cx.lineTo(...p) : cx.moveTo(...p))); cx.closePath(); cx.fill(); }
function sky(cx, a = '#9fdcff', b = '#e7f7ff') { const v = LabKit.view(), g = cx.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, a); g.addColorStop(1, b); cx.fillStyle = g; cx.fillRect(v.x, v.y, v.w, v.h); }
function box(cx, x, y, w, h, c) { cx.fillStyle = c; cx.fillRect(x, y, w, h); }

function draw(cx, t) {
  const v = LabKit.view();
  cx.save();
  if (shake > 0) cx.translate(Math.sin(t * 55) * shake * 12 * (0.4 + slip), Math.cos(t * 47) * shake * 6);
  if (mode === 'cut') {
    box(cx, v.x, v.y, v.w, v.h, '#141a33');
    for (let i = 0; i < 60; i++) box(cx, (i * 173) % 1000, (i * 97) % 700, 3, 3, 'rgba(255,255,255,.6)');
    const ox = 360, oy = 350;
    cx.fillStyle = '#2e86de'; cx.beginPath(); cx.arc(ox, oy, 312, 0, 7); cx.fill();
    for (const [x, y, rx, ry] of [[190, 230, 85, 60], [230, 440, 55, 95], [120, 340, 40, 50]]) { cx.fillStyle = '#49b265'; cx.beginPath(); cx.ellipse(x, y, rx, ry, 0.4, 0, 7); cx.fill(); }
    // a quarter cut out, showing the layers
    for (const [id, r, c] of LAYERS) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(ox, oy); cx.arc(ox, oy, r + 12 * (r === 300), -Math.PI / 2, Math.PI / 2); cx.closePath(); cx.fill(); if (pick === id) { cx.strokeStyle = '#fff'; cx.lineWidth = 7; cx.stroke(); } }
    LAYERS.forEach(([id, r, , name], i) => {
      const a = [-0.62, -0.2, 0.22, 0.6][i], mid = i < 3 ? (r + LAYERS[i + 1][1]) / 2 : 30, x = ox + Math.cos(a) * mid, y = oy + Math.sin(a) * mid, ly = 150 + i * 130;
      cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(770, ly); cx.stroke();
      LabKit.label(name, 845, ly, 30, pick === id ? '#fff' : '#2d3436', pick === id ? '#ff6b9d' : '#fff');
    });
    if (drill) { box(cx, ox + 2, oy - 312, 8, drill * 3, '#fff'); LabKit.emoji('⛏️', ox + 30, oy - 325, 52); LabKit.label('12 กม.', ox - 70, oy - 312, 26); }
  }
  if (mode === 'volcano') {
    sky(cx, erupting > 0 ? '#8d8a99' : '#9fdcff', erupting > 0 ? '#ffd2a8' : '#e7f7ff');
    box(cx, v.x, 560, v.w, v.y + v.h - 560, '#7a5a43');
    cx.fillStyle = `rgb(255,${110 + pressure * 80 | 0},30)`; cx.beginPath(); cx.ellipse(500, 645, 190 + pressure * 40, 55 + pressure * 10, 0, 0, 7); cx.fill();
    const top = peak();
    poly(cx, [[160 - grown * 25, 562], [455, top], [545, top], [840 + grown * 25, 562]], '#6d5548');
    const h = 610 - (610 - top) * (erupting > 0 ? 1 : pressure);
    box(cx, 484, h, 32, 620 - h, '#ff6a21');
    if (grown) { cx.strokeStyle = erupting > 0 ? '#ff5b1f' : '#3b302b'; cx.lineWidth = 16; cx.lineCap = 'round'; for (const s of [-1, 1]) { cx.beginPath(); cx.moveTo(500 + s * 35, top + 5); cx.quadraticCurveTo(500 + s * 110, top + 100, 500 + s * 190, erupting > 0 ? 560 - Math.max(0, erupting - 1) * 50 : 545); cx.stroke(); } }
    for (const b of bits) { cx.fillStyle = b.ash ? 'rgba(90,85,95,.65)' : '#ff6a21'; cx.beginPath(); cx.arc(b.x, b.y, b.ash ? b.r * 2 : b.r, 0, 7); cx.fill(); }
    LabKit.emoji('🏠', 90, 535, 62); LabKit.emoji('🌳', 915, 530, 70);
    LabKit.label('แมกมา', 500, 650, 30);
    box(cx, 40, 40, 30, 240, '#fff'); box(cx, 45, 45 + 230 * (1 - pressure), 20, 230 * pressure, '#ff4757'); LabKit.label('แรงดัน', 75, 310, 24);
  }
  if (mode === 'quake') {
    sky(cx);
    const bend = stress * 38, jump = slip * 46;
    poly(cx, [[v.x, 420 - jump], [520, 420 - jump - bend], [430, 720], [v.x, 720]], '#8d6e53');
    poly(cx, [[520, 420 - bend * 0.3], [v.x + v.w, 420], [v.x + v.w, 720], [430, 720]], '#a98265');
    box(cx, v.x, 712, v.w, v.y + v.h - 700, '#5b4434');
    cx.strokeStyle = '#3b2a1e'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(522, 418 - jump); cx.lineTo(430, 720); cx.stroke();
    const sw = shake > 0 ? Math.sin(t * 30) * 0.09 : 0;
    LabKit.emoji('🏠', 150, 372 - jump, 96, sw); LabKit.emoji('🏫', 310, 365 - jump - bend * 0.5, 110, -sw);
    LabKit.emoji('🏢', 700, 355, 130, sw); LabKit.emoji('🌳', 880, 368, 100, -sw * 2);
    if (stress > 0.02) for (let i = 0; i < 3; i++) LabKit.emoji('➡️', 130 + i * 80 + stress * 40, 570, 40 + stress * 26);
    box(cx, 40, 40, 30, 240, '#fff'); box(cx, 45, 45 + 230 * (1 - stress), 20, 230 * stress, '#ff4757'); LabKit.label('แรงสะสม', 90, 310, 24);
  }
  if (mode === 'sea') {
    sky(cx);
    const T = sea ? sea.t : 0, draw1 = sea && T > 6 && T < 11.5 ? Math.min(1, (T - 6) / 2) : 0;
    const level = 430, shore = 690;
    poly(cx, [[v.x, 640], [420, 620], [690, 440], [800, 400], [870, 250], [v.x + v.w, 240], [v.x + v.w, v.y + v.h], [v.x, v.y + v.h]], '#d9b877');
    // water: from the surface (with the travelling / breaking wave) down to the sand
    let wx = -999, amp = 0;
    if (sea && T < 6) { wx = 80 + T * 55; amp = 14; }
    if (sea && T > 6 && T < 11.5) { wx = 410 + (T - 6) * 8; amp = 14 + (T - 6) * 9; }
    if (sea && T >= 11.5) { wx = 455 + (T - 11.5) * 80; amp = 120; }
    const flood = sea && T > 12.5 ? Math.min(90, (T - 12.5) * 45) : 0;
    const end = flood ? Math.min(830, shore + (T - 12.5) * 90) : draw1 ? shore - 160 * draw1 : 830;
    const top = [], bed = [];
    for (let x = v.x; x <= end; x += 10) {
      const d = (x - wx) / (50 + amp * 0.6), g = ground(x);
      const y = level + Math.sin(x / 40 + t * 2) * 4 - amp * Math.exp(-d * d) - (flood && x > wx - 60 ? flood : 0);
      if (y < g) { top.push([x, y]); bed.push([x, g + 2]); }
    }
    if (top.length) poly(cx, [...top, ...bed.reverse()], 'rgba(30,130,215,.82)');
    LabKit.emoji('🏖️', 735, 405, 66); LabKit.emoji('🌴', 660, 410, 80);
    const k = climbed ? 1 : 0;
    LabKit.emoji('👨', (k ? 915 : 745), (k ? 208 : 385), 60); LabKit.emoji('👧', (k ? 960 : 790), (k ? 212 : 388), 48);
    LabKit.emoji('⛰️', 955, 290, 60);
    if (sea && T < 3) LabKit.emoji('💥', 90, 630, 90);
    if (draw1) { LabKit.emoji('🐟', 600, 505, 40); LabKit.emoji('🦀', 560, 525, 40); }
  }
  cx.restore();
}

LabKit.start({
  modes: [['cut', '🌍 ผ่าโลก'], ['volcano', '🌋 ภูเขาไฟ'], ['quake', '🏚️ แผ่นดินไหว'], ['sea', '🌊 สึนามิ']],
  mode: enter, tick, draw, lines: () => Object.values(SAY),
  down(x, y) {
    if (mode !== 'cut') return;
    let id = null;
    if (x > 750) id = LAYERS[Math.max(0, Math.min(3, Math.round((y - 150) / 130)))][0];
    else { const r = Math.hypot(x - 360, y - 350); if (r <= 325 && x >= 340) for (const [k, rr] of LAYERS) if (r <= rr + (rr === 300 ? 25 : 0)) id = k; }
    if (!id) return;
    pick = id; drill = 0; drilling = false; LabKit.tone(520, 0.1); LabKit.caption(SAY[id]);
  },
});
