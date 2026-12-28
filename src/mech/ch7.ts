// Kapitola 7 – Kosmická pavučina: přehlídka rudého posuvu. Výseč z Vesperu (dole uprostřed) odkrývá galaxie,
// z teček vystupují stěny a prázdnoty pěny. Odkrytá stěna se rozsvítí (světlo = výkon), rychle za sebou = řetěz.
import { Mech, Input, View, ftxt, sparks, MONO, SANS } from "./fx";
import { on } from "../core/bus";
import { GALS, WALLS, LIVE, VOIDS, OX, OY, FR, A0, A1, SHAP, SLOAN, BOOTV, RARE, WC7 as WC, BAO } from "../core/foam7";
import { RT7, survey, clampA, halfW, reach, wallOn, voidOn, galOn, lyOf, syncSeen, T7, aperture, plateCap, plateTop, plateMult, readout, depthOf, deepNeed, ringTargets, foam } from "../chapters/ch7";
import { tx } from "../i18n";
import { num } from "../core/format";
import type { State } from "../core/state";

const X7 = () => tx(7) as any;
/** Stěna jako lomená čára: galaxie seřazené podél hlavní osy stěny (kreslí se po rozsvícení). */
const WPATH: [number, number][][] = WALLS.map((w) => {
  if (!w.g.length) return [];
  const pts = w.g.map((i) => [GALS[i].x, GALS[i].y] as [number, number]);
  const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  let sxx = 0, sxy = 0, syy = 0; for (const [x, y] of pts) { sxx += (x - mx) ** 2; sxy += (x - mx) * (y - my); syy += (y - my) ** 2; }
  const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy), ux = Math.cos(ang), uy = Math.sin(ang);
  pts.sort((p, q) => (p[0] - mx) * ux + (p[1] - my) * uy - ((q[0] - mx) * ux + (q[1] - my) * uy));
  // vyhladit: průměr po pěti, ať čára sleduje stěnu a neskáče mezi galaxiemi
  const out: [number, number][] = [];
  for (let k = 0; k < pts.length; k += 2) { let x = 0, y = 0, c = 0; for (let j = Math.max(0, k - 2); j <= Math.min(pts.length - 1, k + 2); j++) { x += pts[j][0]; y += pts[j][1]; c++; } out.push([x / c, y / c]); }
  return out;
});
/** Barva podle rudého posuvu: blízké modrobílé, vzdálené jantarové až rudé. */
function zcol(r: number) { const f = r / FR; return f < 0.33 ? [200, 220, 255] : f < 0.66 ? [255, 228, 180] : [255, 170, 120]; }
const glow: Record<number, number> = {};

let lastS: State | null = null;
on((e) => {
  if (!lastS) return;
  if (e.type === "wall7") {
    const i = +e.id!, [x, y] = WC[i], k = e.v || 1; glow[i] = 1;
    ftxt(x, y - 14, k > 1 ? X7().chain(k) : X7().wallLit, k > 1 ? "#ffd27a" : "#8ef0c8"); sparks(x, y, 18 + 6 * Math.min(k, 6), "#ffd9a0", 160);
  }
  if (e.type === "plate7r") { const { m, top, v } = e.v, a = lastS.foam.a, r = RT7.botR; ftxt(OX + Math.cos(a) * r, OY + Math.sin(a) * r - 26, `+${num(v)}${m >= 1.4 ? ` · ${X7().pure} ×${m.toFixed(1).replace(".", ",")}` : ""}`, m >= 2.4 ? "#ffd27a" : m >= 1.4 ? "#8ef0c8" : "#cfe0ff"); sparks(OX + Math.cos(a) * r, OY + Math.sin(a) * r, 8 + Math.min(40, top), "#ffe2b0", 170); }
  if (e.type === "deep7w") { const i = +e.id!, [x, y] = WC[i]; glow[i] = e.v.hand ? 1 : 0.5; if (e.v.hand) { ftxt(x, y - 14, X7().deepened(e.v.d), "#ffd27a"); sparks(x, y, 24, "#ffd9a0", 170); } }
  if (e.type === "link7") { const i = +e.id!, [x, y] = WC[i]; ftxt(x, y - 32, X7().link(e.v), "#8ff0ff"); sparks(x, y, 40, "#8ff0ff", 230); }
  if (e.type === "rare7") { const g = GALS[RARE[+e.id!]], r = X7().rare[+e.id!]; ftxt(g.x, g.y - 16, `${X7().rareFound}: ${r.n}`, "#ffd27a"); sparks(g.x, g.y, 40, "#ffd27a", 200); }
  if (e.type === "void7") { const v = VOIDS[+e.id!]; ftxt(v.x, v.y, X7().voidMapped, "#bcd4ff"); sparks(v.x, v.y, 30, "#bcd4ff", 140); }
});

export const pena: Mech & { tip(c: CanvasRenderingContext2D, s: State, v: View): void } = {
  reset() { RT7.ready = false; RT7.auto.length = 0; },
  update(s: State, dt: number, inp: Input) {
    lastS = s;
    if (inp.inside) { s.foam.a = clampA(Math.atan2(inp.y - OY, inp.x - OX)); RT7.botR = Math.hypot(inp.x - OX, inp.y - OY); }
    const hold = inp.down && inp.inside;
    if (!hold && RT7.plate.length) readout(s);
    survey(s, dt, s.foam.a, RT7.botR, hold);
    for (const k in glow) { glow[k] -= dt * 0.6; if (glow[k] <= 0) delete glow[k]; }
  },
  down(s: State, inp: Input) { s.foam.a = clampA(Math.atan2(inp.y - OY, inp.x - OX)); },
  up(s: State) { readout(s); },
  cursor() { return "crosshair"; },
  draw(c: CanvasRenderingContext2D, s: State, v: View, inp: Input) {
    if (!RT7.ready) syncSeen(s);
    const T = v.T;
    // pozadí: tma s jemným rudým nádechem do hloubky
    const bg = c.createRadialGradient(OX, OY, 50, OX, OY, FR * 1.15); bg.addColorStop(0, "#05070f"); bg.addColorStop(1, "#0a0608");
    c.fillStyle = bg; c.fillRect(-3000, -3000, 8000, 8000);
    // mřížka vzdáleností
    c.strokeStyle = "rgba(143,184,255,.09)"; c.lineWidth = 1 / Math.max(v.sx, 0.5);
    for (let k = 1; k <= 6; k++) { c.beginPath(); c.arc(OX, OY, FR * k / 6, A0, A1); c.stroke(); }
    for (const a of [A0, -Math.PI / 2, A1]) { c.beginPath(); c.moveTo(OX, OY); c.lineTo(OX + Math.cos(a) * FR, OY + Math.sin(a) * FR); c.stroke(); }
    const fs = 11 / Math.max(v.sx, 0.5); c.font = `${fs}px ${MONO}`; c.fillStyle = "rgba(143,184,255,.4)"; c.textAlign = "left";
    for (let k = 1; k <= 6; k++) c.fillText(lyOf(FR * k / 6), OX + Math.cos(A1) * FR * k / 6 + 6, OY + Math.sin(A1) * FR * k / 6 + 3);
    // dosah přehlídky
    const Rr = reach(s), hw = halfW(s);
    c.setLineDash([4, 6]); c.strokeStyle = "rgba(242,166,90,.25)"; c.beginPath(); c.arc(OX, OY, Rr, A0, A1); c.stroke(); c.setLineDash([]);
    // výseče automatických dalekohledů (tyrkysové) a clona spektrografu na kurzoru (oranžová)
    const wedge = (a: number, col: string) => { c.fillStyle = col; c.beginPath(); c.moveTo(OX, OY); c.arc(OX, OY, Rr, a - hw, a + hw); c.closePath(); c.fill(); };
    for (const w of RT7.auto) wedge(w.a, "rgba(142,240,200,.07)");
    if (RT7.pr > 0) { c.strokeStyle = `rgba(242,166,90,${0.5 * (1 - RT7.pr / Rr)})`; c.lineWidth = 3 / Math.max(v.sx, 0.5); c.beginPath(); c.arc(OX, OY, RT7.pr, A0, A1); c.stroke(); }
    if (!v.passive) {
      const hold = inp.down && inp.inside, ap = aperture(s, RT7.botR, hold), a = s.foam.a;
      c.fillStyle = "rgba(242,166,90,.035)"; c.beginPath(); c.moveTo(OX, OY); c.arc(OX, OY, Rr, a - ap.hw, a + ap.hw); c.closePath(); c.fill();
      c.fillStyle = hold ? "rgba(242,166,90,.30)" : "rgba(242,166,90,.16)"; c.strokeStyle = "rgba(242,166,90,.75)"; c.lineWidth = 1.2 / Math.max(v.sx, 0.5);
      c.beginPath(); c.arc(OX, OY, Math.max(4, ap.cr - ap.dw), a - ap.hw, a + ap.hw); c.arc(OX, OY, ap.cr + ap.dw, a + ap.hw, a - ap.hw, true); c.closePath(); c.fill(); c.stroke();
      const px = 1 / Math.max(v.sx, 0.5), x = OX + Math.cos(a) * ap.cr, y = OY + Math.sin(a) * ap.cr, R = 22 * px;
      if (RT7.plate.length || RT7.readT > 0) {   // zaplnění desky a čistota tahu
        c.lineWidth = 4 * px; c.strokeStyle = "rgba(10,12,24,.7)"; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke();
        c.strokeStyle = RT7.readT > 0 ? "rgba(255,255,255,.7)" : "#f2a65a"; c.beginPath(); c.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + 6.283 * (RT7.readT > 0 ? RT7.readT / T7.read : RT7.plate.length / plateCap(s))); c.stroke();
        if (RT7.plate.length) { c.font = `600 ${13 * px}px ${SANS}`; c.textAlign = "center"; c.fillStyle = plateMult() > 1.9 ? "#ffd27a" : "#8ef0c8"; c.fillText(`×${plateMult().toFixed(1).replace(".", ",")}`, x, y - R - 8 * px); }
      }
      if (hold && RT7.sw >= 0 && !RT7.plate.length) { const f = (s.foam.p[RT7.sw] || 0) / deepNeed(s, RT7.sw); c.lineWidth = 4 * px; c.strokeStyle = "rgba(10,12,24,.7)"; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); c.strokeStyle = "#ffd27a"; c.beginPath(); c.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + 6.283 * f); c.stroke(); c.font = `600 ${13 * px}px ${SANS}`; c.textAlign = "center"; c.fillStyle = "#ffd27a"; c.fillText(X7().deepening(depthOf(s, RT7.sw) + 1), x, y - R - 8 * px); }
    }
    // fotometrický odhad: neodkryté galaxie v dosahu jsou rozmazané ve směru pohledu
    c.strokeStyle = "rgba(170,190,235,.16)"; c.lineWidth = 1.4 / Math.max(v.sx, 0.5); c.beginPath();
    for (const g of GALS) if (g.r < Rr && RT7.e[g.i] < 1) { const L = 5 + 0.02 * g.r, ux = (g.x - OX) / g.r, uy = (g.y - OY) / g.r; c.moveTo(g.x - ux * L, g.y - uy * L); c.lineTo(g.x + ux * L, g.y + uy * L); }
    c.stroke();
    // spojnice pravítka a živý kruh
    { const px = 1 / Math.max(v.sx, 0.5);
      c.strokeStyle = "rgba(143,240,255,.32)"; c.lineWidth = 1.2 * px; c.beginPath(); for (const l of foam(s).l) { const [p, q] = l.split("-").map(Number); c.moveTo(WC[p][0], WC[p][1]); c.lineTo(WC[q][0], WC[q][1]); } c.stroke();
      if (RT7.ring >= 0) { const [x, y] = WC[RT7.ring], al = Math.min(1, RT7.ringT / 6); c.strokeStyle = `rgba(143,240,255,${0.6 * al})`; c.setLineDash([7 * px, 6 * px]); c.lineWidth = 1.6 * px; c.beginPath(); c.arc(x, y, BAO, 0, 7); c.stroke(); c.setLineDash([]);
        for (const w of ringTargets(s)) { const p = WPATH[w]; c.strokeStyle = `rgba(143,240,255,${(0.4 + 0.25 * Math.sin(T * 5)) * al})`; c.lineWidth = 9 * px; c.lineCap = "round"; c.beginPath(); p.forEach(([a, b], k) => (k ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke(); } }
    }
    // rozsvícené stěny (záře), tloušťka a jas podle hloubky
    c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round"; c.lineJoin = "round";
    for (const w of LIVE) {
      if (!wallOn(s, w.i)) continue;
      const p = WPATH[w.i]; if (p.length < 2) continue;
      const g = glow[w.i] || 0, dp = depthOf(s, w.i), named = w.i === SHAP || w.i === SLOAN;
      c.strokeStyle = `rgba(255,190,120,${0.14 + 0.05 * dp + 0.4 * g})`; c.lineWidth = ((named ? 7 : 4) + 1.4 * dp) / Math.max(v.sx, 0.5);
      c.beginPath(); p.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
      c.strokeStyle = `rgba(255,225,170,${0.35 + 0.5 * g})`; c.lineWidth = 1.2 / Math.max(v.sx, 0.5); c.stroke();
    }
    c.restore();
    // galaxie: neodkryté nevidět, rozpracované prosvítají, odkryté podle rudého posuvu
    for (const g of GALS) {
      const e = RT7.e[g.i]; if (e <= 0) continue;
      const [r, gg, b] = zcol(g.r), lit = g.w >= 0 && wallOn(s, g.w);
      c.fillStyle = `rgba(${r},${gg},${b},${e >= 1 ? (lit ? 0.95 : 0.75) : e * 0.6})`;
      const z = (lit ? 2.4 : 1.8) / Math.max(v.sx, 0.6); c.fillRect(g.x - z / 2, g.y - z / 2, z, z);
    }
    // vzácné objekty (nalezené)
    for (const gi of RARE) if (RT7.e[gi] >= 1) { const g = GALS[gi]; c.strokeStyle = "rgba(255,210,122,.85)"; c.lineWidth = 1.2 / Math.max(v.sx, 0.5); c.beginPath(); c.arc(g.x, g.y, (6 + Math.sin(T * 3) * 1.5) / Math.max(v.sx, 0.6), 0, 7); c.stroke(); }
    // zmapované prázdnoty
    for (const vd of VOIDS) if (voidOn(s, vd.i)) { c.strokeStyle = "rgba(188,212,255,.16)"; c.lineWidth = 1 / Math.max(v.sx, 0.5); c.beginPath(); c.arc(vd.x, vd.y, vd.r * 0.8, 0, 7); c.stroke(); }
    // popisky pojmenovaných struktur (až když jsou odkryté)
    c.font = `600 ${12 / Math.max(v.sx, 0.5)}px ${SANS}`; c.textAlign = "center";
    const lab = (t: string, x: number, y: number) => { c.lineWidth = 3 / Math.max(v.sx, 0.5); c.strokeStyle = "rgba(4,5,10,.85)"; c.strokeText(t, x, y); c.fillStyle = "#ffd27a"; c.fillText(t, x, y); };
    if (wallOn(s, SHAP)) lab(X7().tip.shap, WC[SHAP][0], WC[SHAP][1] - 44);
    if (wallOn(s, SLOAN)) lab(X7().tip.sloan, WC[SLOAN][0], WC[SLOAN][1] - 24);
    if (BOOTV >= 0 && voidOn(s, BOOTV)) lab(X7().tip.boot, VOIDS[BOOTV].x, VOIDS[BOOTV].y);
    // Vesper
    const pul = 0.5 + 0.5 * Math.sin(T * 6.283 / 7.3);
    c.fillStyle = "#f2a65a"; c.beginPath(); c.arc(OX, OY, 6 + 2 * pul, 0, 7); c.fill();
    c.strokeStyle = `rgba(242,166,90,${0.4 * (1 - pul)})`; c.lineWidth = 1.5 / Math.max(v.sx, 0.5); c.beginPath(); c.arc(OX, OY, 10 + 26 * pul, 0, 7); c.stroke();
  },
  tip(c: CanvasRenderingContext2D, s: State, v: View) { /* bubliny zatím nejsou potřeba – stěny se čtou samy */ },
  bot(this: any, s: State, dt: number, inp: Input) {
    inp.inside = true;
    if (!this.path || this.k >= this.path.length) {
      // cíl: stěna na kruhu pravítka → nejvíc neodkrytých galaxií → nejlepší prohloubení
      const Rr = reach(s), left = (w: any) => w.g.filter((i: number) => RT7.e[i] < 1 && GALS[i].r < Rr).length, ring = ringTargets(s);
      let best = -1, bv = 0;
      for (const w of LIVE) { if (w.r > Rr) continue; const l = left(w); const v = (wallOn(s, w.i) ? (depthOf(s, w.i) < T7.deepMax ? (300 * w.g.length * Math.pow(1.35, depthOf(s, w.i))) / deepNeed(s, w.i) / 40 : 0) : l * (1 + w.r / FR)) * (ring.includes(w.i) ? 4 : 1); if (v > bv) { bv = v; best = w.i; } }
      if (best < 0) { inp.down = false; return; }
      this.path = wallOn(s, best) ? [WC[best], WC[best]] : WPATH[best]; this.k = 0; this.f = 0; this.w = best; this.was = depthOf(s, best); inp.down = false; return;
    }
    const lit = wallOn(s, this.w);
    if (lit && (this.path[0] !== WC[this.w] || depthOf(s, this.w) > this.was || depthOf(s, this.w) >= T7.deepMax)) { this.path = null; inp.down = false; return; }
    const [x, y] = this.path[Math.min(this.k, this.path.length - 1)], d = Math.hypot(x - this.bx, y - this.by) || 1, v = Math.min(d, 300 * dt);
    this.bx += ((x - this.bx) / d) * v; this.by += ((y - this.by) / d) * v;
    if (d < 12 && !lit) { this.f += dt; if (this.f > 0.35) { this.k++; this.f = 0; } }
    inp.x = this.bx; inp.y = this.by; inp.down = d < 40 || this.k > 0;
  },
  path: null, k: 0, f: 0, w: -1, was: 0, bx: OX, by: OY - 100,
} as any;
export { galOn, T7 };
