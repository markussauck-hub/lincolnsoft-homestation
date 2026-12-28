// Von Browser und Server benutzt: Armeen und Schachuhr.
export const ARMEE_IDS = ['o', 'g', 'h', 'k', 'a'];
export const andere = (id, wunsch) => ARMEE_IDS.includes(wunsch) && wunsch !== id ? wunsch : ARMEE_IDS.find(a => a !== id);
// [Minuten, Sekunden Zuschlag je Zug]; null = ohne Uhr
export const ZEITEN = [null, [3, 2], [5, 3], [10, 5], [15, 10], [30, 0]];
export const zeitGueltig = z => Array.isArray(z) && ZEITEN.some(x => x && x[0] === z[0] && x[1] === z[1]) ? [z[0], z[1]] : null;
export const neueUhr = z => z && { w: z[0] * 6e4, s: z[0] * 6e4 };
// Die Uhren laufen erst, wenn beide einmal gezogen haben
export const uhrLaeuft = (zeit, zuege, ende) => !!zeit && !ende && zuege.length >= 2;
// Nach einem Schlag steht die Uhr, bis der Spieler am Zug die Kampfszene gesehen hat, höchstens so viele ms
export const SZENE_MAX = 10000;
// Zeit abgelaufen: Der Gegner gewinnt, außer er hat nur noch den König
export function zeitEnde(st, farbe) { const g = farbe === 'w' ? 8 : 0; let reicht = false; for (let f = 0; f < 120; f++) if (!(f & 0x88)) { const p = st.brett[f]; if (p && (p & 8) === g && (p & 7) !== 6) reicht = true; } return { grund: 'zeit', sieger: reicht ? (farbe === 'w' ? 's' : 'w') : null }; }
// Schlachtrufe online: Zahl der Sprüche je Armee (Texte in armeen.js), Mindestabstand in ms
export const RUFE = 6, RUF_ABSTAND = 2500;
