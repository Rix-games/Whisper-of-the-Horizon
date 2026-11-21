// Kapitola 6 – finále: reliktní záření se odhaluje ve třech vrstvách.
// 1 Dipól: tahem napříč oblohou vyrovnáš teplou a studenou polovinu (náš pohyb k Velkému atraktoru).
// 2 Popředí: držením nad zářícím pásem odečteš světlo Mléčné dráhy (tkalci pomáhají sami).
// 3 Kruhy: drž na středu kandidáta, dokud se signál nesečte. Skutečný kruh zazvoní, šum jen vybledne (bez trestu).
//   Kruhy za sebou bez šumu = řetěz, signál se sčítá rychleji. 7 kruhů → konec kapitoly (okno).
import { Input, View, ftxt, sparks, MONO, SANS } from "./fx";
import { rnd, mulberry } from "../core/rng";
import { emit } from "../core/bus";
import { img } from "../ui/img";
import { tx } from "../i18n";
import { fixed, pct } from "../core/format";
import type { State } from "../core/state";

const X6 = () => (tx(6) as any).fin;
const DIP = 3.36;            // amplituda dipólu reliktního záření (mK)
const AX = -0.45;            // směr teplé strany (k Velkému atraktoru)
const band = (x: number) => 520 + 170 * Math.sin(x / 1600 * Math.PI * 1.3 + 0.4);
type Cand = { x: number; y: number; r: number; real: boolean; p: number; fade: number };

let CMB: HTMLCanvasElement | null = null;
/** Skvrnitá textura reliktního záření, když chybí obrázek kap6-relikt. */
function cmbTex() {
  if (CMB || typeof document === "undefined") return CMB;
  const cv = document.createElement("canvas"); cv.width = 880; cv.height = 550;
  const g = cv.getContext("2d")!, r = mulberry(61);
  g.fillStyle = "#101826"; g.fillRect(0, 0, 880, 550);
  for (let k = 0; k < 2600; k++) {
    const x = r() * 880, y = r() * 550, rad = 4 + Math.pow(r(), 2.5) * 46, warm = r() < 0.5;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, warm ? `rgba(242,166,90,${0.08 + r() * 0.12})` : `rgba(40,120,150,${0.08 + r() * 0.14})`); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  return (CMB = cv);
}

export const fin6 = {
  T: 0, cells: [] as number[], cand: [] as Cand[], chain: 0, last: null as null | { x: number; y: number }, brush: 0, held: -1,
  reset() { this.T = 0; this.cells = []; this.cand = []; this.chain = 0; this.last = null; this.held = -1; },
  layer(s: State) { return s.prog.f6 || 0; },
  init(s: State) {
    if (s.prog.dp6 == null) s.prog.dp6 = 1;
    if (!this.cells.length) { const left = 1 - (s.prog.fg6 || 0); this.cells = new Array(40).fill(Math.max(0, left)); }
  },
  down(s: State, M: Input) { this.last = { x: M.x, y: M.y }; },
  up(_s?: State, _M?: Input) { this.last = null; this.held = -1; },
  update(s: State, dt: number, M: Input) {
    this.init(s); this.T += dt;
    const L = this.layer(s), X = X6();
    if (L === 0) {   // dipól: tah ve směru teplá → studená strana
      if (M.down && this.last) {
        const dx = M.x - this.last.x, dy = M.y - this.last.y, proj = -(dx * Math.cos(AX) + dy * Math.sin(AX));
        if (proj > 0) s.prog.dp6 = Math.max(0, s.prog.dp6! - proj / 1400);
        this.last = { x: M.x, y: M.y };
      }
      if (s.prog.dp6! <= 0.02) { s.prog.dp6 = 0; s.prog.f6 = 1; ftxt(800, 470, X.done[0], "#8ef0c8"); sparks(800, 500, 60, "#cfe8ff", 260); emit("fin6", "1"); }
    } else if (L === 1) {   // popředí: štětec u kurzoru + tkalci
      const brush = (x: number, k: number) => { for (let i = 0; i < 40; i++) { const cx = 20 + i * 40, d = Math.abs(cx - x); if (d < 110) this.cells[i] = Math.max(0, this.cells[i] - k * (1 - d / 110) * dt); } };
      if (M.down && Math.abs(M.y - band(M.x)) < 140) brush(M.x, 0.9);
      const wv = s.b.weave6 || 0;
      if (wv) { this.brush = (this.brush + dt * 120) % 1700; brush(this.brush - 50, 0.12 * wv); }
      const left = this.cells.reduce((a, b) => a + b, 0) / 40;
      s.prog.fg6 = 1 - left;
      if (left < 0.04) { s.prog.f6 = 2; s.prog.fg6 = 1; ftxt(800, 470, X.done[1], "#8ef0c8"); emit("fin6", "2"); }
    } else if (L === 2) {   // kruhy
      while (this.cand.filter((c) => c.fade === 0).length < 4) {
        const real = rnd() < 0.42 + 0.06 * Math.min(4, this.chain);
        this.cand.push({ x: 220 + rnd() * 1160, y: 140 + rnd() * 700, r: 38 + rnd() * 50, real, p: 0, fade: 0 });
      }
      this.held = -1;
      if (M.down) this.cand.forEach((c, k) => { if (!c.fade && Math.hypot(M.x - c.x, M.y - c.y) < c.r) this.held = k; });
      const c = this.cand[this.held];
      if (c) {
        c.p += dt / 2.2 * (1 + 0.25 * this.chain) * (1 + 0.2 * (s.b.loop6 || 0));
        if (c.p >= 1) {
          c.fade = 0.001;
          if (c.real) {
            s.prog.rg6 = (s.prog.rg6 || 0) + 1; this.chain++;
            const k = s.prog.rg6 - 1; s.prog["rx" + k] = Math.round(c.x); s.prog["ry" + k] = Math.round(c.y); s.prog["rr" + k] = Math.round(c.r);
            ftxt(c.x, c.y - c.r - 10, `${X.found} · výkon ×1,1`, "#8ef0c8"); sparks(c.x, c.y, 40, "#cfe8ff", 200); emit("ring6", String(s.prog.rg6));
          } else { this.chain = 0; ftxt(c.x, c.y - c.r - 10, X.noise, "#9aa6bd"); }
          this.held = -1;
        }
      }
      for (const q of this.cand) if (q.fade) q.fade += dt;
      this.cand = this.cand.filter((q) => q.fade < 1.2);
      if ((s.prog.rg6 || 0) >= 7) { s.prog.f6 = 3; emit("end6"); }
    }
  },
  cursor(s: State, M: Input) { return this.layer(s) === 0 ? (M.down ? "grabbing" : "grab") : "crosshair"; },
  draw(c: CanvasRenderingContext2D, s: State, v: View, M: Input) {
    this.init(s);
    const a = Math.min(1, this.T / 3), L = this.layer(s), X = X6(), T = v.T;
    const im = img("cmb6") || cmbTex();
    c.save(); c.globalAlpha = a;
    if (im) c.drawImage(im, -300, -115, 2200, 1229);
    // dipól: teplá a studená polovina
    const dp = s.prog.dp6 ?? 1;
    if (dp > 0) {
      const cx = 800, cy = 500, ux = Math.cos(AX) * 900, uy = Math.sin(AX) * 900;
      const g = c.createLinearGradient(cx + ux, cy + uy, cx - ux, cy - uy);
      g.addColorStop(0, `rgba(255,150,70,${0.55 * dp})`); g.addColorStop(0.5, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(60,120,255,${0.55 * dp})`);
      c.fillStyle = g; c.fillRect(-300, -115, 2200, 1229);
    }
    // popředí: pás Mléčné dráhy
    if (L <= 1) {
      c.globalCompositeOperation = "lighter";
      this.cells.forEach((k, i) => {
        if (k <= 0.01) return;
        const x = 20 + i * 40, y = band(x), R = 120;
        const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(255,225,200,${0.3 * k})`); g.addColorStop(0.5, `rgba(230,170,200,${0.12 * k})`); g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2);
      });
      c.globalCompositeOperation = "source-over";
      if (L === 1 && s.b.weave6) { const bx = this.brush - 50; c.strokeStyle = "rgba(142,240,200,.5)"; c.lineWidth = 1.5; c.beginPath(); c.arc(bx, band(bx), 40, 0, 7); c.stroke(); }
    }
    // nalezené kruhy (trvale) a kandidáti
    c.globalCompositeOperation = "lighter";
    for (let k = 0; k < (s.prog.rg6 || 0); k++) rings(c, s.prog["rx" + k], s.prog["ry" + k], s.prog["rr" + k], 0.55 + 0.25 * Math.sin(T * 0.86 + k), "142,240,200");
    if (L === 2) for (const q of this.cand) {
      const f = q.fade ? Math.max(0, 1 - q.fade / 1.2) : 1, base = q.fade && q.real ? 0.9 : 0.22 + 0.5 * q.p;
      rings(c, q.x, q.y, q.r, base * f, q.fade && q.real ? "142,240,200" : "220,230,255", !q.real && q.p > 0.5);
      if (q.p > 0 && !q.fade) { c.strokeStyle = "rgba(255,210,122,.9)"; c.lineWidth = 2.5; c.beginPath(); c.arc(q.x, q.y, q.r + 8, -Math.PI / 2, -Math.PI / 2 + 6.283 * q.p); c.stroke(); }
    }
    c.globalCompositeOperation = "source-over";
    // nápověda vrstvy
    if (L < 3 && !v.passive) {
      const t = L === 0 ? X.dip(fixed(DIP * dp, 2)) : L === 1 ? X.fg(pct(s.prog.fg6 || 0)) : X.ring(s.prog.rg6 || 0, this.chain);
      const fs = 15 / Math.max(v.sx, 0.5);
      c.font = `600 ${fs * 1.1}px ${SANS}`; c.textAlign = "center"; c.fillStyle = "#ffd27a"; c.fillText(X.title(L + 1) + " · " + X.layer[L], 800, 40);
      c.font = `${fs}px ${MONO}`; c.fillStyle = "rgba(10,12,20,.75)"; const w = c.measureText(t).width + fs * 1.4; c.fillRect(800 - w / 2, 52, w, fs * 1.8);
      c.fillStyle = "#e8eaf8"; c.fillText(t, 800, 52 + fs * 1.25); c.textAlign = "left";
    }
    c.restore();
    void M;
  },
};
function rings(c: CanvasRenderingContext2D, x: number, y: number, r: number, a: number, col: string, wobble = false) {
  for (let k = 0; k < 3; k++) {
    c.strokeStyle = `rgba(${col},${a * (1 - k * 0.25)})`; c.lineWidth = 1.6 - k * 0.3;
    c.beginPath();
    if (wobble) c.ellipse(x, y, r * (1 - k * 0.28) * 1.08, r * (1 - k * 0.28) * 0.9, k, 0, 7);
    else c.arc(x, y, r * (1 - k * 0.28), 0, 7);
    c.stroke();
  }
}
