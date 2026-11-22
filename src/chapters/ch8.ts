// ================= KAPITOLA 8 – ROZSVÍCENÍ VESMÍRU (2. úsek závěru, reionizace) =================
// Vše, co se ladí v Kap. 8, je v tomto souboru. Simulace jen této kapitoly: CH=8 node /tmp/sim.mjs
// Mladý vesmír je zahalený mlhou neutrálního vodíku. Hráč zažehuje první galaxie, pumpuje do jejich bublin záření
// a okraj bubliny zažehne další galaxie (kaskáda). Kvasary vystřelí dvojitý výtrysk, který prorazí mlhu napříč.
// Výkon dává průhledná (ionizovaná) plocha. Stadia = hlouběji do minulosti (pásy zleva doprava).
// Konec = výzkum Typ IV → konec podle volby v Rozhodnutí.
import type { State } from "../core/state";
import type { ChapterDef, BDef, RDef, MDef, JDef } from "../core/types";
import { R, ST } from "../core/types";
import { n, has, did, gain, emit } from "../core/bus";

export const T8 = {
  goals: [2, 6, 14, 30, 50, 75],        // cíle stadií × výkon na startu (K ~3,83 → ~4,05)
  k: 16,                                 // výkon za plně průhledný vesmír (× P0) – podíl průhledné plochy²
  over: 1.5,                             // překryv bublin (Lyman-alfa světlo) přidává
  grow: 3, pump: 5, rMax: 90, qMax: 160, // růst bubliny (px/s), pumpování ×5, největší bublina / kvasar
  dens: 0.45,                            // hustá vlákna mlhy brzdí růst (0..1)
  pump0: 60, pumpLv: 40, regen0: 8, regenLv: 4, pumpCost: 14,
  jet: 420, jetV: 320,                   // délka a rychlost výtrysku kvasaru
  photon: 0.5,                           // Fotony/s za 1 % průhledné plochy
  burst: 4,                              // Fotony za zažehnutí (× stadium + 1)
  wake: 70,                              // kvasar se probudí každých 70 s (Kvasarové pole rychleji)
  energyCapS: 300,
  price: { k: 1, g: 0 },
};

// ---------- scéna: mlha, vlákna, galaxie ----------
export const W8 = 1600, H8 = 1000, RES8 = 16, GW = W8 / RES8, GH = H8 / RES8;
function rng(seed: number) { let t = seed >>> 0; return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const Rg = rng(8800);
const K = [[0.006 + Rg() * 0.004, Rg() * 6], [0.008 + Rg() * 0.006, Rg() * 6], [0.004 + Rg() * 0.004, Rg() * 6]];
/** Hustota mlhy 0..1 (vlákna). */
export const dens = (x: number, y: number) => { const v = Math.sin(x * K[0][0] + y * 0.004 + K[0][1]) + Math.sin(y * K[1][0] - x * 0.003 + K[1][1]) + Math.sin((x + y) * K[2][0] + K[2][1]); return Math.max(0, Math.min(1, 0.5 + v / 4)); };
export interface G8 { i: number; x: number; y: number; st: number; q: boolean; }
/** Pásy hlouběji do minulosti (zleva doprava): stadium k odkryje pásy 0..k+1. */
export const BAND = (x: number) => Math.min(5, Math.floor(x / (W8 / 6)));
export const GAL8: G8[] = [];
for (let k = 0; k < 9000 && GAL8.length < 200; k++) {
  const x = 30 + Rg() * (W8 - 60), y = 30 + Rg() * (H8 - 60);
  if (Rg() < dens(x, y) ** 2 && GAL8.every((g) => Math.hypot(g.x - x, g.y - y) > 26)) GAL8.push({ i: GAL8.length, x, y, st: Math.max(0, BAND(x) - 1), q: false });
}
// kvasary: 9 galaxií rovnoměrně napříč pásy
for (let b = 0; b < 9; b++) { const c = GAL8.filter((g) => !g.q && Math.abs(g.x - (b + 0.5) * W8 / 9) < 90); if (c.length) c[Math.floor(Rg() * c.length)].q = true; }
export const QUAS = GAL8.filter((g) => g.q).map((g) => g.i);

// ---------- stav ----------
export const bit = (str: string, i: number) => str.charCodeAt(i) === 49;
function setBit(str: string, i: number, len: number) { const a = str.padEnd(len, "0").split(""); a[i] = "1"; return a.join(""); }
export function dawn(s: State) {
  const d = s.dawn;
  if (!d.r || d.r.length !== GAL8.length) { d.r = GAL8.map(() => 0); d.on = ""; d.q = ""; d.j = {}; d.pump = T8.pump0; }
  return d;
}
export const visible = (s: State, g: { st: number }) => g.st <= s.stage + 1;
export const isOn = (s: State, i: number) => bit(dawn(s).on, i);
export const awake = (s: State, i: number) => bit(dawn(s).q, i);
/** Běhové hodnoty: mřížka průhlednosti, kanály výtrysků, kaskáda. */
export const RT8 = { cl: new Uint8Array(GW * GH), frac: 0, over: 0, gt: 0, casc: 0, cascT: 0, best: 0, jets: [] as { x: number; y: number; r: number }[], jetKey: "", wakeT: 0, autoT: 0, perc: false, botT: 0, aim: -1 };

export const pumpMax = (s: State) => T8.pump0 + T8.pumpLv * n(s, "tank8");
const growK = (s: State) => T8.grow * Math.pow(1.2, n(s, "pop8")) * (has(s, "wind8") ? 1.3 : 1);
export const reachK = (s: State) => 1 + 0.1 * n(s, "wind8b") + (has(s, "wind8") ? 0.2 : 0);

export function ignite(s: State, i: number, casc: boolean) {
  const d = dawn(s); if (bit(d.on, i)) return;
  d.on = setBit(d.on, i, GAL8.length); d.r[i] = 5;
  gain(s, "phot", T8.burst * (s.stage + 1) * (casc ? 1 + Math.min(RT8.casc, 20) * 0.15 : 1));
  if (casc) { RT8.casc = RT8.cascT > 0 ? RT8.casc + 1 : 1; RT8.cascT = 1.5; RT8.best = Math.max(RT8.best, RT8.casc); }
  s.prog.ig8 = (s.prog.ig8 || 0) + 1;
  emit("ign8", String(i), casc ? RT8.casc : 0);
}
/** Výtrysk kvasaru: úhel osy (oba směry). */
export function fireJet(s: State, i: number, a: number) { const d = dawn(s); if (d.j[i] !== undefined || !bit(d.on, i)) return; d.j[i] = [a, 0]; s.prog.jet8 = (s.prog.jet8 || 0) + 1; emit("jet8", String(i)); }

/** Krok simulace bublin (volá mechanika i sim). pump = index galaxie, do které hráč pumpuje (nebo -1). */
export function step8(s: State, dt: number, pump: number) {
  const d = dawn(s);
  d.pump = Math.min(pumpMax(s), d.pump + dt * (T8.regen0 + T8.regenLv * n(s, "tank8")));
  if (RT8.cascT > 0) { RT8.cascT -= dt; if (RT8.cascT <= 0) RT8.casc = 0; }
  // kvasary se probouzejí
  RT8.wakeT += dt * (1 + 0.5 * n(s, "qfield8"));
  if (RT8.wakeT > T8.wake) { RT8.wakeT = 0; const q = QUAS.find((i) => !awake(s, i) && visible(s, GAL8[i])); if (q !== undefined) { d.q = setBit(d.q, q, GAL8.length); emit("wake8", String(q)); } }
  // hvězdotvorné vlny (automatika): zažehnou galaxii u okraje průhledné oblasti
  const au = s.auto.auto8 === false ? 0 : n(s, "auto8");
  if (au) { RT8.autoT += dt * au; if (RT8.autoT > 6) { RT8.autoT = 0; const c = GAL8.filter((g) => visible(s, g) && !isOn(s, g.i)); if (c.length) { c.sort((a, b) => dens(a.x, a.y) - dens(b.x, b.y)); ignite(s, c[0].i, false); } } }
  // automatické pumpy: pumpují do nejmenší rozsvícené bubliny
  const ap = s.auto.pump8 === false ? 0 : n(s, "pump8");
  const gk = growK(s), rk = reachK(s);
  for (const g of GAL8) {
    if (!bit(d.on, g.i)) continue;
    let k = 1;
    if (g.i === pump && d.pump > 0) { k = T8.pump; d.pump = Math.max(0, d.pump - T8.pumpCost * dt); }
    else if (ap) k = 1 + 0.35 * ap;
    const qq = g.q && bit(d.q, g.i), max = qq ? T8.qMax : T8.rMax, dd = 1 - T8.dens * dens(g.x, g.y);
    d.r[g.i] = Math.min(max, d.r[g.i] + dt * gk * k * dd * (qq ? 2 : 1) / (1 + d.r[g.i] / 140));
    const reach = d.r[g.i] * rk;
    for (const h of GAL8) if (!bit(d.on, h.i) && visible(s, h) && Math.abs(h.x - g.x) < reach && Math.hypot(h.x - g.x, h.y - g.y) < reach) ignite(s, h.i, true);
  }
  // výtrysky rostou a za sebou nechávají průhledný kanál
  let jk = "";
  for (const key in d.j) {
    const [a, l] = d.j[key]; const nl = Math.min(T8.jet, l + dt * T8.jetV); d.j[key] = [a, nl]; jk += key + ":" + Math.round(nl) + ",";
    const g = GAL8[+key];
    for (const h of GAL8) if (!bit(d.on, h.i) && visible(s, h)) { const dx = h.x - g.x, dy = h.y - g.y, t = dx * Math.cos(a) + dy * Math.sin(a), perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); if (Math.abs(t) < nl && perp < 22) ignite(s, h.i, true); }
  }
  if (jk !== RT8.jetKey) { RT8.jetKey = jk; RT8.jets = []; for (const key in d.j) { const [a, l] = d.j[key], g = GAL8[+key]; for (let t = 14; t <= l; t += 14) for (const sg of [1, -1]) RT8.jets.push({ x: g.x + Math.cos(a) * t * sg, y: g.y + Math.sin(a) * t * sg, r: 20 }); } }
  // mřížka průhlednosti (5× za s)
  RT8.gt -= dt;
  if (RT8.gt <= 0) {
    RT8.gt = 0.2; let nn = 0, ov = 0;
    const bubbles = GAL8.filter((g) => bit(d.on, g.i)).map((g) => [g.x, g.y, d.r[g.i]]).concat(RT8.jets.map((j) => [j.x, j.y, j.r]));
    RT8.cl.fill(0);
    for (const [bx, by, br] of bubbles) {
      const i0 = Math.max(0, Math.floor((bx - br) / RES8)), i1 = Math.min(GW - 1, Math.floor((bx + br) / RES8)), j0 = Math.max(0, Math.floor((by - br) / RES8)), j1 = Math.min(GH - 1, Math.floor((by + br) / RES8));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = i * RES8 + RES8 / 2, y = j * RES8 + RES8 / 2; if ((x - bx) ** 2 + (y - by) ** 2 < br * br && RT8.cl[j * GW + i] < 2) RT8.cl[j * GW + i]++; }
    }
    for (let k = 0; k < RT8.cl.length; k++) { if (RT8.cl[k]) nn++; if (RT8.cl[k] > 1) ov++; }
    RT8.frac = nn / RT8.cl.length; RT8.over = ov / RT8.cl.length;
    s.prog.fr8 = Math.max(s.prog.fr8 || 0, Math.round(RT8.frac * 1000));
    // perkolace: průhledný pás od levého okraje k pravému (hledání cesty v mřížce)
    if (!s.prog.perc8 && RT8.frac > 0.25) {
      const seen = new Uint8Array(GW * GH), st: number[] = [];
      for (let j = 0; j < GH; j++) if (RT8.cl[j * GW]) { seen[j * GW] = 1; st.push(j * GW); }
      while (st.length) { const k = st.pop()!, i = k % GW, j = (k - i) / GW; if (i === GW - 1) { s.prog.perc8 = 1; emit("perc8"); break; } for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= GW || b >= GH) continue; const kk = b * GW + a; if (!seen[kk] && RT8.cl[kk]) { seen[kk] = 1; st.push(kk); } } }
    }
  }
}

// ---------- výkon ----------
export function power8(s: State) {
  const P0 = s.prog.P8 || s.base, fr = (s.prog.fr8 || 0) / 1000;
  let m = Math.pow(1.2, n(s, "lya8")) * (1 + T8.over * Math.min(0.3, RT8.over));
  if (s.prog.perc8) m *= 1.5;
  if (did(s, "qso8")) m *= 1.3;
  if (did(s, "hudf8")) m *= 1.3;
  if (has(s, "cmb8")) m *= 1.25;
  m *= Math.pow(1.5, (s.prog.endA ? 1 : 0) + (s.prog.endB ? 1 : 0));
  return P0 * (1 + T8.k * fr * fr * m);
}
export const photMult = (s: State) => (has(s, "lyf8") ? 2 : 1) * (did(s, "jades8") ? 1.5 : 1);
export const photRate = (s: State) => T8.photon * ((s.prog.fr8 || 0) / 10) * photMult(s) * Math.pow(1.3, n(s, "lyb8"));

const B = (o: Omit<BDef, "ch">): BDef => ({ ch: 8, ...o });
export const BUILD8: BDef[] = [
  B({ id: "pop8", tier: 1, kind: "mult", cur: "phot", c0: 30, g: 1.75, req: () => true }),
  B({ id: "tank8", tier: 1, kind: "up", cur: "phot", c0: 80, g: 2.6, max: 8, req: (s) => (s.prog.ig8 || 0) >= 4 }),
  B({ id: "lab8", tier: 1, kind: "data", cur: "phot", c0: 200, g: 1.3, d: 6e19, req: (s) => n(s, "tank8") >= 1 }),
  B({ id: "wind8b", tier: 1, kind: "up", cur: "phot", c0: 600, g: 3.5, max: 5, maxAt: (s) => 1 + s.stage, req: (s) => (s.prog.ig8 || 0) >= 12 }),
  B({ id: "lya8", tier: 1, kind: "mult", cur: "phot", c0: 2500, g: 2.3, req: (s) => s.stage >= 1 }),
  B({ id: "auto8", tier: 2, kind: "auto", cur: "phot", c0: 4e4, g: 3, max: 5, req: R("auto8r") }),
  B({ id: "pump8", tier: 2, kind: "auto", cur: "phot", c0: 9e4, g: 3, max: 5, req: (s) => n(s, "auto8") >= 1 }),
  B({ id: "qfield8", tier: 2, kind: "up", cur: "phot", c0: 1.5e5, g: 3, max: 4, req: (s) => s.stage >= 3 && n(s, "auto8") >= 1 }),
  B({ id: "lyb8", tier: 2, kind: "up", cur: "phot", c0: 3e5, g: 3, max: 5, req: (s) => s.stage >= 3 && n(s, "pump8") >= 1 }),
  B({ id: "h21", tier: 2, kind: "data", cur: "phot", c0: 2e5, g: 1.3, d: 6e20, req: (s) => s.stage >= 3 }),
];
const Rr = (o: Omit<RDef, "ch">): RDef => ({ ch: 8, ...o });
export const RESEARCH8: RDef[] = [
  Rr({ id: "lyf8", cost: 2e22, req: (s) => (s.prog.ig8 || 0) >= 8 }),            // Fotony ×2
  Rr({ id: "wind8", cost: 8e22, req: (s) => (s.prog.jet8 || 0) >= 1 }),          // růst ×1,3, dosah kaskády +20 %
  Rr({ id: "auto8r", cost: 2e23, req: ST(2), lvl2: true }),                       // hvězdotvorné vlny
  Rr({ id: "cmb8", cost: 6e23, req: ST(3) }),                                     // výkon ×1,25
  Rr({ id: "type4", cost: 2.5e24, req: (s) => s.stage >= 6, final: true }),        // konec úseku
];
const M = (o: Omit<MDef, "ch" | "view">): MDef => ({ ch: 8, view: "dawn", ...o });
export const MISSIONS8: MDef[] = [
  M({ id: "gnz8", cost: 2e46, dur: 100, at: [380, 260], req: (s) => s.stage >= 1 }),             // data ×2
  M({ id: "jades8", cost: 6e46, dur: 120, at: [700, 760], req: (s) => s.stage >= 2 }),           // Fotony ×1,5
  M({ id: "qso8", cost: 1.5e47, dur: 140, at: [1000, 300], req: (s) => s.stage >= 3 }),          // výkon ×1,3
  M({ id: "h21m", cost: 4e47, dur: 150, at: [1250, 700], req: (s) => s.stage >= 4 }),            // data ×2
  M({ id: "hudf8", cost: 1e48, dur: 160, at: [1450, 220], req: (s) => s.stage >= 5 }),           // výkon ×1,3
];
const J = (id: string, when: (s: State) => boolean, kind?: "fact"): JDef => ({ id, ch: 8, when, kind });
const pk = (s: State) => s.prog.pick || 0;
export const JOURNAL8: JDef[] = [
  J("r_l01", () => true),
  J("r_l02", (s) => (s.prog.ig8 || 0) >= 6),
  J("r_f2", (s) => s.stage >= 1 && s.stT > 60, "fact"),
  J("r_a1", (s) => pk(s) === 1 && s.stage >= 1 && s.stT > 120),
  J("r_b1", (s) => pk(s) === 2 && s.stage >= 1 && s.stT > 120),
  J("r_l03", (s) => s.stage >= 2),
  J("r_l04", (s) => (s.prog.jet8 || 0) >= 1),
  J("r_f1", (s) => s.stage >= 2 && s.stT > 200, "fact"),
  J("r_l05", (s) => s.stage >= 3),
  J("r_a2", (s) => pk(s) === 1 && s.stage >= 3 && s.stT > 120),
  J("r_b2", (s) => pk(s) === 2 && s.stage >= 3 && s.stT > 120),
  J("r_l06", (s) => n(s, "auto8") >= 1),
  J("r_l07", (s) => !!s.prog.perc8),
  J("r_l08", (s) => s.stage >= 4),
  J("r_f3", (s) => s.stage >= 4 && s.stT > 150, "fact"),
  J("r_l09", (s) => s.stage >= 5),
  J("r_a3", (s) => pk(s) === 1 && s.stage >= 5 && s.stT > 120),
  J("r_b3", (s) => pk(s) === 2 && s.stage >= 5 && s.stT > 120),
  J("r_l10", (s) => s.stage >= 6),
];

export const CH8: ChapterDef = {
  id: 8, cur: "phot", view: "dawn", map: "dawn", lvl2: 2, price: T8.price,
  goals: (s) => T8.goals.map((g) => g * (s.prog.P8 || s.base)),
  build: BUILD8, research: RESEARCH8, missions: MISSIONS8, journal: JOURNAL8,
  power: power8,
  passive: photRate,
  dataMult: (s) => (did(s, "gnz8") ? 2 : 1) * (did(s, "h21m") ? 2 : 1),
  onStart(s) {
    s.prog.P8 = s.base; s.res.phot = 0;
    s.res.data = Math.min(s.res.data, 2e22);
    s.res.energy = Math.min(s.res.energy, s.base * T8.energyCapS);
    dawn(s);
  },
  effect(s, id) {
    const lv = n(s, id);
    if (id === "pop8") return `Růst bublin ${x10(Math.pow(1.2, lv))} → ${x10(Math.pow(1.2, lv + 1))}`;
    if (id === "tank8") return `Zásobník záření ${pumpMax(s)} → ${pumpMax(s) + T8.pumpLv}`;
    if (id === "wind8b") return `Dosah kaskády ${x10(reachK(s))} → ${x10(reachK(s) + 0.1)}`;
    if (id === "lya8") return `Světlo průhledného vesmíru ${x10(Math.pow(1.2, lv))} → ${x10(Math.pow(1.2, lv + 1))}`;
    if (id === "auto8") return !lv ? "Galaxie se začnou zažehovat samy" : `Hvězdotvorné vlny ${lv} → ${lv + 1}`;
    if (id === "pump8") return !lv ? "Bubliny rostou i bez pumpování rychleji" : `Automatické pumpy ${lv} → ${lv + 1}`;
    if (id === "qfield8") return `Kvasary se probouzejí ${x10(1 + 0.5 * lv)} → ${x10(1 + 0.5 * (lv + 1))} rychleji`;
    if (id === "lyb8") return `Fotony ${x10(Math.pow(1.3, lv))} → ${x10(Math.pow(1.3, lv + 1))}`;
    return undefined;
  },
  botValue(s, id) { if (["pop8", "tank8", "wind8b", "lya8", "pump8", "qfield8", "lyb8"].includes(id)) return 0.5; return undefined; },
  simStart(s) { s.base = 1e45; s.res.data = 2e22; s.res.energy = 1e45 * 300; },
};
const x10 = (v: number) => (Math.round(v * 100) / 100).toString().replace(".", ",") + "×";
