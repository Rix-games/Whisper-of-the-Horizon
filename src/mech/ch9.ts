// Kapitola 9 – Odpověď do sítě: vlny z Vesperu, světla se rozsvěcují a předávají vlnu, souhvězdí hlasů, horizont.
import { rnd } from "../core/rng";
import { Mech, Input, View, ftxt, sparks, SANS } from "./fx";
import { on } from "../core/bus";
import { NODES9, GROUPS9, HZ9, RT9, CX9, CY9, HR9, send, step9, active, isAns, beatOf, cdMax, onBeat, reach9, bit, need } from "../chapters/ch9";
import { tx } from "../i18n";
import type { State } from "../core/state";

const X9 = () => tx(9) as any;
let lastS: State | null = null, ds: [number, number] | null = null, resT = 0;
const COL: Record<string, string> = { light: "230,235,255", amp: "143,184,255", voice: "142,240,200", hz: "255,210,122" };
on((e) => {
  if (!lastS) return;
  if (e.type === "send9" && e.id === "beat") { ftxt(CX9, CY9 - 26, X9().beat, "#ffd27a"); sparks(CX9, CY9, 24, "#ffd27a", 120); }
  if (e.type === "ans9") { const nd = NODES9[+e.id!]; sparks(nd.x, nd.y, nd.type === "voice" ? 14 : 6, `rgb(${COL[nd.type]})`, 90); }
  if (e.type === "res9" && lastS.t - resT > 1) { resT = lastS.t; const nd = NODES9[+e.id!]; ftxt(nd.x, nd.y - 12, X9().res, "#bcd4ff"); }
  if (e.type === "chord9") { const m = GROUPS9[+e.id!], x = m.reduce((a, i) => a + NODES9[i].x, 0) / m.length, y = m.reduce((a, i) => a + NODES9[i].y, 0) / m.length; ftxt(x, y - 24, X9().chord, "#8ef0c8"); sparks(x, y, 50, "#8ef0c8", 160); }
  if (e.type === "akord9") { ftxt(CX9, CY9 + 60, X9().accord(+e.id!), "#ffd27a"); sparks(CX9, CY9, 60, "#ffd27a", 260); }
  if (e.type === "hz9") ftxt(CX9, CY9 - HR9 - 16, X9().hz, "#ffd27a");
});

export const odpoved: Mech & { tip(c: CanvasRenderingContext2D, s: State, v: View): void } = {
  reset() { RT9.waves.length = 0; RT9.lit.fill(0); ds = null; },
  update(s: State, dt: number) { lastS = s; step9(s, dt); },
  down(s: State, inp: Input) { ds = [inp.x, inp.y]; },
  up(s: State, inp: Input) { if (!ds) return; const drag = Math.hypot(inp.x - ds[0], inp.y - ds[1]) > 25 ? Math.atan2(inp.y - CY9, inp.x - CX9) : null; ds = null; send(s, drag); },
  cursor() { return "crosshair"; },
  draw(c: CanvasRenderingContext2D, s: State, v: View, inp: Input) {
    const px = 1 / Math.max(v.sx, 0.5), T = v.T;
    c.fillStyle = "#03040a"; c.fillRect(-3000, -3000, 8000, 8000);
    const bg = c.createRadialGradient(CX9, CY9, 0, CX9, CY9, HR9 * 1.2); bg.addColorStop(0, "rgba(30,24,40,.35)"); bg.addColorStop(1, "rgba(3,4,10,0)"); c.fillStyle = bg; c.fillRect(CX9 - HR9 * 1.3, CY9 - HR9 * 1.3, HR9 * 2.6, HR9 * 2.6);
    // horizont a dosah
    c.strokeStyle = s.stage >= 5 ? "rgba(255,210,122,.35)" : "rgba(255,210,122,.12)"; c.lineWidth = 2 * px; c.beginPath(); c.arc(CX9, CY9, HR9, 0, 7); c.stroke();
    if (s.stage < 5) { c.setLineDash([5, 8]); c.strokeStyle = "rgba(242,166,90,.25)"; c.lineWidth = px; c.beginPath(); c.arc(CX9, CY9, HR9 * reach9(s), 0, 7); c.stroke(); c.setLineDash([]); }
    // souhvězdí
    GROUPS9.forEach((m, g) => { if (!m.some((i) => active(s, NODES9[i]))) return; const done = bit(s.ans.g, g), litAll = m.every((i) => RT9.lit[i] > 0); c.strokeStyle = litAll ? "rgba(142,240,200,.7)" : done ? "rgba(142,240,200,.3)" : "rgba(142,240,200,.1)"; c.lineWidth = (litAll ? 2 : 1) * px; c.beginPath(); m.forEach((i, k) => (k ? c.lineTo(NODES9[i].x, NODES9[i].y) : c.moveTo(NODES9[i].x, NODES9[i].y))); c.closePath(); c.stroke(); });
    c.save(); c.globalCompositeOperation = "lighter";
    for (const w of RT9.waves) { if (w.r <= 0) continue; const a = 1 - w.r / w.max; c.strokeStyle = w.big ? `rgba(255,200,140,${0.55 * a})` : `rgba(142,240,200,${0.4 * a})`; c.lineWidth = (w.big ? 2.5 : 1.2) * px; c.beginPath(); if (w.dir !== null) c.arc(w.x, w.y, w.r, w.dir - 0.42, w.dir + 0.42); else c.arc(w.x, w.y, w.r, 0, 7); c.stroke(); }
    for (const nd of NODES9) if (RT9.lit[nd.i] > 0) { const g = c.createRadialGradient(nd.x, nd.y, 0, nd.x, nd.y, 16); g.addColorStop(0, `rgba(${COL[nd.type]},.55)`); g.addColorStop(1, `rgba(${COL[nd.type]},0)`); c.fillStyle = g; c.beginPath(); c.arc(nd.x, nd.y, 16, 0, 7); c.fill(); }
    c.restore();
    for (const nd of NODES9) {
      if (!active(s, nd)) { if (nd.type === "hz") { c.fillStyle = "rgba(255,210,122,.12)"; c.beginPath(); c.arc(nd.x, nd.y, 2 * px, 0, 7); c.fill(); } continue; }
      const on = RT9.lit[nd.i] > 0, ans = isAns(s, nd.i);
      c.fillStyle = on ? `rgb(${COL[nd.type]})` : ans ? `rgba(${COL[nd.type]},.55)` : "rgba(140,150,180,.35)";
      const r = (nd.type === "amp" ? 4 : nd.type === "voice" ? 3.6 : nd.type === "hz" ? 3.2 : 2.4) + (on ? 1 : 0);
      c.beginPath(); c.arc(nd.x, nd.y, r * px * 1.3, 0, 7); c.fill();
      if (!on && nd.type === "voice") { c.strokeStyle = "rgba(142,240,200,.35)"; c.lineWidth = px; c.beginPath(); c.arc(nd.x, nd.y, 7 * px * 1.3, 0, 7); c.stroke(); }
      if (!ans && RT9.ch[nd.i] > 0) { c.strokeStyle = `rgba(${COL[nd.type]},.8)`; c.lineWidth = 1.5 * px; c.beginPath(); c.arc(nd.x, nd.y, 9 * px * 1.3, -Math.PI / 2, -Math.PI / 2 + 6.283 * Math.min(1, RT9.ch[nd.i] / need(nd))); c.stroke(); }
    }
    // Vesper: dobíjení a rytmus pulsu
    const b = beatOf(s);
    c.fillStyle = "#f2a65a"; c.beginPath(); c.arc(CX9, CY9, (7 + 3 * (1 - b)) * px * 1.3, 0, 7); c.fill();
    c.strokeStyle = "rgba(242,166,90,.25)"; c.lineWidth = 3 * px; c.beginPath(); c.arc(CX9, CY9, 22 * px * 1.3, 0, 7); c.stroke();
    c.strokeStyle = onBeat(s) ? "#ffd27a" : "#f2a65a"; c.beginPath(); c.arc(CX9, CY9, 22 * px * 1.3, -Math.PI / 2, -Math.PI / 2 + 6.283 * b); c.stroke();
    c.strokeStyle = RT9.cd > 0 ? "rgba(142,240,200,.3)" : "rgba(142,240,200,.9)"; c.lineWidth = 2 * px; c.beginPath(); c.arc(CX9, CY9, 15 * px * 1.3, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - RT9.cd / cdMax(s))); c.stroke();
    // náhled směrové vlny
    if (!v.passive && ds && inp.down && Math.hypot(inp.x - ds[0], inp.y - ds[1]) > 25) { const a = Math.atan2(inp.y - CY9, inp.x - CX9); c.fillStyle = "rgba(255,200,140,.08)"; c.beginPath(); c.moveTo(CX9, CY9); c.arc(CX9, CY9, 330, a - 0.42, a + 0.42); c.closePath(); c.fill(); }
  },
  tip(c: CanvasRenderingContext2D, s: State, v: View) { /* bez bublin */ },
  bot(s: State, dt: number, inp: Input) {
    inp.inside = true; inp.down = false;
    if (RT9.cd > 0) return;
    const b = beatOf(s); if (!(b > 0.95 || b < 0.03) && rnd() > 0.02) return;
    // míř tam, kde je nejvíc neodpovězených světel
    let best: number | null = null, bv = 0;
    for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; let vv = 0; for (const nd of NODES9) { if (!active(s, nd) || isAns(s, nd.i)) continue; let da = Math.atan2(nd.y - CY9, nd.x - CX9) - a; da = Math.atan2(Math.sin(da), Math.cos(da)); if (Math.abs(da) < 0.42) vv++; } if (vv > bv) { bv = vv; best = a; } }
    send(s, bv >= 3 ? best : null);
  },
};
