'use strict';
// 6 × 5 grid. S start, G battery (goal), * star (collect all first), # wall.
// turn: true → commands are relative (forward / turn left / turn right), robot starts facing right.
const LEVELS = [
  { map: ['......', '......', '.S..G.', '......', '......'], slots: 5 },
  { map: ['......', '.S....', '......', '...G..', '......'], slots: 6 },
  { map: ['......', '.S#...', '..#...', '...G..', '......'], slots: 6 },
  { map: ['......', 'S.*...', '......', '..*.G.', '......'], slots: 8 },
  { map: ['S.....', '.###..', '...#*.', '.#....', '.#..G.'], slots: 10 },
  { map: ['......', '......', 'S....G', '......', '......'], slots: 3, intro: 'loop' },
  { map: ['S.....', '......', '......', '......', '.....G'], slots: 4 },
  { map: ['S..*..', '......', '......', '......', 'G..*..'], slots: 5 },
  { map: ['S..#..', '.#.#.#', '.#.#..', '.#...#', '.###.G'], slots: 7 },
  { map: ['......', '......', 'S..*..', '......', '...G..'], slots: 6, turn: true, intro: 'turn' },
  { map: ['S...#.', '###.#.', '....#.', '.###..', '...*.G'], slots: 10, turn: true },
  { map: ['S....*', '......', '......', '......', 'G....*'], slots: 6, turn: true },
];
const ICON = { U: '⬆️', D: '⬇️', L: '⬅️', R: '➡️', F: '⬆️', TL: '↩️', TR: '↪️' };
const NAME = { U: 'ขึ้น', D: 'ลง', L: 'ซ้าย', R: 'ขวา', F: 'เดินหน้า', TL: 'หันซ้าย', TR: 'หันขวา' };
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];              // right, down, left, up
const ABS = { R: 0, D: 1, L: 2, U: 3 };
const SAY = {
  intro: 'ช่วยหุ่นยนต์ไปหาแบตเตอรี่ เรียงลูกศรให้ครบทาง แล้วกดเดิน',
  stars: 'เก็บดาวให้ครบก่อน แล้วค่อยไปที่แบตเตอรี่',
  loop: 'ช่องคำสั่งมีน้อย ใส่ลูกศรแล้วกดปุ่มทำซ้ำ หุ่นจะเดินหลายครั้ง',
  turn: 'ด่านนี้หุ่นเดินตามหน้าของมัน ใช้เดินหน้า หันซ้าย และหันขวา',
  bump: 'โอ๊ะ ชนแล้ว ดูว่าผิดตรงคำสั่งไหน แล้วแก้ดูนะ',
  short: 'ยังไปไม่ถึง เติมคำสั่งอีกนิด',
  missed: 'ถึงแล้ว แต่ยังเก็บดาวไม่ครบ ลองแก้ทางดูนะ',
  full: 'ช่องคำสั่งเต็มแล้ว ลองใช้ปุ่มทำซ้ำดูนะ',
  empty: 'ใส่ลูกศรก่อนนะ',
  w3: 'สุดยอด ผ่านตั้งแต่ครั้งแรก',
  w2: 'เก่งมาก แก้จนสำเร็จเลย',
  all: 'ผ่านครบทุกด่านแล้ว หนูเป็นนักเขียนโปรแกรมตัวน้อย',
};

const store = (() => { try { return JSON.parse(localStorage.getItem('robotStars') || '{}'); } catch (e) { return {}; } })();
let n = 0, prog = [], bot, got, tries = 0, running = null, at = -1;
const L = () => LEVELS[n];
const cells = (ch) => L().map.flatMap((row, y) => [...row].map((c, x) => (c === ch ? [x, y] : null)).filter(Boolean));

function reset() {
  const [x, y] = cells('S')[0];
  bot = { x, y, px: x, py: y, dir: 0, shake: 0 }; got = new Set(); running = null; at = -1;
}
function load(k) {
  n = k; prog = []; tries = 0; reset(); ui();
  const lines = [n === 0 ? SAY.intro : null, L().intro ? SAY[L().intro] : null, cells('*').length ? SAY.stars : null].filter(Boolean);
  LabKit.caption(...(lines.length ? lines : [SAY.intro]));
}
function ui() {
  const cmds = L().turn ? ['TL', 'F', 'TR'] : ['L', 'U', 'D', 'R'];
  const busy = !!running;
  const add = (c) => {
    if (prog.length >= L().slots) { LabKit.caption(SAY.full); return; }
    prog.push({ c, k: 1 }); LabKit.say(NAME[c]); ui();
  };
  LabKit.buttons(cmds.map((c) => ({ label: ICON[c], aria: NAME[c], cls: 'big', disabled: busy, fn: () => add(c) })));
  LabKit.buttons([
    { label: '🔁 ทำซ้ำ', cls: 'big', disabled: busy || !prog.length || n < 5, fn: () => { const p = prog[prog.length - 1]; p.k = p.k % 5 + 1; LabKit.tone(400 + p.k * 90); ui(); } },
    { label: '⌫', aria: 'ลบคำสั่งสุดท้าย', cls: 'big', disabled: busy || !prog.length, fn: () => { prog.pop(); reset(); ui(); } },
    { label: busy ? '⏹️ หยุด' : '▶️ เดิน', cls: 'big go', fn: () => { if (running) { reset(); ui(); } else run(); } },
  ], 'btns2');
  LabKit.buttons(LEVELS.map((_, k) => ({ label: (k + 1) + (store[k] ? '⭐' : ''), on: k === n, fn: () => load(k) })), 'levels');
}
function run() {
  if (!prog.length) { LabKit.caption(SAY.empty); return; }
  reset(); tries++; LabKit.hush();
  const steps = prog.flatMap((p, i) => Array(p.k).fill({ c: p.c, i }));
  running = { steps, k: 0, wait: 0.3 }; ui();
}
function fail(text) { LabKit.tone(200, 0.35, 'square', 0.1, 0, 90); LabKit.buzz(80); running = null; ui(); LabKit.caption(text); setTimeout(() => { if (!running) reset(); }, 1500); }
function stepOnce() {
  const r = running;
  if (r.k >= r.steps.length) { fail(SAY.short); return; }
  const { c, i } = r.steps[r.k++]; at = i;
  if (c === 'TL' || c === 'TR') { bot.dir = (bot.dir + (c === 'TR' ? 1 : 3)) % 4; LabKit.tone(500, 0.08); return; }
  if (c !== 'F') bot.dir = ABS[c];
  const x = bot.x + DIRS[bot.dir][0], y = bot.y + DIRS[bot.dir][1];
  const tile = (L().map[y] || '')[x];
  if (!tile || tile === '#') { bot.shake = 0.5; fail(SAY.bump); return; }
  bot.x = x; bot.y = y; LabKit.tone(330, 0.09, 'triangle');
  if (tile === '*' && !got.has(x + ',' + y)) { got.add(x + ',' + y); LabKit.tone(988, 0.2, 'sine', 0.15); }
  if (tile === 'G') {
    if (got.size < cells('*').length) { fail(SAY.missed); return; }
    win();
  }
}
function win() {
  running = null;
  const stars = tries === 1 ? 3 : tries <= 3 ? 2 : 1;
  store[n] = Math.max(store[n] || 0, stars);
  try { localStorage.setItem('robotStars', JSON.stringify(store)); } catch (e) {}
  LabKit.confetti(); ui();
  const all = LEVELS.every((_, k) => store[k]);
  LabKit.caption(all ? SAY.all : stars === 3 ? SAY.w3 : SAY.w2);
  if (n < LEVELS.length - 1) {
    LabKit.buttons([{ label: '▶️ ด่านต่อไป', cls: 'big go', fn: () => load(n + 1) }, { label: '🔁 อีกรอบ', cls: 'big', fn: () => load(n) }], 'btns2');
    LabKit.buttons([]);
  }
}

const S = 120, X0 = 140, Y0 = 20;
function draw(cx) {
  const v = LabKit.view(); cx.fillStyle = '#2b3252'; cx.fillRect(v.x, v.y, v.w, v.h);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) {
    const px = X0 + x * S, py = Y0 + y * S, tile = L().map[y][x];
    cx.fillStyle = (x + y) % 2 ? '#dff3ff' : '#eef9ff'; cx.beginPath(); cx.roundRect(px + 3, py + 3, S - 6, S - 6, 14); cx.fill();
    if (tile === '#') LabKit.emoji('🧱', px + S / 2, py + S / 2, 82);
    if (tile === 'G') LabKit.emoji('🔋', px + S / 2, py + S / 2, 78);
    if (tile === '*' && !got.has(x + ',' + y)) LabKit.emoji('⭐', px + S / 2, py + S / 2, 66);
    if (tile === 'S') { cx.strokeStyle = '#48dbfb'; cx.lineWidth = 6; cx.strokeRect(px + 14, py + 14, S - 28, S - 28); }
  }
  const sh = bot.shake > 0 ? Math.sin(bot.shake * 60) * 9 : 0, bx = X0 + bot.px * S + S / 2 + sh, by = Y0 + bot.py * S + S / 2;
  LabKit.emoji('🤖', bx, by, 80);
  // which way the robot faces
  cx.save(); cx.translate(bx, by); cx.rotate(bot.dir * Math.PI / 2);
  cx.fillStyle = '#ff6b9d'; cx.beginPath(); cx.moveTo(58, 0); cx.lineTo(40, -16); cx.lineTo(40, 16); cx.closePath(); cx.fill(); cx.restore();
  // the program, as slots under the board
  const k = L().slots, w = Math.min(92, 960 / k);
  for (let i = 0; i < k; i++) {
    const px = 500 - (k * w) / 2 + i * w, p = prog[i];
    cx.fillStyle = i === at ? '#ffd93d' : p ? '#fff' : 'rgba(255,255,255,.18)';
    cx.beginPath(); cx.roundRect(px + 4, 640, w - 8, 90, 14); cx.fill();
    if (!p) continue;
    LabKit.emoji(ICON[p.c], px + w / 2, 678, Math.min(50, w - 20));
    if (p.k > 1) LabKit.label('×' + p.k, px + w / 2, 716, 24, '#e54b82', null);
  }
}

const kit = {
  modes: [['play', '🤖 เล่นด่าน']], size: [1000, 750], draw,
  mode() {
    const row = document.getElementById('modes');
    row.id = 'levels';                       // the top row holds the level numbers instead
    let k = 0; while (k < LEVELS.length - 1 && store[k]) k++;
    load(k);
  },
  tick(dt) {
    bot.px += (bot.x - bot.px) * Math.min(1, dt * 12); bot.py += (bot.y - bot.py) * Math.min(1, dt * 12);
    bot.shake = Math.max(0, bot.shake - dt);
    if (running) { running.wait -= dt; if (running.wait <= 0) { running.wait = 0.5; stepOnce(); } }
  },
  // tap a filled slot to remove that command
  down(x, y) {
    if (running || y < 630) return;
    const k = L().slots, w = Math.min(92, 960 / k), i = Math.floor((x - (500 - (k * w) / 2)) / w);
    if (prog[i]) { prog.splice(i, 1); reset(); LabKit.tone(300, 0.1); ui(); }
  },
  lines: () => [...Object.values(SAY), ...Object.values(NAME)],
};
LabKit.start(kit);
