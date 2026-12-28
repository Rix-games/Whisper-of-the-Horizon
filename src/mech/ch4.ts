// Kapitola 4 – Galaxie: svazek nabíjí hvězdy, puštění zažehne vlnu osídlení, která skáče po nabitých sousedech; sondy a majáky.
import { Mech, Input, View, ftxt, sparks, MONO } from "./fx";
import { rnd, mulberry, angDiff } from "../core/rng";
import { power, gain } from "../core/engine";
import { tx } from "../i18n";
import { isOn, setOn, spreadMult, needOf, inZone, zoneR, maturity, matureT, sailPassive, T4 } from "../chapters/ch4";
import { galaxyNodes, GNode, GIMG } from "../core/galaxy";
import { img } from "../ui/img";
import { count } from "../core/format";
import type { State } from "../core/state";

export const GCX = 780, GCY = 500, RG = 600, TILT = 0.6;
const lv = (s: State, id: string) => s.b[id] || 0;
export const gsp = (n: { x: number; y: number }) => [GCX + n.x * RG, GCY + n.y * RG * TILT];
const need = (n: GNode) => needOf(n.stars);

let tex: HTMLCanvasElement | null = null, lit: HTMLCanvasElement | null = null, litKey = "";

export const galaxie: Mech & any = {
  threads: [] as any[], trails: [] as any[], beacons: [] as any[], beamOn: null as any, hover: null as GNode | null, coreT: 0, waves: [] as any[], rings: [] as any[], pre: { t: 0, i: -1, c: 0, links: [] as number[][] },
  reset() { this.threads = []; this.trails = []; this.beacons = []; this.beamOn = null; this.waves = []; this.rings = []; this.bt = null; this.chT = 0; },
  reachPx(s: State) { return RG * (T4.reach[0] + T4.reach[1] * lv(s, "reach")); },
  nearestOn(s: State, x: number, y: number) {
    let best: GNode | null = null, bd = 1e9;
    for (const n of galaxyNodes()) if (isOn(s, n.i)) { const p = gsp(n), d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = n; } }
    return best || galaxyNodes()[0];
  },
  found(s: State, n: GNode, how: string) {
    setOn(s, n.i);
    const p = gsp(n); sparks(p[0], p[1], how === "wave" ? 12 : 4, "#ffe2b0", 60);
  },
  beam(s: State, o: GNode, ang: number, len: number, pw: number, dt: number, how: string) {
    const op = gsp(o), half = 0.11;
    for (const n of galaxyNodes()) {
      if (isOn(s, n.i) || !inZone(s, n.i)) continue;
      const p = gsp(n), dx = p[0] - op[0], dy = p[1] - op[1], d = Math.hypot(dx, dy);
      if (d > len || d < 1) continue;
      if (Math.abs(angDiff(Math.atan2(dy, dx), ang)) > half + 6 / d) continue;
      s.prog[n.i] = Math.max(s.prog[n.i] || 0, Math.min(T4.charge, (s.prog[n.i] || 0) + (dt * pw * (1 - (0.5 * d) / len)) / need(n)));
      (n as any).heat = 1;
    }
  },
  waveR(s: State) { return RG * (T4.waveR[0] + T4.waveR[1] * lv(s, "reach")); },
  /** Nabitá hvězda u kurzoru, kterou puštění zažehne. */
  charged(s: State, x: number, y: number, r = 34) { let b: GNode | null = null, bd = r; for (const n of galaxyNodes()) if (!isOn(s, n.i) && (s.prog[n.i] || 0) >= T4.charge - 0.03 && inZone(s, n.i)) { const p = gsp(n), d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; b = n; } } return b; },
  /** Předpověď vlny ze hvězdy i: kolik soustav osídlí a kudy poběží. */
  predict(s: State, i: number, lim = T4.waveMax, dec = 1) {
    const N = galaxyNodes(), R2 = this.waveR(s) ** 2, add: Record<number, number> = {}, q = [i], got = new Set([i]), links: number[][] = [];
    for (let k = 0; k < q.length; k++) { const p = gsp(N[q[k]]), imp = Math.min(T4.impMax, T4.imp * (1 + T4.impUp * (k + 1))) * dec;
      for (const m of N) { if (got.has(m.i) || isOn(s, m.i) || got.size >= lim) continue; const o = gsp(m); if ((o[0] - p[0]) ** 2 + ((o[1] - p[1]) / TILT) ** 2 > R2 || !inZone(s, m.i)) continue; add[m.i] = (add[m.i] || 0) + imp; if ((s.prog[m.i] || 0) + add[m.i] >= 1) { got.add(m.i); q.push(m.i); links.push([q[k], m.i]); } } }
    return { c: got.size, links };
  },
  /** Zažehne vlnu osídlení. Fronta se přehrává po 0,1 s, ať je vlna vidět. */
  ignite(s: State, n: GNode, hand: boolean) { this.waves.push({ q: [{ n, t: 0 }], got: new Set([n.i]), c: 0, list: [] as number[], hand, lim: hand ? T4.waveMax : 4, dec: hand ? 1 : 0.6, x: 0, y: 0 }); },
  stepWaves(s: State, dt: number) {
    const N = galaxyNodes(), R = this.waveR(s);
    for (const w of this.waves) {
      for (const e of w.q) e.t -= dt;
      while (w.q.length && w.q[0].t <= 0) {
        const n = w.q.shift().n; if (isOn(s, n.i)) continue;
        this.found(s, n, "wave"); w.c++; w.list.push(n.i);
        const p = gsp(n), imp = Math.min(T4.impMax, T4.imp * (1 + T4.impUp * w.c)) * w.dec; w.x = p[0]; w.y = p[1];
        this.rings.push({ x: p[0], y: p[1], t: 0, r: R });
        for (const m of N) {
          if (isOn(s, m.i) || w.got.has(m.i) || !inZone(s, m.i)) continue;
          const o = gsp(m); if (Math.hypot(o[0] - p[0], (o[1] - p[1]) / TILT) > R) continue;
          const v = (s.prog[m.i] || 0) + imp; (m as any).heat = 1;
          if (v >= 1 && w.got.size < w.lim) { w.got.add(m.i); w.q.push({ n: m, t: 0.1 + 0.05 * rnd() }); this.trails.push({ ax: p[0], ay: p[1], bx: o[0], by: o[1], t: 0 }); }
          s.prog[m.i] = Math.min(T4.charge, v);
        }
        w.q.sort((a: any, b: any) => a.t - b.t);
      }
      if (!w.q.length) {
        w.done = true;
        const ripe = Math.min(T4.ripeMax, T4.ripe * (w.c - 1)); if (ripe > 0) for (const i of w.list) if (s.prog["t" + i] != null) s.prog["t" + i] -= (ripe / 0.9) * matureT(s);
        const z = T4.waveS * sailPassive(s) * Math.pow(w.c, T4.waveP) * (w.hand ? 1 : 0.5); gain(s, "sails", z);
        if (w.hand) { if (w.c > 2) s.stats.sweeps++; const rec = w.c > (s.prog.cb4 || 0) && w.c > 4; s.prog.cb4 = Math.max(s.prog.cb4 || 0, w.c); ftxt(w.x, w.y - 22, (tx(4) as any).wave(w.c, count(z), rec ? Math.round(T4.rec * w.c * 100) : 0), w.c >= 15 ? "#ffd27a" : w.c >= 5 ? "#8ef0c8" : "#cfe0ff"); if (w.c >= 10) for (const i of w.list) { const p = gsp(N[i]); sparks(p[0], p[1], 5, "#ffd27a", 120); } }
      }
    }
    this.waves = this.waves.filter((w: any) => !w.done);
    for (const r of this.rings) r.t += dt * 1.8;
    this.rings = this.rings.filter((r: any) => r.t < 1);
  },
  down() { /* svazek běží v update */ },
  up(s: State, M: Input) { const n = this.charged(s, M.x, M.y); if (n) this.ignite(s, n, true); },
  update(s: State, dt: number, M: Input) {
    const N = galaxyNodes(), P = power(s);
    for (const n of N) (n as any).heat = Math.max(0, ((n as any).heat || 0) - dt * 2);
    this.beamOn = null;
    if (M.down) {
      const o = this.nearestOn(s, M.x, M.y), op = gsp(o), pl = (1 + 0.6 * lv(s, "power")) * (s.r.brake ? 1.5 : 1);
      const len = Math.min(Math.hypot(M.x - op[0], M.y - op[1]), this.reachPx(s));
      const drain = T4.beamDrain * P, ok = s.res.energy > 0;   // silnější svazek nestojí víc energie
      s.res.energy = Math.max(0, s.res.energy - drain * dt);
      const ang = Math.atan2(M.y - op[1], M.x - op[0]);
      this.beamOn = { o, ang, len, weak: !ok };
      this.beam(s, o, ang, len, pl * (ok ? 1 : 0.15), dt, "beam");
    }
    this.stepWaves(s, dt);
    // přirozené šíření a sondy
    const pr = lv(s, "probe"), spreadR = RG * (0.1 + 0.03 * pr);
    const chance = (0.006 + 0.006 * lv(s, "spread")) * (1 + T4.probe[0] * pr) * spreadMult(s);
    if (this.threads.length < 60) {
      for (const n of N) {
        if (!isOn(s, n.i) || rnd() > chance * dt * 10) continue;
        const p = gsp(n); let best: GNode | null = null, bd = spreadR;
        for (const m of N) {
          if (isOn(s, m.i) || (m as any).claim || !inZone(s, m.i)) continue;
          const q = gsp(m), d = Math.hypot(q[0] - p[0], q[1] - p[1]);
          if (d < bd && rnd() < 0.5) { bd = d; best = m; }
        }
        if (best) { (best as any).claim = n; this.threads.push({ a: n, b: best, fast: pr > 0 }); }
      }
    }
    for (const th of this.threads) {
      if (isOn(s, th.b.i)) { th.done = true; th.b.claim = null; continue; }
      const sp = (0.1 + 0.05 * lv(s, "spread")) * (1 + T4.probe[1] * pr) * spreadMult(s);
      s.prog[th.b.i] = (s.prog[th.b.i] || 0) + (dt * sp) / need(th.b);
      if (s.prog[th.b.i] >= 1) {
        this.found(s, th.b, "spread"); th.done = true; th.b.claim = null;
        if (th.fast) { const a = gsp(th.a), b = gsp(th.b); this.trails.push({ ax: a[0], ay: a[1], bx: b[0], by: b[1], t: 0 }); }
      }
    }
    this.threads = this.threads.filter((t: any) => !t.done);
    // automatické majáky (vidět až 16, každý zastupuje víc)
    const nb = lv(s, "beacon"), vb = Math.min(nb, 16), kb = nb > 16 ? nb / 16 : 1;
    while (this.beacons.length < vb) this.beacons.push({ n: null, t: 0, ang: null, base: 0 });
    for (const b of this.beacons) {
      if (!b.n || !isOn(s, b.n.i)) { const on = N.filter((n) => isOn(s, n.i)); b.n = on[(rnd() * on.length) | 0]; b.base = rnd() * 6.28; b.t = 0; }
      b.t += dt; b.ang = b.base + Math.sin(b.t * 0.35) * 1.1;
      this.beam(s, b.n, b.ang, this.reachPx(s) * 0.85, T4.beacon * (1 + 0.2 * lv(s, "power")) * Math.sqrt(kb), dt, "auto");
      // jednou za 14 s maják zažehne nabitou hvězdu ve svém dosahu (krátká vlna)
      b.ig = (b.ig || 0) + dt * Math.sqrt(kb);
      if (b.ig > 14) { const p = gsp(b.n), L = this.reachPx(s) * 0.85, n = this.charged(s, p[0] + Math.cos(b.ang) * L * 0.6, p[1] + Math.sin(b.ang) * L * 0.6, L * 0.6); if (n) { b.ig = 0; this.ignite(s, n, false); } }
      if (b.t > 14) b.n = null;
    }
    for (const t of this.trails) t.t += dt;
    this.trails = this.trails.filter((t: any) => t.t < 1.2);
    if (s.r.sgra) this.coreT += dt;
    this.hover = null;
    for (const n of N) { const p = gsp(n); if (Math.hypot(M.x - p[0], M.y - p[1]) < 12) { this.hover = n; break; } }
  },
  bot(s: State, dt: number, M: Input) {
    const N = galaxyNodes(), off = () => { if (M.down) { M.down = false; this.up(s, M); } };
    if (s.res.energy < power(s) * 4) { off(); return; }
    const reach = this.reachPx(s); this.chT = (this.chT || 0) + dt;
    const near = (n: GNode) => { const p = gsp(n), o = gsp(this.nearestOn(s, p[0], p[1])); return { p, o, d: Math.hypot(p[0] - o[0], p[1] - o[1]) }; };
    if (!this.bt || isOn(s, this.bt.i) || (s.prog[this.bt.i] || 0) >= T4.charge - 0.01) {
      const full = N.filter((n) => !isOn(s, n.i) && (s.prog[n.i] || 0) >= T4.charge - 0.03 && inZone(s, n.i));
      if (this.chT > 10 && full.length) {   // dost nabito: zažehni tam, kde vlna poběží nejdál
        let b = full[0], bc = 0; for (const n of full) { const c = this.predict(s, n.i).c; if (c > bc) { bc = c; b = n; } }
        if (bc >= 14 || this.chT > 28) { const p = gsp(b); M.x = p[0]; M.y = p[1]; M.down = true; off(); this.chT = 0; this.bt = null; return; }
      }
      let best: GNode | null = null, bv = 0; const an = this.an ? gsp(this.an) : null;
      for (const n of N) { if (isOn(s, n.i) || !inZone(s, n.i) || (s.prog[n.i] || 0) >= T4.charge - 0.03) continue; const q = near(n); if (q.d > reach - 16) continue; const v = (n.stars / need(n)) / (1 + (an ? Math.hypot(an[0] - q.p[0], an[1] - q.p[1]) / 60 : 0)); if (v > bv) { bv = v; best = n; } }
      if (!best) { if (full.length) this.chT = 99; else off(); this.bt = null; return; }
      if (this.chT < dt * 2 || !this.an) this.an = best;
      this.bt = best;
    }
    const q = near(this.bt), k = (q.d + 15) / Math.max(1, q.d); M.px = M.x; M.py = M.y; M.x = q.o[0] + (q.p[0] - q.o[0]) * k; M.y = q.o[1] + (q.p[1] - q.o[1]) * k; M.down = true;
  },
  cursor() { return "crosshair"; },

  draw(c: CanvasRenderingContext2D, s: State, v: View, M: Input) {
    const N = galaxyNodes(), T = v.T;
    const GI = img("galaxy");
    if (GI) {   // obrázek galaxie (uzly jsou rozmístěné podle něj – core/galaxy.ts)
      const iw = RG / GIMG.R;
      c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = 0.8; c.translate(GCX, GCY); c.scale(1, TILT);
      c.drawImage(GI, -GIMG.cx * iw, -GIMG.cy * iw, iw, iw); c.restore();
    } else {
      if (!tex) tex = spiralTex(1400, 21);
      c.save(); c.globalAlpha = 0.6; c.translate(GCX, GCY); c.scale(1, TILT);
      c.drawImage(tex, -1.05 * RG, -1.05 * RG, 2.1 * RG, 2.1 * RG); c.restore();
    }
    const lk = s.col + Math.floor(s.t / 2);   // kolonie dozrávají – záře roste
    if (litKey !== lk) { renderLit(s); litKey = lk; }
    if (lit) { c.save(); c.globalCompositeOperation = "lighter"; c.drawImage(lit, 0, 0, 1600, 1000); c.restore(); }
    // Sgr A*
    const cp = [GCX, GCY];
    const cg = c.createRadialGradient(cp[0], cp[1], 0, cp[0], cp[1], 26);
    cg.addColorStop(0, "rgba(255,240,210,.55)"); cg.addColorStop(1, "rgba(255,200,140,0)");
    c.fillStyle = cg; c.beginPath(); c.arc(cp[0], cp[1], 26, 0, 7); c.fill();
    if (s.r.sgra) {   // probuzená Sgr A*
      const k = Math.min(1, this.coreT / 4), SG = img("sgra");
      if (SG) {
        const sz = 70 + 230 * k * k;
        c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = Math.min(1, k * 1.5);
        c.drawImage(SG, GCX - sz / 2, GCY - sz / 2, sz, sz); c.restore();
      } else {
        const L = RG * 0.6 * k;
        c.save(); c.globalCompositeOperation = "lighter";
        for (const sd of [-1, 1]) {
          const jg = c.createLinearGradient(GCX, GCY, GCX, GCY + sd * L);
          jg.addColorStop(0, "rgba(200,220,255,.75)"); jg.addColorStop(1, "rgba(120,160,255,0)");
          c.fillStyle = jg; c.beginPath(); c.moveTo(GCX - 3, GCY); c.lineTo(GCX - 11 - 4 * Math.sin(T * 2), GCY + sd * L); c.lineTo(GCX + 11 + 4 * Math.sin(T * 2), GCY + sd * L); c.lineTo(GCX + 3, GCY); c.fill();
        }
        c.restore();
      }
    }
    const SL = img("sail"), CO = img("colony"), BE = img("beacon");
    c.save(); c.globalCompositeOperation = "lighter";
    for (const th of this.threads) {
      const a = gsp(th.a), b = gsp(th.b), k = Math.min(1, s.prog[th.b.i] || 0);
      c.strokeStyle = `rgba(255,215,160,${0.12 + 0.2 * k})`; c.lineWidth = 1;
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k); c.stroke();
      if (SL) c.drawImage(SL, a[0] + (b[0] - a[0]) * k - 4, a[1] + (b[1] - a[1]) * k - 4, 8, 8);   // plachta letí k hvězdě
    }
    for (const tr of this.trails) {
      const k = tr.t / 1.2, f = Math.min(1, k * 1.6), x = tr.ax + (tr.bx - tr.ax) * f, y = tr.ay + (tr.by - tr.ay) * f;
      c.strokeStyle = `rgba(190,240,255,${(1 - k) * 0.6})`; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(tr.ax, tr.ay); c.lineTo(x, y); c.stroke();
    }
    c.restore();
    for (const n of N) {
      if (n.home) continue;
      const p = gsp(n), on = isOn(s, n.i);
      if (on) {
        const lg = Math.log10(n.stars / 1e4 + 1);
        if (CO) { const m = maturity(s, n.i), sz = (7 + 2.4 * lg) * (0.55 + 0.45 * m); c.drawImage(CO, p[0] - sz / 2, p[1] - sz / 2, sz, sz); }
        else { c.fillStyle = "rgba(255,225,170,.95)"; c.beginPath(); c.arc(p[0], p[1], 2.4 + 0.4 * lg, 0, 7); c.fill(); }
        continue;
      }
      const z = inZone(s, n.i), tw = (z ? 0.55 : 0.25) + 0.12 * Math.sin(T * 0.8 + n.tw), h = (n as any).heat || 0;
      const rad = 1.4 + 0.45 * Math.log10(n.stars / 1e4 + 1);
      if (z) { const g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], rad * 3.2); g.addColorStop(0, `rgba(200,215,255,${0.25 + 0.3 * h})`); g.addColorStop(1, "rgba(200,215,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], rad * 3.2, 0, 7); c.fill(); }
      c.fillStyle = `rgba(230,236,255,${tw + 0.4 * h})`; c.beginPath(); c.arc(p[0], p[1], rad, 0, 7); c.fill();
      const pg = s.prog[n.i] || 0;
      if (pg >= T4.charge - 0.03) { c.strokeStyle = `rgba(255,210,122,${0.75 + 0.25 * Math.sin(T * 4 + n.tw)})`; c.lineWidth = 2; c.beginPath(); c.arc(p[0], p[1], 7, 0, 7); c.stroke(); continue; }
      if (pg > 0.02) { c.strokeStyle = "rgba(255,210,150,.75)"; c.lineWidth = 1.5; c.beginPath(); c.arc(p[0], p[1], 6, -1.57, -1.57 + 6.283 * pg); c.stroke(); }
    }
    const drawBeam = (o: GNode, ang: number, len: number, a: number, col: string) => {
      const op = gsp(o), half = 0.11;
      c.save(); c.globalCompositeOperation = "lighter";
      const bg = c.createRadialGradient(op[0], op[1], 0, op[0], op[1], len);
      bg.addColorStop(0, `rgba(${col},${0.32 * a})`); bg.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = bg; c.beginPath(); c.moveTo(op[0], op[1]); c.arc(op[0], op[1], len, ang - half, ang + half); c.closePath(); c.fill();
      c.strokeStyle = `rgba(${col},${0.45 * a})`; c.lineWidth = 1;
      c.beginPath(); c.moveTo(op[0], op[1]); c.lineTo(op[0] + Math.cos(ang) * len, op[1] + Math.sin(ang) * len); c.stroke();
      c.restore();
      if (SL && a > 0.5) for (let j = 0; j < 3; j++) {   // plachty letí po svazku
        const f = (T * 0.45 + j / 3) % 1, x = op[0] + Math.cos(ang) * len * f, y = op[1] + Math.sin(ang) * len * f, sz = 9 * (1 - 0.5 * f);
        c.globalAlpha = Math.min(1, (1 - f) * 3); c.drawImage(SL, x - sz / 2, y - sz / 2, sz, sz); c.globalAlpha = 1;
      }
    };
    for (const b of this.beacons) if (b.n && b.ang != null) {
      drawBeam(b.n, b.ang, this.reachPx(s) * 0.85, 0.55, "150,230,255");
      if (BE) { const q = gsp(b.n); c.save(); c.globalCompositeOperation = "screen"; c.translate(q[0], q[1]); c.rotate(b.ang); c.drawImage(BE, -7, -7, 14, 14); c.restore(); }   // maják míří svazkem (tmavý trup splyne s pozadím, svítí jen světla)
    }
    if (this.beamOn && !v.passive) drawBeam(this.beamOn.o, this.beamOn.ang, this.beamOn.len, this.beamOn.weak ? 0.3 : 1, "255,215,150");
    // vlny osídlení: rozbíhající se kroužky impulsů
    c.save(); c.globalCompositeOperation = "lighter"; for (const r of this.rings) { c.strokeStyle = `rgba(255,220,150,${0.5 * (1 - r.t)})`; c.lineWidth = 2; c.beginPath(); c.ellipse(r.x, r.y, r.r * r.t, r.r * r.t * TILT, 0, 0, 7); c.stroke(); } c.restore();
    // předpověď: kudy by vlna běžela, kdyby hráč teď pustil
    if (!v.passive && M.inside) {
      const n = this.charged(s, M.x, M.y), pr = this.pre; if (n && (pr.i !== n.i || T - pr.t > 0.2)) this.pre = { t: T, i: n.i, ...this.predict(s, n.i) };
      if (n) { const p = gsp(n), R = this.waveR(s), fs = 14 / Math.max(v.sx, 0.5), t = (tx(4) as any).waveIf(this.pre.c); c.strokeStyle = "rgba(255,210,122,.55)"; c.lineWidth = 1.4; c.setLineDash([5, 5]); c.beginPath(); c.ellipse(p[0], p[1], R, R * TILT, 0, 0, 7); c.stroke(); c.setLineDash([]); c.beginPath(); for (const [a, b] of this.pre.links) { const x = gsp(N[a]), y = gsp(N[b]); c.moveTo(x[0], x[1]); c.lineTo(y[0], y[1]); } c.stroke(); c.font = `600 ${fs}px ${MONO}`; c.textAlign = "center"; c.lineWidth = fs * 0.3; c.strokeStyle = "rgba(4,6,14,.9)"; c.strokeText(t, p[0], p[1] + R * TILT + fs * 1.4); c.fillStyle = "#ffd27a"; c.fillText(t, p[0], p[1] + R * TILT + fs * 1.4); }
    }
    // hranice dosahu sond (roste se stadiem)
    if (zoneR(s) < 2) {
      const h = N[0], r = zoneR(s);
      c.save(); c.strokeStyle = "rgba(142,240,200,.22)"; c.setLineDash([4, 8]); c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(GCX + h.x * RG, GCY + h.y * RG * TILT, r * RG, r * RG * TILT, 0, 0, 7); c.stroke(); c.restore();
    }
    // domov: díra po Aldře
    const hp = gsp(N[0]);
    const dg = c.createRadialGradient(hp[0], hp[1], 2, hp[0], hp[1], 16);
    dg.addColorStop(0, "rgba(0,0,0,1)"); dg.addColorStop(0.4, "rgba(255,170,90,.6)"); dg.addColorStop(1, "rgba(255,120,60,0)");
    c.fillStyle = dg; c.beginPath(); c.arc(hp[0], hp[1], 16, 0, 7); c.fill();
    c.fillStyle = "#000"; c.beginPath(); c.arc(hp[0], hp[1], 3.5, 0, 7); c.fill();
    if (v.passive) return;
    if (!M.down && M.inside) {
      const o = this.nearestOn(s, M.x, M.y), op = gsp(o);
      c.strokeStyle = "rgba(255,215,150,.12)"; c.setLineDash([2, 7]); c.lineWidth = 1;
      c.beginPath(); c.arc(op[0], op[1], this.reachPx(s), 0, 7); c.stroke(); c.setLineDash([]);
    }
    if (this.hover && !this.hover.home && !this.charged(s, M.x, M.y)) {
      const n = this.hover, p = gsp(n), on = isOn(s, n.i);
      const t1 = `${count(n.stars)} hvězd`, t2 = on ? "Osídleno" : `Nabito ${Math.round(Math.min(1, (s.prog[n.i] || 0) / T4.charge) * 100)} %`;
      const fs = 13 / Math.max(v.sx, 0.5);
      c.font = `${fs}px ${MONO}`; c.textAlign = "left";
      const w = Math.max(c.measureText(t1).width, c.measureText(t2).width) + fs * 1.2;
      c.fillStyle = "rgba(10,12,20,.88)"; c.fillRect(p[0] + 12, p[1] - fs * 2.9, w, fs * 2.8);
      c.fillStyle = "#d9dfec"; c.fillText(t1, p[0] + 12 + fs * 0.6, p[1] - fs * 1.65); c.fillStyle = "#ffd27a"; c.fillText(t2, p[0] + 12 + fs * 0.6, p[1] - fs * 0.45);
    }
  },
};

function renderLit(s: State) {
  if (!lit) { lit = document.createElement("canvas"); lit.width = 1600; lit.height = 1000; }
  const c = lit.getContext("2d")!; c.clearRect(0, 0, 1600, 1000); c.globalCompositeOperation = "lighter";
  for (const n of galaxyNodes()) {
    if (!isOn(s, n.i) || n.home) continue;
    const m = maturity(s, n.i), p = gsp(n), rad = (8 + 5 * Math.log10(n.stars / 1e3 + 1)) * (0.5 + 0.5 * m), a = 0.3 * m;
    const gr = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], rad);
    gr.addColorStop(0, `rgba(255,205,135,${a})`); gr.addColorStop(1, "rgba(255,170,90,0)");
    c.fillStyle = gr; c.beginPath(); c.arc(p[0], p[1], rad, 0, 7); c.fill();
  }
}

/** Textura spirální galaxie (sdílí i pohledy). */
export function spiralTex(S: number, seed: number, o: any = {}) {
  const cv = document.createElement("canvas"); cv.width = cv.height = S;
  const g = cv.getContext("2d")!, r = mulberry(seed), R = S / 2, k = S / 600;
  g.translate(R, R); g.globalCompositeOperation = "lighter";
  let gr = g.createRadialGradient(0, 0, 0, 0, 0, R * 0.38);
  gr.addColorStop(0, "rgba(255,228,175,.95)"); gr.addColorStop(0.35, "rgba(255,190,120,.35)"); gr.addColorStop(1, "rgba(255,170,100,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R * 0.38, 0, 7); g.fill();
  gr = g.createRadialGradient(0, 0, R * 0.1, 0, 0, R);
  gr.addColorStop(0, "rgba(120,140,220,.16)"); gr.addColorStop(1, "rgba(60,70,140,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  const arms = o.arms || 2, cnt = o.n || 11000, wind = o.wind || 9.5;
  // prachové pásy (tmavé) pod hvězdami
  g.globalCompositeOperation = "source-over";
  for (let i = 0; i < cnt * 0.25; i++) {
    const a = i % arms, t = 0.15 + 0.8 * Math.pow(r(), 0.9), th = t * wind + (a * 6.283) / arms - 0.12, rad = R * (0.1 + 0.86 * t);
    g.fillStyle = "rgba(10,6,14,.10)"; const sz = (r() * 3 + 1) * k; g.fillRect(Math.cos(th) * rad, Math.sin(th) * rad, sz, sz);
  }
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < cnt; i++) {
    const a = i % arms, t = 0.12 + 0.85 * Math.pow(r(), 0.8), th = t * wind + (a * 6.283) / arms, rad = R * (0.1 + 0.86 * t), sc = R * (0.035 + 0.05 * t);
    const x = Math.cos(th) * rad + (r() - 0.5) * sc * 2 * r(), y = Math.sin(th) * rad + (r() - 0.5) * sc * 2 * r();
    const h = r(); g.fillStyle = h < 0.05 ? "rgba(255,120,170,.85)" : h < 0.55 ? "rgba(165,195,255,.55)" : "rgba(255,240,220,.42)";
    const sz = (r() * 1.2 + 0.35) * k * (o.dot || 1); g.fillRect(x, y, sz, sz);
  }
  for (let i = 0; i < cnt * 0.3; i++) {
    const a = r() * 6.283, d = Math.abs((r() + r() + r()) / 3 - 0.5) * 2 * R * 0.32;
    g.fillStyle = "rgba(255,215,160,.45)"; const sz = (r() * 1.1 + 0.4) * k * (o.dot || 1); g.fillRect(Math.cos(a) * d, Math.sin(a) * d, sz, sz);
  }
  return cv;
}
