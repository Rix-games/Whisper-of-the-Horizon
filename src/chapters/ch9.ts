// ================= KAPITOLA 9 – ODPOVĚĎ (3. úsek závěru, teplý konec) =================
// Vše, co se ladí v Kap. 9, je v tomto souboru. Simulace jen této kapitoly: CH=9 node /tmp/sim.mjs
// Z Vesperu uprostřed vysíláš vlny odpovědi (klik = kruhová, tah = směrová). Zasažená světla se rozsvítí a vyšlou
// vlastní vlnu. Každé světlo, které aspoň jednou odpovědělo, zůstává v síti (výkon). Hlasy tvoří 5 souhvězdí –
// rozsvícená naráz = souzvuk. Na konci celý horizont naráz. Konec = výzkum Odpověď → teplý konec.
import { rnd } from "../core/rng";
import type { State } from "../core/state";
import type { ChapterDef, BDef, RDef, MDef, JDef } from "../core/types";
import { R, ST } from "../core/types";
import { n, has, did, gain, emit } from "../core/bus";

export const T9 = {
  goals: [1.8, 4, 9, 20, 45, 130],      // cíle stadií × výkon na startu (K ~4,05 → ~4,17); stadium k odkryje světla do 0,4 + 0,12·k poloměru
  k: 0.012,                             // výkon za odpovězené světlo (× P0 × váha)
  w: { light: 1, amp: 2, voice: 4, hz: 6 } as Record<string, number>,
  accord: 0.15,                          // akord z k souhvězdí naráz: +15 % výkonu za každé
  chord: 0.35, horizon: 1.3,             // souzvuk +20 % výkonu, celý horizont ×1,3
  wave: 130, waveLv: 35, relay: 46, relayLv: 12, dir: 2.5, cone: 0.42, beat: 0.07, beatK: 1.6,
  glow: 2.5, glowLv: 1, cd: 1.4, speed: 170,
  echo: { light: 0.5, amp: 1, voice: 2, hz: 3 } as Record<string, number>,   // Ozvěny/s za svítící světlo
  burst: 5,
  charge: 22, hit: 1, relayHit: 0.3,      // světlo odpoví až po nabití: 1 + charge·(vzdálenost) zásahů; zásah Vesperu 1, světla 0,5
  energyCapS: 300,
  price: { k: 1, g: 0 },
};

// ---------- scéna ----------
export const CX9 = 800, CY9 = 500, HR9 = 440;
function rng(seed: number) { let t = seed >>> 0; return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const Rg = rng(9900);
export interface N9 { i: number; x: number; y: number; type: "light" | "amp" | "voice" | "hz"; grp: number; f: number; }
export const NODES9: N9[] = [];
const add = (x: number, y: number, type: N9["type"], grp = -1) => NODES9.push({ i: NODES9.length, x, y, type, grp, f: Math.hypot(x - CX9, y - CY9) / HR9 });
for (let k = 0; k < 6000 && NODES9.length < 150; k++) {
  const r = Math.sqrt(0.02 + Rg() * 0.86) * HR9, a = Rg() * 6.283, x = CX9 + Math.cos(a) * r, y = CY9 + Math.sin(a) * r;
  if (NODES9.every((n) => Math.hypot(n.x - x, n.y - y) > 26)) add(x, y, Rg() < 0.14 ? "amp" : "light");
}
export const GROUPS9: number[][] = [];
for (let g = 0; g < 5; g++) {
  const a = g / 5 * 6.283 + 0.4, r = HR9 * (0.42 + 0.09 * g), gx = CX9 + Math.cos(a) * r, gy = CY9 + Math.sin(a) * r, m: number[] = [];
  for (let j = 0; j < 4 + (g % 2); j++) { const aa = j / (4 + (g % 2)) * 6.283 + Rg(), rr = 34 + Rg() * 22; add(gx + Math.cos(aa) * rr, gy + Math.sin(aa) * rr, "voice", g); m.push(NODES9.length - 1); }
  GROUPS9.push(m);
}
for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283; add(CX9 + Math.cos(a) * HR9, CY9 + Math.sin(a) * HR9, "hz"); }
export const HZ9 = NODES9.filter((n) => n.type === "hz").map((n) => n.i);

// ---------- stav ----------
export const bit = (str: string, i: number) => str.charCodeAt(i) === 49;
function setBit(str: string, i: number, len: number) { const a = str.padEnd(len, "0").split(""); a[i] = "1"; return a.join(""); }
/** Kolik zásahů světlo potřebuje, než odpoví (vzdálenější víc). */
export const need = (nd: { f: number }) => 2 + Math.round(T9.charge * nd.f);
export const reach9 = (s: State) => Math.min(1.01, 0.4 + 0.12 * s.stage);
export const active = (s: State, nd: N9) => (nd.type === "hz" ? s.stage >= 5 : nd.f <= reach9(s));
export const isAns = (s: State, i: number) => bit(s.ans.n, i);
export const answered = (s: State) => { let k = 0; for (let i = 0; i < s.ans.n.length; i++) if (s.ans.n.charCodeAt(i) === 49) k++; return k; };
export const chordsDone = (s: State) => GROUPS9.filter((_, g) => bit(s.ans.g, g)).length;
/** Běhové hodnoty: svit světel, vlny, dobíjení, rezonance. */
export const RT9 = { ch: new Float32Array(NODES9.length), lit: new Float32Array(NODES9.length), hitT: new Float32Array(NODES9.length).fill(-9), hitW: new Int32Array(NODES9.length).fill(-1), resd: new Uint8Array(NODES9.length), waves: [] as { id: number; x: number; y: number; r: number; max: number; big: boolean; dir: number | null; beat?: boolean }[], wid: 0, cd: 0, casc: 0, best: 0, lastB: 0, pulses: 0, botT: 0, res: 0 };

const waveR = (s: State) => T9.wave + T9.waveLv * n(s, "range9");
const relayR = (s: State) => (T9.relay + T9.relayLv * n(s, "range9")) * (has(s, "far9") ? 1.3 : 1);
const glowT = (s: State) => T9.glow + T9.glowLv * n(s, "glow9");
export const cdMax = (s: State) => T9.cd / (1 + 0.25 * n(s, "cd9"));
export const beatOf = (s: State) => (s.t % 7.3) / 7.3;
export function onBeat(s: State) { const b = beatOf(s), w = T9.beat * (has(s, "rhy9") ? 2 : 1); return b < w || b > 1 - w; }

/** Vyslat vlnu z Vesperu: dir = úhel směrové vlny, nebo null (kruhová). */
export function send(s: State, dir: number | null) {
  if (RT9.cd > 0) return false;
  const beat = onBeat(s); RT9.cd = cdMax(s); RT9.casc = 0;
  RT9.waves.push({ id: ++RT9.wid, x: CX9, y: CY9, r: 0, max: waveR(s) * (beat ? T9.beatK : 1) * (dir !== null ? T9.dir : 1), big: true, dir, beat });
  emit("send9", beat ? "beat" : "", dir !== null ? 1 : 0);
  return true;
}
function relay(s: State, nd: N9) {
  const base = relayR(s);
  if (nd.type === "amp") RT9.waves.push({ id: ++RT9.wid, x: nd.x, y: nd.y, r: 0, max: base * 2, big: true, dir: null });
  else if (nd.type !== "hz") RT9.waves.push({ id: ++RT9.wid, x: nd.x, y: nd.y, r: 0, max: base, big: false, dir: null });
}
function charge(s: State, nd: N9, w: { big: boolean; beat?: boolean }, k: number) {
  const i = nd.i; if (isAns(s, i)) return;
  RT9.ch[i] += k * (w.big ? T9.hit : T9.relayHit) * (w.beat ? 2 : 1) * Math.pow(1.25, n(s, "amp9"));
  if (RT9.ch[i] >= need(nd)) { s.ans.n = setBit(s.ans.n, i, NODES9.length); gain(s, "echo", T9.burst * (s.stage + 1) * T9.w[nd.type]); emit("ans9", String(i)); }
}
/** Akord: kolik celých souhvězdí znělo naráz (rekord zvedá výkon natrvalo). */
export const accord9 = (s: State) => s.prog.ak9 || 0;
export function step9(s: State, dt: number) {
  RT9.cd = Math.max(0, RT9.cd - dt);
  // ozvěna Vesperu: vlna v rytmu pulsu
  const b = beatOf(s); if (b < RT9.lastB) { RT9.pulses++; const au = s.auto.auto9 === false ? 0 : n(s, "auto9"); if (au && RT9.pulses % Math.max(1, 4 - au) === 0) { RT9.casc = 0; RT9.waves.push({ id: ++RT9.wid, x: CX9, y: CY9, r: 0, max: waveR(s), big: true, dir: null }); } } RT9.lastB = b;
  const glow = glowT(s);
  for (const w of RT9.waves) {
    const r0 = w.r; w.r += dt * T9.speed;
    for (const nd of NODES9) {
      if (!active(s, nd)) continue;
      const d = Math.hypot(nd.x - w.x, nd.y - w.y); if (!(d > r0 && d <= w.r) || d < 2) continue;
      if (w.dir !== null) { let da = Math.atan2(nd.y - w.y, nd.x - w.x) - w.dir; da = Math.atan2(Math.sin(da), Math.cos(da)); if (Math.abs(da) > T9.cone) continue; }
      const i = nd.i;
      if (RT9.lit[i] > 0 && s.t - RT9.hitT[i] < 0.15 && RT9.hitW[i] !== w.id && !RT9.resd[i]) {   // rezonance: dvě vlny skoro naráz
        RT9.resd[i] = 1; RT9.lit[i] = glow * 2; RT9.res++; gain(s, "echo", (s.stage + 1) * (has(s, "res9") ? 3 : 1)); emit("res9", String(i)); continue;
      }
      if (RT9.lit[i] > 0) { if (w.x === CX9 && w.y === CY9) charge(s, nd, w, 0.3); continue; }   // vlna z Vesperu nabíjí i svítící světlo, jen pomaleji
      RT9.hitT[i] = s.t; RT9.hitW[i] = w.id; RT9.resd[i] = 0;
      RT9.lit[i] = nd.type === "voice" ? glow * 3 : glow; RT9.casc++; RT9.best = Math.max(RT9.best, RT9.casc);
      charge(s, nd, w, 1);
      relay(s, nd);
      if (n(s, "relay9") && rnd() < 0.2 * n(s, "relay9")) RT9.waves.push({ id: ++RT9.wid, x: nd.x, y: nd.y, r: -T9.speed * 0.7, max: relayR(s) * 0.7, big: false, dir: null });   // druhá, opožděná vlna
    }
  }
  RT9.waves = RT9.waves.filter((w) => w.r < w.max);
  let inc = 0;
  for (const nd of NODES9) if (RT9.lit[nd.i] > 0) { RT9.lit[nd.i] -= dt; inc += T9.echo[nd.type]; }
  if (inc) gain(s, "echo", inc * dt * echoMult(s));
  // souzvuk souhvězdí
  GROUPS9.forEach((m, g) => { if (!bit(s.ans.g, g) && m.every((i) => RT9.lit[i] > 0)) { s.ans.g = setBit(s.ans.g, g, 5); emit("chord9", String(g)); } });
  // akord: víc souhvězdí naráz
  { let k = 0; GROUPS9.forEach((m, g) => { if (bit(s.ans.g, g) && m.every((i) => RT9.lit[i] > 0)) k++; }); if (k >= 2 && k > accord9(s)) { s.prog.ak9 = k; gain(s, "echo", echoRate(s) * 60 * k); emit("akord9", String(k)); } }
  // celý horizont naráz
  if (s.stage >= 5 && HZ9.every((i) => RT9.lit[i] > 0)) { if (!s.prog.hzOn9) { s.prog.hzOn9 = 1; s.ans.hz = (s.ans.hz || 0) + 1; emit("hz9"); } }   // jen jednou za rozsvícení
  else s.prog.hzOn9 = 0;
}
export const echoMult = (s: State) => (did(s, "sun9") ? 1.5 : 1) * (has(s, "res9") ? 1.3 : 1);

// ---------- výkon ----------
export function power9(s: State) {
  const P0 = s.prog.P9 || s.base;
  let sum = 0; for (const nd of NODES9) if (isAns(s, nd.i)) sum += T9.w[nd.type];
  let m = (1 + T9.chord * chordsDone(s) + T9.accord * accord9(s)) * (s.ans.hz ? T9.horizon : 1) * Math.pow(1.2, n(s, "amp9"));
  if (did(s, "m319")) m *= 1.3;
  if (did(s, "edge9")) m *= 1.3;
  m *= Math.pow(1.5, (s.prog.endA ? 1 : 0) + (s.prog.endB ? 1 : 0));
  return P0 * (1 + T9.k * sum * m);
}
export const echoRate = (s: State) => answered(s) * 0.4 * echoMult(s);

const B = (o: Omit<BDef, "ch">): BDef => ({ ch: 9, ...o });
export const BUILD9: BDef[] = [
  B({ id: "range9", tier: 1, kind: "up", cur: "echo", c0: 25, g: 2.4, max: 8, maxAt: (s) => 2 + s.stage, req: () => true }),
  B({ id: "glow9", tier: 1, kind: "up", cur: "echo", c0: 60, g: 2.5, max: 6, req: (s) => answered(s) >= 8 }),
  B({ id: "arch9", tier: 1, kind: "data", cur: "echo", c0: 150, g: 1.3, d: 8e20, req: (s) => n(s, "range9") >= 1 }),
  B({ id: "cd9", tier: 1, kind: "up", cur: "echo", c0: 400, g: 3, max: 5, req: (s) => answered(s) >= 25 }),
  B({ id: "amp9", tier: 1, kind: "mult", cur: "echo", c0: 1500, g: 2.3, req: (s) => s.stage >= 1 }),
  B({ id: "auto9", tier: 2, kind: "auto", cur: "echo", c0: 4e3, g: 4, max: 3, req: R("auto9r") }),
  B({ id: "relay9", tier: 2, kind: "up", cur: "echo", c0: 1e4, g: 4, max: 5, req: (s) => n(s, "auto9") >= 1 }),
  B({ id: "net9", tier: 2, kind: "data", cur: "echo", c0: 8e4, g: 1.3, d: 8e21, req: (s) => s.stage >= 3 }),
];
const Rr = (o: Omit<RDef, "ch">): RDef => ({ ch: 9, ...o });
export const RESEARCH9: RDef[] = [
  Rr({ id: "rhy9", cost: 2e23, req: (s) => answered(s) >= 10 }),               // okno rytmu 2× širší
  Rr({ id: "res9", cost: 6e23, req: (s) => RT9.res >= 1 || s.stage >= 1 }),    // rezonance dává 3× víc
  Rr({ id: "auto9r", cost: 1.5e24, req: ST(2), lvl2: true }),                   // ozvěna Vesperu
  Rr({ id: "far9", cost: 5e24, req: ST(3) }),                                   // světla předají vlnu o 30 % dál
  Rr({ id: "ans9", cost: 8e24, req: (s) => s.stage >= 6, final: true }),       // Odpověď – teplý konec
];
const M = (o: Omit<MDef, "ch" | "view">): MDef => ({ ch: 9, view: "echo", ...o });
export const MISSIONS9: MDef[] = [
  M({ id: "sun9", cost: 1e47, dur: 100, at: [CX9 - 120, CY9 + 90], req: (s) => s.stage >= 1 }),          // Ozvěny ×1,5
  M({ id: "kel9", cost: 3e47, dur: 120, at: [CX9 + 200, CY9 - 160], req: (s) => s.stage >= 2 }),         // data ×2
  M({ id: "m319", cost: 8e47, dur: 140, at: [CX9 - 260, CY9 - 220], req: (s) => s.stage >= 3 }),         // výkon ×1,3
  M({ id: "edge9", cost: 2e48, dur: 160, at: [CX9 + 330, CY9 + 250], req: (s) => s.stage >= 5 }),        // výkon ×1,3
];
const J = (id: string, when: (s: State) => boolean, kind?: "fact"): JDef => ({ id, ch: 9, when, kind });
export const JOURNAL9: JDef[] = [
  J("h_l01", () => true),
  J("h_l02", (s) => answered(s) >= 15),
  J("h_f2", (s) => s.stage >= 1 && s.stT > 60, "fact"),
  J("h_l03", (s) => s.stage >= 1 && s.stT > 120),
  J("h_l04", (s) => s.stage >= 2),
  J("h_l05", (s) => chordsDone(s) >= 1),
  J("h_f1", (s) => s.stage >= 3 && s.stT > 60, "fact"),
  J("h_l06", (s) => did(s, "sun9")),
  J("h_l07", (s) => s.stage >= 3 && s.stT > 180),
  J("h_l08", (s) => s.stage >= 4),
  J("h_f3", (s) => s.stage >= 4 && s.stT > 150, "fact"),
  J("h_l09", (s) => s.stage >= 5),
  J("h_l10", (s) => (s.ans.hz || 0) >= 1 || s.stage >= 6),
];

export const CH9: ChapterDef = {
  id: 9, cur: "echo", view: "echo", map: "echo", lvl2: 2, price: T9.price,
  goals: (s) => T9.goals.map((g) => g * (s.prog.P9 || s.base)),
  build: BUILD9, research: RESEARCH9, missions: MISSIONS9, journal: JOURNAL9,
  power: power9,
  passive: echoRate,
  dataMult: (s) => (did(s, "kel9") ? 2 : 1),
  onStart(s) {
    s.prog.P9 = s.base; s.res.echo = 0;
    s.res.data = Math.min(s.res.data, 2e23);
    s.res.energy = Math.min(s.res.energy, s.base * T9.energyCapS);
  },
  effect(s, id) {
    const lv = n(s, id);
    if (id === "range9") return `Dosah vlny ${Math.round(waveR(s))} → ${Math.round(waveR(s) + T9.waveLv)}`;
    if (id === "glow9") return `Světla svítí ${glowT(s).toFixed(1).replace(".", ",")} s → ${(glowT(s) + T9.glowLv).toFixed(1).replace(".", ",")} s`;
    if (id === "cd9") return `Dobíjení vlny ${cdMax(s).toFixed(2).replace(".", ",")} s → ${(T9.cd / (1 + 0.25 * (lv + 1))).toFixed(2).replace(".", ",")} s`;
    if (id === "amp9") return `Síla odpovědi ${x10(Math.pow(1.2, lv))} → ${x10(Math.pow(1.2, lv + 1))}, nabíjení ${x10(Math.pow(1.25, lv))} → ${x10(Math.pow(1.25, lv + 1))}`;
    if (id === "auto9") return !lv ? "Vesper začne vysílat sám v rytmu pulsu" : `Vysílá každý ${Math.max(1, 4 - lv)}. puls → každý ${Math.max(1, 3 - lv)}. puls`;
    if (id === "relay9") return `Druhá vlna ze světla ${lv * 20} % → ${(lv + 1) * 20} %`;
    return undefined;
  },
  botValue(s, id) { if (["range9", "glow9", "cd9", "amp9", "relay9"].includes(id)) return 0.5; return undefined; },
  simStart(s) { s.base = 1e46; s.prog.endA = s.prog.endB = 1; s.res.data = 2e23; s.res.energy = 1e46 * 300; },
};
const x10 = (v: number) => (Math.round(v * 100) / 100).toString().replace(".", ",") + "×";
