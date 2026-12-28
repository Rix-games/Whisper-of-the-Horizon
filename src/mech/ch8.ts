// Kapitola 8 – Rozsvícení vesmíru: šest epoch mlhy, tlak a komíny, kaskády, slučování sítí bublin, výtrysky kvasarů.
import { Mech, Input, View, ftxt, sparks, SANS } from "./fx";
import { on } from "../core/bus";
import { rnd } from "../core/rng";
import { EP, RT8, W8, H8, RES8, GW, GH, dawn, isOn, awake, gals, epOf, igniteHand, fireJet, step8, pumpMax, press, release, jumpOf, quality, pierced, resetRun, T8 } from "../chapters/ch8";
import { tx } from "../i18n";
import type { State } from "../core/state";

const X8 = () => tx(8) as any;
type Fl = { x: number; y: number; r: number; t: number; col: string };
let lastS: State | null = null, flashes: Fl[] = [], netF: { mem: number[]; t: number; big: boolean } | null = null, epT = 0, cones: { x: number; y: number; r: number; a: number; t: number; good: boolean }[] = [], dryT = 0;
on((e) => {
  if (!lastS || lastS.ch !== 8) return;
  if (e.type === "epoch8") { epT = 2.4; flashes = []; cones = []; netF = null; return; }
  if (e.type === "perc8") { ftxt(W8 / 2, H8 / 2, X8().perc, "#ffd27a"); return; }
  const g = gals(lastS)[+e.id!]; if (!g) return;
  if (e.type === "ign8") { const k = e.v || 0; sparks(g.x, g.y, g.q ? 30 : 10, g.q ? "#ffd27a" : "#aac8ff", g.q ? 200 : 110); if (k >= 3) ftxt(g.x, g.y - 12, X8().casc(k), "#ffd27a"); }
  if (e.type === "jet8") { ftxt(g.x, g.y - 16, X8().jet, "#ffd27a"); sparks(g.x, g.y, 50, "#ffd27a", 260); }
  if (e.type === "wake8") { ftxt(g.x, g.y - 14, X8().wake, "#ffd27a"); sparks(g.x, g.y, 24, "#ffd27a", 120); }
  if (e.type === "dry8" && dryT <= 0) { dryT = 1.2; ftxt(g.x, g.y - 18, X8().dry, "#9aa6bd"); }
  if (e.type === "chim8") {
    const good = e.v > 0; cones.push({ x: g.x, y: g.y, r: dawn(lastS).r[g.i], a: (g.i * 2.4) % 6.283, t: 0, good });
    sparks(g.x, g.y, good ? 34 : 12, good ? "#ffe6a8" : "#aac8ff", good ? 240 : 130);
    if (good) ftxt(g.x, g.y - 20, X8().chim(e.v), "#8ef0c8");
  }
  if (e.type === "achim8") cones.push({ x: g.x, y: g.y, r: dawn(lastS).r[g.i], a: (g.i * 2.4) % 6.283, t: 0.2, good: false });
  if (e.type === "merge8") {
    const { small, big, mem } = e.v; netF = { mem, t: 1, big: small >= 4 };
    if (small >= 2) { const m = mem.map((k: number) => gals(lastS!)[k]); ftxt(m.reduce((a: number, h: any) => a + h.x, 0) / m.length, m.reduce((a: number, h: any) => a + h.y, 0) / m.length, X8().merge(big, small), small >= 4 ? "#ffd27a" : "#cfe0ff"); }
    if (small >= 4) for (const k of mem) { const h = gals(lastS)[k]; sparks(h.x, h.y, 6, "#cfe0ff", 160); }
  }
});
const pickGal = (s: State, x: number, y: number, r: number, f: (i: number) => boolean) => { let b = null as any, bd = r; for (const g of gals(s)) if (f(g.i)) { const d = Math.hypot(g.x - x, g.y - y); if (d < bd) { bd = d; b = g; } } return b; };
/** Co je pod kurzorem: nejdřív galaxie samotná, pak bublina, ve které kurzor leží (nejbližší střed). */
function under(s: State, x: number, y: number) {
  const g = pickGal(s, x, y, 30, () => true); if (g) return g;
  const d = dawn(s); let b = null as any, bd = 1e9;
  for (const h of gals(s)) if (isOn(s, h.i)) { const dd = Math.hypot(h.x - x, h.y - y); if (dd < d.r[h.i] && dd < bd) { bd = dd; b = h; } }
  return b;
}
const jetReady = (s: State, g: any) => g.q && awake(s, g.i) && isOn(s, g.i) && dawn(s).j[g.i] === undefined;
/** Kolik cizích bublin a galaxií v mlze by skok zasáhl. */
function touches(s: State, i: number, r: number) {
  const d = dawn(s), g = gals(s)[i]; const nets = new Set<number>(); let dark = 0;
  for (const h of gals(s)) { if (h.i === i) continue; const D = Math.hypot(h.x - g.x, h.y - g.y); if (isOn(s, h.i)) { if (D < r + d.r[h.i] && RT8.net[h.i] !== RT8.net[i]) nets.add(RT8.net[h.i]); } else if (D < r) dark++; }
  return { nets: nets.size, dark };
}

export const usvit: Mech & { tip(c: CanvasRenderingContext2D, s: State, v: View): void } = {
  reset() { resetRun(); flashes = []; cones = []; netF = null; epT = 0; },
  update(s: State, dt: number, inp: Input) {
    lastS = s;
    if (RT8.hold >= 0 && !inp.down) release(s);
    step8(s, dt);
    epT = Math.max(0, epT - dt); dryT -= dt;
    if (netF && (netF.t -= dt * 1.1) <= 0) netF = null;
    for (let i = cones.length - 1; i >= 0; i--) if ((cones[i].t += dt * 1.6) > 1) cones.splice(i, 1);
  },
  down(s: State, inp: Input) {
    const g = under(s, inp.x, inp.y); if (!g) return;
    if (jetReady(s, g) && Math.hypot(g.x - inp.x, g.y - inp.y) < 30) { RT8.aim = g.i; return; }
    if (!isOn(s, g.i)) igniteHand(s, g.i); else press(s, g.i);
  },
  up(s: State, inp: Input) {
    if (RT8.aim >= 0) { const g = gals(s)[RT8.aim]; if (Math.hypot(inp.x - g.x, inp.y - g.y) > 24) fireJet(s, g.i, Math.atan2(inp.y - g.y, inp.x - g.x)); RT8.aim = -1; }
    else release(s);
  },
  cursor(s: State, inp: Input) { return under(s, inp.x, inp.y) ? "pointer" : "crosshair"; },
  draw(c: CanvasRenderingContext2D, s: State, v: View, inp: Input) {
    const d = dawn(s), T = v.T, px = 1 / Math.max(v.sx, 0.5), G = gals(s), e = epOf(s), E = EP[e];
    c.fillStyle = "#03040a"; c.fillRect(-3000, -3000, 8000, 8000);
    c.save();
    // průhledná místa: záře bublin (síť, která se právě sloučila, zableskne)
    for (const g of G) if (isOn(s, g.i)) {
      const r = d.r[g.i], qq = g.q && awake(s, g.i), fl = netF && netF.mem.includes(g.i) ? netF.t : 0, gr = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, r);
      gr.addColorStop(0, qq ? "rgba(255,200,130,.26)" : `rgba(150,190,255,${0.18 + fl * 0.3})`); gr.addColorStop(0.85, qq ? "rgba(255,180,110,.10)" : `rgba(110,150,240,${0.09 + fl * 0.3})`); gr.addColorStop(1, "rgba(110,150,240,0)");
      c.fillStyle = gr; c.beginPath(); c.arc(g.x, g.y, r, 0, 7); c.fill();
    }
    drawFog(c, s, e);
    for (const q of E.clouds) { const p = pierced(s, q), gr = c.createRadialGradient(q.x, q.y, q.r * 0.2, q.x, q.y, q.r); gr.addColorStop(0, `rgba(150,60,60,${p ? 0.08 : 0.34})`); gr.addColorStop(1, "rgba(150,60,60,0)"); c.fillStyle = gr; c.beginPath(); c.arc(q.x, q.y, q.r, 0, 7); c.fill(); }
    c.globalCompositeOperation = "lighter";
    for (const key in d.j) { const [a, l] = d.j[key], g = G[+key], x0 = g.x - Math.cos(a) * l, y0 = g.y - Math.sin(a) * l, x1 = g.x + Math.cos(a) * l, y1 = g.y + Math.sin(a) * l, gr = c.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, "rgba(255,215,150,0)"); gr.addColorStop(0.5, "rgba(255,225,170,.75)"); gr.addColorStop(1, "rgba(255,215,150,0)"); c.strokeStyle = gr; for (const w of [12, 3]) { c.globalAlpha = w > 5 ? 0.3 : 1; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } c.globalAlpha = 1; }
    // komíny: dva protilehlé kužely
    for (const k of cones) { const L = k.r * (0.6 + 0.8 * Math.sqrt(k.t)) + 30, w = 0.24; c.fillStyle = k.good ? `rgba(255,228,160,${0.5 * (1 - k.t)})` : `rgba(160,195,255,${0.28 * (1 - k.t)})`; for (const o of [0, Math.PI]) { c.beginPath(); c.moveTo(k.x, k.y); c.arc(k.x, k.y, L, k.a + o - w, k.a + o + w); c.closePath(); c.fill(); } }
    c.globalCompositeOperation = "source-over";
    for (const g of G) if (isOn(s, g.i)) { const S = RT8.size[g.i] || 1, fl = netF && netF.mem.includes(g.i) ? netF.t : 0; c.strokeStyle = g.q && awake(s, g.i) ? "rgba(255,210,140,.4)" : `rgba(160,195,255,${Math.min(0.5, 0.16 + 0.05 * Math.log2(S)) + fl * 0.5})`; c.lineWidth = (1 + fl * 2) * px; c.beginPath(); c.arc(g.x, g.y, d.r[g.i], 0, 7); c.stroke(); }
    // galaxie
    for (const g of G) {
      const lit = isOn(s, g.i), qq = g.q && awake(s, g.i), hot = RT8.hot[g.i] || 0;
      c.fillStyle = qq ? "#ffd27a" : lit ? "#eef3ff" : "rgba(130,170,255,.8)";
      c.beginPath(); c.arc(g.x, g.y, (qq ? 6 : lit ? 4 : 3.4 + 0.6 * Math.sin(T * 1.5 + g.i)) * px * 1.3, 0, 7); c.fill();
      if (!lit) { c.strokeStyle = "rgba(130,170,255,.28)"; c.lineWidth = px; c.beginPath(); c.arc(g.x, g.y, 10 * px, 0, 7); c.stroke(); }
      if (hot > 0) { c.strokeStyle = `rgba(142,240,200,${hot / T8.hot})`; c.lineWidth = 2 * px; c.beginPath(); c.arc(g.x, g.y, (12 + 14 * (1 - hot / T8.hot)) * px, 0, 7); c.stroke(); }
      if (jetReady(s, g)) { c.strokeStyle = `rgba(255,210,122,${0.5 + 0.5 * Math.sin(T * 4)})`; c.lineWidth = 1.5 * px; c.beginPath(); c.arc(g.x, g.y, 17 * px, 0, 7); c.stroke(); }
    }
    if (!v.passive) {
      if (RT8.aim >= 0) { const g = G[RT8.aim], a = Math.atan2(inp.y - g.y, inp.x - g.x), L = T8.jet; c.setLineDash([6, 6]); c.strokeStyle = "rgba(255,210,122,.85)"; c.lineWidth = 1.5 * px; c.beginPath(); c.moveTo(g.x - Math.cos(a) * L, g.y - Math.sin(a) * L); c.lineTo(g.x + Math.cos(a) * L, g.y + Math.sin(a) * L); c.stroke(); c.setLineDash([]); }
      if (RT8.hold >= 0) this.gauge(c, s, px);
      else if (inp.inside) { const g = under(s, inp.x, inp.y); if (g) { c.strokeStyle = "rgba(230,238,255,.6)"; c.lineWidth = px; c.beginPath(); c.arc(g.x, g.y, 24 * px, 0, 7); c.stroke(); } }
    }
    this.strips(c, s, px);
    if (epT > 0) { c.fillStyle = `rgba(220,232,255,${Math.min(0.75, Math.max(0, epT - 1.4) * 0.8)})`; c.fillRect(-3000, -3000, 8000, 8000); c.globalAlpha = Math.min(1, epT); c.textAlign = "center"; c.font = `600 ${34 * px}px ${SANS}`; c.fillStyle = "#eef3ff"; c.fillText(X8().phase[e].n, W8 / 2, H8 / 2 - 6 * px); c.font = `${16 * px}px ${SANS}`; c.fillStyle = "#cfd9ee"; c.fillText(X8().rule[e], W8 / 2, H8 / 2 + 26 * px); c.globalAlpha = 1; }
    c.restore();
  },
  /** Kruh tlaku se zeleným pásmem, budoucí okraj bubliny a co skok zasáhne. */
  gauge(this: any, c: CanvasRenderingContext2D, s: State, px: number) {
    const g = gals(s)[RT8.hold], d = dawn(s), a0 = -Math.PI / 2, R = 30 * px, full = Math.PI * 2 / T8.pMax, q = quality(RT8.p), good = q === 1, r1 = d.r[g.i] + jumpOf(s, g.i, q);
    c.setLineDash([5 * px, 6 * px]); c.strokeStyle = good ? "rgba(142,240,200,.8)" : "rgba(230,238,255,.4)"; c.lineWidth = 1.5 * px; c.beginPath(); c.arc(g.x, g.y, r1, 0, 7); c.stroke(); c.setLineDash([]);
    c.lineWidth = 6 * px; c.strokeStyle = "rgba(10,14,28,.75)"; c.beginPath(); c.arc(g.x, g.y, R, 0, 7); c.stroke();
    c.strokeStyle = "rgba(142,240,200,.75)"; c.beginPath(); c.arc(g.x, g.y, R, a0 + T8.z0 * full, a0 + T8.z1 * full); c.stroke();
    c.lineWidth = 3 * px; c.strokeStyle = good ? "#eafff6" : RT8.p > T8.z1 ? "#f2a65a" : "#cfe0ff"; c.beginPath(); c.arc(g.x, g.y, R, a0, a0 + Math.min(RT8.p, T8.pMax) * full); c.stroke();
    const t = touches(s, g.i, r1), txt = t.nets ? X8().willMerge(t.nets) : t.dark ? X8().willLight(t.dark) : "";
    if (txt) { c.font = `600 ${14 * px}px ${SANS}`; c.textAlign = "center"; c.fillStyle = "rgba(0,0,0,.7)"; c.fillText(txt, g.x + px, g.y - R - 11 * px); c.fillStyle = "#ffd27a"; c.fillText(txt, g.x, g.y - R - 12 * px); }
  },
  /** Dole: zásobník záření a proužky hotových epoch (dál svítí a vydělávají). */
  strips(this: any, c: CanvasRenderingContext2D, s: State, px: number) {
    const d = dawn(s), e = epOf(s), y = H8 - 22 * px, f = d.pump / pumpMax(s), w = 190 * px, x0 = 18 * px;
    c.fillStyle = "rgba(6,9,20,.72)"; c.fillRect(x0 - 6 * px, y - 20 * px, w + 12 * px, 34 * px);
    c.font = `${12 * px}px ${SANS}`; c.textAlign = "left"; c.fillStyle = "#b9c6e2"; c.fillText(X8().tip.pump, x0, y - 6 * px);
    c.fillStyle = "rgba(255,255,255,.14)"; c.fillRect(x0, y, w, 6 * px); c.fillStyle = d.pump < T8.cost ? "#7d89a6" : "#8fb8ff"; c.fillRect(x0, y, w * f, 6 * px);
    c.fillStyle = "rgba(6,9,20,.9)"; for (let k = T8.cost; k < pumpMax(s); k += T8.cost) c.fillRect(x0 + (w * k) / pumpMax(s), y, px, 6 * px);
    if (RT8.combo > 0) { c.textAlign = "right"; c.fillStyle = "#8ef0c8"; c.fillText(X8().combo(RT8.combo), x0 + w, y - 6 * px); }
    for (let k = 0; k < e; k++) { const x = W8 - (18 + (e - k) * 58) * px; c.fillStyle = "rgba(255,255,255,.14)"; c.fillRect(x, y, 50 * px, 6 * px); c.fillStyle = `hsl(${220 - k * 34} 80% 76%)`; c.fillRect(x, y, 50 * px * (d.fr[k] || 0), 6 * px); }
  },
  tip(c: CanvasRenderingContext2D, s: State, v: View) { /* galaxie se čtou samy */ },
  bot(this: any, s: State, dt: number, inp: Input) {
    const d = dawn(s), G = gals(s); inp.inside = true;
    if (RT8.hold >= 0) { inp.down = true; if (RT8.p >= RT8.botP) { inp.down = false; release(s); RT8.botT = 0.7; } return; }
    inp.down = false; RT8.botT -= dt; if (RT8.botT > 0) return;
    RT8.botT = 0.5;
    const q = G.find((g) => jetReady(s, g));
    if (q) { let ba = 0, bv = -1; for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 12; let v = 0; for (const h of G) if (!isOn(s, h.i)) { const dx = h.x - q.x, dy = h.y - q.y; if (Math.abs(dx * Math.cos(a) + dy * Math.sin(a)) < T8.jet && Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)) < 46) v++; } for (const cl of EP[epOf(s)].clouds) if (Math.abs(-(cl.x - q.x) * Math.sin(a) + (cl.y - q.y) * Math.cos(a)) < 60) v += 3; if (v > bv) { bv = v; ba = a; } } fireJet(s, q.i, ba); return; }
    if (!d.on.includes("1")) { igniteHand(s, G[Math.floor(rnd() * G.length)].i); return; }
    if (d.pump < T8.cost) return;
    let best = -1, bv = -1;
    for (const g of G) if (isOn(s, g.i)) { const r = d.r[g.i] + jumpOf(s, g.i, 1), t = touches(s, g.i, r), room = T8.rMax - d.r[g.i]; const v = t.nets * 3 + t.dark * 2 + room / 60 + rnd() * 0.5; if (v > bv) { bv = v; best = g.i; } }
    const dark = G.filter((g) => !isOn(s, g.i));
    if (dark.length && (bv < 1.5 || rnd() < 0.12)) { igniteHand(s, dark[Math.floor(rnd() * dark.length)].i); return; }
    if (best >= 0) { press(s, best); RT8.botP = 0.87 + (rnd() - 0.5) * 0.3; inp.down = true; }
  },
} as any;

// ---------- mlha: hladká textura podle hustoty, bubliny a výtrysky se z ní vykrajují s měkkým okrajem ----------
const FM = 18, FK = 0.5;   // přesah za okraj scény (buňky), rozlišení plátna
let fogS: HTMLCanvasElement | null = null, fogB: HTMLCanvasElement | null = null, fogE = -1, fogKey = "";   // plátno se překreslí, jen když se změní bubliny nebo výtrysky
function drawFog(c: CanvasRenderingContext2D, s: State, e: number) {
  const w = GW + 2 * FM, h = GH + 2 * FM, d = dawn(s), G = gals(s), E = EP[e];
  if (!fogS || !fogB || fogE !== e) {
    fogS = fogS || document.createElement("canvas"); fogB = fogB || document.createElement("canvas"); fogE = e; fogKey = "";
    fogS.width = w; fogS.height = Math.ceil(h); fogB.width = Math.ceil(w * RES8 * FK); fogB.height = Math.ceil(fogS.height * RES8 * FK);
    const g = fogS.getContext("2d")!, im = g.createImageData(w, fogS.height);
    for (let j = 0; j < fogS.height; j++) for (let i = 0; i < w; i++) {
      const x = (i - FM) * RES8, y = (j - FM) * RES8, dd = E.dens(Math.max(0, Math.min(W8, x)), Math.max(0, Math.min(H8, y))), k = (j * w + i) * 4;
      const ox = Math.max(0, -x, x - W8) / (FM * RES8), oy = Math.max(0, -y, y - H8) / (FM * RES8), fade = Math.max(0, 1 - Math.hypot(ox, oy) * 1.08);
      im.data[k] = 40 + 46 * dd; im.data[k + 1] = 22 + 12 * dd; im.data[k + 2] = 38 + 8 * dd; im.data[k + 3] = 255 * (0.74 + 0.2 * dd) * fade * fade * (3 - 2 * fade);
    }
    g.putImageData(im, 0, 0);
  }
  const place = () => c.drawImage(fogB!, -FM * RES8, -FM * RES8, fogB!.width / FK, fogB!.height / FK);
  let key = RT8.jetKey + "|" + RT8.jets.length; for (const g of G) if (isOn(s, g.i)) key += "," + Math.round(d.r[g.i]);
  if (key === fogKey) { place(); return; }
  fogKey = key;
  const b = fogB.getContext("2d")!; b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = "source-over"; b.clearRect(0, 0, fogB.width, fogB.height);
  b.imageSmoothingEnabled = true; b.imageSmoothingQuality = "high"; b.drawImage(fogS, 0, 0, fogB.width, fogB.height);
  b.setTransform(FK, 0, 0, FK, FM * RES8 * FK, FM * RES8 * FK); b.globalCompositeOperation = "destination-out";
  const hole = (x: number, y: number, r: number) => { const g = b.createRadialGradient(x, y, r * 0.72, x, y, r * 1.06); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.75, "rgba(0,0,0,.6)"); g.addColorStop(1, "rgba(0,0,0,0)"); b.fillStyle = g; b.beginPath(); b.arc(x, y, r * 1.06, 0, 7); b.fill(); };
  for (const g of G) if (isOn(s, g.i)) hole(g.x, g.y, d.r[g.i]);
  for (const j of RT8.jets) hole(j.x, j.y, j.r);
  place();
}
