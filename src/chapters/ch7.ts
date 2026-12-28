// ================= KAPITOLA 7 – KOSMICKÁ PAVUČINA (1. úsek závěru) =================
// Vše, co se ladí v Kap. 7, je v tomto souboru. Simulace jen této kapitoly: CH=7 node /tmp/sim.mjs
// Hráč drží tlačítko a vede clonu po stěně pěny: exponuje spektrografickou desku. Puštění ji vyčte – čím víc galaxií
// z jedné stěny, tím větší výnos Spekter. Skoro celá změřená stěna se rozsvítí (výkon) a dá se dál prohlubovat (0–5).
// Pravítko (baryonové oscilace): po rozsvícení nebo prohloubení stěny ukáže kruh 490 mil. ly; další stěna na kruhu = spojnice.
// Prázdnota obklopená samými rozsvícenými stěnami je zmapovaná (bonus).
// Konec kapitoly = výzkum Hranice přehlídky → konec podle volby v Rozhodnutí (src/ui/endings.ts).
import type { State } from "../core/state";
import type { ChapterDef, BDef, RDef, MDef, JDef } from "../core/types";
import { R, ST } from "../core/types";
import { n, has, did, gain, emit } from "../core/bus";
import { pct, num } from "../core/format";
import { FV, GALS, WALLS, LIVE, VOIDS, SHAP, SLOAN, BOOTV, FR, OX, OY, A0, A1, LY7, RARE, BAO_ADJ, WC7 } from "../core/foam7";

/** Ladicí konstanty Kap. 7. */
export const T7 = {
  goals: [2.2, 10, 34, 95, 210, 400],        // cíle stadií jako násobek výkonu na startu (K ~3,6 → ~3,8)
  k: 0.0026,                              // světlo stěny na galaxii (násobek výkonu na startu)
  far: 3,                                // vzdálené stěny svítí víc: × (1 + far·(r/FR)²)
  named: { shap: 3, sloan: 2 },          // Shapleyho nadkupa a Sloanova Velká zeď svítí víc
  lit: 0.85,                             // podíl odkrytých galaxií, kdy se stěna rozsvítí
  void: 0.04, voidR: 0.08,               // zmapovaná prázdnota: výkon +4 % (Katalog prázdnot +8 %)
  hw0: 0.07, hwLv: 0.025,                // poloviční šířka výseče (rad)
  reach0: 0.22, reachLv: 0.13,           // dosah přehlídky (podíl poloměru vějíře)
  exp: 0.3, hold: 4,                     // rychlost odkrývání; držením myši 4× rychleji (a užší clona)
  dw: 0.075,                             // poloviční hloubka clony (podíl poloměru vějíře)
  plate: 40, plateLv: 1.25, read: 0.9,   // deska pojme tolik galaxií (×1,25 za úroveň vláken); vyčtení trvá s
  pure: 25, pureMax: 3,                  // výnos desky ×min(3; 1 + galaxie z nejčastější stěny / 25)
  deepMax: 5, deepW: 40, deepG: 2.1, deepL: 1.35, // prohloubení stěny: práce 40·2,1^úroveň (galaxie × s), světlo ×1,35
  deepAuto: 3,                           // dalekohledy samy prohlubují jen do 2. úrovně
  ruler: 25, link: 0.03, linkMax: 20,    // pravítko: kruh svítí 25 s, spojnice +3 % výkonu, nejvýš 20
  pulse: 0.05,                           // puls každých 7,3 s trochu pomůže s měřením
  rare: 0.06,                            // každý vzácný objekt v katalogu: výkon +6 %
  auto: 0.6, sweep: 0.07,                // automatický dalekohled: rychlost odkrývání a otáčení (rad/s)
  spec: 1, specFar: 4,                   // Spektra za odkrytou galaxii: spec · (1 + specFar·r/FR)
  passive: 0.08,                         // Spektra/s za každou galaxii v rozsvícené stěně
  chain: 10,                             // řetěz: další stěna do 10 s
  energyCapS: 300,
  price: { k: 1, g: 0 },
};

// ---------- stav pěny ----------
export const bit = (str: string, i: number) => str.charCodeAt(i) === 49;
function setBit(str: string, i: number, len: number) { const a = str.padEnd(len, "0").split(""); a[i] = "1"; return a.join(""); }
export function foam(s: State) {
  const f = s.foam;
  if (f.fv !== FV) { f.g = ""; f.w = ""; f.v = ""; f.d = []; f.p = []; f.l = []; f.fv = FV; }
  return f;
}
/** Běhové hodnoty (neukládané): rozpracované odkrytí galaxií, úhly automatických dalekohledů, řetěz. */
export const RT7 = { e: new Float32Array(GALS.length), auto: [] as { a: number; d: number }[], chainT: 0, chain: 0, wallSeen: new Int16Array(WALLS.length), ready: false, botT: 0, botR: 200, sw: -1, swT: 0, pr: -1, lastB: 0, plate: [] as number[], pw: {} as Record<number, number>, readT: 0, ring: -1, ringT: 0, linkCh: 0, gain: 0 };
export const rareFound = (s: State) => RARE.filter((i) => bit(foam(s).g, i)).length;
export function syncSeen(s: State) {
  const f = foam(s); RT7.wallSeen.fill(0); RT7.e.fill(0); RT7.plate = []; RT7.pw = {}; RT7.ring = -1; RT7.readT = 0;
  for (const g of GALS) if (bit(f.g, g.i)) { RT7.e[g.i] = 1; if (g.w >= 0) RT7.wallSeen[g.w]++; }
  RT7.ready = true;
}
export const galOn = (s: State, i: number) => bit(foam(s).g, i);
export const wallOn = (s: State, i: number) => bit(foam(s).w, i);
export const voidOn = (s: State, i: number) => bit(foam(s).v, i);
export const litWalls = (s: State) => LIVE.filter((w) => wallOn(s, w.i)).length;
export const mappedVoids = (s: State) => VOIDS.filter((v) => voidOn(s, v.i)).length;
export const galCount = (s: State) => { const g = foam(s).g; let k = 0; for (let i = 0; i < g.length; i++) if (g.charCodeAt(i) === 49) k++; return k; };

// ---------- přehlídka ----------
export const halfW = (s: State) => T7.hw0 + T7.hwLv * n(s, "wide7");
export const depthW = (s: State) => FR * T7.dw * (1 + 0.25 * n(s, "wide7"));
export const plateCap = (s: State) => Math.round(T7.plate * Math.pow(T7.plateLv, n(s, "fiber7")));
/** Kolik galaxií desky patří nejčastější stěně, a z toho násobek výnosu. */
export const plateTop = () => { let b = 0; for (const k in RT7.pw) b = Math.max(b, RT7.pw[k]); return b; };
export const plateMult = () => Math.min(T7.pureMax, 1 + plateTop() / T7.pure);
export const depthOf = (s: State, w: number) => s.foam.d[w] || 0;
export const deepNeed = (s: State, w: number) => T7.deepW * Math.pow(T7.deepG, depthOf(s, w));
/** Stěny na kruhu pravítka, které se dají změřit nebo prohloubit a ještě nemají spojnici. */
export function ringTargets(s: State) {
  if (RT7.ring < 0) return [];
  const f = foam(s), a = RT7.ring, R = reach(s);
  return BAO_ADJ[a].filter((b) => WALLS[b].r < R && !f.l.includes(Math.min(a, b) + "-" + Math.max(a, b)) && (!wallOn(s, b) || depthOf(s, b) < T7.deepMax));
}
export const reach = (s: State) => FR * Math.min(1, T7.reach0 + T7.reachLv * n(s, "deep7"));
export const lyOf = (px: number) => { const v = px * LY7; return v >= 1000 ? `${(v / 1000).toFixed(1).replace(".", ",")} mld. ly` : `${Math.round(v)} mil. ly`; };
export function clampA(a: number) { return Math.max(A0 + 0.02, Math.min(A1 - 0.02, a)); }
function inWedge(g: { r: number; a: number }, a: number, hw: number, R: number) { let d = g.a - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return Math.abs(d) < hw && g.r < R; }
const expSpeed = (s: State) => T7.exp * Math.pow(1.3, n(s, "fiber7")) * (has(s, "photz7") ? 1.5 : 1);
export const specMult = (s: State) => (has(s, "photz7") ? 2 : 1) * (did(s, "boot7") ? 1.5 : 1) * Math.pow(1.25, n(s, "arch7r"));
/** Clona spektrografu: kolem úhlu a a vzdálenosti cr (kurzor). Držení = užší a rychlejší. */
export function aperture(s: State, cr: number, hold: boolean) { const k = hold ? 0.55 : 1; return { hw: halfW(s) * k, dw: depthW(s) * k, cr: Math.max(20, Math.min(reach(s), cr)) }; }
/** Zapíše změřenou galaxii do katalogu; mult = násobek výnosu desky. */
function commit(s: State, i: number, mult: number, hand: boolean) {
  const f = foam(s), g = GALS[i];
  RT7.e[i] = 1; f.g = setBit(f.g, i, GALS.length);
  if (RARE.includes(i)) emit("rare7", String(RARE.indexOf(i)));
  if (g.w >= 0) { RT7.wallSeen[g.w]++; const W = WALLS[g.w]; if (!wallOn(s, W.i) && RT7.wallSeen[W.i] >= W.g.length * T7.lit) lightWall(s, W.i, hand); }
  return T7.spec * (1 + T7.specFar * g.r / FR) * mult;
}
/** Vyčtení desky: všechny galaxie z expozice naráz do katalogu. */
export function readout(s: State) {
  if (!RT7.plate.length) return;
  const m = plateMult(), top = plateTop(), k = RT7.plate.length; let sg = 0;
  const P = RT7.plate; RT7.plate = []; RT7.pw = {}; RT7.readT = T7.read;
  for (const i of P) sg += commit(s, i, m, true);
  RT7.gain = sg * specMult(s); gain(s, "spec", RT7.gain);
  s.prog.pl7 = (s.prog.pl7 || 0) + 1;
  emit("plate7r", String(k), { m, top, v: RT7.gain });
}
function deepen(s: State, w: number, work: number, hand: boolean) {
  const f = foam(s); f.p[w] = (f.p[w] || 0) + work;
  if (f.p[w] < deepNeed(s, w)) return;
  f.p[w] = 0; f.d[w] = (f.d[w] || 0) + 1;
  gain(s, "spec", WALLS[w].g.length * T7.spec * (1 + T7.specFar * WALLS[w].r / FR) * f.d[w] * 2 * specMult(s) * (hand ? 1 : 0.2));
  emit("deep7w", String(w), { d: f.d[w], hand });
  if (hand) ruler(s, w);
}
/** Pravítko: stěna w je hotová rukou – leží na kruhu té minulé? Pak vznikne spojnice a kruh se přesune na ni. */
function ruler(s: State, w: number) {
  if (!has(s, "bao7")) return;
  const f = foam(s), key = Math.min(RT7.ring, w) + "-" + Math.max(RT7.ring, w);
  if (RT7.ring >= 0 && RT7.ring !== w && BAO_ADJ[RT7.ring].includes(w) && !f.l.includes(key)) {
    f.l.push(key); RT7.linkCh++;
    gain(s, "spec", 60 * RT7.linkCh * (1 + WALLS[w].r / FR) * specMult(s));
    emit("link7", String(w), RT7.linkCh);
  } else RT7.linkCh = 0;
  RT7.ring = w; RT7.ringT = T7.ruler;
}
/** Krok přehlídky: ruční expozice (úhel a, vzdálenost cr), automatické výseče a puls. Volá mechanika i bot. */
export function survey(s: State, dt: number, a: number, cr: number, hold: boolean) {
  if (!RT7.ready) syncSeen(s);
  const hw0 = halfW(s), Rr = reach(s), sp = expSpeed(s), ap = aperture(s, cr, hold), cap = plateCap(s);
  const autoK = T7.auto * Math.pow(1.35, n(s, "plate7"));
  if (RT7.readT > 0) { RT7.readT -= dt; hold = false; }
  if (RT7.ringT > 0) { RT7.ringT -= dt; if (RT7.ringT <= 0) RT7.ring = -1; }
  // puls: prstenec z Vesperu každých 7,3 s
  const b = (s.t % 7.3) / 7.3; if (b < RT7.lastB) { RT7.pr = 0; emit("pulse7"); } RT7.lastB = b;
  const pr0 = RT7.pr; if (RT7.pr >= 0) { RT7.pr += dt * FR / 2.2; if (RT7.pr > Rr) RT7.pr = -1; }
  let sg = 0; const deep: Record<number, number> = {};
  for (const g of GALS) {
    if (g.r >= Rr) continue;
    const done = RT7.e[g.i] >= 1;
    let near = false;
    if (hold && Math.abs(g.r - ap.cr) < ap.dw) { let d = g.a - a; d = Math.atan2(Math.sin(d), Math.cos(d)); near = Math.abs(d) < ap.hw; }
    if (done) { if (near && g.w >= 0 && wallOn(s, g.w) && depthOf(s, g.w) < T7.deepMax) deep[g.w] = (deep[g.w] || 0) + 1; continue; }
    let k = 0;
    for (const w of RT7.auto) if (inWedge(g, w.a, hw0, Rr)) { k = autoK; break; }
    if (near) k = Math.max(k, T7.hold);
    if (k) RT7.e[g.i] += dt * sp * k / (0.5 + 1.5 * g.r / FR);
    if (pr0 >= 0 && g.r > pr0 && g.r <= RT7.pr) RT7.e[g.i] += T7.pulse;
    if (RT7.e[g.i] >= 1) {
      if (near) { RT7.e[g.i] = 1; RT7.plate.push(g.i); if (g.w >= 0) RT7.pw[g.w] = (RT7.pw[g.w] || 0) + 1; }
      else sg += commit(s, g.i, 1, false) * specMult(s);
    }
  }
  if (sg) gain(s, "spec", sg);
  // prohlubování: ruka tu stěnu, na které clona leží nejvíc; dalekohledy jen do 2. (s deskami do 3.) úrovně
  let bw = -1; for (const k in deep) if (bw < 0 || deep[k] > deep[bw]) bw = +k;
  RT7.sw = bw;
  if (bw >= 0) deepen(s, bw, dt * deep[bw] * sp * T7.hold / (0.5 + 1.5 * WALLS[bw].r / FR), true);
  const lim = Math.min(T7.deepMax, T7.deepAuto + Math.floor(n(s, "plate7") / 2));
  if (RT7.auto.length) for (const w of LIVE) if (wallOn(s, w.i) && depthOf(s, w.i) < lim) { const [x, y] = WC7[w.i], q = { r: w.r, a: Math.atan2(y - OY, x - OX) }; for (const t of RT7.auto) if (inWedge(q, t.a, hw0, Rr)) { deepen(s, w.i, dt * Math.min(20, w.g.length * 0.5) * sp * autoK * 0.4, false); break; } }
  if (RT7.plate.length >= cap) readout(s);
}
function lightWall(s: State, i: number, hand: boolean) {
  const f = foam(s); f.w = setBit(f.w, i, WALLS.length);
  RT7.chain = RT7.chainT > 0 ? RT7.chain + 1 : 1; RT7.chainT = T7.chain;
  s.prog.wl7 = (s.prog.wl7 || 0) + 1;
  gain(s, "spec", WALLS[i].g.length * T7.spec * 0.5 * Math.min(RT7.chain, 6) * specMult(s));   // řetěz stěn: každá další dá víc Spekter
  if (hand) ruler(s, i);
  emit("wall7", String(i), RT7.chain);
  for (const v of VOIDS) if (!voidOn(s, v.i) && v.walls.every((wi) => wallOn(s, wi))) { f.v = setBit(f.v, v.i, VOIDS.length); emit("void7", String(v.i)); }
}

// ---------- výkon ----------
export function wallLum(w: { i: number; g: number[]; r: number; name?: string }) {
  let v = w.g.length * (1 + T7.far * (w.r / FR) ** 2);
  if (w.name === "shap") v *= T7.named.shap;
  if (w.name === "sloan") v *= T7.named.sloan;
  return v;
}
export function power7(s: State) {
  const P0 = s.prog.P7 || s.base;
  let sum = 0; for (const w of LIVE) if (wallOn(s, w.i)) sum += wallLum(w) * Math.pow(T7.deepL, depthOf(s, w.i));
  let m = Math.pow(1.2, n(s, "stack7")) * (1 + mappedVoids(s) * (has(s, "void7r") ? T7.voidR : T7.void));
  if (did(s, "relay7")) m *= 1.3;
  if (did(s, "sloan7")) m *= 1.3;
  m *= 1 + T7.link * Math.min(T7.linkMax, s.foam.l.length);
  m *= 1 + T7.rare * rareFound(s);
  m *= Math.pow(1.5, (s.prog.endA ? 1 : 0) + (s.prog.endB ? 1 : 0));   // paměť viděných konců
  return P0 * (1 + T7.k * sum * m);
}
export function specRate(s: State) {
  let k = 0; for (const w of LIVE) if (wallOn(s, w.i)) k += w.g.length;
  return k * T7.passive * specMult(s);
}

const B = (o: Omit<BDef, "ch">): BDef => ({ ch: 7, ...o });
export const BUILD7: BDef[] = [
  // 1. úroveň – hráč míří výsečí přehlídky
  B({ id: "fiber7", tier: 1, kind: "mult", cur: "spec", c0: 30, g: 1.7, req: () => true }),
  B({ id: "deep7", tier: 1, kind: "up", cur: "spec", c0: 300, g: 3.4, max: 6, maxAt: (s) => s.stage + 1, req: (s) => galCount(s) >= 25 }),
  B({ id: "arch7", tier: 1, kind: "data", cur: "spec", c0: 250, g: 1.3, d: 3e18, req: (s) => n(s, "deep7") >= 1 }),
  B({ id: "wide7", tier: 1, kind: "up", cur: "spec", c0: 900, g: 6, max: 4, maxAt: (s) => 1 + s.stage, req: (s) => litWalls(s) >= 3 && n(s, "arch7") >= 1 }),
  B({ id: "stack7", tier: 1, kind: "mult", cur: "spec", c0: 3000, g: 2.3, req: (s) => s.stage >= 1 && n(s, "wide7") >= 1 }),
  // 2. úroveň – automatické dalekohledy přehlížejí oblohu samy
  B({ id: "tele7", tier: 2, kind: "auto", cur: "spec", c0: 6e3, g: 3.2, max: 5, req: R("tele7r") }),
  B({ id: "plate7", tier: 2, kind: "up", cur: "spec", c0: 1.2e4, g: 2.8, max: 6, req: (s) => n(s, "tele7") >= 1 }),
  B({ id: "radio7", tier: 2, kind: "data", cur: "spec", c0: 2e4, g: 1.3, d: 4e19, req: (s) => s.stage >= 3 && n(s, "tele7") >= 1 }),
  B({ id: "arch7r", tier: 2, kind: "up", cur: "spec", c0: 2.5e4, g: 3, max: 5, req: (s) => s.stage >= 3 && n(s, "plate7") >= 1 }),
];
const Rr = (o: Omit<RDef, "ch">): RDef => ({ ch: 7, ...o });
export const RESEARCH7: RDef[] = [
  Rr({ id: "photz7", cost: 6e20, req: (s) => litWalls(s) >= 2 }),                           // Spektra ×2, odkrývání ×1,5
  Rr({ id: "void7r", cost: 3e21, req: (s) => mappedVoids(s) >= 1 }),                        // prázdnoty +8 %
  Rr({ id: "tele7r", cost: 6e21, req: ST(2), lvl2: true }),                                 // automatické dalekohledy
  Rr({ id: "bao7", cost: 4e21, req: ST(2) }),                                                // pravítko: spojnice stěn
  Rr({ id: "edge7", cost: 9e22, req: (s) => s.stage >= 6, final: true }),                // konec úseku
];
const M = (o: Omit<MDef, "ch" | "view">): MDef => ({ ch: 7, view: "foam", ...o });
const polar = (a: number, f: number): [number, number] => [OX + Math.cos(a) * FR * f, OY + Math.sin(a) * FR * f];
export const MISSIONS7: MDef[] = [
  M({ id: "shap7", cost: 3e44, dur: 100, at: polar(-Math.PI * 0.33, 0.47), req: (s) => s.stage >= 1 }),               // data ×2
  M({ id: "boot7", cost: 1.2e45, dur: 120, at: polar(-Math.PI * 0.57, 0.56), req: (s) => s.stage >= 2 }),             // Spektra ×1,5
  M({ id: "relay7", cost: 4e45, dur: 140, at: polar(-Math.PI * 0.75, 0.62), req: (s) => s.stage >= 3 && s.stT > 120 }), // výkon ×1,3
  M({ id: "sloan7", cost: 1.5e46, dur: 150, at: polar(-Math.PI * 0.52, 0.86), req: (s) => s.stage >= 4 }),            // výkon ×1,3
  M({ id: "cold7", cost: 5e46, dur: 160, at: polar(-Math.PI * 0.22, 0.92), req: (s) => s.stage >= 5 }),               // data ×2
];
const J = (id: string, when: (s: State) => boolean, kind?: "fact"): JDef => ({ id, ch: 7, when, kind });
const pick = (s: State) => s.prog.pick || 0;
export const JOURNAL7: JDef[] = [
  J("p_l01", () => true),
  J("p_f3", (s) => s.stage >= 1 && s.stT > 60, "fact"),
  J("p_l02", (s) => wallOn(s, SHAP) || did(s, "shap7")),
  J("p_a1", (s) => pick(s) === 1 && s.stage >= 1 && s.stT > 150),
  J("p_b1", (s) => pick(s) === 2 && s.stage >= 1 && s.stT > 150),
  J("p_l03", (s) => s.stage >= 2),
  J("p_f1", (s) => (BOOTV >= 0 && voidOn(s, BOOTV)) || (s.stage >= 2 && s.stT > 240), "fact"),
  J("p_l04", (s) => mappedVoids(s) >= 2),
  J("p_a2", (s) => pick(s) === 1 && s.stage >= 3),
  J("p_b2", (s) => pick(s) === 2 && s.stage >= 3),
  J("p_l06", (s) => did(s, "relay7")),
  J("p_l07", (s) => s.stage >= 3 && s.stT > 200),
  J("p_l08", (s) => n(s, "tele7") >= 1),
  J("p_l05", (s) => wallOn(s, SLOAN)),
  J("p_f2", (s) => s.stage >= 4 && s.stT > 120, "fact"),
  J("p_l09", (s) => mappedVoids(s) >= 8),
  J("p_a3", (s) => pick(s) === 1 && s.stage >= 5),
  J("p_b3", (s) => pick(s) === 2 && s.stage >= 5),
  J("p_l10", (s) => s.stage >= 6),
];

/** Automatika: dalekohledy otáčejí svou výsečí tam a zpět po vějíři (odkrývá survey() z mechaniky – každý snímek). */
function autos(s: State, dt: number) {
  if (!RT7.ready) syncSeen(s);
  if (RT7.chainT > 0) RT7.chainT -= dt;
  const want = s.auto.tele7 === false ? 0 : n(s, "tele7");
  while (RT7.auto.length < want) RT7.auto.push({ a: A0 + (A1 - A0) * ((RT7.auto.length * 0.37 + 0.2) % 1), d: RT7.auto.length % 2 ? -1 : 1 });
  RT7.auto.length = want;
  for (const w of RT7.auto) { w.a += w.d * T7.sweep * dt * (1 + 0.15 * n(s, "plate7")); if (w.a < A0 + 0.05 || w.a > A1 - 0.05) { w.d *= -1; w.a = clampA(w.a); } }
}

export const CH7: ChapterDef = {
  id: 7, cur: "spec", view: "foam", map: "foam", lvl2: 2, price: T7.price,
  goals: (s) => T7.goals.map((g) => g * (s.prog.P7 || s.base)),
  build: BUILD7, research: RESEARCH7, missions: MISSIONS7, journal: JOURNAL7,
  power: power7,
  passive: specRate,
  dataMult: (s) => (did(s, "shap7") ? 2 : 1) * (did(s, "cold7") ? 2 : 1),
  autos,
  onStart(s) {
    s.prog.P7 = s.base;
    s.res.spec = 0;
    s.res.data = Math.min(s.res.data, 2e21);
    s.res.energy = Math.min(s.res.energy, s.base * T7.energyCapS);
    s.foam.d = []; s.foam.p = []; s.foam.l = []; foam(s); RT7.ready = false;
  },
  effect(s, id) {
    const lv = n(s, id);
    if (id === "fiber7") return `Měření ${x10(Math.pow(1.3, lv))} → ${x10(Math.pow(1.3, lv + 1))}, deska ${plateCap(s)} → ${Math.round(T7.plate * Math.pow(T7.plateLv, lv + 1))} galaxií`;
    if (id === "deep7") return `Dosah přehlídky ${lyOf(reach(s))} → ${lyOf(Math.min(FR, reach(s) + FR * T7.reachLv))}`;
    if (id === "wide7") return `Šířka clony ${deg(2 * halfW(s))} → ${deg(2 * (halfW(s) + T7.hwLv))}`;
    if (id === "stack7") return `Světlo stěn ${x10(Math.pow(1.2, lv))} → ${x10(Math.pow(1.2, lv + 1))}`;
    if (id === "tele7") return !lv ? "První dalekohled začne přehlížet oblohu sám" : `Automatické výseče ${lv} → ${lv + 1}`;
    if (id === "plate7") return `Automatické výseče odkrývají ${x10(Math.pow(1.35, lv))} → ${x10(Math.pow(1.35, lv + 1))}`;
    if (id === "arch7r") return `Spektra ${x10(Math.pow(1.25, lv))} → ${x10(Math.pow(1.25, lv + 1))}`;
    return undefined;
  },
  botValue(s, id) {
    if (id === "fiber7") return 0.5;
    if (id === "deep7") return 0.9;
    if (id === "wide7") return 0.6;
    if (id === "stack7") return 0.4;
    if (id === "tele7" || id === "plate7") return 0.6;
    if (id === "arch7r") return 0.4;
    return undefined;
  },
  simStart(s) {
    s.base = 1e42; s.res.data = 2e21; s.res.energy = 1e42 * 300;
  },
};
const x10 = (v: number) => (Math.round(v * 100) / 100).toString().replace(".", ",") + "×";
const deg = (r: number) => `${Math.round(r * 180 / Math.PI)}°`;
export { pct, num };
