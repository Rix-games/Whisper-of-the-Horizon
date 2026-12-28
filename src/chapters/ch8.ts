// ================= KAPITOLA 8 – ROZSVÍCENÍ VESMÍRU (2. úsek závěru, reionizace) =================
// Vše, co se ladí v Kap. 8, je v tomto souboru. Simulace jen této kapitoly: CH=8 npm run -s sim
// Každé stadium = nová epocha s vlastním plátnem mlhy. Hráč na zažehnuté galaxii drží tlak a pustí ho v zeleném pásmu:
// supernovy prorazí komín a bublina skočí. Okraj bubliny zažehne další galaxii (kaskáda). Když se dvě sítě bublin
// spojí, ionizující pozadí stoupne a poskočí celá nová síť naráz – čím větší sítě hráč spojí, tím větší skok.
// Hotová epocha dál svítí a vydělává. Konec = výzkum Typ IV → konec podle volby v Rozhodnutí.
import type { State } from "../core/state";
import type { ChapterDef, BDef, RDef, MDef, JDef } from "../core/types";
import { R, ST } from "../core/types";
import { n, has, did, gain, emit } from "../core/bus";

export const T8 = {
  goals: [2.3, 8.5, 25, 66, 170, 480],     // cíle stadií × výkon na startu
  w: [2, 5, 7, 8, 10, 14],               // výkon za plně průhlednou epochu (× P0, podíl²)
  over: 1.5,                             // překryv bublin (Lyman-alfa světlo) přidává
  grow: 1, rMax: 105, rLv: 5, qMax: 170, // růst bubliny sám od sebe (px/s), největší bublina / kvasar
  clus: 0.25,                            // síť S spojených bublin roste ×(1 + clus·log₂S)
  dens: 0.45, dens2: 0.65,               // hustá vlákna mlhy brzdí růst (0..1), v epoše 2 víc
  pump0: 60, pumpLv: 30, regen0: 9, regenLv: 2.5,
  cost: 20, cIgn: 12,                    // cena komína a ručního zažehnutí ze zásobníku
  charge: 1.5, z0: 0.78, z1: 0.96, pMax: 1.3, // tlak: s do plna, zelené pásmo, samovolné puštění
  jump0: 12, jump: 30, comboStep: 0.1, comboMax: 5,
  mJump: 5, mJumpMax: 34,                // skok sítě při sloučení: mJump·√(menší síť) px
  hot: 1.4, hotP: 0.45,                  // čerstvě zažehnutá galaxie: s, počáteční tlak
  jet: 420, jetV: 320,
  photon: 14, epK: 2.6,                   // Fotony/s za průhlednou epochu × epK^epocha
  burst: 2,                              // Fotony za zažehnutí / sloučení (× epK^epocha)
  wake: 45,                              // s mezi probuzením kvasarů
  energyCapS: 300,
  price: { k: 1, g: 0 },
};

// ---------- scéna: šest epoch, každá má vlastní mlhu, vlákna a galaxie ----------
export const W8 = 1600, H8 = 1000, RES8 = 16, GW = W8 / RES8, GH = H8 / RES8;
function rng(seed: number) { let t = seed >>> 0; return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
export interface G8 { i: number; x: number; y: number; q: boolean; }
export interface Epoch { gal: G8[]; quas: number[]; dens: (x: number, y: number) => number; clouds: { x: number; y: number; r: number }[]; }
const COUNT = [40, 46, 50, 54, 56, 60];
export const EP: Epoch[] = COUNT.map((cnt, e) => {
  const g = rng(8800 + e * 17), K = [[0.006 + g() * 0.004, g() * 6], [0.008 + g() * 0.006, g() * 6], [0.004 + g() * 0.004, g() * 6]];
  const dens = (x: number, y: number) => { const v = Math.sin(x * K[0][0] + y * 0.004 + K[0][1]) + Math.sin(y * K[1][0] - x * 0.003 + K[1][1]) + Math.sin((x + y) * K[2][0] + K[2][1]); return Math.max(0, Math.min(1, 0.5 + v / 4)); };
  const gal: G8[] = [];
  let sep = 118;
  for (let k = 0; k < 20000 && gal.length < cnt; k++) {
    const x = 50 + g() * (W8 - 100), y = 50 + g() * (H8 - 100);
    if (k % 400 === 399) sep *= 0.94;
    if (g() < 0.25 + dens(x, y) && gal.every((h) => Math.hypot(h.x - x, h.y - y) > sep)) gal.push({ i: gal.length, x, y, q: false });
  }
  const quas: number[] = [];
  if (e >= 3) for (let b = 0; b < 4; b++) { const c = gal.filter((h) => !h.q && Math.abs(h.x - (b + 0.5) * W8 / 4) < 150 && Math.abs(h.y - H8 / 2) < 330); if (c.length) { const h = c[Math.floor(g() * c.length)]; h.q = true; quas.push(h.i); } }
  const clouds: Epoch["clouds"] = [];
  if (e === 4) for (let b = 0; b < 4; b++) clouds.push({ x: 260 + b * 360, y: 280 + g() * 440, r: 130 + g() * 40 });
  return { gal, quas, dens, clouds };
});

// ---------- stav ----------
export const bit = (str: string, i: number) => str.charCodeAt(i) === 49;
function setBit(str: string, i: number, len: number) { const a = str.padEnd(len, "0").split(""); a[i] = "1"; return a.join(""); }
/** Běhové hodnoty: mřížka průhlednosti, kanály výtrysků, sítě bublin, tlak pod kurzorem. */
export const RT8 = {
  cl: new Uint8Array(GW * GH), over: 0, gt: 0, casc: 0, cascT: 0, best: 0, jets: [] as { x: number; y: number; r: number }[], jetKey: "",
  wakeT: 25, autoT: 0, pumpT: 0, botT: 0, botP: 0.87, aim: -1, hold: -1, p: 0, combo: 0,
  net: [] as number[], size: [] as number[], hot: {} as Record<number, number>, add: [] as number[],
};
function clearRun() { Object.assign(RT8, { over: 0, gt: 0, casc: 0, cascT: 0, jets: [], jetKey: "", wakeT: 25, hold: -1, aim: -1, p: 0, net: [], size: [], hot: {}, add: [] }); RT8.cl.fill(0); }
export const resetRun = clearRun;
export const epOf = (s: State) => Math.min(5, s.stage);
export function dawn(s: State) {
  const d = s.dawn, e = epOf(s), N = EP[e].gal.length;
  if (d.e !== e || !d.r || d.r.length !== N) {
    const was = d.e;
    for (let k = 0; k < e; k++) d.fr[k] = Math.max(d.fr[k] || 0, 0.8);   // starší uložená hra: minulé epochy už jsou hotové
    d.e = e; d.r = EP[e].gal.map(() => 0); d.on = ""; d.q = ""; d.j = {}; d.pump = pumpMax(s); s.prog.fr8 = Math.round((d.fr[e] || 0) * 1000);
    clearRun();
    if (was >= 0 && was < e) emit("epoch8", String(e));
  }
  return d;
}
export const gals = (s: State) => EP[epOf(s)].gal;
export const isOn = (s: State, i: number) => bit(dawn(s).on, i);
export const awake = (s: State, i: number) => bit(dawn(s).q, i);

export const pumpMax = (s: State) => T8.pump0 + T8.pumpLv * n(s, "tank8");
export const regen = (s: State) => T8.regen0 + T8.regenLv * n(s, "tank8");
const growK = (s: State) => T8.grow * Math.pow(1.15, n(s, "pop8")) * (has(s, "wind8") ? 1.3 : 1);
const jumpK = (s: State) => 1 + 0.08 * n(s, "pop8") + (has(s, "wind8") ? 0.3 : 0);
export const reachK = (s: State) => 1 + 0.06 * n(s, "wind8b") + (has(s, "wind8") ? 0.1 : 0);
const rMax = (s: State, g: G8) => (g.q && awake(s, g.i) ? T8.qMax : T8.rMax) + T8.rLv * n(s, "pop8");
/** Rychlost tlaku: v epoše prvních hvězd rychlejší, ale skok je menší. */
export const chargeK = (s: State) => (epOf(s) === 1 ? 2 : 1);
const epP = (e: number) => Math.pow(T8.epK, e);
/** Jak těžko se mlhou roste (1 = volno). Hustý oblak brzdí na polovinu, dokud ho neprorazí výtrysk. */
export function ease(s: State, x: number, y: number) {
  const e = epOf(s), E = EP[e];
  let k = 1 - (e === 2 ? T8.dens2 : T8.dens) * E.dens(x, y);
  for (const c of E.clouds) if (Math.hypot(c.x - x, c.y - y) < c.r && !pierced(s, c)) k *= 0.5;
  return k;
}
export function pierced(s: State, c: { x: number; y: number; r: number }) { return RT8.jets.some((j) => Math.hypot(j.x - c.x, j.y - c.y) < c.r * 0.8); }

export function ignite(s: State, i: number, casc: boolean) {
  const d = dawn(s), N = gals(s).length; if (bit(d.on, i)) return;
  d.on = setBit(d.on, i, N); d.r[i] = 10;
  if (casc) { RT8.casc = RT8.cascT > 0 ? RT8.casc + 1 : 1; RT8.cascT = 1.5; RT8.best = Math.max(RT8.best, RT8.casc); RT8.hot[i] = T8.hot; }
  gain(s, "phot", T8.burst * epP(epOf(s)) * photMult(s) * (casc ? 1 + Math.min(RT8.casc, 20) * 0.15 : 1));
  s.prog.ig8 = (s.prog.ig8 || 0) + 1;
  emit("ign8", String(i), casc ? RT8.casc : 0);
}
/** Ruční zažehnutí stojí trochu záření; první galaxie epochy je zadarmo. */
export function igniteHand(s: State, i: number) {
  const d = dawn(s); if (bit(d.on, i)) return false;
  const c = d.on.includes("1") ? T8.cIgn : 0;
  if (d.pump < c) { emit("dry8", String(i)); return false; }
  d.pump -= c; ignite(s, i, false); return true;
}
/** Výtrysk kvasaru: úhel osy (oba směry). */
export function fireJet(s: State, i: number, a: number) { const d = dawn(s); if (d.j[i] !== undefined || !bit(d.on, i)) return; d.j[i] = [a, 0]; s.prog.jet8 = (s.prog.jet8 || 0) + 1; emit("jet8", String(i)); }

// ---------- komíny ----------
export function press(s: State, i: number) {
  if (dawn(s).pump < T8.cost) { emit("dry8", String(i)); return; }
  RT8.hold = i; RT8.p = RT8.hot[i] > 0 ? T8.hotP : 0;
}
/** Kvalita puštění: 1 v zeleném pásmu, dřív roste s tlakem, po pásmu 0,6. */
export const quality = (p: number) => (p >= T8.z0 && p <= T8.z1 ? 1 : p < T8.z0 ? 0.7 * p : 0.6);
export const jumpOf = (s: State, i: number, q: number) => { const g = gals(s)[i]; return (T8.jump0 + T8.jump * q) * jumpK(s) * (1 + T8.comboStep * RT8.combo) * (epOf(s) === 1 ? 0.7 : 1) * (0.35 + 0.65 * ease(s, g.x, g.y)); };
export function chimney(s: State, i: number, q: number, hand: boolean) {
  const d = dawn(s), g = gals(s)[i], m = rMax(s, g), room = m - d.r[i], j = jumpOf(s, i, q);
  RT8.add[i] = (RT8.add[i] || 0) + Math.min(Math.max(0, room), j);
  // plná bublina: tlak unikne do mezigalaktického prostoru jako světlo (Fotony), takže puštění není nikdy zbytečné
  gain(s, "phot", T8.burst * epP(epOf(s)) * photMult(s) * q * (hand ? 1 : 0.3) * (room < j * 0.5 ? 3 : 1));
  if (hand) s.prog.ch8 = (s.prog.ch8 || 0) + 1;
}
export function release(s: State) {
  const i = RT8.hold; if (i < 0) return; RT8.hold = -1;
  if (RT8.p < 0.12) return;                                   // omylem ťuknuto – nic nestojí
  const d = dawn(s), q = quality(RT8.p), good = q === 1;
  d.pump = Math.max(0, d.pump - T8.cost);
  chimney(s, i, q, true);
  RT8.combo = good ? Math.min(T8.comboMax, RT8.combo + 1) : Math.max(0, RT8.combo - 1);
  if (good) s.prog.pc8 = (s.prog.pc8 || 0) + 1;
  emit("chim8", String(i), good ? RT8.combo : 0);
}

/** Krok epochy (volá mechanika i sim). */
export function step8(s: State, dt: number) {
  const d = dawn(s), e = epOf(s), G = gals(s), N = G.length;
  d.pump = Math.min(pumpMax(s), d.pump + dt * regen(s));
  if (RT8.cascT > 0) { RT8.cascT -= dt; if (RT8.cascT <= 0) RT8.casc = 0; }
  for (const k in RT8.hot) if ((RT8.hot[k] -= dt) <= 0) delete RT8.hot[k];
  if (RT8.hold >= 0) { RT8.p += (dt / T8.charge) * chargeK(s); if (RT8.p >= T8.pMax) release(s); }
  // kvasary se probouzejí (od 3. epochy)
  const Q = EP[e].quas;
  if (Q.length) { RT8.wakeT += dt * (1 + 0.5 * n(s, "qfield8")); if (RT8.wakeT > T8.wake) { RT8.wakeT = 0; const q = Q.find((i) => !bit(d.q, i)); if (q !== undefined) { d.q = setBit(d.q, q, N); emit("wake8", String(q)); } } }
  // hvězdotvorné vlny (automatika) zažehují v nejřidší mlze
  const au = s.auto.auto8 === false ? 0 : n(s, "auto8");
  if (au) { RT8.autoT += dt * au; if (RT8.autoT > 14) { RT8.autoT = 0; let b = -1, bv = 9; for (const g of G) if (!bit(d.on, g.i)) { const v = EP[e].dens(g.x, g.y); if (v < bv) { bv = v; b = g.i; } } if (b >= 0) ignite(s, b, false); } }
  // automatické komíny: poloviční kvalita, bez zásobníku, do nejmenší bubliny
  const ap = s.auto.pump8 === false ? 0 : n(s, "pump8");
  if (ap) { RT8.pumpT += dt * ap; if (RT8.pumpT > 9) { RT8.pumpT = 0; let b = -1, bv = 1e9; for (const g of G) if (bit(d.on, g.i) && d.r[g.i] < bv) { bv = d.r[g.i]; b = g.i; } if (b >= 0) { chimney(s, b, 0.5, false); emit("achim8", String(b)); } } }
  const gk = growK(s), rk = reachK(s);
  for (const g of G) {
    if (!bit(d.on, g.i)) continue;
    const m = rMax(s, g), S = RT8.size[g.i] || 1;
    let dr = dt * gk * (1 + T8.clus * Math.log2(S)) * ease(s, g.x, g.y) * (g.q && bit(d.q, g.i) ? 2.5 : 1);
    if (RT8.add[g.i] > 0) { const a = Math.min(RT8.add[g.i], Math.max(4, RT8.add[g.i] * 6) * dt * 1.5); RT8.add[g.i] -= a; dr += a; }   // skok proběhne rychle, ale je vidět
    if (d.r[g.i] < m) d.r[g.i] = Math.min(m, d.r[g.i] + dr);
    const reach = d.r[g.i] * rk;
    for (const h of G) if (!bit(d.on, h.i) && Math.abs(h.x - g.x) < reach && Math.hypot(h.x - g.x, h.y - g.y) < reach) ignite(s, h.i, true);
  }
  // výtrysky rostou a za sebou nechávají průhledný kanál
  let jk = "";
  for (const key in d.j) {
    const [a, l] = d.j[key]; const nl = Math.min(T8.jet, l + dt * T8.jetV); d.j[key] = [a, nl]; jk += key + ":" + Math.round(nl) + ",";
    const g = G[+key];
    for (const h of G) if (!bit(d.on, h.i)) { const dx = h.x - g.x, dy = h.y - g.y, t = dx * Math.cos(a) + dy * Math.sin(a), perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); if (Math.abs(t) < nl && perp < 46) ignite(s, h.i, true); }
  }
  if (jk !== RT8.jetKey) { RT8.jetKey = jk; RT8.jets = []; for (const key in d.j) { const [a, l] = d.j[key], g = G[+key]; for (let t = 14; t <= l; t += 14) for (const sg of [1, -1]) RT8.jets.push({ x: g.x + Math.cos(a) * t * sg, y: g.y + Math.sin(a) * t * sg, r: 24 }); } }
  // minulé epochy pomalu dojasní samy
  for (let k = 0; k < e; k++) d.fr[k] = Math.min(0.97, (d.fr[k] || 0) + dt * 0.0004 * (1 + ap));
  RT8.gt -= dt;
  if (RT8.gt <= 0) { RT8.gt = 0.2; networks(s); grid(s); }
}

/** Sítě dotýkajících se bublin; spojení dvou sítí = skok všech bublin v nové síti. */
function networks(s: State) {
  const d = dawn(s), G = gals(s), old = RT8.net, first = !old.length, net = G.map(() => -1), size = G.map(() => 0);
  for (const g0 of G) {
    if (!bit(d.on, g0.i) || net[g0.i] >= 0) continue;
    const st = [g0.i], mem: number[] = []; net[g0.i] = g0.i;
    while (st.length) { const k = st.pop()!, g = G[k]; mem.push(k); for (const h of G) if (net[h.i] < 0 && bit(d.on, h.i) && Math.hypot(h.x - g.x, h.y - g.y) < d.r[k] + d.r[h.i]) { net[h.i] = g0.i; st.push(h.i); } }
    for (const k of mem) size[k] = mem.length;
    if (first) continue;
    const parts: Record<number, number> = {}; for (const k of mem) if ((old[k] ?? -1) >= 0) parts[old[k]] = (parts[old[k]] || 0) + 1;
    const p = Object.values(parts).sort((a, b) => b - a);
    if (p.length < 2) continue;
    const small = p.slice(1).reduce((a, b) => a + b, 0);
    gain(s, "phot", T8.burst * epP(epOf(s)) * photMult(s) * small * Math.sqrt(mem.length));
    const jump = Math.min(T8.mJumpMax, T8.mJump * Math.sqrt(small));
    for (const k of mem) RT8.add[k] = Math.min(60, (RT8.add[k] || 0) + jump);
    s.prog.mg8 = Math.max(s.prog.mg8 || 0, small);
    emit("merge8", String(g0.i), { small, big: p[0], mem });
  }
  RT8.net = net; RT8.size = size;
}
function grid(s: State) {
  const d = dawn(s), e = epOf(s); let nn = 0, ov = 0;
  const bubbles = gals(s).filter((g) => bit(d.on, g.i)).map((g) => [g.x, g.y, d.r[g.i]]).concat(RT8.jets.map((j) => [j.x, j.y, j.r]));
  RT8.cl.fill(0);
  for (const [bx, by, br] of bubbles) {
    const i0 = Math.max(0, Math.floor((bx - br) / RES8)), i1 = Math.min(GW - 1, Math.floor((bx + br) / RES8)), j0 = Math.max(0, Math.floor((by - br) / RES8)), j1 = Math.min(GH - 1, Math.floor((by + br) / RES8));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = i * RES8 + RES8 / 2, y = j * RES8 + RES8 / 2; if ((x - bx) ** 2 + (y - by) ** 2 < br * br && RT8.cl[j * GW + i] < 2) RT8.cl[j * GW + i]++; }
  }
  for (let k = 0; k < RT8.cl.length; k++) { if (RT8.cl[k]) nn++; if (RT8.cl[k] > 1) ov++; }
  RT8.over = ov / RT8.cl.length;
  d.fr[e] = Math.max(d.fr[e] || 0, nn / RT8.cl.length);
  s.prog.fr8 = Math.round(d.fr[e] * 1000);
  // perkolace v poslední epoše: průhledná cesta od levého okraje k pravému
  if (e === 5 && !s.prog.perc8) {
    const seen = new Uint8Array(GW * GH), st: number[] = [];
    for (let j = 0; j < GH; j++) if (RT8.cl[j * GW]) { seen[j * GW] = 1; st.push(j * GW); }
    while (st.length) { const k = st.pop()!, i = k % GW, j = (k - i) / GW; if (i === GW - 1) { s.prog.perc8 = 1; emit("perc8"); break; } for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= GW || b >= GH) continue; const kk = b * GW + a; if (!seen[kk] && RT8.cl[kk]) { seen[kk] = 1; st.push(kk); } } }
  }
}

/** Rudý posuv epochy (hlouběji do minulosti = víc), klesá s průhledností. */
export const zOf = (s: State) => { const Z = [22, 16, 12.5, 9.5, 7.5, 6.2, 5.6], e = epOf(s); return Z[e] + (Z[e + 1] - Z[e]) * Math.min(1, (s.dawn.fr[e] || 0)); };
// ---------- výkon ----------
export function power8(s: State) {
  const P0 = s.prog.P8 || s.base; let sum = 0;
  for (let k = 0; k < 6; k++) sum += T8.w[k] * (s.dawn.fr[k] || 0) ** 2;
  let m = Math.pow(1.2, n(s, "lya8")) * (1 + T8.over * Math.min(0.3, RT8.over));
  if (s.prog.perc8) m *= 1.5;
  if (did(s, "qso8")) m *= 1.3;
  if (did(s, "hudf8")) m *= 1.3;
  if (has(s, "cmb8")) m *= 1.25;
  m *= Math.pow(1.5, (s.prog.endA ? 1 : 0) + (s.prog.endB ? 1 : 0));
  return P0 * (1 + sum * m);
}
export const photMult = (s: State) => (has(s, "lyf8") ? 2 : 1) * (did(s, "jades8") ? 1.5 : 1) * Math.pow(1.3, n(s, "lyb8"));
export const photRate = (s: State) => { let f = 0; for (let k = 0; k < 6; k++) f += (s.dawn.fr[k] || 0) * epP(k); return T8.photon * f * photMult(s); };

const B = (o: Omit<BDef, "ch">): BDef => ({ ch: 8, ...o });
export const BUILD8: BDef[] = [
  B({ id: "pop8", tier: 1, kind: "mult", cur: "phot", c0: 30, g: 1.75, req: () => true }),
  B({ id: "tank8", tier: 1, kind: "up", cur: "phot", c0: 80, g: 2.6, max: 8, req: (s) => (s.prog.ig8 || 0) >= 4 }),
  B({ id: "lab8", tier: 1, kind: "data", cur: "phot", c0: 200, g: 1.3, d: 6e19, req: (s) => n(s, "tank8") >= 1 }),
  B({ id: "wind8b", tier: 1, kind: "up", cur: "phot", c0: 600, g: 3.5, max: 5, maxAt: (s) => 1 + s.stage, req: (s) => (s.prog.ig8 || 0) >= 12 }),
  B({ id: "lya8", tier: 1, kind: "mult", cur: "phot", c0: 1500, g: 3, req: (s) => s.stage >= 1 }),
  B({ id: "auto8", tier: 2, kind: "auto", cur: "phot", c0: 5e3, g: 3, max: 5, req: R("auto8r") }),
  B({ id: "pump8", tier: 2, kind: "auto", cur: "phot", c0: 1.2e4, g: 3, max: 5, req: (s) => n(s, "auto8") >= 1 }),
  B({ id: "qfield8", tier: 2, kind: "up", cur: "phot", c0: 4e4, g: 3, max: 4, req: (s) => s.stage >= 3 && n(s, "auto8") >= 1 }),
  B({ id: "lyb8", tier: 2, kind: "up", cur: "phot", c0: 8e4, g: 3.4, max: 5, req: (s) => s.stage >= 3 && n(s, "pump8") >= 1 }),
  B({ id: "h21", tier: 2, kind: "data", cur: "phot", c0: 5e4, g: 1.3, d: 6e20, req: (s) => s.stage >= 3 }),
];
const Rr = (o: Omit<RDef, "ch">): RDef => ({ ch: 8, ...o });
export const RESEARCH8: RDef[] = [
  Rr({ id: "lyf8", cost: 2e22, req: (s) => (s.prog.ig8 || 0) >= 8 }),            // Fotony ×2
  Rr({ id: "wind8", cost: 8e22, req: (s) => (s.prog.jet8 || 0) >= 1 }),          // růst ×1,3, dosah kaskády +20 %
  Rr({ id: "auto8r", cost: 2e23, req: ST(2), lvl2: true }),                       // hvězdotvorné vlny
  Rr({ id: "cmb8", cost: 6e23, req: ST(3) }),                                     // výkon ×1,25
  Rr({ id: "type4", cost: 2.2e24, req: (s) => s.stage >= 6, final: true }),        // konec úseku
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
    s.dawn = { r: [], on: "", q: "", j: {}, pump: T8.pump0, e: -1, fr: [] }; delete s.prog.perc8;
    dawn(s);
  },
  effect(s, id) {
    const lv = n(s, id);
    if (id === "pop8") return `Skok komína ${x10(1 + 0.08 * lv)} → ${x10(1 + 0.08 * (lv + 1))}, větší bubliny`;
    if (id === "tank8") return `Zásobník záření ${pumpMax(s)} → ${pumpMax(s) + T8.pumpLv}`;
    if (id === "wind8b") return `Dosah kaskády ${x10(reachK(s))} → ${x10(reachK(s) + 0.06)}`;
    if (id === "lya8") return `Světlo průhledného vesmíru ${x10(Math.pow(1.2, lv))} → ${x10(Math.pow(1.2, lv + 1))}`;
    if (id === "auto8") return !lv ? "Galaxie se začnou zažehovat samy" : `Nová galaxie každých ${sec(14 / lv)} → ${sec(14 / (lv + 1))} s`;
    if (id === "pump8") return !lv ? "Komíny se začnou otevírat samy" : `Komín každých ${sec(9 / lv)} → ${sec(9 / (lv + 1))} s`;
    if (id === "qfield8") return `Kvasary se probouzejí ${x10(1 + 0.5 * lv)} → ${x10(1 + 0.5 * (lv + 1))} rychleji`;
    if (id === "lyb8") return `Fotony ${x10(Math.pow(1.3, lv))} → ${x10(Math.pow(1.3, lv + 1))}`;
    return undefined;
  },
  botValue(s, id) { if (["pop8", "tank8", "wind8b", "lya8", "pump8", "qfield8", "lyb8"].includes(id)) return 0.5; return undefined; },
  simStart(s) { s.base = 2.1e44; s.prog.endA = 1; s.res.data = 2e22; s.res.energy = 2.1e44 * 300; },
};
const sec = (v: number) => (Math.round(v * 10) / 10).toString().replace(".", ",");
const x10 = (v: number) => (Math.round(v * 100) / 100).toString().replace(".", ",") + "×";
