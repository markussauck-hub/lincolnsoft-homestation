'use strict';
// Gemeinsamer Kuli-Look für alle Spiele im Heft.
// Klassisches Script statt Modul, damit alles auch per Doppelklick (file://) läuft.
const Kuli = (() => {
  const BLUE = '#1d3a9e', RED = '#c0262d', GREEN = '#1c7a46', TAU = Math.PI * 2;
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const turn = (pts, a) => { const c = Math.cos(a), s = Math.sin(a); return pts.map(p => [p[0] * c - p[1] * s, p[0] * s + p[1] * c]); };
  // Daumenkino: 7 Bilder pro Sekunde, auf setSeed() addieren
  const boil = time => CALM ? 0 : Math.floor(time * 7) % 4 * 7919;

  // Zufall mit Startwert: gleiche Zahl = gleiche Krakelei
  let seed = 1;
  const setSeed = s => { seed = (s * 2654435761) | 0; };
  function rnd() {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const jit = a => (rnd() - .5) * 2 * a;

  // ---------- Kugelschreiber ----------
  // Jede Linie: zweimal, krumm, mit wechselndem Druck und etwas Überschuss
  function ink(g, pts, closed, o = {}) {
    const { color = BLUE, w = 1.7, wob = 1.3, passes = 2, alpha = .85, over = 3 } = o;
    g.strokeStyle = color; g.lineCap = 'round';
    const n = closed ? pts.length : pts.length - 1;
    for (let p = 0; p < passes; p++) for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      const e = rnd() * over, ux = dx / l * e, uy = dy / l * e, bend = Math.min(l * .09, 4);
      g.globalAlpha = alpha * (.6 + rnd() * .4);
      g.lineWidth = w * (.7 + rnd() * .5);
      g.beginPath();
      g.moveTo(a[0] - ux * .5 + jit(wob), a[1] - uy * .5 + jit(wob));
      g.quadraticCurveTo((a[0] + b[0]) / 2 + jit(bend), (a[1] + b[1]) / 2 + jit(bend), b[0] + ux + jit(wob), b[1] + uy + jit(wob));
      g.stroke();
    }
    g.globalAlpha = 1;
  }
  function ring(x, y, rx, ry, n = 9) {
    return Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * TAU) * rx, y + Math.sin(i / n * TAU) * ry]);
  }
  function hatch(g, poly, r, from, gap, o) {
    g.save(); g.beginPath();
    poly.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
    g.closePath(); g.clip();
    const q = Math.SQRT1_2;
    for (let d = from; d < r * 1.15; d += gap) {
      const c = d * q, h = r * 1.1 * q;
      ink(g, [[c - h, c + h], [c + h, c - h]], false, { passes: 1, w: 1.3, alpha: .75, wob: 2, ...o });
    }
    g.restore();
  }
  function scribble(g, x, y, r, color, alpha, n = 26) {
    g.strokeStyle = color; g.globalAlpha = alpha; g.lineWidth = 1.5; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(x, y);
    for (let i = 0; i < n; i++) {
      const a = i * 2.5 + rnd(), d = r * (.35 + rnd() * .65);
      g.quadraticCurveTo(x + jit(r), y + jit(r), x + Math.cos(a) * d, y + Math.sin(a) * d);
    }
    g.stroke(); g.globalAlpha = 1;
  }
  // ---------- Krakelschrift ----------
  // Ein Buchstabe = Striche, getrennt durch |. Jeder Punkt = x-Ziffer + y-Zeichen
  // (0 oben, 3 Höhe der Kleinbuchstaben, 7 Grundlinie, 9 Unterlänge, y und z über der Zeile). ~ = rund.
  const GLYPHS = {
    A: '072047|0535', B: '0007|~0030413203|~0333453707', C: '~412002052746', D: '0007|~003042452707', E: '40000747|0333', F: '400007|0333',
    G: '~41200205274644|4424', H: '0007|4047|0444', I: '0007', J: '~30351705', K: '0007|400447', L: '000747', M: '0700244047', N: '07004740',
    O: '~2002052745423010', P: '0007|~0030423404', Q: '~2002052745423010|3548', R: '0007|~0030423404|2447', S: '~41200123452706', T: '0040|2027',
    U: '~0005274540', V: '002740', W: '0017233750', X: '0047|4007', Y: '0023|4017', Z: '00400747',
    a: '~3313051735|3337', b: '0007|~0423352707', c: '~3313051736', d: '~3413051736|3037', e: '~05342304062736', f: '~30201117|0333',
    g: '~3313051635|~33381908', h: '0007|~04233437', i: '0307|0102', j: '~131809|1112', k: '0007|330537', l: '~000617', m: '0307|~04132427|~24334447',
    n: '0307|~04233437', o: '~130517352313', p: '0309|~0423352707', q: '~3313051736|3339', r: '0307|~051333', s: '~331304352707', t: '~101627|0333',
    u: '~03061736|3337', v: '031733', w: '0317243743', x: '0337|3307', y: '0317|3309', z: '03330737', 'ß': '~0701203123352717',
    0: '~10020517353210', 1: '022027', 2: '~0110313307|0737', 3: '~00203213|~13352706', 4: '200545|3337', 5: '300003|~0323352706',
    6: '~30020517362405', 7: '003017|0424', 8: '~311002243617052331', 9: '~3210031432|~313517',
    '.': '0607', ',': '0608', ':': '0304|0607', '!': '0005|0607', '?': '~0120321415|1617', '(': '~10020518', ')': '~00121508',
    '-': '0525', '–': '0545', '+': '0525|1416', '←': '0545|230527'
  };
  Object.assign(GLYPHS, {
    'Ä': GLYPHS.A + '|1z1y|3z3y', 'Ö': GLYPHS.O + '|1z1y|3z3y', 'Ü': GLYPHS.U + '|1z1y|3z3y',
    'ä': GLYPHS.a + '|0102|3132', 'ö': GLYPHS.o + '|0102|3132', 'ü': GLYPHS.u + '|0102|3132'
  });
  const SHAPES = {};
  for (const c in GLYPHS) {
    const strokes = GLYPHS[c].split('|').map(t => {
      const round = t[0] === '~', p = round ? t.slice(1) : t;
      return { round, pts: p.match(/../g).map(q => [+q[0], 'zy0123456789'.indexOf(q[1]) - 9]) };
    });
    SHAPES[c] = { strokes, w: Math.max(...strokes.flatMap(k => k.pts.map(p => p[0]))) };
  }
  // Feste Zufallszahl: derselbe Buchstabe an derselben Stelle ist immer gleich krumm
  const fixed = n => { let t = Math.imul(n ^ (n >>> 15), 2246822519); t = Math.imul(t ^ (t >>> 13), 3266489917); return ((t ^ (t >>> 16)) >>> 0) / 2147483648 - 1; };

  // Schreibt wie ein gelangweilter Zehnjähriger. Gibt die Textbreite zurück.
  function write(g, s, x, y, size, o = {}) {
    const { color = BLUE, align = 'left', rot = 0, alpha = .9 } = o;
    const u = size * .107, mess = size < 21 ? .6 : 1, chars = [...s];
    let pen = 0, word = 0;
    const letters = chars.map((c, i) => {
      const id = (c.codePointAt(0) * 131 + i * 7919 + chars.length * 17) | 0, f = k => fixed(id * 31 + k) * mess;
      if (c === ' ') { pen += (3.6 + f(1)) * u; word = f(2) * 1.1; return null; }
      const sh = SHAPES[c] || SHAPES['?'], big = f(3) > .8 ? 1.22 : 1;   // ab und zu rutscht einer zu groß raus
      const l = { sh, id, f, at: pen, sx: (1 + f(4) * .16) * big, sy: (1 + f(5) * .17) * big, dy: (word + f(6) * .95) * u, rot: f(7) * .17 };
      pen += (sh.w * l.sx + 2.15 + f(8) * .6) * u;
      return l;
    });
    g.save(); g.translate(x, y); g.rotate(rot);
    g.translate(align === 'center' ? -pen / 2 : align === 'right' ? -pen : 0, 0);
    g.strokeStyle = color; g.lineCap = g.lineJoin = 'round';
    const width = Math.max(1.15, Math.min(size * .062, 4.2));
    for (const l of letters) if (l) {
      g.save(); g.translate(l.at, l.dy); g.rotate(l.rot);
      let n = 10;
      for (let pass = 0; pass < (size > 40 || l.f(9) > .7 * mess ? 2 : 1); pass++) for (const k of l.sh.strokes) {
        const p = k.pts.map(q => [
          (q[0] * l.sx + l.f(n++) * .42) * u + jit(u * .1),
          (q[1] * l.sy + l.f(n++) * .42) * u + jit(u * .1)
        ]);
        g.globalAlpha = alpha * (.8 + rnd() * .2); g.lineWidth = width * (.82 + rnd() * .3);
        g.beginPath(); g.moveTo(p[0][0], p[0][1]);
        for (let i = 0; i < p.length - 1; i++) {
          const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
          if (k.round) g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
          else g.lineTo(c[0], c[1]);
        }
        g.stroke();
      }
      g.restore();
    }
    g.restore();
    return pen;
  }
  // Verschrieben: Wort hinschreiben und wild durchstreichen
  function oops(g, s, x, y, size, o = {}) {
    const w = write(g, s, x, y, size, o), h = size * .3, p = [];
    for (let i = 0; i <= 9; i++) p.push([x - 4 + (w + 6) * i / 9, y - h + (i % 2 ? h * .7 : -h * .7)]);
    ink(g, p, false, { color: o.color, w: 1.8, wob: 2 });
    ink(g, [[x - 5, y - h], [x + w + 5, y - h * 1.2]], false, { color: o.color, w: 2, wob: 2 });
    return w;
  }

  // ---------- Randkritzeleien ----------
  // Jede Kritzelei passt in etwa 40 x 40 Einheiten um den Nullpunkt. l = Strich, t = Text
  const DOODLES = [
    (l) => { l(ring(0, -13, 6, 6, 8), 1); l([[0, -7], [0, 6]]); l([[-10, -4], [0, -2], [11, -8]]); l([[-8, 19], [0, 6], [8, 19]]); },           // Strichmännchen
    (l) => { l(ring(-3, -12, 6, 6, 8), 1); l([[-3, -6], [-3, 7]]); l([[-12, 3], [-3, -3], [8, -3]]); l([[-9, 19], [-3, 7], [4, 19]]); l([[8, 1], [8, -19]], 0, RED); l([[4, -4], [12, -4]], 0, RED); }, // Ritter
    (l) => { l([[-15, -6], [7, -6], [7, 16], [-15, 16]], 1); l([[-6, -15], [16, -15], [16, 7]]); l([[-15, -6], [-6, -15]]); l([[7, -6], [16, -15]]); l([[7, 16], [16, 7]]); }, // Würfel
    (l) => {                                                                                                                                      // Käsekästchen
      for (let x = -15; x <= 15; x += 10) for (let y = -15; y <= 15; y += 10) l([[x, y], [x + 1, y + 1]]);
      l([[-15, -15], [-5, -15], [-5, -5], [-15, -5]], 1); l([[-5, -5], [5, -5], [5, 5]]); l([[-15, 5], [-15, 15], [-5, 15]]); l([[15, -5], [15, 5]]);
      l([[-13, -13], [-7, -7]], 0, RED); l([[-7, -13], [-13, -7]], 0, RED);
    },
    (l) => {                                                                                                                                      // Tic-Tac-Toe
      l([[-6, -17], [-6, 17]]); l([[6, -17], [6, 17]]); l([[-17, -6], [17, -6]]); l([[-17, 6], [17, 6]]);
      l(ring(0, 0, 4, 4, 7), 1); l(ring(12, -12, 4, 4, 7), 1); l([[-15, -15], [-9, -9]], 0, RED); l([[-9, -15], [-15, -9]], 0, RED); l([[9, 9], [15, 15]], 0, RED); l([[15, 9], [9, 15]], 0, RED);
    },
    (l) => l(Array.from({ length: 30 }, (_, i) => [Math.cos(i * .62) * (1 + i * .6), Math.sin(i * .62) * (1 + i * .6)])),                         // Spirale
    (l) => l([[4, -19], [-9, 2], [0, 1], [-5, 19], [11, -4], [2, -3], [10, -18]], 1),                                                            // Blitz
    (l) => { l(ring(0, 0, 17, 17, 14), 1); l([[-9, -5], [-3, -5]]); l([[3, -5], [9, -5]]); l([[-7, 8], [7, 7]]); },                              // gelangweilter Smiley
    (l) => l([[-11, 17], [11, 17], [-11, -3], [11, -3], [0, -18], [-11, -3], [-11, 17], [11, -3], [11, 17]]),                                    // Haus vom Nikolaus
    (l) => { l([[-12, 17], [-12, -6], [-7, -16], [0, -19], [7, -16], [12, -6], [12, 17], [6, 11], [0, 17], [-6, 11]], 1); l(ring(-4, -6, 2, 3, 6), 1); l(ring(4, -6, 2, 3, 6), 1); }, // Gespenst
    (l) => l(Array.from({ length: 5 }, (_, i) => [Math.cos(i * TAU * .4 - 1.57) * 18, Math.sin(i * TAU * .4 - 1.57) * 18]), 1, RED),             // Stern
    (l) => { for (const x of [-14, -8, -2, 4]) l([[x, -10], [x + 1, 10]]); l([[-18, 7], [9, -7]]); l([[13, -10], [14, 10]]); },                   // Strichliste
    (l) => { l([[-18, 9], [-18, 0], [-8, -2], [-3, -10], [8, -10], [12, -1], [18, 1], [18, 9]], 1); l(ring(-9, 10, 4, 4, 7), 1); l(ring(10, 10, 4, 4, 7), 1); }, // Auto
    (l, t) => { t('gähn', 0, 5, 19); },
    (l, t) => { t('noch', 0, -3, 16); t('23 min', 0, 14, 16); }
  ];
  // Blass an den Blatträndern verteilen. nr = andere Mischung je Seite,
  // free(x, y, r) sagt, ob an der Stelle Platz ist
  function doodles(g, W, H, nr, free = () => true) {
    setSeed(4000 + nr);
    const bag = DOODLES.slice();
    for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
    let n = 0;
    const put = (x, y, k) => {
      x += jit(5) * (k - .3); y += jit(7);
      const s = Math.floor(rnd() * 1e6), a = jit(.22);
      if (!free(x, y, 22 * k)) return;
      g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); setSeed(s);
      bag[n++ % bag.length](
        (p, closed, color = BLUE) => ink(g, p, !!closed, { color, w: 1.3, wob: .7, over: 2, alpha: .3 }),
        (t, tx, ty, size) => write(g, t, tx, ty, size, { align: 'center', alpha: .38 })
      );
      g.restore(); setSeed(s + 1);
    };
    // Randspalte links: zwischen Lochung und roter Linie, einmal mit LANGWEILIG
    const bored = 200 + rnd() * (H - 420);
    for (let y = 48; y < H - 20; y += 78) if (Math.abs(y - bored) > 108) put(60, y, .92);
    g.save(); g.translate(68, bored); g.rotate(-Math.PI / 2 + jit(.04));
    write(g, 'LANGWEILIG', 0, 0, 24, { align: 'center', alpha: .4 });
    g.restore();
    for (let x = 150; x < W - 235; x += 128) put(x, H - 36, 1.2);       // unterer Rand, der Kaffeefleck bleibt frei
    for (let y = 165; y < H - 215; y += 112) put(W - 38, y, 1.2);       // rechter Rand
  }

  // ---------- Blatt ----------
  // Mindestens 640 x 720 Einheiten groß, ein Karo ist 24 Einheiten breit (Linien bei 12, 36, 60 ...)
  // decor(g, W, H) malt fest aufs Papier
  function sheet(canvas, onResize, decor) {
    const ctx = canvas.getContext('2d');
    let W = 1280, H = 720, scale = 1, paper, traces;
    function layer() {
      const c = document.createElement('canvas');
      c.width = canvas.width; c.height = canvas.height;
      c.getContext('2d').scale(scale, scale);
      return c;
    }
    function makePaper() {
      const c = layer(), g = c.getContext('2d');
      setSeed(77);
      g.fillStyle = '#f8f5e9'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 1600; i++) {              // Papierfasern
        g.fillStyle = rnd() < .5 ? 'rgba(120,100,60,.05)' : 'rgba(255,255,255,.4)';
        g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 1);
      }
      g.lineWidth = 1; g.strokeStyle = 'rgba(96,140,196,.34)';
      g.beginPath();
      for (let x = 12; x < W; x += 24) { g.moveTo(x, 0); g.lineTo(x, H); }
      for (let y = 12; y < H; y += 24) { g.moveTo(0, y); g.lineTo(W, y); }
      g.stroke();
      g.strokeStyle = 'rgba(205,70,80,.5)'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(84, 0); g.lineTo(84, H); g.stroke();
      // Knick
      let k = g.createLinearGradient(0, H * .62, 0, H * .62 + 14);
      k.addColorStop(0, 'rgba(90,70,30,0)'); k.addColorStop(.5, 'rgba(90,70,30,.08)'); k.addColorStop(.55, 'rgba(255,255,255,.5)'); k.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = k; g.fillRect(0, H * .62, W, 14);
      // Kaffeerand
      for (let i = 0; i < 5; i++) {
        g.strokeStyle = `rgba(130,82,30,${.05 + rnd() * .06})`; g.lineWidth = 2 + rnd() * 5;
        g.beginPath(); g.ellipse(W - 150 + jit(2), H - 120 + jit(2), 62 + jit(2), 60 + jit(2), rnd(), rnd(), 4.6 + rnd() * 1.6); g.stroke();
      }
      // Spiralbindung
      for (let y = 24; y < H; y += 48) {
        g.fillStyle = '#4b4a45'; g.beginPath(); g.arc(28, y, 7, 0, TAU); g.fill();
        g.strokeStyle = '#8d8d90'; g.lineWidth = 4; g.beginPath(); g.moveTo(-4, y - 7); g.quadraticCurveTo(18, y - 13, 28, y); g.stroke();
        g.strokeStyle = '#dcdce0'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(-4, y - 8); g.quadraticCurveTo(18, y - 14, 28, y - 1); g.stroke();
      }
      if (decor) decor(g, W, H);
      return c;
    }
    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2), old = traces, oldW = W, oldH = H;
      canvas.width = Math.max(1, Math.round(innerWidth * dpr));
      canvas.height = Math.max(1, Math.round(innerHeight * dpr));
      scale = Math.min(canvas.height / 720, canvas.width / 640); W = canvas.width / scale; H = canvas.height / scale;
      paper = makePaper(); traces = layer();
      if (old) traces.getContext('2d').drawImage(old, 0, 0, oldW, oldH);
      if (onResize) onResize();
    }
    // Leeres Blatt samt Kritzelspuren zeichnen, Koordinaten danach in Blatt-Einheiten
    function begin() {
      ctx.setTransform(scale, 0, 0, scale, 0, 0); ctx.globalAlpha = 1;
      ctx.drawImage(paper, 0, 0, W, H); ctx.drawImage(traces, 0, 0, W, H);
    }
    // Aktuelles Bild festhalten und Spuren löschen, danach mit flip() umblättern
    function tearOff() {
      const c = layer(); c.getContext('2d').drawImage(canvas, 0, 0, W, H);
      traces = layer();
      return c;
    }
    function flip(page, t) {                     // t von 0 bis 1
      const k = Math.max(.001, Math.cos(Math.min(t, 1) * Math.PI / 2)), x = W * k;
      const sh = ctx.createLinearGradient(x, 0, x + 90, 0);
      sh.addColorStop(0, `rgba(50,40,20,${.3 * k + .05})`); sh.addColorStop(1, 'rgba(50,40,20,0)');
      ctx.fillStyle = sh; ctx.fillRect(x, 0, 90, H);
      ctx.drawImage(page, 0, 0, x, H);
      ctx.fillStyle = `rgba(50,40,20,${.22 * (1 - k)})`; ctx.fillRect(0, 0, x, H);
    }
    addEventListener('resize', resize); resize();
    return {
      ctx, begin, tearOff, flip,
      get W() { return W; }, get H() { return H; },
      get unit() { return innerWidth / W; },     // CSS-Pixel pro Blatt-Einheit
      get traces() { return traces.getContext('2d'); }
    };
  }

  // ---------- Ton: Kratzen auf Papier ----------
  let audio, noise, muted = false;
  function initAudio() {
    if (audio) { if (audio.state === 'suspended') audio.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio = new AC();
    noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function scratch(freq, len, vol, strokes = 1) {
    if (!audio || muted) return;
    for (let i = 0; i < strokes; i++) {
      const t = audio.currentTime + i * len * .8;
      const s = audio.createBufferSource(), f = audio.createBiquadFilter(), v = audio.createGain();
      s.buffer = noise; f.type = 'bandpass'; f.Q.value = 1.6;
      f.frequency.setValueAtTime(freq * (i % 2 ? 1.3 : 1), t);
      f.frequency.exponentialRampToValueAtTime(freq * .55, t + len);
      v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(vol, t + len * .2); v.gain.linearRampToValueAtTime(.0001, t + len);
      s.connect(f).connect(v).connect(audio.destination);
      s.start(t, Math.random() * .5, len + .02);
    }
  }

  // ---------- Rekorde ----------
  const loadBest = name => { try { return +localStorage.getItem('kuli-' + name) || 0; } catch { return 0; } };
  const saveBest = (name, n) => { try { localStorage.setItem('kuli-' + name, n); } catch {} };

  return {
    BLUE, RED, GREEN, TAU, CALM, rand, pick, turn, boil, setSeed, rnd, jit,
    ink, ring, hatch, scribble, write, oops, doodles, sheet, initAudio, scratch, loadBest, saveBest,
    get muted() { return muted; }, set muted(v) { muted = v; }
  };
})();
