// Vermittlungsserver für Freundespartien (nur Node-Standardbibliothek). Prüft jeden Zug mit denselben Regeln wie der Browser.
// Umgebung: PORT (8090), DATEN (Ordner für raeume.json), STATISCH (nur zum Entwickeln: Ordner, der unter /schach/ liegt)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { Stellung, nach, art } from './regeln.js'; import { ARMEE_IDS, andere, zeitGueltig, neueUhr, uhrLaeuft, zeitEnde, SZENE_MAX, RUFE, RUF_ABSTAND } from './gemeinsam.js';

const TAG = 864e5, MAX_RAEUME = 500, MAX_STROEME = 1000, ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8' };

export function starte({ port = 0, daten = null, statisch = null, neuLimit = 10 } = {}) {
  const raeume = new Map(), stroeme = new Map(), zugriffe = new Map(); let anzahlStroeme = 0;
  const datei = daten && path.join(daten, 'raeume.json');
  const stellung = r => { const s = new Stellung(); for (const u of r.zuege) s.ziehen(s.finde(u)); return s; };
  if (datei && fs.existsSync(datei)) try { for (const r of JSON.parse(fs.readFileSync(datei, 'utf8'))) {
    r.st = stellung(r); if (r.w) r.w.armee ??= 'o'; if (r.s) r.s.armee ??= r.w?.armee === 'g' ? 'o' : 'g'; r.zeit_ ??= null; r.uhr ??= null; r.seit = Date.now(); raeume.set(r.id, r); // ein Neustart kostet niemanden Bedenkzeit
  } } catch (e) { console.error('Spielstände nicht lesbar:', e.message); fs.copyFileSync(datei, datei + '.defekt'); }
  let merker = null;
  const schreiben = () => { merker = null; if (!datei) return; fs.mkdirSync(daten, { recursive: true }); fs.writeFileSync(datei + '.neu', JSON.stringify([...raeume.values()].map(({ st, wecker, ruf, ...r }) => r))); fs.renameSync(datei + '.neu', datei); };
  const sichern = () => { merker ??= setTimeout(schreiben, 1000); };
  const zufall = n => Array.from(crypto.randomBytes(n), b => ABC[b % ABC.length]).join('');
  const name = n => String(n ?? '').replace(/[\p{C}<>]/gu, '').trim().slice(0, 20) || 'Unbekannt';
  const fehler = (code, text) => Object.assign(new Error(text), { code });

  // Schachuhr: r.zeit_ = [Minuten, Zuschlag], r.uhr = Restzeit in ms zu Beginn des laufenden Zuges, r.seit = Beginn; liegt er in der Zukunft, steht die Uhr noch (Kampfszene nach einem Schlag)
  const dran = r => r.st.amZug ? 's' : 'w', laeuft = r => uhrLaeuft(r.zeit_, r.zuege, r.ende), rest = (r, f) => Math.max(0, r.uhr[f] - (laeuft(r) && dran(r) === f ? Math.max(0, Date.now() - r.seit) : 0)), pause = r => laeuft(r) ? Math.max(0, r.seit - Date.now()) : 0;
  const zeitUm = r => { const f = dran(r); r.uhr[f] = 0; r.ende = zeitEnde(r.st, f); geaendert(r); };
  const stellen = r => { clearTimeout(r.wecker); r.wecker = laeuft(r) ? setTimeout(() => { if (laeuft(r) && raeume.get(r.id) === r) rest(r, dran(r)) <= 0 ? zeitUm(r) : stellen(r); }, rest(r, dran(r)) + pause(r) + 20) : null; };
  const anhaltenUhr = r => { if (laeuft(r)) r.uhr = { w: rest(r, 'w'), s: rest(r, 's') }; };
  const armee = (wunsch, vergeben) => andere(vergeben, wunsch);

  const sicht = (r, token) => {
    const da = f => [...(stroeme.get(r.id) ?? [])].some(s => s.token && s.token === r[f]?.token);
    const sp = f => r[f] && { name: r[f].name, armee: r[f].armee, da: da(f) };
    return { raum: r.id, partie: r.partie, zuege: r.zuege, w: sp('w'), s: sp('s'), ende: r.ende, remis: r.remis, revanche: r.revanche, ich: rolle(r, token), zeit: r.zeit_, uhr: r.zeit_ && { w: rest(r, 'w'), s: rest(r, 's') }, laeuft: laeuft(r), pause: pause(r), ruf: r.ruf && Date.now() - r.ruf.zeit < 5000 ? { von: r.ruf.von, nr: r.ruf.nr, id: r.ruf.id } : null };
  };
  const rolle = (r, token) => token && r.w?.token === token ? 'w' : token && r.s?.token === token ? 's' : null;
  const melden = r => { for (const s of stroeme.get(r.id) ?? []) s.res.write(`data: ${JSON.stringify(sicht(r, s.token))}\n\n`); };
  const geaendert = r => { r.zeit = Date.now(); sichern(); melden(r); stellen(r); };

  const aktionen = {
    neu(d, ip) {
      const jetzt = Date.now(), l = (zugriffe.get(ip) ?? []).filter(t => jetzt - t < 6e5);
      if (l.length >= neuLimit) throw fehler(429, 'Zu viele neue Partien. Warte ein paar Minuten.');
      if (raeume.size >= MAX_RAEUME) throw fehler(503, 'Gerade laufen zu viele Partien.');
      l.push(jetzt); zugriffe.set(ip, l);
      const f = d.farbe === 'w' || d.farbe === 's' ? d.farbe : Math.random() < .5 ? 'w' : 's';
      const r = { id: zufall(8), partie: 1, zuege: [], w: null, s: null, ende: null, remis: null, revanche: null, st: new Stellung(), zeit_: zeitGueltig(d.zeit), seit: 0 }; r.uhr = neueUhr(r.zeit_);
      r[f] = { name: name(d.name), armee: armee(d.armee, null), token: crypto.randomBytes(18).toString('base64url') };
      raeume.set(r.id, r); geaendert(r); return { raum: r.id, token: r[f].token };
    },
    beitreten(d) {
      const r = raum(d); if (rolle(r, d.token)) return { raum: r.id, token: d.token };
      const f = !r.w ? 'w' : !r.s ? 's' : null; if (!f) return { raum: r.id, token: null }; // voll: zuschauen
      const g = (r.w ?? r.s)?.armee; if (ARMEE_IDS.includes(d.armee) && d.armee === g) throw fehler(409, 'Diese Armee führt schon dein Gegner. Nimm eine andere.');
      r[f] = { name: name(d.name), armee: armee(d.armee, g), token: crypto.randomBytes(18).toString('base64url') }; geaendert(r); return { raum: r.id, token: r[f].token };
    },
    info(d) { const r = raum(d); return { gegner: (r.w ?? r.s)?.name, armee: (r.w ?? r.s)?.armee, zeit: r.zeit_, voll: !!(r.w && r.s), ich: rolle(r, d.token) }; },
    zug(d) {
      const [r, f] = spieler(d); if (r.ende) throw fehler(409, 'Die Partie ist beendet.');
      if (!r.w || !r.s) throw fehler(409, 'Dein Gegner ist noch nicht da.');
      if ((r.st.amZug ? 's' : 'w') !== f || d.nr !== r.zuege.length) throw fehler(409, 'Du bist nicht am Zug.');
      const z = r.st.finde(String(d.zug)); if (z === null) throw fehler(400, 'Dieser Zug ist nicht erlaubt.');
      if (laeuft(r)) { if (rest(r, f) <= 0) { zeitUm(r); throw fehler(409, 'Deine Zeit ist abgelaufen.'); } r.uhr[f] = rest(r, f) + r.zeit_[1] * 1000; } r.seit = Date.now() + (r.st.brett[nach(z)] || art(z) === 2 ? SZENE_MAX : 0);
      r.st.ziehen(z); r.zuege.push(d.zug); if (r.remis !== f) r.remis = null; r.ende = r.st.ende(); geaendert(r); return {};
    },
    bereit(d) { const [r, f] = spieler(d); if (dran(r) === f && d.nr === r.zuege.length && pause(r)) { r.seit = Date.now(); geaendert(r); } return {}; }, // Kampfszene gesehen: Uhr läuft weiter
    rufen(d) { // Schlachtruf: geht an alle, wird nicht gespeichert
      const [r, f] = spieler(d), jetzt = Date.now(); if (!Number.isInteger(d.nr) || d.nr < 0 || d.nr >= RUFE) throw fehler(400, 'Diesen Schlachtruf gibt es nicht.');
      if (jetzt - (r.ruf?.[f] ?? 0) < RUF_ABSTAND) throw fehler(429, 'Hol erst kurz Luft.'); r.ruf = { ...r.ruf, von: f, nr: d.nr, id: (r.ruf?.id ?? 0) + 1, zeit: jetzt, [f]: jetzt }; melden(r); return {};
    },
    aufgeben(d) { const [r, f] = spieler(d); if (!r.ende && r.w && r.s) { anhaltenUhr(r); r.ende = { grund: 'aufgabe', sieger: f === 'w' ? 's' : 'w' }; geaendert(r); } return {}; },
    remis(d) {
      const [r, f] = spieler(d); if (r.ende || !r.w || !r.s) return {};
      if (d.nein) { if (r.remis !== f) r.remis = null; } else if (r.remis && r.remis !== f) { anhaltenUhr(r); r.ende = { grund: 'remis', sieger: null }; r.remis = null; } else r.remis = f;
      geaendert(r); return {};
    },
    revanche(d) {
      const [r, f] = spieler(d); if (!r.ende) return {};
      if (r.revanche && r.revanche !== f) { [r.w, r.s] = [r.s, r.w]; r.partie++; r.zuege = []; r.ende = r.remis = r.revanche = null; r.st = new Stellung(); r.uhr = neueUhr(r.zeit_); } else r.revanche = f;
      geaendert(r); return {};
    },
  };
  const raum = d => raeume.get(String(d.raum ?? '').toUpperCase()) ?? (() => { throw fehler(404, 'Diese Partie gibt es nicht (mehr).'); })();
  const spieler = d => { const r = raum(d), f = rolle(r, d.token); if (!f) throw fehler(403, 'Du schaust hier nur zu.'); return [r, f]; };

  const server = http.createServer(async (req, res) => {
    const antwort = (code, o) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
    try {
      const url = new URL(req.url, 'http://x'), m = url.pathname.match(/^\/schach\/api\/([a-z]+)$/);
      if (!m) return liefere(url.pathname, res);
      if (req.method !== 'POST') return antwort(405, { fehler: 'Nur POST' });
      let text = ''; for await (const t of req) { text += t; if (text.length > 2000) throw fehler(413, 'Anfrage zu groß'); }
      let d; try { d = JSON.parse(text); } catch { throw fehler(400, 'Ungültige Anfrage'); } if (!d || typeof d !== 'object') throw fehler(400, 'Ungültige Anfrage');
      if (m[1] === 'strom') {
        const r = raum(d); if (anzahlStroeme >= MAX_STROEME) throw fehler(503, 'Server ausgelastet');
        res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', 'x-accel-buffering': 'no' });
        const s = { res, token: rolle(r, d.token) ? d.token : null }; if (!stroeme.has(r.id)) stroeme.set(r.id, new Set()); stroeme.get(r.id).add(s); anzahlStroeme++;
        res.on('close', () => { anzahlStroeme--; const l = stroeme.get(r.id); l?.delete(s); if (l && !l.size) stroeme.delete(r.id); melden(r); });
        return melden(r);
      }
      if (!Object.hasOwn(aktionen, m[1])) throw fehler(404, 'Unbekannt');
      const ip = String(req.headers['x-forwarded-for'] ?? '').split(',').pop().trim() || req.socket.remoteAddress;
      antwort(200, aktionen[m[1]](d, ip));
    } catch (e) { if (!e.code || typeof e.code !== 'number') console.error(e); if (!res.headersSent) antwort(typeof e.code === 'number' ? e.code : 500, { fehler: typeof e.code === 'number' ? e.message : 'Serverfehler' }); }
  });
  const liefere = (p, res) => {
    if (!statisch || !p.startsWith('/schach/')) { res.writeHead(404); return res.end(); }
    const w = path.resolve(statisch), f = path.resolve(w, '.' + decodeURIComponent(p.slice(7)), p.endsWith('/') ? 'index.html' : '');
    if (!f.startsWith(w) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': TYP[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(res);
  };
  const takt = setInterval(() => { for (const l of stroeme.values()) for (const s of l) s.res.write(': da\n\n'); }, 20000);
  const putzen = setInterval(() => {
    const jetzt = Date.now(); for (const [ip, l] of zugriffe) if (jetzt - l.at(-1) > 6e5) zugriffe.delete(ip);
    for (const [id, r] of raeume) if (!stroeme.has(id) && jetzt - r.zeit > (r.w && r.s ? 30 : 2) * TAG) { clearTimeout(r.wecker); raeume.delete(id); sichern(); }
  }, 6e5);
  for (const r of raeume.values()) stellen(r);
  return new Promise(ok => server.listen(port, () => ok({ port: server.address().port, raeume, schreiben, ende: () => { clearInterval(takt); clearInterval(putzen); clearTimeout(merker); for (const r of raeume.values()) { anhaltenUhr(r); clearTimeout(r.wecker); } schreiben(); server.closeAllConnections(); return new Promise(f => server.close(f)); } })));
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const s = await starte({ port: +process.env.PORT || 8090, daten: process.env.DATEN || null, statisch: process.env.STATISCH || null });
  console.log('Schach-Server auf Port', s.port);
  for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, async () => { await s.ende(); process.exit(0); });
}
