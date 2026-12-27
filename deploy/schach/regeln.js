// Schachregeln (reines JS, läuft im Browser, im Worker und auf dem Server).
// Brett: 0x88, Feld = Reihe*16 + Linie, a1 = 0, h8 = 0x77.
// Figuren: 1 Bauer, 2 Springer, 3 Läufer, 4 Turm, 5 Dame, 6 König; Schwarz +8.
export const B = 1, S = 2, L = 3, T = 4, D = 5, K = 6;
export const WEISS = 0, SCHWARZ = 8;
export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const BUCHST = ' pnbrqk';
const SPRUNG = [31, 33, 14, 18, -31, -33, -14, -18];
const DIAG = [15, 17, -15, -17], GERADE = [1, -1, 16, -16], ALLE = [...DIAG, ...GERADE];
const RICHT = [null, null, SPRUNG, DIAG, GERADE, ALLE, ALLE];

// Zug als Zahl: von | nach<<7 | umwandlung<<14 | art<<17  (art: 0 normal, 1 Doppelschritt, 2 en passant, 3 Rochade)
export const von = z => z & 127, nach = z => (z >> 7) & 127, umw = z => (z >> 14) & 7, art = z => (z >> 17) & 3;
const zug = (a, b, u = 0, k = 0) => a | (b << 7) | (u << 14) | (k << 17);
export const feldName = f => 'abcdefgh'[f & 7] + ((f >> 4) + 1);
export const feldVon = s => (s.charCodeAt(0) - 97) + (s.charCodeAt(1) - 49) * 16;
export const uci = z => feldName(von(z)) + feldName(nach(z)) + (umw(z) ? BUCHST[umw(z)] : '');

// Zobrist-Schlüssel: zwei 32-Bit-Hälften, fester Zufall
let saat = 20261227;
const zufall = () => { saat = (saat + 0x6D2B79F5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return (t ^ (t >>> 14)) | 0; };
const Z1 = new Int32Array(16 * 128).map(zufall), Z2 = new Int32Array(16 * 128).map(zufall);
const ZR1 = new Int32Array(16).map(zufall), ZR2 = new Int32Array(16).map(zufall);
const ZE1 = new Int32Array(128).map(zufall), ZE2 = new Int32Array(128).map(zufall);
const ZS1 = zufall(), ZS2 = zufall();

const RMASKE = new Uint8Array(128).fill(15);
RMASKE[0] = 13; RMASKE[7] = 14; RMASKE[4] = 12; RMASKE[0x70] = 7; RMASKE[0x77] = 11; RMASKE[0x74] = 3;

export class Stellung {
  constructor(fen = START) { this.laden(fen); }
  laden(fen) {
    const [br, am, ro, ep, hz, nr] = fen.trim().split(/\s+/);
    this.brett = new Uint8Array(128); this.koenig = [0, 0]; this.stapel = [];
    let r = 7, l = 0;
    for (const c of br) {
      if (c === '/') { r--; l = 0; } else if (c >= '1' && c <= '8') l += +c;
      else {
        const p = BUCHST.indexOf(c.toLowerCase()) + (c === c.toLowerCase() ? 8 : 0);
        this.brett[r * 16 + l] = p; if ((p & 7) === K) this.koenig[p >> 3] = r * 16 + l; l++;
      }
    }
    this.amZug = am === 'b' ? SCHWARZ : WEISS;
    this.rochade = (ro.includes('K') ? 1 : 0) | (ro.includes('Q') ? 2 : 0) | (ro.includes('k') ? 4 : 0) | (ro.includes('q') ? 8 : 0);
    this.ep = ep && ep !== '-' ? feldVon(ep) : -1;
    this.halb = +hz || 0; this.nummer = +nr || 1;
    this.h1 = this.h2 = 0;
    for (let f = 0; f < 128; f++) if (!(f & 0x88) && this.brett[f]) this.kipp(this.brett[f], f);
    this.h1 ^= ZR1[this.rochade]; this.h2 ^= ZR2[this.rochade];
    if (this.ep >= 0) { this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep]; }
    if (this.amZug) { this.h1 ^= ZS1; this.h2 ^= ZS2; }
  }
  kipp(p, f) { const i = p * 128 + f; this.h1 ^= Z1[i]; this.h2 ^= Z2[i]; }
  fen() {
    let s = '';
    for (let r = 7; r >= 0; r--) {
      let leer = 0;
      for (let l = 0; l < 8; l++) {
        const p = this.brett[r * 16 + l];
        if (!p) { leer++; continue; }
        if (leer) { s += leer; leer = 0; }
        s += p & 8 ? BUCHST[p & 7] : BUCHST[p & 7].toUpperCase();
      }
      if (leer) s += leer; if (r) s += '/';
    }
    const ro = ['K', 'Q', 'k', 'q'].filter((_, i) => this.rochade & (1 << i)).join('') || '-';
    return `${s} ${this.amZug ? 'b' : 'w'} ${ro} ${this.ep >= 0 ? feldName(this.ep) : '-'} ${this.halb} ${this.nummer}`;
  }
  // Wird Feld f von Farbe "von" angegriffen?
  angegriffen(f, farbe) {
    const b = this.brett, d = farbe ? 16 : -16;
    for (const s of [d - 1, d + 1]) { const g = f + s; if (!(g & 0x88) && b[g] === (B | farbe)) return true; }
    for (let i = 0; i < 8; i++) {
      let g = f + SPRUNG[i]; if (!(g & 0x88) && b[g] === (S | farbe)) return true;
      const r = ALLE[i]; g = f + r; let erst = true;
      while (!(g & 0x88)) {
        const p = b[g];
        if (p) {
          if ((p & 8) === farbe) { const t = p & 7; if (t === D || (t === K && erst) || (i < 4 ? t === L : t === T)) return true; }
          break;
        }
        g += r; erst = false;
      }
    }
    return false;
  }
  imSchach(farbe = this.amZug) { return this.angegriffen(this.koenig[farbe >> 3], farbe ^ 8); }
  // Pseudolegale Züge; nurSchlag = nur Schlagzüge und Umwandlungen
  erzeugen(nurSchlag = false) {
    const zuege = [], b = this.brett, ich = this.amZug, vor = ich ? -16 : 16, letzte = ich ? 0 : 7, start = ich ? 6 : 1;
    for (let f = 0; f < 120; f++) {
      if (f & 0x88) { f += 7; continue; }
      const p = b[f]; if (!p || (p & 8) !== ich) continue;
      const t = p & 7;
      if (t === B) {
        const g = f + vor, um = (g >> 4) === letzte;
        if (!b[g]) {
          if (um) for (const u of [D, S, T, L]) zuege.push(zug(f, g, u));
          else if (!nurSchlag) { zuege.push(zug(f, g)); if ((f >> 4) === start && !b[g + vor]) zuege.push(zug(f, g + vor, 0, 1)); }
        }
        for (const s of [-1, 1]) {
          const h = g + s; if (h & 0x88) continue;
          if (b[h] && (b[h] & 8) !== ich) { if (um) for (const u of [D, S, T, L]) zuege.push(zug(f, h, u)); else zuege.push(zug(f, h)); }
          else if (h === this.ep) zuege.push(zug(f, h, 0, 2));
        }
        continue;
      }
      const gleitet = t >= L && t <= D;
      for (const r of RICHT[t]) {
        let g = f + r;
        while (!(g & 0x88)) {
          const q = b[g];
          if (q) { if ((q & 8) !== ich) zuege.push(zug(f, g)); break; }
          if (!nurSchlag) zuege.push(zug(f, g));
          if (!gleitet) break; g += r;
        }
      }
      if (t === K && !nurSchlag) {
        const ro = ich ? this.rochade >> 2 : this.rochade & 3, geg = ich ^ 8;
        if (ro && !this.angegriffen(f, geg)) {
          if (ro & 1 && !b[f + 1] && !b[f + 2] && !this.angegriffen(f + 1, geg)) zuege.push(zug(f, f + 2, 0, 3));
          if (ro & 2 && !b[f - 1] && !b[f - 2] && !b[f - 3] && !this.angegriffen(f - 1, geg)) zuege.push(zug(f, f - 2, 0, 3));
        }
      }
    }
    return zuege;
  }
  // Zieht; gibt false zurück (und nimmt zurück), wenn der eigene König im Schach stünde
  ziehen(z) {
    const b = this.brett, a = von(z), n = nach(z), u = umw(z), k = art(z), p = b[a], ich = this.amZug;
    const sf = k === 2 ? n + (ich ? 16 : -16) : n, opfer = b[sf];
    this.stapel.push(z, opfer, this.rochade, this.ep, this.halb, this.h1, this.h2);
    if (opfer) { this.kipp(opfer, sf); b[sf] = 0; }
    this.kipp(p, a); b[a] = 0; const neu = u ? u | ich : p; b[n] = neu; this.kipp(neu, n);
    if ((p & 7) === K) this.koenig[ich >> 3] = n;
    if (k === 3) { const ta = n > a ? n + 1 : n - 2, tn = n > a ? n - 1 : n + 1, t = b[ta]; b[ta] = 0; b[tn] = t; this.kipp(t, ta); this.kipp(t, tn); }
    if (this.ep >= 0) { this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep]; }
    this.ep = -1;
    // en passant nur merken, wenn wirklich ein gegnerischer Bauer daneben steht (wichtig für Stellungswiederholung)
    if (k === 1 && ((!((n - 1) & 0x88) && b[n - 1] === (B | (ich ^ 8))) || (!((n + 1) & 0x88) && b[n + 1] === (B | (ich ^ 8))))) {
      this.ep = (a + n) >> 1; this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep];
    }
    const ro = this.rochade & RMASKE[a] & RMASKE[n];
    if (ro !== this.rochade) { this.h1 ^= ZR1[this.rochade] ^ ZR1[ro]; this.h2 ^= ZR2[this.rochade] ^ ZR2[ro]; this.rochade = ro; }
    this.halb = (p & 7) === B || opfer ? 0 : this.halb + 1;
    if (ich) this.nummer++;
    this.amZug ^= 8; this.h1 ^= ZS1; this.h2 ^= ZS2;
    if (this.angegriffen(this.koenig[ich >> 3], ich ^ 8)) { this.zurueck(); return false; }
    return true;
  }
  zurueck() {
    const s = this.stapel, h2 = s.pop(), h1 = s.pop(), halb = s.pop(), ep = s.pop(), ro = s.pop(), opfer = s.pop(), z = s.pop();
    const b = this.brett, a = von(z), n = nach(z), k = art(z);
    this.amZug ^= 8; const ich = this.amZug; if (ich) this.nummer--;
    const p = umw(z) ? B | ich : b[n];
    b[n] = 0; b[a] = p; if (opfer) b[k === 2 ? n + (ich ? 16 : -16) : n] = opfer;
    if ((p & 7) === K) this.koenig[ich >> 3] = a;
    if (k === 3) { const ta = n > a ? n + 1 : n - 2, tn = n > a ? n - 1 : n + 1; b[ta] = b[tn]; b[tn] = 0; }
    this.rochade = ro; this.ep = ep; this.halb = halb; this.h1 = h1; this.h2 = h2;
    return z;
  }
  // Zug aussetzen (nur für die Suche)
  aussetzen() {
    this.stapel.push(0, 0, this.rochade, this.ep, this.halb, this.h1, this.h2);
    if (this.ep >= 0) { this.h1 ^= ZE1[this.ep]; this.h2 ^= ZE2[this.ep]; this.ep = -1; }
    this.halb++; this.amZug ^= 8; this.h1 ^= ZS1; this.h2 ^= ZS2;
  }
  aussetzenZurueck() { const s = this.stapel; this.h2 = s.pop(); this.h1 = s.pop(); this.halb = s.pop(); this.ep = s.pop(); this.rochade = s.pop(); s.length -= 2; this.amZug ^= 8; }
  legale() { return this.erzeugen().filter(z => { if (!this.ziehen(z)) return false; this.zurueck(); return true; }); }
  wiederholungen() {
    let n = 1; const s = this.stapel;
    for (let i = s.length - 7, k = 0; i >= 0 && k < this.halb; i -= 7, k++) if (s[i + 5] === this.h1 && s[i + 6] === this.h2) n++;
    return n;
  }
  materialReicht() {
    let leicht = 0, farben = 0, springer = false;
    for (let f = 0; f < 120; f++) {
      if (f & 0x88) continue; const t = this.brett[f] & 7;
      if (!t || t === K) continue; if (t !== S && t !== L) return true;
      leicht++; if (t === S) springer = true; else farben |= 1 << (((f >> 4) + f) & 1);
    }
    return !(leicht <= 1 || (!springer && farben !== 3));
  }
  // null = Partie läuft, sonst { grund, sieger: 'w' | 's' | null }
  ende() {
    if (!this.legale().length) return this.imSchach() ? { grund: 'matt', sieger: this.amZug ? 'w' : 's' } : { grund: 'patt', sieger: null };
    if (!this.materialReicht()) return { grund: 'material', sieger: null };
    if (this.halb >= 100) return { grund: 'fuenfzig', sieger: null };
    if (this.wiederholungen() >= 3) return { grund: 'wiederholung', sieger: null };
    return null;
  }
  finde(text) { return this.legale().find(z => uci(z) === text) ?? null; }
  // Deutsche Kurznotation, vor dem Ziehen aufrufen
  notation(z) {
    const a = von(z), n = nach(z), t = this.brett[a] & 7, schlaegt = this.brett[n] || art(z) === 2; let s;
    if (art(z) === 3) s = n > a ? '0-0' : '0-0-0';
    else if (t === B) s = (schlaegt ? feldName(a)[0] + 'x' : '') + feldName(n) + (umw(z) ? '=' + ' BSLTDK'[umw(z)] : '');
    else {
      const andere = this.legale().filter(y => y !== z && nach(y) === n && von(y) !== a && (this.brett[von(y)] & 7) === t);
      let zus = '';
      if (andere.length) zus = !andere.some(y => (von(y) & 7) === (a & 7)) ? feldName(a)[0] : !andere.some(y => von(y) >> 4 === a >> 4) ? feldName(a)[1] : feldName(a);
      s = ' BSLTDK'[t] + zus + (schlaegt ? 'x' : '') + feldName(n);
    }
    this.ziehen(z); if (this.imSchach()) s += this.legale().length ? '+' : '#'; this.zurueck();
    return s;
  }
}
