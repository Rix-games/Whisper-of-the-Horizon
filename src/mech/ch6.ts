// Kapitola 6 – Laniakea: výpravy po vláknech kosmické sítě, smyčky, ustupující kupy za předělem, tkalci.
// Finále (reliktní záření) je v ./ch6fin.ts – kreslí se přes scénu, když je hotový výzkum Reliktní záření.
import { Mech, Input, View, ftxt, sparks, MONO, fillSup, measureSup } from "./fx";
import { rnd } from "../core/rng";
import { on } from "../core/bus";
import {
  NODES, EDGES, GA, HOME, WNode, web, nodeOn, edgeOn, visible, edgeOf, other, check, launch, routeCost, flightTime, gainOf, pathLen,
  bestPath, bestTarget, bestLoop, lumOf, linked, loopMax, rangeOf, slots, flying, lyR, T6,
} from "../chapters/ch6";
import { img } from "../ui/img";
import { num, duration } from "../core/format";
import { tx } from "../i18n";
import { fin6 } from "./ch6fin";
import type { State } from "../core/state";

const X6 = () => tx(6) as any;
const nm = (i: number) => X6().node[i] || "Kupa";
/** Trasa jako lomená čára po vláknech (body z obrázku). */
export function routePts(p: number[]): [number, number][] {
  const out: [number, number][] = [[NODES[p[0]].x, NODES[p[0]].y]];
  for (let k = 1; k < p.length; k++) {
    const e = edgeOf(p[k - 1], p[k])!, pts = e.a === p[k - 1] ? e.pts : e.pts.slice().reverse();
    for (let j = 1; j < pts.length; j++) out.push(pts[j]);
  }
  return out;
}
function along(pts: [number, number][], f: number): [number, number] {
  let L = 0; const seg: number[] = [];
  for (let k = 1; k < pts.length; k++) { const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(l); L += l; }
  let d = Math.max(0, Math.min(1, f)) * L;
  for (let k = 0; k < seg.length; k++) { if (d <= seg[k]) { const t = seg[k] ? d / seg[k] : 0; return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t]; } d -= seg[k]; }
  return pts[pts.length - 1];
}
const nodeR = (s: State, d: WNode) => (d.i === GA ? 30 : 13 + Math.min(14, 6 * Math.sqrt(lumOf(s, d) / T6.w[Math.min(4, d.st)])) + (d.b > 200 ? 4 : 0));
/** Směr proudu po vlákně: k Velkému atraktoru. */
const downDir = (e: { a: number; b: number }) => { const G = NODES[GA], A = NODES[e.a], B = NODES[e.b]; return Math.hypot(B.x - G.x, B.y - G.y) < Math.hypot(A.x - G.x, A.y - G.y) ? 1 : -1; };
const EPTS = EDGES.map((e) => e.pts);

let lastS: State | null = null;
on((e) => {
  if (!lastS) return;
  const s = lastS, T = X6().tip;
  if (e.type === "node6") {
    const d = NODES[+e.id!]; sparks(d.x, d.y, d.i === GA ? 70 : 26, d.edge ? "#ffb08a" : "#ffe2b0", d.i === GA ? 260 : 150);
    if (!d.edge) ftxt(d.x, d.y - nodeR(s, d) - 8, nm(d.i), e.v ? "#b8f5e0" : "#ffd27a");
    sit.pulse[d.i] = 1.6;
  }
  if (e.type === "loop6") { const d = NODES[+e.id!]; ftxt(d.x, d.y - 26, web(s).loops > loopMax(s) ? T.loopMax : `${T.loop} ×${(Math.round(T6.loop * 100) / 100).toString().replace(".", ",")}`, "#8ef0c8"); sit.loopFx = 1.4; }
  if (e.type === "flow6") { const d = NODES[+e.id!]; ftxt(d.x, d.y - 30, T.chain(e.v), "#8ef0c8"); }
  if (e.type === "win6") { const d = NODES[+e.id!]; ftxt(d.x, d.y - 30, T.caught, "#ffb08a"); }
  if (e.type === "winclose6") { const d = NODES[+e.id!]; ftxt(d.x, d.y - 26, T.gone, "#c9a0a0"); }
});

export const sit: Mech & any = {
  route: null as number[] | null, press: -1, moved: false, hover: -1, pulse: {} as Record<number, number>, loopFx: 0, flow: [] as { e: number; t: number; v: number }[],
  reset() { this.route = null; this.press = -1; this.moved = false; this.pulse = {}; this.loopFx = 0; this.flow = []; fin6.reset(); },
  nodeAt(s: State, x: number, y: number, r = 24) {
    let best = -1, bd = r;
    for (const d of NODES) {
      if (!nodeOn(s, d.i) && !visible(s, d)) continue;
      const dd = Math.hypot(d.x - x, d.y - y);
      if (dd < bd) { bd = dd; best = d.i; }
    }
    return best;
  },
  down(s: State, M: Input) {
    if (s.r.cmb6) return fin6.down(s, M);
    const i = this.nodeAt(s, M.x, M.y); if (i < 0) return;
    this.press = i; this.moved = false;
    this.route = nodeOn(s, i) ? [i] : null;
  },
  up(s: State, M: Input) {
    if (s.r.cmb6) return fin6.up(s, M);
    const T = X6().tip;
    let p: number[] | null = null;
    if (this.route && this.route.length >= 2) p = this.route;
    else if (this.press >= 0 && !this.moved && !nodeOn(s, this.press)) p = bestPath(s, this.press);
    if (p) {
      const c = check(s, p), end = NODES[p[p.length - 1]];
      if (c === "ok") launch(s, p);
      else ftxt(end.x, end.y - 24, c === "known" ? T.known : c === "range" ? T.range : c === "cost" ? T.lack : c === "busy" ? T.busy : T.hidden, "#ff9a6a");
    }
    this.route = null; this.press = -1;
  },
  update(s: State, dt: number, M: Input) {
    lastS = s;
    for (const k in this.pulse) this.pulse[k] = Math.max(0, this.pulse[k] - dt);
    this.loopFx = Math.max(0, this.loopFx - dt);
    if (s.r.cmb6) { fin6.update(s, dt, M); this.hover = -1; return; }
    // tah trasy: přichytává se na sousední kupy, zpět = o krok zpátky
    if (this.route && M.down) {
      const r = this.route, last = r[r.length - 1];
      if (Math.hypot(M.x - NODES[this.press].x, M.y - NODES[this.press].y) > 12) this.moved = true;
      if (r.length >= 2 && Math.hypot(M.x - NODES[r[r.length - 2]].x, M.y - NODES[r[r.length - 2]].y) < 22) r.pop();
      else for (const ei of NODES[last].adj) {
        const v = other(EDGES[ei], last);
        if (r.includes(v) || (!nodeOn(s, v) && !visible(s, NODES[v]))) continue;
        if (Math.hypot(M.x - NODES[v].x, M.y - NODES[v].y) < 26) { r.push(v); break; }
      }
    } else if (this.press >= 0 && M.down && Math.hypot(M.x - NODES[this.press].x, M.y - NODES[this.press].y) > 12) this.moved = true;
    // proud galaxií po připojených vláknech (víc teček s automatikou – „smog“ až ve 2. úrovni)
    const want = Math.min(420, 40 + 14 * EDGES.filter((e) => edgeOn(s, e.i)).length * (s.stage >= 2 ? 2 : 1));
    if (this.flow.length < want && rnd() < 0.9) {
      const on = EDGES.filter((e) => edgeOn(s, e.i));
      if (on.length) { const e = on[Math.floor(rnd() * on.length)]; this.flow.push({ e: e.i, t: 0, v: (0.05 + rnd() * 0.08) * (60 / e.len) * 3 }); }
    }
    for (const f of this.flow) f.t += f.v * dt;
    this.flow = this.flow.filter((f: any) => f.t < 1);
    this.hover = M.inside ? this.nodeAt(s, M.x, M.y) : -1;
  },
  bot(s: State, dt: number, M: Input) {
    if (s.r.cmb6) return;
    this.botT = (this.botT || 0) - dt;
    if (this.botT > 0) return;
    this.botT = 1;
    const w = web(s);
    if (flying(s) >= slots(s)) return;
    if (w.wo && !w.ex.some((x) => x.p[x.p.length - 1] === w.wo!.i)) { const p = bestPath(s, w.wo.i); if (p && check(s, p) === "ok") { launch(s, p); return; } }
    const p = bestTarget(s);
    if (p && check(s, p) === "ok") { launch(s, p); return; }
    if (w.loops < loopMax(s)) { const q = bestLoop(s); if (q && check(s, q) === "ok" && s.res.fil > routeCost(s, q) * 3) launch(s, q); }
  },
  cursor(s: State, M: Input) { if (s.r.cmb6) return fin6.cursor(s, M); return this.route ? "grabbing" : this.hover >= 0 ? (nodeOn(s, this.hover) ? "grab" : "pointer") : "default"; },

  draw(c: CanvasRenderingContext2D, s: State, v: View, M: Input) {
    const T = v.T, w = web(s);
    const BG = img("bg6");
    if (BG) {
      c.drawImage(BG, -300, -115, 2200, 1229); c.fillStyle = "rgba(4,5,10,.28)"; c.fillRect(-300, -115, 2200, 1229);
      // oddálená plocha: okraje obrázku měkce do tmy, mimo něj tma (žádná ostrá hrana)
      const X0 = -300, Y0 = -115, X1 = 1900, Y1 = 1114, F = 160, D = "rgba(4,5,10,1)", Z = "rgba(4,5,10,0)";
      c.fillStyle = D; c.fillRect(X0 - 3000, Y0 - 3000, 2200 + 6000, 3000); c.fillRect(X0 - 3000, Y1, 2200 + 6000, 3000); c.fillRect(X0 - 3000, Y0, 3000, Y1 - Y0); c.fillRect(X1, Y0, 3000, Y1 - Y0);
      for (const [x0, y0, x1, y1] of [[X0, 0, X0 + F, 0], [X1, 0, X1 - F, 0], [0, Y0, 0, Y0 + F], [0, Y1, 0, Y1 - F]]) {
        const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, D); g.addColorStop(1, Z); c.fillStyle = g;
        if (x0 !== x1) c.fillRect(Math.min(x0, x1), Y0, F, Y1 - Y0); else c.fillRect(X0, Math.min(y0, y1), X1 - X0, F);
      }
    }
    else {   // bez obrázku: vlákna a uzly kódem
      c.save(); c.globalCompositeOperation = "lighter"; c.strokeStyle = "rgba(255,200,150,.12)";
      for (const e of EDGES) { c.lineWidth = 3 + 6 * e.th; poly(c, e.pts); c.stroke(); }
      c.restore();
    }
    // vlákna: připojená svítí, viditelná nepřipojená jemně čárkovaně
    c.save(); c.lineCap = "round"; c.lineJoin = "round";
    for (const e of EDGES) {
      const A = NODES[e.a], B = NODES[e.b];
      if (edgeOn(s, e.i)) {
        c.globalCompositeOperation = "lighter";
        c.strokeStyle = `rgba(242,166,90,${0.16 + 0.08 * e.th})`; c.lineWidth = 5 + 3 * e.th; poly(c, e.pts); c.stroke();
        c.strokeStyle = `rgba(255,214,160,${0.45 + 0.1 * e.th})`; c.lineWidth = 1.2 + 0.6 * e.th; poly(c, e.pts); c.stroke();
        c.globalCompositeOperation = "source-over";
      } else if ((nodeOn(s, e.a) || visible(s, A)) && (nodeOn(s, e.b) || visible(s, B)) && (nodeOn(s, e.a) || nodeOn(s, e.b) || !v.passive)) {
        c.setLineDash([4, 7]); c.strokeStyle = A.edge || B.edge ? "rgba(255,150,120,.4)" : "rgba(205,225,250,.42)"; c.lineWidth = 1.3; poly(c, e.pts); c.stroke(); c.setLineDash([]);
      }
    }
    c.restore();
    // proud galaxií k Velkému atraktoru
    c.save(); c.globalCompositeOperation = "lighter";
    for (const f of this.flow) {
      const e = EDGES[f.e], t = downDir(e) > 0 ? f.t : 1 - f.t, [x, y] = along(EPTS[f.e], t);
      c.globalAlpha = Math.sin(f.t * Math.PI) * 0.9; c.fillStyle = f.e % 3 ? "#ffe2b0" : "#f2a65a"; c.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
    }
    c.restore(); c.globalAlpha = 1;
    // kupy
    const KU = img("cluster6");
    for (const d of NODES) {
      const onN = nodeOn(s, d.i), vis = visible(s, d);
      if (!onN && !vis) continue;
      const R = nodeR(s, d), pu = this.pulse[d.i] || 0;
      if (onN && !d.edge) {
        c.save(); c.globalCompositeOperation = "lighter";
        const g = c.createRadialGradient(d.x, d.y, 0, d.x, d.y, R * (1.6 + 0.6 * pu));
        g.addColorStop(0, `rgba(255,220,170,${0.35 + 0.3 * Math.min(1, pu)})`); g.addColorStop(1, "rgba(255,190,130,0)");
        c.fillStyle = g; c.beginPath(); c.arc(d.x, d.y, R * (1.6 + 0.6 * pu), 0, 7); c.fill();
        if (KU) { c.globalAlpha = 0.9; c.drawImage(KU, d.x - R * 0.8, d.y - R * 0.8, R * 1.6, R * 1.6); c.globalAlpha = 1; }
        c.restore();
        c.strokeStyle = d.i === HOME ? "rgba(142,240,200,.8)" : "rgba(242,166,90,.75)"; c.lineWidth = 1.4; c.beginPath(); c.arc(d.x, d.y, R * 0.75, 0, 7); c.stroke();
        if (d.i === HOME) { c.save(); c.fillStyle = "#8ef0c8"; c.translate(d.x + R * 0.75 + 4, d.y - R * 0.75); c.rotate(0.785); c.fillRect(-3, -3, 6, 6); c.restore(); }
      } else if (d.edge) {   // ustupující kupa
        const wo = w.wo?.i === d.i, k = wo ? w.wo!.t / T6.winOpen : 0;
        if (onN) { c.strokeStyle = "rgba(255,150,120,.7)"; c.lineWidth = 1.4; c.beginPath(); c.arc(d.x, d.y, 11, 0, 7); c.stroke(); }
        else if (wo) {
          const pul = 0.5 + 0.5 * Math.sin(T * 6);
          c.save(); c.globalCompositeOperation = "lighter"; const g = c.createRadialGradient(d.x, d.y, 0, d.x, d.y, 40); g.addColorStop(0, `rgba(255,120,90,${0.35 + 0.25 * pul})`); g.addColorStop(1, "rgba(255,90,70,0)"); c.fillStyle = g; c.beginPath(); c.arc(d.x, d.y, 40, 0, 7); c.fill(); c.restore();
          c.strokeStyle = "rgba(255,140,110,.9)"; c.lineWidth = 2.2; c.beginPath(); c.arc(d.x, d.y, 16, -Math.PI / 2, -Math.PI / 2 + 6.283 * k); c.stroke();
          // maják: rozbíhavé kruhy, aby byla kupa vidět i koutkem oka; trasa k ní a odpočet
          for (let j = 0; j < 2; j++) { const f = (T * 0.6 + j * 0.5) % 1; c.strokeStyle = `rgba(255,140,110,${0.55 * (1 - f)})`; c.lineWidth = 1.6; c.beginPath(); c.arc(d.x, d.y, 18 + 70 * f, 0, 7); c.stroke(); }
          if (!v.passive && !this.route) {
            const p = bestPath(s, d.i);
            if (p) { c.save(); c.lineCap = "round"; c.setLineDash([6, 6]); c.lineDashOffset = -T * 20; c.strokeStyle = `rgba(255,160,120,${0.45 + 0.3 * pul})`; c.lineWidth = 2; poly(c, routePts(p)); c.stroke(); c.restore(); }
          }
          const fs = 13 / Math.max(v.sx, 0.5); c.font = `${fs}px ${MONO}`; c.fillStyle = "#ffb08a";
          // popisek ke středu plochy, aby ho nepřekryl boční panel
          c.textAlign = d.x < 400 ? "left" : d.x > 1200 ? "right" : "center";
          const lx = d.x < 400 ? d.x - 14 : d.x > 1200 ? d.x + 14 : d.x, ly = d.y < 120 ? d.y + 34 + fs : d.y - 30;
          c.fillText(`${nm(d.i)} · ${Math.ceil(w.wo!.t)} s`, lx, ly);
        }
      } else {   // viditelná, nepřipojená
        const pul = 0.5 + 0.5 * Math.sin(T * 1.6 + d.i);
        c.fillStyle = "rgba(4,6,14,.35)"; c.beginPath(); c.arc(d.x, d.y, R * 0.7, 0, 7); c.fill();
        c.strokeStyle = `rgba(215,230,255,${0.6 + 0.3 * pul})`; c.lineWidth = 1.6; c.setLineDash([4, 4]); c.beginPath(); c.arc(d.x, d.y, R * 0.7, T * 0.3, T * 0.3 + 6.283); c.stroke(); c.setLineDash([]);
      }
    }
    // výpravy
    c.save(); c.globalCompositeOperation = "lighter";
    for (const x of w.ex) {
      const pts = routePts(x.p), f = x.t / x.d;
      c.setLineDash([2, 6]); c.strokeStyle = x.a ? "rgba(142,240,200,.35)" : "rgba(255,210,150,.4)"; c.lineWidth = 1; poly(c, pts); c.stroke(); c.setLineDash([]);
      for (let k = 0; k < 6; k++) {
        const [px, py] = along(pts, f - k * 0.012);
        c.globalAlpha = 1 - k / 6; c.fillStyle = x.a ? "#bff8e6" : "#ffe7c2"; c.beginPath(); c.arc(px, py, 2.6 - k * 0.3, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
    }
    c.restore();
    // náhled tažené trasy
    if (this.route && !v.passive) {
      const p = this.route, pts = routePts(p), ok = p.length >= 2 ? check(s, p) : "known";
      c.save(); c.lineCap = "round"; c.lineJoin = "round";
      c.strokeStyle = ok === "ok" ? "rgba(142,240,200,.9)" : p.length >= 2 ? "rgba(255,154,106,.85)" : "rgba(142,240,200,.5)"; c.lineWidth = 3; poly(c, pts); c.stroke();
      const last = NODES[p[p.length - 1]]; c.setLineDash([3, 5]); c.lineWidth = 1.2; c.beginPath(); c.moveTo(last.x, last.y); c.lineTo(M.x, M.y); c.stroke();
      c.restore();
      if (p.length >= 2) this.label(c, s, v, M.x + 16, M.y + 22, p);
    }
    if (s.r.cmb6) fin6.draw(c, s, v, M);
  },
  /** Cena, doba letu a zisk trasy u kurzoru. */
  label(c: CanvasRenderingContext2D, s: State, v: View, x: number, y: number, p: number[]) {
    const T = X6().tip, ok = check(s, p), g = gainOf(s, p);
    const l1 = ok === "ok" || ok === "cost" ? T.cost(`${num(routeCost(s, p))} M☉`, duration(flightTime(s, p))) : T[ok === "known" ? "known" : ok === "range" ? "range" : ok === "busy" ? "busy" : "hidden"];
    const l2 = ok === "cost" ? T.lack : g.nn || g.ne ? `${T.gain(g.nn, g.ne)} · ${lyR(pathLen(p))} / ${lyR(rangeOf(s))}` : "";
    box(c, v, x, y, [[l1, ok === "ok" ? "#d9dfec" : "#ffb08a"], [l2, "#8ef0c8"]]);
  },
  /** Popisek kupy pod kurzorem – kreslí se až po značkách misí. */
  tip(c: CanvasRenderingContext2D, s: State, v: View) {
    if (v.passive || this.route || s.r.cmb6 || this.hover < 0) return;
    const d = NODES[this.hover], T = X6().tip, H = NODES[HOME];
    const onN = nodeOn(s, d.i), wo = web(s).wo?.i === d.i;
    const far = Math.hypot(d.x - H.x, d.y - H.y);
    const rows: [string, string][] = [[d.i === HOME ? T.home : nm(d.i), "#d9dfec"]];
    if (wo && !onN) rows.push([T.window, "#ffb08a"]);
    if (onN) rows.push([d.i === HOME ? T.drag : `${T.on} · ${T.drag.toLowerCase()}`, "#8ef0c8"]);
    else { const p = bestPath(s, d.i); rows.push([T.click, "#f8c97c"]); if (p) rows.push([T.cost(`${num(routeCost(s, p))} M☉`, duration(flightTime(s, p))), "#8f9ab0"]); }
    if (d.i !== HOME && s.r.red6) rows.push([T.far(lyR(far)), "#8f9ab0"]);
    box(c, v, d.x + nodeR(s, d) + 10, d.y, rows);
  },
};
function poly(c: CanvasRenderingContext2D, pts: [number, number][]) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let k = 1; k < pts.length - 1; k++) { const mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2; c.quadraticCurveTo(pts[k][0], pts[k][1], mx, my); }
  c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
}
function box(c: CanvasRenderingContext2D, v: View, x: number, y: number, rows: [string, string][]) {
  rows = rows.filter((r) => r[0]);
  const fs = 13 / Math.max(v.sx, 0.5);
  c.font = `${fs}px ${MONO}`; c.textAlign = "left";
  const w = Math.max(...rows.map((r) => measureSup(c, r[0]))) + fs * 1.2, h = fs * (0.9 + 1.25 * rows.length);
  if (x + w > 1590) x = x - w - 40;
  const top = Math.min(985 - h, Math.max(10, y - h / 2));
  c.fillStyle = "rgba(10,12,20,.88)"; c.fillRect(x, top, w, h);
  rows.forEach((r, k) => { c.fillStyle = r[1]; fillSup(c, r[0], x + fs * 0.6, top + fs * (1.35 + 1.25 * k)); });
}
void linked;
