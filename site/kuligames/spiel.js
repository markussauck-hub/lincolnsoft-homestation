'use strict';
// Gemeinsames Gerüst für Spiele mit festem Spielfeld: Titel, Umblättern, Pause, Punkte, Game Over, Eingabe.
// Braucht kuli.js. Ein Spiel übergibt seine Regeln als Optionen, siehe radierer.html.
const Spiel = o => {
  const { BLUE, RED, TAU, rand, setSeed, ink, scribble, write, scratch } = Kuli;
  const TOUCH = matchMedia('(pointer:coarse)').matches;
  const canvas = document.getElementById('c');
  // Spielfeld mittig, aber immer genau auf den Karos
  const placeField = (s, W, H) => {
    const w = s.cols * s.cell, h = s.rows * s.cell, k = Math.min(1, (W - 124) / w, (H - s.top - 16) / h);
    return { x: k < 1 ? 108 : Math.max(108, 12 + 24 * Math.round(((W + 84 - w) / 2 - 12) / 24)), y: s.top, w, h, k };
  };
  const page = Kuli.sheet(canvas, null, (g, W, H) => {
    const v = placeField(o.field(W, H), W, H);
    Kuli.doodles(g, W, H, o.nr, (x, y, r) => x + r < v.x - 4 || x - r > v.x + v.w * v.k + (o.side || 4) || y - r > v.y + v.h * v.k + 4);
  });
  const ctx = page.ctx;
  const G = {
    ctx, page, TOUCH, state: 'title', paused: false, time: 0, t: 0, score: 0, level: 1, lives: 3,
    best: Kuli.loadBest(o.id), record: false, keys: {}, bits: [], words: [], size: o.field(page.W, page.H)
  };
  let flipT = 0, flipPage = null, down = false;
  G.view = () => placeField(G.size, page.W, page.H);

  // ---------- Hilfen fürs Spiel ----------
  G.newPage = setup => {
    flipPage = page.tearOff(); G.bits = []; G.words = [];
    setup(); G.state = 'flip'; flipT = 0; scratch(900, .5, .12);
  };
  G.over = () => {
    G.state = 'over'; G.t = 0;
    if (G.score > G.best) { G.best = G.score; G.record = true; Kuli.saveBest(o.id, G.best); }
  };
  G.say = (s, x, y, color = BLUE, size = 26) => {
    const v = G.view();
    G.words.push({ s, x: Math.max(70, Math.min(v.w - 70, x)), y: Math.max(28, y), t: .9, rot: rand(-.18, .18), size, c: color });
  };
  G.boom = (x, y, n, color) => {
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU), v = rand(40, 150);
      G.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: rand(0, TAU), l: rand(3, 8), t: rand(.3, .7), c: color, id: i * 31 + Math.floor(x) });
    }
  };
  G.smudge = (x, y, r, color, alpha = .14) => {   // bleibt bis zum Umblättern auf dem Papier
    const v = G.view(); setSeed(Math.floor(rand(1, 1e6)));
    scribble(page.traces, v.x + x * v.k, v.y + y * v.k, r, color, alpha, 12);
  };
  // Rechteck schräg ausmalen wie mit dem Buntstift
  G.crayon = (x, y, w, h, color, gap = 7, alpha = .6, lw = 1.8) => {
    for (let d = gap * .7; d < w + h; d += gap) {
      const x0 = Math.min(d, w), y1 = Math.min(d, h);
      ink(ctx, [[x + x0, y + d - x0], [x + d - y1, y + y1]], false, { color, passes: 1, w: lw, wob: 1, over: 2, alpha });
    }
  };

  // ---------- Eingabe ----------
  const MAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'fire' };
  function menuPress() {                          // true = Eingabe galt Titel, Pause oder Game Over
    Kuli.initAudio();
    if (G.paused) { G.paused = false; return true; }
    if (G.state === 'title' || (G.state === 'over' && G.t > 1)) {
      G.score = 0; G.level = 1; G.lives = 3; G.record = false; G.size = o.field(page.W, page.H);
      G.newPage(o.start); return true;
    }
    return G.state === 'over';
  }
  addEventListener('keydown', e => {
    const k = MAP[e.code];
    if (k) e.preventDefault();
    if (e.repeat) return;
    if (e.code === 'KeyM') Kuli.muted = !Kuli.muted;
    else if (e.code === 'KeyP' || e.code === 'Escape') { if (G.state === 'play') G.paused = !G.paused; }
    else if ((e.code === 'Space' || e.code === 'Enter') && menuPress()) return;
    else if (k && !G.paused) { G.keys[k] = true; if (G.state === 'play' && o.press) o.press(k); }
  });
  addEventListener('keyup', e => { if (MAP[e.code]) G.keys[MAP[e.code]] = false; });
  addEventListener('blur', () => { G.keys = {}; down = false; if (G.state === 'play') G.paused = true; });
  const point = (type, e) => {
    if (!o.pointer || G.state !== 'play' || G.paused) return;
    const v = G.view();
    o.pointer(type, (e.clientX / page.unit - v.x) / v.k, (e.clientY / page.unit - v.y) / v.k, down);
  };
  canvas.addEventListener('pointerdown', e => {
    if (menuPress()) return;
    down = true; if (canvas.setPointerCapture) try { canvas.setPointerCapture(e.pointerId); } catch {}
    point('down', e);
  });
  canvas.addEventListener('pointermove', e => point('move', e));
  for (const ev of ['pointerup', 'pointercancel']) canvas.addEventListener(ev, e => { if (down) { down = false; point(ev === 'pointerup' ? 'up' : 'cancel', e); } });

  // ---------- Ablauf ----------
  G.update = dt => {
    if (G.state === 'flip') { flipT += dt / .8; if (flipT >= 1) { G.state = 'play'; flipPage = null; } return; }
    G.t += dt;
    for (const b of G.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.a += dt * 3; b.t -= dt; }
    for (const w of G.words) w.t -= dt;
    G.bits = G.bits.filter(b => b.t > 0); G.words = G.words.filter(w => w.t > 0);
    if (G.state === 'play') o.update(dt);
  };

  // ---------- Zeichnen ----------
  function note(h, cx) {                          // gelber Klebezettel
    const z = [[cx - 235, 190], [cx + 235, 182], [cx + 239, 190 + h], [cx - 231, 197 + h]];
    ctx.fillStyle = 'rgba(60,45,20,.18)'; ctx.fillRect(cx - 226, 198, 473, h + 6);
    ctx.beginPath(); z.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
    ctx.fillStyle = '#fdf6b8'; ctx.fill(); ink(ctx, z, true, { w: 1.8, over: 6 });
  }
  function hud(bl) {
    const W = page.W;
    setSeed(35 + bl);
    write(ctx, String(G.score), 104, 48, 34);
    if (o.icon) for (let i = 0; i < Math.max(3, G.lives); i++) {
      ctx.save(); ctx.translate(116 + i * 30, 78); setSeed(300 + i + bl); o.icon(ctx);
      if (i >= G.lives) for (const s of [1, -1]) ink(ctx, [[-11, -11 * s], [11, 11 * s]], false, { color: RED, w: 2 });
      ctx.restore();
    }
    setSeed(36 + bl);
    if (o.sub) write(ctx, o.sub(), 104, 84, 22, { color: RED });
    write(ctx, 'Seite ' + G.level, W - 28, 44, 22, { align: 'right' });
    write(ctx, 'Rekord ' + G.best, W - 28, 74, 20, { align: 'right', alpha: .75 });
    if (Kuli.muted) write(ctx, 'Ton aus', W - 28, 98, 18, { align: 'right', color: RED, alpha: .7 });
  }
  G.render = () => {
    const bl = Kuli.boil(G.time), W = page.W, cx = W / 2 + 30, fit = Math.min(1, W / 900);
    page.begin();
    if (G.state === 'title') {
      setSeed(41 + bl);
      const w = write(ctx, o.titel, cx, 230, (o.gross || 96) * fit, { align: 'center', rot: -.03 });
      ink(ctx, [[cx - w / 2, 266], [cx, 256], [cx + w / 2, 249]], false, { w: 2.6 });
      ink(ctx, [[cx - w * .45, 275], [cx + w * .45, 259]], false, { w: 2, color: RED });
      write(ctx, o.fach, cx, 312, 24 * fit, { align: 'center', color: RED, rot: -.02 });
      ctx.save(); ctx.translate(cx, 378); o.bild(bl); ctx.restore();
      setSeed(43 + bl);
      write(ctx, 'Leertaste oder antippen zum Starten', cx, 478, 30 * fit, { align: 'center' });
      const lines = TOUCH ? o.hilfeTouch : [...o.hilfe, 'P: Pause    M: Ton'];
      lines.forEach((s, i) => write(ctx, s, cx, 522 + i * 34, 23 * fit, { align: 'center', alpha: .8 }));
      if (G.best) write(ctx, 'Rekord: ' + G.best, cx, 528 + lines.length * 34, 24, { align: 'center', color: RED });
    } else {
      const v = G.view();
      ctx.save(); ctx.translate(v.x, v.y); ctx.scale(v.k, v.k);
      setSeed(3); ink(ctx, [[0, 0], [v.w, 0], [v.w, v.h], [0, v.h]], true, { w: 2.4, wob: 1.2, over: 9 });
      o.draw(bl, v);
      for (const b of G.bits) {
        setSeed(b.id + bl); const c = Math.cos(b.a) * b.l, s = Math.sin(b.a) * b.l;
        ink(ctx, [[b.x - c, b.y - s], [b.x + c, b.y + s]], false, { color: b.c, alpha: Math.min(1, b.t * 2.2), passes: 1, w: 1.8 });
      }
      setSeed(33 + bl);
      for (const w of G.words) write(ctx, w.s, w.x, w.y, w.size, { color: w.c, rot: w.rot, align: 'center', alpha: Math.min(1, w.t * 3) });
      ctx.restore();
      hud(bl); if (o.hud) o.hud(bl, v);
    }
    if (G.state === 'over' && G.t > .7) {
      setSeed(45 + bl); note(262, cx);
      write(ctx, o.ende ? o.ende() : 'Game Over', cx, 268, 58, { align: 'center', color: RED, rot: -.03 });
      write(ctx, G.record ? `${G.score}, neuer Rekord!` : `${G.score} Punkte`, cx, 325, 31, { align: 'center' });
      write(ctx, o.note(), cx, 370, 25, { align: 'center', color: RED, rot: .02 });
      if (G.t > 1) { write(ctx, 'Leertaste oder antippen:', cx, 414, 21, { align: 'center', alpha: .8 }); write(ctx, 'neues Blatt', cx, 440, 21, { align: 'center', alpha: .8 }); }
    }
    if (G.paused) {
      setSeed(47 + bl); note(200, cx);
      write(ctx, 'Pause', cx, 268, 62, { align: 'center', rot: -.03 });
      write(ctx, '(Lehrer guckt)', cx, 316, 25, { align: 'center', color: RED });
      write(ctx, TOUCH ? 'Antippen: weiter' : 'P oder Leertaste: weiter', cx, 362, 23, { align: 'center' });
    }
    if (G.state === 'flip' && flipPage) page.flip(flipPage, flipT);
  };
  let last = 0;
  const frame = now => {
    const dt = Math.min((now - last) / 1000 || 0, 1 / 30); last = now;
    if (!G.paused) { G.time += dt; G.update(dt); }
    G.render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return G;
};
// Breites Feld auf dem Rechner, schmales am Handy
Spiel.breit = W => ({ cols: W >= 988 ? 36 : 21, rows: 22, cell: 24, top: 108 });
Spiel.FARBEN = { orange: '#d8701a', gelb: '#c99700', lila: '#7b3fa0', petrol: '#17828f' };
