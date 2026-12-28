// ================= KAPITOLA 6 – LANIAKEA =================
// Vše, co se ladí v Kap. 6, je v tomto souboru. Simulace jen této kapitoly: CH=6 node /tmp/sim.mjs
// Hráč vede výpravy po vláknech kosmické sítě od kupy ke kupě. Připojené kupy dávají světlo (výkon),
// připojená vlákna horký plyn (surovina Vlákna). Smyčky násobí výkon, ustupující kupy za předělem dávají trvalý bonus.
// Finále (výzkum Reliktní záření): odhalování kruhů v reliktním záření – logika v src/mech/ch6fin.ts.
import { rnd } from "../core/rng";
import type { State } from "../core/state";
import type { ChapterDef, BDef, RDef, MDef, JDef } from "../core/types";
import { R, ST } from "../core/types";
import { n, has, did, gain, emit } from "../core/bus";
import { pct, num } from "../core/format";
import { WNODES, WEDGES, WV, WMIG1 } from "../core/web6";

/** Ladicí konstanty Kap. 6. */
export const T6 = {
  chain: 0.15, chainT: 60,    // trasa přes 3 a víc nových kup: +15 % výkonu a Vláken za každou další, 60 s po doletu
  goals: [3, 15, 80, 400, 1900, 5200],   // cíle stadií jako násobek výkonu na startu (≈ 5·10³⁷ W → 5·10⁴¹ W, K 3,17 → 3,56)
  w: [0.25, 0.8, 1.15, 3, 9],           // světlo kupy podle oblasti (stadia), násobek výkonu na startu
  ga: 3,                                 // Velký atraktor svítí 3× víc než ostatní kupy své oblasti
  small: 0.35,                            // menší kupy a skupiny uprostřed vláken (uzly 36+) svítí méně
  cap0: 0.2, swarm: 1.07, capMax: 0.9,   // zachycené světlo kup
  loop: 1.15,                            // každá smyčka ×1,15 (strop podle stadia)
  win: 1.25,                             // každá zachycená ustupující kupa ×1,25
  ring: 1.1,                             // finále: každý kruh v reliktním záření ×1,1
  speed: 55,                             // rychlost výpravy (px/s)
  down: 1.5, up: 0.7,                    // po proudu k Velkému atraktoru / proti proudu
  range0: 300, rangeLv: 90,              // dosah výpravy (px trasy)
  c0: 1.5e11, cg: 1.25,                   // cena výpravy: c0 · délka/100 · cg^(připojené kupy) – kup je 2× víc (WV 2), proto méně než dřív 1,4
  gas: 1e8,                              // Vlákna za s na 1 px připojeného vlákna (× tloušťka)
  winEvery: [70, 110], winOpen: 28,      // okno ustupující kupy: jednou za 70–110 s, otevřené 28 s
  weaveT: 16, loopT: 30,                 // tkalci: výprava každých 16 s / úroveň, uzávěry smyček 30 s / úroveň
  energyCapS: 300,
  price: { k: 1, g: 0.1 },
};

// ---------- síť (uzly a vlákna z obrázku, metadata zde) ----------
export const GA = 13, HOME = 32;
/** Uzly za gravitačním předělem – připojit jdou jen v okně (ustupující kupa). */
export const EDGE = [7, 24, 4, 6];
/** Oblast (stadium), od kterého je kupa vidět. Velký atraktor (13) navíc až po výzkumu Zóna zastínění. */
const ST_OF: Record<number, number> = {
  32: 0, 1: 0, 8: 0, 2: 0, 18: 0, 10: 0, 0: 0,
  31: 1, 3: 1, 9: 1, 23: 1, 12: 1,
  15: 2, 19: 2, 20: 2, 30: 2, 28: 2, 25: 2,
  29: 3, 5: 3, 14: 3, 33: 3, 35: 3, 27: 3, 11: 3, 26: 3, 22: 3,
  13: 4, 17: 4, 21: 4, 34: 4, 16: 4,
  7: 1, 24: 1, 4: 1, 6: 1,
};
export interface WNode { i: number; x: number; y: number; b: number; st: number; edge: boolean; adj: number[] }
export interface WEdge { i: number; a: number; b: number; th: number; pts: [number, number][]; len: number }
/** Menší kupy uprostřed vláken (WV 2) patří do oblasti vzdálenějšího konce vlákna. */
for (const [ei, ...rest] of WMIG1) {
  const k = rest.length / 2, a = WEDGES[ei][0], b = WEDGES[rest[rest.length - 1]][1], st = Math.max(a === 13 ? 4 : ST_OF[a] ?? 3, b === 13 ? 4 : ST_OF[b] ?? 3);
  for (const i of rest.slice(0, k)) ST_OF[i] = st;
}
export const NODES: WNode[] = WNODES.map(([x, y, b], i) => ({ i, x, y, b, st: ST_OF[i] ?? 3, edge: EDGE.includes(i), adj: [] }));
export const EDGES: WEdge[] = WEDGES.map(([a, b, m, f], i) => {
  const pts: [number, number][] = [[NODES[a].x, NODES[a].y]];
  for (let k = 0; k < f.length; k += 2) pts.push([f[k], f[k + 1]]);
  pts.push([NODES[b].x, NODES[b].y]);
  let len = 0; for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
  return { i, a, b, th: Math.max(0.35, Math.min(2, m / 100)), pts, len };
});
for (const e of EDGES) { NODES[e.a].adj.push(e.i); NODES[e.b].adj.push(e.i); }
export const other = (e: WEdge, a: number) => (e.a === a ? e.b : e.a);
export const edgeOf = (a: number, b: number) => EDGES.find((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a));
export const MAIN = NODES.filter((d) => !d.edge).length;

// ---------- stav sítě ----------
const bit = (str: string, i: number) => str.charCodeAt(i) === 49;
function setBit(str: string, i: number, len: number) { const a = str.padEnd(len, "0").split(""); a[i] = "1"; return a.join(""); }
export function web(s: State) {
  const w = s.web;
  if (w.wv === 1 && WV === 2) {   // převod rozehrané sítě: zapnuté vlákno zapne i nové kupy a části na něm
    const e0 = w.e;
    for (const [ei, ...rest] of WMIG1) if (bit(e0, ei)) { const k = rest.length / 2; rest.slice(0, k).forEach((i) => (w.n = setBit(w.n, i, WNODES.length))); rest.slice(k).forEach((i) => (w.e = setBit(w.e, i, WEDGES.length))); }
    w.wv = WV;
  }
  if (w.wv !== WV) { w.n = ""; w.e = ""; w.wv = WV; }
  if (!bit(w.n, HOME)) w.n = setBit(w.n, HOME, NODES.length);
  return w;
}
export const nodeOn = (s: State, i: number) => bit(web(s).n, i);
export const edgeOn = (s: State, i: number) => bit(web(s).e, i);
export const linked = (s: State) => NODES.reduce((a, d) => a + (!d.edge && nodeOn(s, d.i) ? 1 : 0), 0);
/** Kupa je vidět (dá se k ní letět). Ustupující kupy jen v otevřeném okně. */
export function visible(s: State, d: WNode) {
  if (d.edge) return has(s, "red6") && (nodeOn(s, d.i) || web(s).wo?.i === d.i);
  if (d.i === GA) return has(s, "zone6");
  return s.stage >= d.st;
}
export function connect(s: State, path: number[], auto = false) {
  const w = web(s);
  let nn = 0, ne = 0, win = false;
  for (let k = 0; k < path.length; k++) {
    const i = path[k];
    if (!bit(w.n, i)) {
      if (NODES[i].edge && w.wo?.i !== i) continue;   // okno se mezitím zavřelo – kupa odplula, nic se neztratí
      w.n = setBit(w.n, i, NODES.length); nn++;
      if (NODES[i].edge) { w.win++; w.wo = null; win = true; }
      emit("node6", String(i), auto);
    }
    if (k) { const e = edgeOf(path[k - 1], i); if (e && !bit(w.e, e.i) && bit(w.n, path[k - 1]) && bit(w.n, i)) { w.e = setBit(w.e, e.i, EDGES.length); ne++; } }
  }
  if (!nn && ne) { w.loops++; emit("loop6", String(path[path.length - 1]), auto); }
  if (win) emit("win6", String(path[path.length - 1]));
  return { nn, ne };
}

// ---------- trasy ----------
export const pathLen = (p: number[]) => { let L = 0; for (let k = 1; k < p.length; k++) L += edgeOf(p[k - 1], p[k])!.len; return L; };
export const rangeOf = (s: State) => (T6.range0 + T6.rangeLv * n(s, "range6")) * (has(s, "bao6") ? 1.5 : 1);
export const slots = (s: State) => 1 + n(s, "multi6");
export const flying = (s: State, auto = false) => web(s).ex.filter((x) => !!x.a === auto).length;
/** Kolik trasa přinese nových kup a vláken. */
export function gainOf(s: State, p: number[]) {
  let nn = 0, ne = 0;
  for (let k = 0; k < p.length; k++) {
    if (!nodeOn(s, p[k])) nn++;
    if (k) { const e = edgeOf(p[k - 1], p[k]); if (e && !edgeOn(s, e.i)) ne++; }
  }
  return { nn, ne };
}
export function routeCost(s: State, p: number[]) {
  const g = gainOf(s, p);
  return T6.c0 * (pathLen(p) / 100) * Math.pow(T6.cg, linked(s)) * (g.nn ? 1 : 0.5);
}
/** Doba letu: po proudu (blíž k Velkému atraktoru) rychleji, proti proudu pomaleji. */
export function flightTime(s: State, p: number[]) {
  let t = 0;
  const dn = T6.down * (has(s, "flow6r") ? 1.5 : 1) * (1 + 0.15 * n(s, "flow6"));
  for (let k = 1; k < p.length; k++) {
    const e = edgeOf(p[k - 1], p[k])!, A = NODES[p[k - 1]], B = NODES[p[k]], G = NODES[GA];
    const toward = Math.hypot(B.x - G.x, B.y - G.y) < Math.hypot(A.x - G.x, A.y - G.y);
    t += e.len / (T6.speed * (toward ? dn : T6.up));
  }
  return Math.max(1.5, t);
}
/** Dlouhá ruční trasa: kolik nových kup nad dvě připojí najednou. Celá síť pak na chvíli zesílí. */
export const chain6 = (s: State, p: number[]) => Math.max(0, gainOf(s, p).nn - 2);
export const flowK6 = (s: State) => 1 + ((s.prog.ft6 || 0) > s.t ? s.prog.fl6 || 0 : 0);
export type Check = "ok" | "known" | "range" | "cost" | "busy" | "hidden";
export function check(s: State, p: number[], auto = false): Check {
  if (p.length < 2) return "known";
  for (const i of p) if (!nodeOn(s, i) && !visible(s, NODES[i])) return "hidden";
  const g = gainOf(s, p);
  if (!g.nn && !g.ne) return "known";
  if (!auto && flying(s) >= slots(s)) return "busy";
  if (pathLen(p) > rangeOf(s) + 0.5) return "range";
  if (s.res.fil < routeCost(s, p)) return "cost";
  return "ok";
}
export function launch(s: State, p: number[], auto = false) {
  if (check(s, p, auto) !== "ok") return false;
  s.res.fil -= routeCost(s, p);
  web(s).ex.push({ p: p.slice(), t: 0, d: flightTime(s, p), a: auto ? 1 : undefined });
  s.prog.ex6 = (s.prog.ex6 || 0) + 1;
  if (!auto) { const c = chain6(s, p); if (c > 0) { s.prog.fl6 = Math.max(flowK6(s) - 1, T6.chain * c); s.prog.ft6 = s.t + flightTime(s, p) + T6.chainT; emit("flow6", String(p[p.length - 1]), s.prog.fl6); } }
  emit("ex6", String(p[p.length - 1]), auto);
  return true;
}
/** Nejkratší trasa (po vláknech) z libovolné připojené kupy k cíli přes viditelné kupy. */
export function bestPath(s: State, to: number): number[] | null {
  const N = NODES.length, dist = new Array(N).fill(Infinity), prev = new Array(N).fill(-1), done = new Array(N).fill(false);
  for (const d of NODES) if (nodeOn(s, d.i)) dist[d.i] = 0;
  for (;;) {
    let u = -1, bd = Infinity;
    for (let i = 0; i < N; i++) if (!done[i] && dist[i] < bd) { bd = dist[i]; u = i; }
    if (u < 0 || u === to) break;
    done[u] = true;
    for (const ei of NODES[u].adj) {
      const e = EDGES[ei], v = other(e, u);
      if (!nodeOn(s, v) && !visible(s, NODES[v])) continue;
      if (dist[u] + e.len < dist[v]) { dist[v] = dist[u] + e.len; prev[v] = u; }
    }
  }
  if (dist[to] === Infinity || dist[to] === 0) return null;
  const p = [to]; while (prev[p[0]] >= 0) p.unshift(prev[p[0]]);
  return p;
}

// ---------- výkon a surovina ----------
export function cap6(s: State) {
  let c = T6.cap0 * Math.pow(T6.swarm, n(s, "swarm6"));
  if (did(s, "cena")) c *= 1.2;
  return Math.min(T6.capMax, c);
}
export const loopMax = (s: State) => 2 + 2 * s.stage;
export const loopMult = (s: State) => Math.pow(T6.loop, Math.min(web(s).loops, loopMax(s)));
/** Světlo jedné kupy (násobek výkonu na startu kapitoly, před zachycením). */
export function lumOf(s: State, d: WNode) {
  if (d.edge) return 0;
  let w = T6.w[Math.min(4, d.st)] * Math.pow(d.b / 150, 0.8);
  if (d.i === GA) w *= T6.ga;
  if (d.i >= 36) w *= T6.small;
  if (has(s, "lens6") && d.b < 140) w *= 1.6;           // gravitační čočky: slabé kupy
  if (d.st >= 3) w *= 1 + 0.4 * n(s, "flow6");          // zesílení toku: kupy u Velkého atraktoru
  if (has(s, "flow6r") && d.st >= 2) w *= 1.25;
  return w;
}
export function power6(s: State) {
  const P0 = s.prog.P6 || s.base;
  let sum = 0; for (const d of NODES) if (nodeOn(s, d.i)) sum += lumOf(s, d);
  let m = (cap6(s) / T6.cap0) * loopMult(s) * Math.pow(T6.win, web(s).win);
  if (did(s, "shap")) m *= 1.5;
  if (did(s, "wall")) m *= 1.3;
  m *= Math.pow(T6.ring, s.prog.rg6 || 0);
  m *= Math.pow(1.5, (s.prog.endA ? 1 : 0) + (s.prog.endB ? 1 : 0));   // paměť viděných konců
  return P0 * (1 + sum * m) * flowK6(s);
}
export function gasRate(s: State) {
  let L = 0; for (const e of EDGES) if (edgeOn(s, e.i)) L += e.len * e.th;
  let r = (L + 60) * flowK6(s) * T6.gas * Math.pow(1.25, n(s, "gas6"));
  if (has(s, "whim6")) r *= 2;
  if (did(s, "void6")) r *= 1.5;
  if (did(s, "mag6")) r *= 1.5;
  return r;
}
/** Běhové hodnoty (neukládané). */
export const RT6 = { weaveT: 5, loopT: 8, saveT: 0, botT: 0 };

const B = (o: Omit<BDef, "ch">): BDef => ({ ch: 6, ...o });
export const BUILD6: BDef[] = [
  // 1. úroveň – hráč kreslí trasy výprav
  B({ id: "gas6", tier: 1, kind: "mult", cur: "fil", c0: 3e11, g: 1.75, req: () => true }),
  B({ id: "swarm6", tier: 1, kind: "mult", cur: "fil", c0: 6e11, g: 1.7, maxAt: (s) => (cap6(s) >= T6.capMax ? n(s, "swarm6") : 4 + 4 * s.stage), req: (s) => linked(s) >= 3 && n(s, "gas6") >= 1 }),
  B({ id: "range6", tier: 1, kind: "up", cur: "fil", c0: 1.5e12, g: 3.2, max: 6, maxAt: (s) => 2 + s.stage, req: (s) => linked(s) >= 4 && n(s, "swarm6") >= 1 }),
  B({ id: "obs6", tier: 1, kind: "data", cur: "fil", c0: 2e12, g: 1.3, d: 4e15, req: (s) => n(s, "range6") >= 1 }),
  B({ id: "multi6", tier: 1, kind: "up", cur: "fil", c0: 8e12, g: 6, max: 3, maxAt: (s) => s.stage, req: (s) => s.stage >= 1 && n(s, "obs6") >= 1 }),
  // 2. úroveň – automatika: tkalci prodlužují síť sami, uzávěry smyček, záchranné výpravy, zesílení toku
  B({ id: "weave6", tier: 2, kind: "auto", cur: "fil", c0: 2e14, g: 2.4, max: 6, req: R("weave6r") }),
  B({ id: "radio6", tier: 2, kind: "data", cur: "fil", c0: 5e14, g: 1.3, d: 8e16, req: (s) => s.stage >= 2 && n(s, "weave6") >= 1 }),
  B({ id: "loop6", tier: 2, kind: "auto", cur: "fil", c0: 2e15, g: 2.6, max: 4, req: R("loops6r") }),
  B({ id: "save6", tier: 2, kind: "auto", cur: "fil", c0: 4e15, g: 3, max: 3, req: R("saves6r") }),
  B({ id: "flow6", tier: 2, kind: "up", cur: "fil", c0: 2e15, g: 2.5, max: 6, maxAt: (s) => s.stage, req: (s) => s.stage >= 3 && n(s, "loop6") >= 1 }),
];
const Rr = (o: Omit<RDef, "ch">): RDef => ({ ch: 6, ...o });
export const RESEARCH6: RDef[] = [
  Rr({ id: "red6", cost: 2e18, req: (s) => s.stage >= 1 || linked(s) >= 5 }),           // rudý posuv: okna ustupujících kup
  Rr({ id: "whim6", cost: 1.2e19, req: (s) => linked(s) >= 6 }),                         // Vlákna ×2
  Rr({ id: "weave6r", cost: 4e19, req: ST(2), lvl2: true }),                             // tkalci sítě
  Rr({ id: "lens6", cost: 8e19, req: ST(2) }),                                           // slabé kupy ×1,6
  Rr({ id: "flow6r", cost: 2e20, req: (s) => s.stage >= 2 && n(s, "weave6") >= 1 }),    // tok: po proudu rychleji, kupy po proudu ×1,25
  Rr({ id: "bao6", cost: 4e20, req: ST(3) }),                                            // dosah ×1,5
  Rr({ id: "loops6r", cost: 1.5e20, req: (s) => s.stage >= 2 && (web(s).loops >= 1 || n(s, "weave6") >= 2) }),      // uzávěry smyček
  Rr({ id: "saves6r", cost: 2.5e20, req: (s) => s.stage >= 2 && has(s, "red6") }),       // záchranné výpravy
  Rr({ id: "zone6", cost: 3e20, req: (s) => did(s, "zone") }),                         // Velký atraktor
  Rr({ id: "cmb6", cost: 3e21, req: (s) => s.stage >= 6 && did(s, "dip"), final: true }),
];
const at = (i: number, dx: number, dy: number): [number, number] => [NODES[i].x + dx, NODES[i].y + dy];
const M = (o: Omit<MDef, "ch" | "view">): MDef => ({ ch: 6, view: "laniakea", ...o });
export const MISSIONS6: MDef[] = [
  M({ id: "m87", cost: 1.2e40, dur: 90, at: at(1, 40, 46), req: (s) => s.chT > 80 }),                    // data ×2
  M({ id: "void6", cost: 5e40, dur: 110, at: [300, 640], req: ST(1) }),                                 // Vlákna ×1,5
  M({ id: "fnx6", cost: 1.2e41, dur: 120, at: at(10, 50, -40), req: (s) => s.stage >= 1 && s.stT > 150 }), // data ×2
  M({ id: "cena", cost: 4e41, dur: 130, at: [860, 600], req: ST(2) }),                                  // zachycené světlo ×1,2
  M({ id: "mag6", cost: 1.2e42, dur: 140, at: [560, 470], req: (s) => s.stage >= 2 && s.stT > 150 }),     // Vlákna ×1,5
  M({ id: "zone", cost: 2e42, dur: 150, at: [1020, 300], req: ST(3) }),                                 // odemkne výzkum Zóna zastínění
  M({ id: "shap", cost: 1e43, dur: 160, at: [1520, 470], req: ST(4) }),                                 // výkon ×1,5
  M({ id: "wall", cost: 8e43, dur: 150, at: [760, 930], req: (s) => s.stage >= 5 && s.stT > 60 }),     // výkon ×1,3
  M({ id: "dip", cost: 5e43, dur: 160, at: [800, 130], req: ST(5) }),                                 // data ×2, rozjede finále
];
const J = (id: string, when: (s: State) => boolean, kind?: "fact"): JDef => ({ id, ch: 6, when, kind });
export const JOURNAL6: JDef[] = [
  J("l_start", () => true),
  J("l_first", (s) => (s.prog.ex6 || 0) >= 1),
  J("l_virgo", (s) => nodeOn(s, 1)),
  J("f_lan", (s) => s.chT > 120, "fact"),
  J("l_m87", (s) => did(s, "m87")),
  J("l_three", (s) => linked(s) >= 4),
  J("l_st1", (s) => s.stage >= 1),
  J("l_loop", (s) => web(s).loops >= 1),
  J("l_void", (s) => did(s, "void6")),
  J("f_whim", (s) => s.stage >= 1 && s.stT > 200, "fact"),
  J("l_win", (s) => web(s).win >= 1),
  J("l_fnx", (s) => did(s, "fnx6")),
  J("l_st2", (s) => s.stage >= 2),
  J("l_weave", (s) => n(s, "weave6") >= 1),
  J("l_cena", (s) => did(s, "cena")),
  J("l_ten", (s) => linked(s) >= 12),
  J("l_mag", (s) => did(s, "mag6")),
  J("l_st3", (s) => s.stage >= 3),
  J("f_ga", (s) => s.stage >= 3 && s.stT > 180, "fact"),
  J("l_save", (s) => n(s, "save6") >= 1),
  J("l_zone", (s) => did(s, "zone")),
  J("l_ga", (s) => nodeOn(s, GA)),
  J("l_st4", (s) => s.stage >= 4),
  J("l_shap", (s) => did(s, "shap")),
  J("l_twenty", (s) => linked(s) >= 24),
  J("l_st5", (s) => s.stage >= 5),
  J("f_cmb", (s) => s.stage >= 5 && s.stT > 120, "fact"),
  J("l_dip", (s) => did(s, "dip")),
  J("l_wall", (s) => did(s, "wall")),
  J("l_st6", (s) => s.stage >= 6),
  J("l_fg", (s) => (s.prog.f6 || 0) >= 2),
  J("l_ring", (s) => (s.prog.rg6 || 0) >= 1),
  J("f_ccc", (s) => (s.prog.rg6 || 0) >= 3, "fact"),
  J("l_last", (s) => (s.prog.rg6 || 0) >= 7),
];

/** Automatika: tkalci, uzávěry smyček, záchranné výpravy, okna ustupujících kup, lety výprav. */
function autos(s: State, dt: number) {
  const w = web(s);
  // výpravy letí; v cíli připojí kupy a vlákna na trase
  for (const x of w.ex) x.t += dt;
  const arrived = w.ex.filter((x) => x.t >= x.d);
  if (arrived.length) { w.ex = w.ex.filter((x) => x.t < x.d); for (const x of arrived) connect(s, x.p, !!x.a); }
  // okno ustupující kupy (po výzkumu Rudý posuv)
  if (has(s, "red6")) {
    if (w.wo) { w.wo.t -= dt; if (w.wo.t <= 0) { emit("winclose6", String(w.wo.i)); w.wo = null; } }
    else if (w.win < EDGE.length && (w.wt -= dt) <= 0) {
      const free = EDGE.filter((i) => !nodeOn(s, i) && NODES[i].adj.some((ei) => nodeOn(s, other(EDGES[ei], i))));
      w.wt = T6.winEvery[0] + rnd() * (T6.winEvery[1] - T6.winEvery[0]);
      if (free.length) { w.wo = { i: free[Math.floor(rnd() * free.length)], t: T6.winOpen }; RT6.saveT = 9 / Math.max(1, n(s, "save6")); emit("winopen6", String(w.wo.i)); }
    }
  }
  const on = (id: string) => s.auto[id] !== false;
  // záchranné výpravy: po chvíli samy doletí do okna
  if (n(s, "save6") && on("save6") && w.wo && (RT6.saveT -= dt) <= 0) {
    RT6.saveT = 99;
    const p = bestPath(s, w.wo.i);
    if (p && !w.ex.some((x) => x.p[x.p.length - 1] === w.wo!.i)) launch(s, p, true);
  }
  // tkalci: posílají výpravy ke kupě s nejlepším poměrem světla a ceny, vždy si nechají rezervu
  if (n(s, "weave6") && on("weave6") && (RT6.weaveT -= dt) <= 0) {
    RT6.weaveT = T6.weaveT / n(s, "weave6");
    const p = bestTarget(s);
    if (p && s.res.fil >= routeCost(s, p) * 2 && flying(s, true) < 2 + n(s, "weave6")) launch(s, p, true);
  }
  // uzávěry smyček: připojí nejlevnější volné vlákno mezi dvěma připojenými kupami
  if (n(s, "loop6") && on("loop6") && (RT6.loopT -= dt) <= 0) {
    RT6.loopT = T6.loopT / n(s, "loop6");
    const p = bestLoop(s);
    if (p && s.res.fil >= routeCost(s, p) * 2) launch(s, p, true);
  }
}
/** Kam se vyplatí letět: nejvíc světla za cenu (v dosahu). */
export function bestTarget(s: State): number[] | null {
  let best: number[] | null = null, bv = 0;
  const busy = new Set(web(s).ex.map((x) => x.p[x.p.length - 1]));
  for (const d of NODES) {
    if (d.edge || nodeOn(s, d.i) || !visible(s, d) || busy.has(d.i)) continue;
    const p = bestPath(s, d.i); if (!p || pathLen(p) > rangeOf(s)) continue;
    let v = 0; for (const i of p) if (!nodeOn(s, i)) v += lumOf(s, NODES[i]);
    v /= routeCost(s, p);
    if (v > bv) { bv = v; best = p; }
  }
  return best;
}
export function bestLoop(s: State): number[] | null {
  let best: number[] | null = null, bl = Infinity;
  const busy = new Set(web(s).ex.map((x) => edgeOf(x.p[0], x.p[1])?.i));
  for (const e of EDGES) if (!edgeOn(s, e.i) && nodeOn(s, e.a) && nodeOn(s, e.b) && !busy.has(e.i) && e.len < bl && e.len <= rangeOf(s)) { bl = e.len; best = [e.a, e.b]; }
  return best;
}

export const CH6: ChapterDef = {
  id: 6, cur: "fil", view: "laniakea", map: "laniakea", lvl2: 2, price: T6.price,
  goals: (s) => T6.goals.map((g) => g * (s.prog.P6 || s.base)),
  build: BUILD6, research: RESEARCH6, missions: MISSIONS6, journal: JOURNAL6,
  power: power6,
  passive: gasRate,
  dataMult: (s) => (did(s, "m87") ? 2 : 1) * (did(s, "fnx6") ? 2 : 1) * (did(s, "dip") ? 2 : 1),
  autos,
  onStart(s) {
    s.prog.P6 = s.base;
    s.res.fil = 2e11;
    s.res.data = Math.min(s.res.data, 3e18);
    s.res.energy = Math.min(s.res.energy, s.base * T6.energyCapS);
    web(s);
  },
  effect(s, id) {
    const lv = n(s, id);
    if (id === "gas6") return `Vlákna ${num(gasRate(s))} M☉/s → ${num(gasRate(s) * 1.25)} M☉/s`;
    if (id === "swarm6") return `Zachycené světlo ${pct(cap6(s))} → ${pct(Math.min(T6.capMax, cap6(s) * T6.swarm))}`;
    if (id === "range6") return `Dosah výpravy ${lyR(rangeOf(s))} → ${lyR(rangeOf(s) + T6.rangeLv * (has(s, "bao6") ? 1.5 : 1))}`;
    if (id === "multi6") return `Výprav naráz ${slots(s)} → ${slots(s) + 1}`;
    if (id === "weave6") return !lv ? "Tkalci začnou sami prodlužovat síť" : `Výprava tkalců každých ${Math.round(T6.weaveT / lv)} s → ${Math.round(T6.weaveT / (lv + 1))} s`;
    if (id === "loop6") return !lv ? "Smyčky se začnou uzavírat samy" : `Uzávěr každých ${Math.round(T6.loopT / lv)} s → ${Math.round(T6.loopT / (lv + 1))} s`;
    if (id === "save6") return !lv ? "Záchranné výpravy samy doletí do okna" : `Vyrazí za ${Math.round(9 / lv)} s od otevření → ${Math.round(9 / (lv + 1))} s`;
    if (id === "flow6") return `Kupy u Velkého atraktoru svítí ${x10(1 + 0.4 * lv)} → ${x10(1 + 0.4 * (lv + 1))}`;
    return undefined;
  },
  botValue(s, id) {
    if (id === "gas6") return 0.35;
    if (id === "swarm6") return 0.3;
    if (id === "range6") return 0.5;
    if (id === "multi6") return 0.6;
    if (id === "weave6") return 0.6;
    if (id === "loop6" || id === "save6") return 0.5;
    if (id === "flow6") return 0.4;
    return undefined;
  },
  simStart(s) {
    s.base = 5e37; s.res.data = 3e18; s.res.energy = 5e37 * 300;
  },
};
const x10 = (v: number) => (Math.round(v * 10) / 10).toString().replace(".", ",") + "×";
/** Délka trasy v milionech světelných let (scéna: 1 px ≈ 0,36 mil. ly – Laniakea ~520 mil. ly napříč). */
export const LY_PX = 0.36;
export const lyR = (px: number) => `${Math.round(px * LY_PX)} mil. ly`;
