'use strict';
const SAY = {
  intro: 'เลือกของที่อยากส่อง แล้วกดเพิ่มกำลังขยาย ลากแผ่นแก้วไปมา แตะสิ่งที่อยากรู้จัก',
  eye: 'มองด้วยตาเปล่าก่อน แล้วกดแว่นขยาย',
  more: 'ลองแตะดูในกล้อง ว่าเจออะไรบ้าง',
  all: 'ส่องเจอครบทุกอย่างแล้ว นักวิทยาศาสตร์ตัวจริง',
  washing: 'ล้างมือด้วยสบู่ ถูให้ทั่ว นาน 20 วินาที',
  washed: 'เชื้อโรคหลุดไปเกือบหมดแล้ว ล้างมือก่อนกินข้าวและหลังเข้าห้องน้ำนะ',
  dirty: 'จุดพวกนี้คือแบคทีเรีย เล็กมากจนตามองไม่เห็น ลองกดปุ่มล้างมือ',
};
// each thing: zoom labels and, per zoom, what it says and what can be found: [id, name, fact]
const THINGS = {
  pond: { e: '💧', name: 'น้ำบ่อ', zoom: ['👀 ตาเปล่า', '🔍 40 เท่า', '🔬 400 เท่า'],
    see: ['น้ำบ่อ 1 หยด ดูเหมือนน้ำใสๆ', 'มีตัวอะไรว่ายอยู่ด้วย', 'ในน้ำหยดเดียวมีสิ่งมีชีวิตจิ๋วมากมาย'],
    find: [[], [['daphnia', 'ไรแดง', 'ไรแดง ตัวยาวราว 2 มิลลิเมตร ตัวใสจนมองเห็นหัวใจเต้นข้างใน เป็นอาหารของลูกปลา']],
      [['para', 'พารามีเซียม', 'พารามีเซียม มีเซลล์เดียว ใช้ขนเล็กๆ รอบตัวโบกให้ว่ายไป'], ['amoeba', 'อะมีบา', 'อะมีบา มีเซลล์เดียว เปลี่ยนรูปร่างได้ ยืดตัวออกไปแล้วค่อยๆ ไหลตาม'], ['eug', 'ยูกลีนา', 'ยูกลีนา มีหางเส้นยาว และมีจุดสีแดงไว้รับแสง ทำอาหารจากแสงแดดได้เหมือนพืช']]] },
  leaf: { e: '🍃', name: 'ใบไม้', zoom: ['👀 ตาเปล่า', '🔍 40 เท่า', '🔬 400 เท่า'],
    see: ['ใบไม้สีเขียว มีเส้นตรงกลาง', 'เส้นเล็กๆ แตกออกไปทั่วใบ', 'ใบไม้สร้างจากเซลล์เล็กๆ เรียงกัน'],
    find: [[], [['vein', 'เส้นใบ', 'เส้นใบ เป็นท่อส่งน้ำจากรากมาทั่วใบ และส่งอาหารจากใบกลับไป']],
      [['chloro', 'เม็ดสีเขียว', 'เม็ดสีเขียว ชื่อคลอโรพลาสต์ ใช้แสงแดดสร้างอาหารให้ต้นไม้'], ['stoma', 'ปากใบ', 'ปากใบ เป็นรูจิ๋วที่เปิดปิดได้ ใช้แลกเปลี่ยนอากาศ']]] },
  onion: { e: '🧅', name: 'เยื่อหัวหอม', zoom: ['👀 ตาเปล่า', '🔍 40 เท่า', '🔬 400 เท่า'],
    see: ['เยื่อบางๆ ที่ลอกออกมาจากหัวหอม', 'เห็นช่องเรียงกันเหมือนกำแพงอิฐ', 'แต่ละช่องคือ 1 เซลล์'],
    find: [[], [], [['wall', 'ผนังเซลล์', 'ผนังเซลล์ แข็งแรง ช่วยให้พืชตั้งตรงได้ แม้ไม่มีกระดูก'], ['nucleus', 'นิวเคลียส', 'นิวเคลียส เป็นเหมือนห้องบัญชาการของเซลล์']]] },
  hair: { e: '💇', name: 'เส้นผม', zoom: ['👀 ตาเปล่า', '🔍 40 เท่า', '🔬 400 เท่า'],
    see: ['เส้นผมเส้นเล็กๆ', 'เส้นผมดูเหมือนเชือกเส้นใหญ่', 'ผิวเส้นผมไม่เรียบ'],
    find: [[], [], [['scale', 'เกล็ดผม', 'ผิวเส้นผมมีเกล็ดซ้อนกันเหมือนกระเบื้องหลังคา ครีมนวดช่วยให้เกล็ดเรียบ ผมจึงลื่น']]] },
  salt: { e: '🧂', name: 'เกลือ', zoom: ['👀 ตาเปล่า', '🔍 40 เท่า'],
    see: ['เกลือเป็นผงสีขาว', 'เกลือแต่ละเม็ดเป็นรูปลูกเต๋า'],
    find: [[], [['cube', 'ผลึกเกลือ', 'ผลึกเกลือเป็นทรงลูกบาศก์ เพราะอนุภาคข้างในเรียงกันเป็นแถวเป็นแนว']]] },
  wing: { e: '🦋', name: 'ปีกผีเสื้อ', zoom: ['👀 ตาเปล่า', '🔍 40 เท่า', '🔬 400 เท่า'],
    see: ['ปีกผีเสื้อสีสวย', 'สีบนปีกเป็นจุดเล็กๆ เรียงกัน', 'จุดพวกนั้นคือเกล็ด'],
    find: [[], [], [['wscale', 'เกล็ดปีก', 'ปีกผีเสื้อมีเกล็ดเล็กๆ นับล้านชิ้นซ้อนกัน ผงที่ติดมือตอนจับปีกก็คือเกล็ดนี้ จึงไม่ควรจับ']]] },
  hand: { e: '✋', name: 'มือของหนู', zoom: ['👀 ตาเปล่า', '🔍 40 เท่า', '🔬 1000 เท่า'],
    see: ['มือดูสะอาดดี', 'เห็นลายเส้นบนผิว', null],
    find: [[], [['ridge', 'ลายนิ้วมือ', 'ลายนิ้วมือของแต่ละคนไม่เหมือนกันเลย แม้แต่ฝาแฝด']], [['germ', 'แบคทีเรีย', 'แบคทีเรียบางชนิดทำให้ปวดท้องได้ แต่อีกหลายชนิดก็มีประโยชน์']]] },
};
const store = (() => { try { return new Set(JSON.parse(localStorage.getItem('microFound') || '[]')); } catch (e) { return new Set(); } })();
let key = 'pond', z = 0, pan = [0, 0], grab = null, spots = [], washed = false, washing = 0, tag = null, now = 0;
const TOTAL = Object.values(THINGS).flatMap((t) => t.find.flat()).length;

// deterministic scatter so a slide looks the same every visit
const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

function choose(k) { key = k; setZoom(0); }
function setZoom(k) {
  z = k; pan = [0, 0]; tag = null; washing = 0;
  const T = THINGS[key];
  const see = key === 'hand' && z === 2 ? (washed ? SAY.washed : SAY.dirty) : T.see[z];
  LabKit.caption(see, ...(z === 0 ? [SAY.eye] : T.find[z].length ? [SAY.more] : []));
  ui();
}
function ui() {
  const T = THINGS[key];
  const list = T.zoom.map((l, i) => ({ label: l, on: i === z, cls: 'big', fn: () => { LabKit.tone(440 + i * 220, 0.15); setZoom(i); } }));
  if (key === 'hand') list.push({ label: washed ? '🤲 มือเปื้อนใหม่' : '🧼 ล้างมือ', cls: 'big go', disabled: washing > 0, fn: () => {
    if (washed) { washed = false; setZoom(z); return; }
    z = 2; washing = 4; tag = null; ui(); LabKit.caption(SAY.washing);
  } });
  LabKit.buttons(list);
}

// ------------------------------------------------------------------ drawing
let cx;
const disc = (x, y, r, c) => { cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); };
const oval = (x, y, rx, ry, a, c, line, lw = 3) => { cx.beginPath(); cx.ellipse(x, y, rx, ry, a, 0, 7); if (c) { cx.fillStyle = c; cx.fill(); } if (line) { cx.strokeStyle = line; cx.lineWidth = lw; cx.stroke(); } };
const path = (pts, line, lw) => { cx.strokeStyle = line; cx.lineWidth = lw; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); pts.forEach((p, i) => (i ? cx.lineTo(...p) : cx.moveTo(...p))); cx.stroke(); };
const spot = (id, x, y, r) => spots.push({ id, x, y, r });

const ART = {
  pond: [
    () => { oval(0, 30, 130, 105, 0, 'rgba(120,200,235,.55)', '#4aa3d8', 6); oval(-40, -5, 30, 16, -0.6, 'rgba(255,255,255,.8)'); },
    (t) => {
      for (let i = 0; i < 40; i++) disc(rnd(i) * 900 - 450 + Math.sin(t + i) * 8, rnd(i + 50) * 800 - 400, 3 + rnd(i + 9) * 5, '#7fae55');
      const x = Math.sin(t * 0.5) * 90, y = Math.cos(t * 0.37) * 60 + Math.sin(t * 6) * 4;
      cx.save(); cx.translate(x, y);
      oval(0, 0, 75, 100, 0.25, 'rgba(240,190,150,.45)', '#b9774f', 4);
      disc(14, -55, 17, '#222'); path([[-20, -80], [-95, -130], [-120, -105]], '#b9774f', 7); path([[30, -85], [95, -140], [125, -120]], '#b9774f', 7);
      path([[-20, -30], [10, 0], [-10, 30], [25, 55]], '#6f9e3f', 14); disc(30, -12, 12 + Math.sin(t * 14) * 3, '#e0455a');
      path([[10, 90], [30, 150]], '#b9774f', 5); cx.restore();
      spot('daphnia', x, y, 120);
      for (let i = 0; i < 9; i++) oval(rnd(i + 3) * 700 - 350 + Math.sin(t * 2 + i) * 20, rnd(i + 70) * 600 - 300, 9, 4, t + i, '#6b8f4e');
    },
    (t) => {
      for (let i = 0; i < 70; i++) disc(rnd(i) * 900 - 450 + Math.sin(t * 3 + i) * 4, rnd(i + 30) * 800 - 400 + Math.cos(t * 2 + i) * 4, 2 + rnd(i + 5) * 3, '#8a8f6a');
      // paramecium: slipper shape, beating cilia
      const px = Math.sin(t * 0.45) * 190 - 40, py = -130 + Math.sin(t * 0.9) * 45, pa = Math.cos(t * 0.45) * 0.4;
      cx.save(); cx.translate(px, py); cx.rotate(pa);
      for (let i = 0; i < 46; i++) { const a = (i / 46) * 6.283, w = Math.sin(t * 16 + i) * 5; path([[Math.cos(a) * 92, Math.sin(a) * 40], [Math.cos(a) * 108 + w, Math.sin(a) * 54]], '#7e9fb5', 2); }
      oval(0, 0, 94, 41, 0, 'rgba(170,215,240,.85)', '#4a7d9c', 4); oval(-10, 2, 24, 13, 0.3, '#7b6fb0'); disc(-52, 0, 12, '#dff6ff'); disc(48, 4, 10, '#dff6ff');
      for (let i = 0; i < 7; i++) disc(rnd(i + 8) * 110 - 40, rnd(i + 18) * 46 - 23, 5, '#86a854');
      cx.restore(); spot('para', px, py, 95);
      // amoeba: wobbling blob creeping along
      const ax = -150 + Math.sin(t * 0.13) * 60, ay = 130;
      cx.fillStyle = 'rgba(205,200,235,.85)'; cx.strokeStyle = '#7468a8'; cx.lineWidth = 4; cx.beginPath();
      for (let i = 0; i <= 60; i++) { const a = (i / 60) * 6.283, r = 72 + Math.sin(a * 3 + t * 0.9) * 26 + Math.sin(a * 5 - t * 1.3) * 12; const q = [ax + Math.cos(a) * r, ay + Math.sin(a) * r]; if (i) cx.lineTo(...q); else cx.moveTo(...q); }
      cx.fill(); cx.stroke(); disc(ax + 5, ay, 20, '#8d7ec2'); for (let i = 0; i < 9; i++) disc(ax + rnd(i) * 80 - 40, ay + rnd(i + 4) * 80 - 40, 5, '#a99bd6'); spot('amoeba', ax, ay, 90);
      // euglena: green spindle, red eyespot, one long flagellum
      const ex = 170 + Math.sin(t * 0.6) * 50, ey = 100 + Math.cos(t * 0.5) * 60;
      const f = []; for (let i = 0; i < 20; i++) f.push([ex + 60 + i * 5, ey + Math.sin(i * 0.6 - t * 12) * (i * 0.9)]);
      path(f, '#4f7d3a', 3); oval(ex, ey, 66, 27, 0, '#9fd36b', '#4f7d3a', 4);
      for (let i = 0; i < 8; i++) oval(ex - 40 + i * 11, ey + (i % 2 ? 9 : -8), 8, 5, 0.3, '#5f9e3c'); disc(ex + 45, ey - 4, 8, '#e0342f'); spot('eug', ex, ey, 75);
    },
  ],
  leaf: [
    () => { cx.save(); cx.rotate(-0.5); oval(0, 0, 190, 95, 0, '#4caf50', '#2e7d32', 6); path([[-230, 0], [180, 0]], '#c5e1a5', 8); for (let i = -3; i < 4; i++) for (const s of [-1, 1]) path([[i * 45, 0], [i * 45 + 55, s * 62]], '#c5e1a5', 4); cx.restore(); },
    () => {
      cx.fillStyle = '#5cb860'; cx.fillRect(-600, -500, 1200, 1000);
      for (let i = 0; i < 500; i++) disc(rnd(i) * 1100 - 550, rnd(i + 99) * 900 - 450, 7, '#4ea853');
      path([[-600, 40], [0, 0], [600, -60]], '#d4e9a8', 34);
      for (let i = -6; i < 7; i++) for (const s of [-1, 1]) { const x = i * 90; path([[x, -x * 0.07], [x + 70, s * 110], [x + 90, s * 230], [x + 140, s * 340]], '#d4e9a8', 11); path([[x + 70, s * 110], [x + 150, s * 140]], '#d4e9a8', 5); }
      spot('vein', 0, 0, 90);
    },
    (t) => {
      for (let r = -4; r < 5; r++) for (let c = -5; c < 6; c++) {
        const x = c * 130 + (r % 2) * 65, y = r * 105;
        oval(x, y, 66, 54, 0, '#c8efa8', '#5a8f3c', 6);
        for (let i = 0; i < 9; i++) { const a = i * 0.698 + t * 0.35 * (c % 2 ? 1 : -1); oval(x + Math.cos(a) * 42, y + Math.sin(a) * 33, 13, 9, a, '#3f9b3a'); }
      }
      spot('chloro', -130, -105, 62);
      const open = 9 + (Math.sin(t * 0.8) + 1) * 9;
      disc(65, 105, 75, '#b5e292');
      for (const s of [-1, 1]) oval(65 + s * (open + 17), 105, 25, 62, 0, '#6fbf4b', '#3d7a2a', 4);
      oval(65, 105, open, 45, 0, '#1e3b16'); spot('stoma', 65, 105, 75);
    },
  ],
  onion: [
    () => { LabKit.emoji('🧅', -30, 0, 200); oval(120, 70, 55, 30, -0.4, 'rgba(255,245,225,.8)', '#caa46a', 3); },
    () => { for (let r = -12; r < 13; r++) for (let c = -7; c < 8; c++) { const x = c * 92 + (r % 2) * 46, y = r * 36; cx.fillStyle = '#f6ecd4'; cx.fillRect(x, y, 90, 34); cx.strokeStyle = '#b08d5a'; cx.lineWidth = 3; cx.strokeRect(x, y, 90, 34); disc(x + 20 + rnd(r * 20 + c) * 50, y + 17, 5, '#8b6bb0'); } },
    () => {
      for (let r = -4; r < 5; r++) for (let c = -3; c < 4; c++) {
        const x = c * 270 + (r % 2) * 135 - 135, y = r * 112 - 56;
        cx.fillStyle = '#fbf2da'; cx.strokeStyle = '#a5824e'; cx.lineWidth = 9; cx.beginPath(); cx.roundRect(x, y, 266, 108, 26); cx.fill(); cx.stroke();
        oval(x + 60 + rnd(r * 9 + c) * 140, y + 54, 24, 19, 0, '#9d7cc4', '#6d4c99', 3);
        for (let i = 0; i < 12; i++) disc(x + 15 + rnd(i + r * 50 + c) * 235, y + 14 + rnd(i * 3 + c * 7) * 80, 3, '#d8c39a');
      }
      spot('wall', -135, 0, 45); spot('nucleus', -135 + 60 + rnd(0) * 140, 0, 50);
    },
  ],
  hair: [
    () => path([[-180, 90], [-60, -40], [60, 30], [190, -100]], '#4a3428', 5),
    () => { path([[-600, 160], [-150, -10], [180, 30], [600, -150]], '#5b4030', 90); path([[-600, 145], [-150, -25], [180, 15], [600, -165]], '#7a5a45', 14); },
    () => {
      cx.fillStyle = '#8a664c'; cx.fillRect(-600, -150, 1200, 300);
      cx.strokeStyle = '#4a3020'; cx.lineWidth = 5;
      for (let i = -14; i < 15; i++) { cx.beginPath(); for (let k = 0; k <= 10; k++) { const y = -150 + k * 30, x = i * 62 + Math.sin(k * 1.7 + i) * 17 + (k % 2) * 14; if (k) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); }
      cx.fillStyle = '#6a4a36'; cx.fillRect(-600, -156, 1200, 12); cx.fillRect(-600, 144, 1200, 12);
      spot('scale', 0, 0, 140);
    },
  ],
  salt: [
    () => { for (let i = 0; i < 260; i++) { const a = rnd(i) * 3.14, r = rnd(i + 4) * 150; disc(Math.cos(a) * r, 70 - Math.sin(a) * r * 0.55, 4, '#fff'); } path([[-170, 78], [170, 78]], '#b2bec3', 6); },
    (t) => {
      for (const [x, y, s, a] of [[-160, -90, 130, 0.2], [70, -130, 100, -0.4], [120, 60, 150, 0.1], [-110, 110, 110, 0.7], [-260, 40, 70, -0.2], [260, -60, 80, 0.5], [10, 0, 75, -0.8]]) {
        cx.save(); cx.translate(x, y); cx.rotate(a); const d = s * 0.28;
        cx.strokeStyle = '#7f9db3'; cx.lineWidth = 3;
        const face = (pts, c) => { cx.fillStyle = c; cx.beginPath(); pts.forEach((p, i) => (i ? cx.lineTo(...p) : cx.moveTo(...p))); cx.closePath(); cx.fill(); cx.stroke(); };
        const h = s / 2;
        face([[-h, -h], [h, -h], [h, h], [-h, h]], 'rgba(235,247,255,.92)');
        face([[-h, -h], [-h + d, -h - d], [h + d, -h - d], [h, -h]], 'rgba(255,255,255,.95)');
        face([[h, -h], [h + d, -h - d], [h + d, h - d], [h, h]], 'rgba(195,222,240,.92)');
        cx.restore();
      }
      if (Math.sin(t * 3) > 0.6) LabKit.emoji('✨', 150, 20, 40);
      spot('cube', 120, 60, 100);
    },
  ],
  wing: [
    () => LabKit.emoji('🦋', 0, 0, 260),
    () => { for (let r = -14; r < 15; r++) for (let c = -14; c < 15; c++) { const x = c * 34 + (r % 2) * 17, y = r * 30, d = Math.hypot(x - 60, y + 20); disc(x, y, 19, d < 80 ? '#1d1d1d' : d < 140 ? '#ffd32a' : d < 260 ? '#1e90ff' : '#2c2c54'); } },
    () => {
      for (let r = 6; r > -6; r--) for (let c = -7; c < 8; c++) {
        const x = c * 76 + (r % 2) * 38, y = r * 82, col = c + r < -2 ? '#48a0ff' : c + r > 3 ? '#2c2c54' : '#1e90ff';
        cx.fillStyle = col; cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 3;
        cx.beginPath(); cx.moveTo(x - 12, y - 70); cx.bezierCurveTo(x - 52, y - 30, x - 46, y + 46, x - 30, y + 58); cx.lineTo(x - 15, y + 44); cx.lineTo(x, y + 60); cx.lineTo(x + 15, y + 44); cx.lineTo(x + 30, y + 58); cx.bezierCurveTo(x + 46, y + 46, x + 52, y - 30, x + 12, y - 70); cx.closePath(); cx.fill(); cx.stroke();
        for (const dx of [-18, -6, 6, 18]) path([[x + dx * 0.4, y - 55], [x + dx, y + 38]], 'rgba(0,0,0,.25)', 2);
      }
      spot('wscale', 0, 0, 120);
    },
  ],
  hand: [
    () => LabKit.emoji('✋', 0, 0, 250),
    () => {
      cx.fillStyle = '#f2c29b'; cx.fillRect(-600, -500, 1200, 1000);
      for (let i = 1; i < 18; i++) oval(20 + Math.sin(i) * 6, 30, i * 30, i * 24, 0.2, null, '#d8976b', 9);
      spot('ridge', 20, 30, 140);
    },
    (t) => {
      cx.fillStyle = '#f7d3b4'; cx.fillRect(-600, -500, 1200, 1000);
      for (let i = 0; i < 12; i++) oval(rnd(i) * 800 - 400, rnd(i + 8) * 700 - 350, 80, 55, i, null, '#e8b48c', 5);
      const left = washed ? 3 : washing > 0 ? Math.round(3 + 40 * washing / 4) : 43;
      for (let i = 0; i < left; i++) {
        const x = rnd(i + 200) * 700 - 350 + Math.sin(t * 2 + i) * 5, y = rnd(i + 300) * 560 - 280 + Math.cos(t * 2.4 + i) * 5, a = rnd(i) * 3;
        if (i % 3 === 0) for (let k = 0; k < 4; k++) disc(x + (k % 2) * 17, y + (k >> 1) * 16, 10, '#8e5fc9');
        else oval(x, y, 24, 10, a, i % 3 === 1 ? '#3fae8c' : '#e0699a', 'rgba(0,0,0,.25)', 2);
        if (i < 6) spot('germ', x, y, 40);
      }
      if (washing > 0) for (let i = 0; i < 30; i++) { const x = rnd(i + 1) * 700 - 350 + Math.sin(t * 5 + i) * 30, y = rnd(i + 2) * 600 - 300 + Math.cos(t * 4 + i) * 30; disc(x, y, 20 + rnd(i) * 30, 'rgba(255,255,255,.75)'); }
    },
  ],
};

const CX = 500, CY = 345, R = 320;
function draw(ctx, t) {
  cx = ctx; now = t; spots = [];
  const v = LabKit.view(); cx.fillStyle = '#20263f'; cx.fillRect(v.x, v.y, v.w, v.h);
  cx.save(); cx.beginPath(); cx.arc(CX, CY, R, 0, 7); cx.clip();
  cx.fillStyle = z === 0 ? '#fff7ea' : '#f4fbff'; cx.fillRect(0, 0, 1000, 700);
  cx.translate(CX + pan[0], CY + pan[1]);
  ART[key][z](t);
  cx.restore();
  cx.strokeStyle = '#111'; cx.lineWidth = 16; cx.beginPath(); cx.arc(CX, CY, R + 4, 0, 7); cx.stroke();
  cx.strokeStyle = '#aab4c8'; cx.lineWidth = 8; cx.beginPath(); cx.arc(CX, CY, R + 16, 0, 7); cx.stroke();
  const T = THINGS[key];
  LabKit.label(T.name + ' · ' + T.zoom[z].replace(/^\S+ /, ''), CX, 40, 30);
  if (washing > 0) LabKit.label('🧼 ' + Math.ceil(washing * 5) + ' วินาที', CX, 640, 36);
  const found = T.find[z];
  if (found.length) LabKit.label(found.map((f) => (store.has(f[0]) ? '⭐' : '☆')).join(' '), CX, 690, 34);
  if (tag && t - tag.t < 4) LabKit.label(tag.name, CX, 610, 38, '#fff', '#ff6b9d');
  LabKit.label('⭐ ' + store.size + '/' + TOTAL, 910, 40, 26);
}

function tap(x, y) {
  const dx = x - CX, dy = y - CY;
  if (Math.hypot(dx, dy) > R) return;
  const hit = spots.filter((s) => Math.hypot(dx - pan[0] - s.x, dy - pan[1] - s.y) < s.r).sort((a, b) => a.r - b.r)[0];
  if (!hit) return;
  const f = THINGS[key].find[z].find((q) => q[0] === hit.id);
  if (!f) return;
  const fresh = !store.has(f[0]);
  store.add(f[0]); try { localStorage.setItem('microFound', JSON.stringify([...store])); } catch (e) {}
  tag = { name: f[1], t: now }; LabKit.tone(880, 0.15); LabKit.buzz(12);
  const done = fresh && store.size === TOTAL;
  if (done) LabKit.confetti();
  LabKit.caption(f[2], ...(done ? [SAY.all] : []));
}

let chips = null;
LabKit.start({
  modes: Object.entries(THINGS).map(([k, t]) => [k, t.e + ' ' + t.name]),
  size: [1000, 720],
  mode: (k) => { choose(k); },
  draw,
  tick(dt) { if (washing > 0) { washing -= dt; if (washing <= 0) { washing = 0; washed = true; ui(); LabKit.confetti(); LabKit.caption(SAY.washed); } } },
  down(x, y) { grab = { x, y, p: pan.slice(), moved: false }; },
  move(x, y) {
    if (!grab) return;
    const dx = x - grab.x, dy = y - grab.y;
    if (Math.hypot(dx, dy) > 14) grab.moved = true;
    if (grab.moved && z > 0) pan = [Math.max(-220, Math.min(220, grab.p[0] + dx)), Math.max(-220, Math.min(220, grab.p[1] + dy))];
  },
  up(x, y) { if (grab && !grab.moved) tap(x, y); grab = null; },
  lines: () => [...Object.values(SAY), ...Object.values(THINGS).flatMap((t) => [...t.see.filter(Boolean), ...t.find.flat().map((f) => f[2])])],
});
