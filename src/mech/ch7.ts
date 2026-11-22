// Kapitola 7 – Kosmická pavučina: přehlídka rudého posuvu. Výseč z Vesperu (dole uprostřed) odkrývá galaxie,
// z teček vystupují stěny a prázdnoty pěny. Odkrytá stěna se rozsvítí (světlo = výkon), rychle za sebou = řetěz.
import { Mech, Input, View, ftxt, sparks, MONO, SANS } from "./fx";
import { on } from "../core/bus";
import { GALS, WALLS, LIVE, VOIDS, OX, OY, FR, A0, A1, SHAP, SLOAN, BOOTV, RARE } from "../core/foam7";
import { RT7, survey, clampA, halfW, reach, wallOn, voidOn, galOn, lyOf, syncSeen, T7, aperture, streakK } from "../chapters/ch7";
import { tx } from "../i18n";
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
const WC = WALLS.map((w) => w.g.length ? [w.g.reduce((a, i) => a + GALS[i].x, 0) / w.g.length, w.g.reduce((a, i) => a + GALS[i].y, 0) / w.g.length] : [0, 0]);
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
  if (e.type === "rare7") { const g = GALS[RARE[+e.id!]], r = X7().rare[+e.id!]; ftxt(g.x, g.y - 16, `${X7().rareFound}: ${r.n}`, "#ffd27a"); sparks(g.x, g.y, 40, "#ffd27a", 200); }
  if (e.type === "void7") { const v = VOIDS[+e.id!]; ftxt(v.x, v.y, X7().voidMapped, "#bcd4ff"); sparks(v.x, v.y, 30, "#bcd4ff", 140); }
});

export const pena: Mech & { tip(c: CanvasRenderingContext2D, s: State, v: View): void } = {
  reset() { RT7.ready = false; RT7.auto.length = 0; },
  update(s: State, dt: number, inp: Input) {
    lastS = s;
    if (inp.inside) { s.foam.a = clampA(Math.atan2(inp.y - OY, inp.x - OX)); RT7.botR = Math.hypot(inp.x - OX, inp.y - OY); }
    survey(s, dt, s.foam.a, RT7.botR, inp.down && inp.inside);
    for (const k in glow) { glow[k] -= dt * 0.6; if (glow[k] <= 0) delete glow[k]; }
  },
  down(s: State, inp: Input) { s.foam.a = clampA(Math.atan2(inp.y - OY, inp.x - OX)); },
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
      const sk = streakK(); if (RT7.streak > 3 && s.t - RT7.swT < 1.5) { c.font = `600 ${12 / Math.max(v.sx, 0.5)}px ${SANS}`; c.textAlign = "center"; c.fillStyle = "#8ef0c8"; c.fillText(`${X7().streak} ×${sk.toFixed(2).replace(".", ",")}`, OX + Math.cos(a) * (ap.cr + ap.dw + 16), OY + Math.sin(a) * (ap.cr + ap.dw + 16)); }
    }
    // rozsvícené stěny (záře)
    c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round"; c.lineJoin = "round";
    for (const w of LIVE) {
      if (!wallOn(s, w.i)) continue;
      const p = WPATH[w.i]; if (p.length < 2) continue;
      const g = glow[w.i] || 0, named = w.i === SHAP || w.i === SLOAN;
      c.strokeStyle = `rgba(255,190,120,${0.18 + 0.4 * g})`; c.lineWidth = (named ? 7 : 4) / Math.max(v.sx, 0.5);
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
  bot(s: State, dt: number, inp: Input) {
    RT7.botT -= dt;
    if (RT7.botT <= 0) {
      RT7.botT = 2;
      const Rr = reach(s), ap = aperture(s, 100, true); let best = s.foam.a, br = RT7.botR, bv = -1;
      for (let k = 0; k <= 30; k++) for (let j = 1; j <= 12; j++) {
        const a = A0 + 0.05 + (A1 - A0 - 0.1) * k / 30, r = Rr * j / 12; let vv = 0;
        for (const g of GALS) { if (RT7.e[g.i] >= 1 || Math.abs(g.r - r) > ap.dw) continue; let d = g.a - a; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < ap.hw) vv += 1 + 3 * g.r / FR; }
        if (vv > bv) { bv = vv; best = a; br = r; }
      }
      s.foam.a = best; RT7.botR = br;
    }
    inp.x = OX + Math.cos(s.foam.a) * RT7.botR; inp.y = OY + Math.sin(s.foam.a) * RT7.botR; inp.down = true; inp.inside = true;
  },
};
export { galOn, T7 };
