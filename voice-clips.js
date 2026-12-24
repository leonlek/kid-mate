/* Pre-recorded voice clips with a device-TTS fallback — shared by games.
   A game loads its own `voice/map.js` (window.VOICE_MAP = { "sentence": "clipid" },
   written by tools/gen_voice.py) and calls VoiceClips.say(text, audioCtx, fallback, lang).
   Thai lines are keyed by text; other languages by "en|A", "zh|大", "ja|大".
   Any line without a clip — or a clip that fails to load (offline, not cached
   yet) — goes to `fallback(text)`, so the game never goes silent.
   VoiceClips.lines(fn): the game's list of every line it can say; `index.html?lines`
   prints it for tools/gen_voice.py (entries: "thai text" or ["en", "A"]). */
window.VoiceClips = (function () {
  const bufs = {};
  let src = null, token = 0;
  const norm = (t) => String(t).replace(/\s+/g, ' ').trim();
  // 'th' 'en' 'zh' 'ja' (and their default 'en-US'-style tags) keep the short key;
  // any other tag stays whole ("en-gb|Hello", "ko-kr|안녕하세요") so accents don't collide.
  const DEF = { 'th-th': 1, 'en-us': 1, 'zh-cn': 1, 'ja-jp': 1 };
  const tag = (lang) => {
    const l = (lang || 'th').toLowerCase();
    return l.length === 2 || DEF[l] ? l.slice(0, 2) : l;
  };
  const key = (t, lang) => {
    const l = tag(lang);
    return l === 'th' ? norm(t) : l + '|' + norm(t);
  };
  function stop() {
    token++;
    if (src) { try { src.stop(); } catch (e) {} src = null; }
  }
  let own = null;      // for games without a Web Audio context of their own (audio-unlock resumes it)
  function ctx() {
    if (!own) { try { own = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    return own;
  }
  function load(id, ac) {
    return bufs[id] || (bufs[id] = fetch('voice/' + id + '.mp3')
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((b) => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))));
  }
  // The TTS files carry ~0.25 s of silence before the words and ~1 s after, which
  // makes chained lines sound halting. Play only the spoken part (+ a short breath).
  function span(buf) {
    if (!buf.span) {
      const d = buf.getChannelData(0), quiet = 0.006;
      let a = 0, b = d.length - 1;
      while (a < b && Math.abs(d[a]) < quiet) a++;
      while (b > a && Math.abs(d[b]) < quiet) b--;
      const from = Math.max(0, a / buf.sampleRate - 0.03);
      buf.span = [from, Math.min(buf.duration, b / buf.sampleRate + 0.15) - from];
    }
    return buf.span;
  }
  // Fetch clips ahead of time so a chain doesn't wait on the network between parts.
  function preload(texts, ac, lang) {
    ac = ac || ctx();
    if (!ac) return;
    for (const t of texts) {
      const id = (window.VOICE_MAP || {})[key(t, lang)];
      if (id) load(id, ac).catch(() => { delete bufs[id]; });
    }
  }
  // Resolves true once the clip has played to the end (and nothing newer was asked for)
  // — lets a game chain lines; false if it fell back to TTS or was cut off.
  function say(text, ac, fallback, lang) {
    stop();
    ac = ac || ctx();
    const my = token, id = (window.VOICE_MAP || {})[key(text, lang)];
    if (!id || !ac) { fallback(text); return Promise.resolve(false); }
    const p = load(id, ac);
    return p.then((buf) => new Promise((done) => {
      if (my !== token) { done(false); return; }   // a newer line was asked for meanwhile
      const s = src = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf;
      g.gain.value = api.volume; s.connect(g); g.connect(ac.destination);
      s.onended = () => done(my === token && src === s);
      s.start(0, ...span(buf));
    }), () => { delete bufs[id]; if (my === token) fallback(text); return false; });
  }
  function lines(fn) {
    if (location.search !== '?lines') return;
    const seen = new Set(), out = [];
    for (const l of fn()) {
      const [lang, t] = Array.isArray(l) ? l : ['th', l];
      const k = key(t, lang), l2 = tag(lang);
      if (!seen.has(k)) { seen.add(k); out.push(l2 === 'th' ? norm(t) : [l2, norm(t)]); }
    }
    const pre = document.createElement('pre'); pre.id = 'voice-lines';
    pre.textContent = JSON.stringify(out); document.body.appendChild(pre);
  }
  // a game whose own sounds are quieter than the clips can turn the voice down
  const api = { say, stop, preload, key, lines, volume: 1 };
  return api;
})();
