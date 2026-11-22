// Kapitola 8 – Rozsvícení vesmíru: mlha neutrálního vodíku, bubliny ionizovaného plynu, kaskády, výtrysky kvasarů.
import { Mech, Input, View, ftxt, sparks, MONO, SANS } from "./fx";
import { on } from "../core/bus";
import { GAL8, QUAS, RT8, W8, H8, RES8, GW, GH, dens, dawn, isOn, awake, visible, ignite, fireJet, step8, pumpMax, BAND, T8 } from "../chapters/ch8";
import { tx } from "../i18n";
import type { State } from "../core/state";

const X8 = () => tx(8) as any;
let lastS: State | null = null, hold = -1;
on((e) => {
  if (!lastS) return;
  if (e.type === "ign8") { const g = GAL8[+e.id!], k = e.v || 0; sparks(g.x, g.y, g.q ? 30 : 10, g.q ? "#ffd27a" : "#aac8ff", g.q ? 200 : 110); if (k >= 3) ftxt(g.x, g.y - 12, X8().casc(k), "#ffd27a"); }
  if (e.type === "jet8") { const g = GAL8[+e.id!]; ftxt(g.x, g.y - 16, X8().jet, "#ffd27a"); sparks(g.x, g.y, 50, "#ffd27a", 260); }
  if (e.type === "wake8") { const g = GAL8[+e.id!]; ftxt(g.x, g.y - 14, X8().wake, "#ffd27a"); sparks(g.x, g.y, 24, "#ffd27a", 120); }
  if (e.type === "perc8") ftxt(W8 / 2, H8 / 2, X8().perc, "#ffd27a");
});
const pickGal = (s: State, x: number, y: number, r = 16) => GAL8.find((g) => visible(s, g) && Math.hypot(g.x - x, g.y - y) < r);

export const usvit: Mech & { tip(c: CanvasRenderingContext2D, s: State, v: View): void } = {
  reset() { RT8.gt = 0; hold = -1; RT8.aim = -1; },
  update(s: State, dt: number, inp: Input) {
    lastS = s;
    let pump = -1;
    if (inp.down && inp.inside && RT8.aim < 0) { const d = dawn(s); let best = 1e9; for (const g of GAL8) if (isOn(s, g.i)) { const dd = Math.hypot(g.x - inp.x, g.y - inp.y); if (dd < Math.max(18, d.r[g.i]) && dd < best) { best = dd; pump = g.i; } } }
    step8(s, dt, pump);
  },
  down(s: State, inp: Input) {
    const g = pickGal(s, inp.x, inp.y, 22);
    if (g && g.q && awake(s, g.i) && isOn(s, g.i) && dawn(s).j[g.i] === undefined) { RT8.aim = g.i; return; }
    if (g && !isOn(s, g.i)) ignite(s, g.i, false);
  },
  up(s: State, inp: Input) {
    if (RT8.aim >= 0) { const g = GAL8[RT8.aim]; if (Math.hypot(inp.x - g.x, inp.y - g.y) > 24) fireJet(s, g.i, Math.atan2(inp.y - g.y, inp.x - g.x)); RT8.aim = -1; }
  },
  cursor() { return "crosshair"; },
  draw(c: CanvasRenderingContext2D, s: State, v: View, inp: Input) {
    const d = dawn(s), T = v.T, px = 1 / Math.max(v.sx, 0.5);
    c.fillStyle = "#03040a"; c.fillRect(-3000, -3000, 8000, 8000);
    // průhledná místa: hvězdy a záře bublin
    c.save(); c.beginPath(); c.rect(0, 0, W8, H8); c.clip();
    for (const g of GAL8) if (isOn(s, g.i)) { const r = d.r[g.i], qq = g.q && awake(s, g.i), gr = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, r); gr.addColorStop(0, qq ? "rgba(255,200,130,.22)" : "rgba(140,180,255,.16)"); gr.addColorStop(0.85, qq ? "rgba(255,200,130,.06)" : "rgba(140,180,255,.05)"); gr.addColorStop(1, "rgba(140,180,255,0)"); c.fillStyle = gr; c.beginPath(); c.arc(g.x, g.y, r, 0, 7); c.fill(); }
    // mlha: neprůhledné buňky, hustší = rudší a tmavší; pásy za dosahem ještě tmavší
    const vis = Math.min(6, s.stage + 2) * (W8 / 6);
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
      if (RT8.cl[j * GW + i]) continue;
      const x = i * RES8, y = j * RES8, dd = dens(x, y), far = x >= vis;
      c.fillStyle = far ? `rgba(14,10,16,${0.92})` : `rgba(${44 + 34 * dd},${24 + 10 * dd},34,${0.74 + 0.2 * dd})`; c.fillRect(x, y, RES8 + 0.6, RES8 + 0.6);
    }
    // výtrysky
    c.globalCompositeOperation = "lighter";
    for (const key in d.j) { const [a, l] = d.j[key], g = GAL8[+key]; c.strokeStyle = "rgba(255,215,150,.55)"; c.lineWidth = 3 * px; c.beginPath(); c.moveTo(g.x - Math.cos(a) * l, g.y - Math.sin(a) * l); c.lineTo(g.x + Math.cos(a) * l, g.y + Math.sin(a) * l); c.stroke(); }
    c.globalCompositeOperation = "source-over";
    for (const g of GAL8) if (isOn(s, g.i)) { c.strokeStyle = g.q && awake(s, g.i) ? "rgba(255,210,140,.35)" : "rgba(160,195,255,.22)"; c.lineWidth = px; c.beginPath(); c.arc(g.x, g.y, d.r[g.i], 0, 7); c.stroke(); }
    // galaxie
    for (const g of GAL8) {
      if (!visible(s, g)) continue;
      const lit = isOn(s, g.i), qq = g.q && awake(s, g.i);
      c.fillStyle = qq ? "#ffd27a" : lit ? "#e6eeff" : "rgba(130,170,255,.85)";
      c.beginPath(); c.arc(g.x, g.y, (qq ? 6 : lit ? 3 : 4) * px * 1.4, 0, 7); c.fill();
      if (qq && d.j[g.i] === undefined) { c.strokeStyle = `rgba(255,210,122,${0.5 + 0.5 * Math.sin(T * 4)})`; c.lineWidth = 1.5 * px; c.beginPath(); c.arc(g.x, g.y, 13 * px * 1.3, 0, 7); c.stroke(); }
    }
    // hranice dosahu (hlouběji do minulosti)
    if (vis < W8) { c.strokeStyle = "rgba(242,166,90,.35)"; c.setLineDash([6, 8]); c.lineWidth = px; c.beginPath(); c.moveTo(vis, 0); c.lineTo(vis, H8); c.stroke(); c.setLineDash([]); c.font = `${12 * px}px ${SANS}`; c.fillStyle = "rgba(242,166,90,.6)"; c.textAlign = "left"; c.fillText("???", vis + 10, 24); }
    // míření výtrysku
    if (RT8.aim >= 0 && !v.passive) { const g = GAL8[RT8.aim]; c.setLineDash([6, 6]); c.strokeStyle = "rgba(255,210,122,.85)"; c.lineWidth = 1.5 * px; c.beginPath(); c.moveTo(g.x - (inp.x - g.x), g.y - (inp.y - g.y)); c.lineTo(inp.x, inp.y); c.stroke(); c.setLineDash([]); }
    c.restore();
    // zásobník záření u kurzoru při pumpování
    if (!v.passive && inp.down && inp.inside && RT8.aim < 0) { const f = d.pump / pumpMax(s); c.strokeStyle = "rgba(143,184,255,.85)"; c.lineWidth = 3 * px; c.beginPath(); c.arc(inp.x, inp.y, 18 * px * 1.3, -Math.PI / 2, -Math.PI / 2 + 6.283 * f); c.stroke(); }
  },
  tip(c: CanvasRenderingContext2D, s: State, v: View) { /* galaxie se čtou samy */ },
  bot(s: State, dt: number, inp: Input) {
    RT8.botT -= dt; inp.inside = true;
    const d = dawn(s);
    if (RT8.botT <= 0) {
      RT8.botT = 1.2; inp.down = false;
      // kvasar s výtryskem: míř vodorovně
      const q = QUAS.find((i) => awake(s, i) && isOn(s, i) && d.j[i] === undefined);
      if (q !== undefined) { fireJet(s, q, Math.random() < 0.5 ? 0.05 : -0.05); return; }
      const c = GAL8.filter((g) => visible(s, g) && !isOn(s, g.i)).sort((a, b) => dens(a.x, a.y) - dens(b.x, b.y) + (a.x - b.x) * 0.0004);
      if (c.length && Math.random() < 0.5) { ignite(s, c[0].i, false); return; }
    }
    // pumpuj do nejmenší rozsvícené bubliny
    let best = -1, br = 1e9; for (const g of GAL8) if (isOn(s, g.i) && d.r[g.i] < br) { br = d.r[g.i]; best = g.i; }
    if (best >= 0 && d.pump > T8.pumpCost) { inp.x = GAL8[best].x; inp.y = GAL8[best].y; inp.down = true; } else inp.down = false;
  },
};
