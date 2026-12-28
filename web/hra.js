(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/core/rng.ts
  function mulberry(a) {
    return function() {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var rnd = Math.random;
  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
    let t = l ? ((px - ax) * dx + (py - ay) * dy) / l : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - ax - dx * t, py - ay - dy * t);
  }
  function angDiff(a, b) {
    let d = (a - b) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  // src/core/galaxy.ts
  var GV = 2;
  var GIMG = { cx: 0.5068, cy: 0.4834, R: 0.4 };
  var RAW = [-0.277, 0.553, 0, 0.027, -0.137, 1, -0.013, -0.052, 1, -0.121, -0.13, 1, -0.053, 0.028, 1, 0.143, -0.038, 1, 0.048, 0.14, 1, 0.082, -4e-3, 1, 0.091, -0.12, 1, 0.014, 0.076, 1, -0.136, 0.052, 1, -3e-3, 1e-3, 1, -8e-3, 0.123, 1, -0.021, -0.125, 1, -0.106, -0.036, 1, -0.06, -0.073, 1, 0.038, -0.084, 1, -0.09, 0.143, 1, -0.104, 0.097, 1, 0.1, 0.113, 1, -0.047, 0.161, 1, 0.067, 0.035, 1, 0.147, 0.056, 1, -0.053, -0.164, 1, -0.063, 0.071, 1, 0.108, -0.062, 1, -0.147, -0.019, 1, -0.148, -0.061, 1, -0.058, 0.113, 1, 0.11, -0.299, 0, -0.445, 0.649, 0, -0.354, -0.758, 0, 0.424, 0.615, 0, 0.287, -0.425, 0, 0.153, -0.626, 0, 0.273, 0.592, 0, 0.439, 0.555, 0, -0.256, -0.724, 0, -0.871, -0.337, 0, 0.112, -0.677, 0, 0.586, 0.501, 0, 0.333, 0.634, 0, 0.4, -0.345, 0, 0.1, -0.25, 0, -0.147, -0.732, 0, -0.379, -0.67, 0, -0.058, -0.703, 0, -0.309, 0.473, 0, -0.595, -0.536, 0, -0.591, -0.048, 0, -0.764, -0.4, 0, -0.448, 0.107, 0, -0.241, 0.176, 0, 0.154, -0.266, 0, 0.351, -0.422, 0, 0.135, 0.654, 0, -0.455, -0.046, 0, 0.175, -0.185, 0, 0.546, 0.101, 0, -0.46, 0.154, 0, 0.175, 0.673, 0, -0.421, -0.131, 0, -0.064, 0.669, 0, -0.427, 0.321, 0, -0.274, -0.238, 0, 0.026, 0.479, 0, -0.186, 0.181, 0, -0.092, -0.75, 0, 0.015, -0.3, 0, -0.871, -0.177, 0, -0.192, -0.324, 0, -0.303, 0.399, 0, -0.423, -0.703, 0, 0.523, 0.514, 0, -0.096, 0.618, 0, 0.412, 0.11, 0, -0.185, 0.098, 0, -0.07, -0.314, 0, -0.157, 0.608, 0, -0.483, -0.605, 0, 0.037, 0.699, 0, -0.545, -0.134, 0, 0.534, 0.612, 0, 0.643, 0.463, 0, -0.171, 0.223, 0, -0.197, 0.289, 0, -0.015, 0.668, 0, -0.244, 0.626, 0, -0.262, -0.768, 0, -0.638, -0.552, 0, 0.206, 0.616, 0, 0.628, 0.533, 0, -0.203, -0.707, 0, -0.838, -0.235, 0, -0.349, 0.441, 0, 0.124, 0.609, 0, -0.868, 0.36, 0, -0.844, 0.019, 0, -0.734, -0.481, 0, -0.424, 0.393, 0, 0.337, -0.467, 0, 0.282, -0.524, 0, 0.403, -0.245, 0, 0.229, -0.607, 0, -0.427, 0.026, 0, -0.133, 0.327, 0, 0.185, -0.134, 0, -0.013, 0.571, 0, 0.033, -0.624, 0, -0.285, -0.3, 0, -0.083, -0.357, 0, 0.457, -0.276, 0, 0.385, 0.59, 0, -0.499, -0.66, 0, 0.076, -0.418, 0, -0.7, -0.515, 0, -0.324, -0.283, 0, -0.604, 0.151, 0, 0.259, 0.635, 0, 0.687, 0.438, 0, -0.385, 0.362, 0, 0.05, -0.705, 0, -0.139, 0.664, 0, -0.17, 0.139, 0, 0.419, 0.672, 0, -0.31, -0.619, 0, 0.244, 0.306, 0, -0.908, 0.198, 0, 0.63, -0.29, 0, -0.631, 0.205, 0, 0.276, 0.68, 0, -0.319, -0.725, 0, -0.511, -0.171, 0, -0.413, -0.184, 0, -0.215, 0.238, 0, -0.159, -0.258, 0, -0.152, -0.672, 0, 0.44, 7e-3, 0, -0.364, -0.258, 0, 0.072, 0.58, 0, 0.607, -0.069, 0, -0.357, 0.484, 0, -0.389, -0.332, 0, -0.665, -0.444, 0, -9e-3, -0.653, 0, -0.62, -0.626, 0, -0.134, 0.279, 0, -0.075, -0.664, 0, 0.183, -0.23, 0, 0.091, 0.671, 0, 0.382, 0.633, 0, -0.171, -0.81, 0, -0.779, -0.328, 0, -0.411, 0.171, 0, -0.635, 0.036, 0, 0.051, -0.26, 0, 0.571, 0.461, 0, 0.274, 0.732, 0, -0.13, -0.323, 0, -0.435, -0.616, 0, -0.578, -0.603, 0, 0.64, 0.362, 0, -0.948, 0.048, 0, 0.05, 0.657, 0, 0.448, -0.048, 0, -0.136, 0.181, 0, -0.23, -0.261, 0, -0.446, 0.229, 0, -0.804, -0.262, 0, -0.177, 0.571, 0, -0.374, -0.72, 0, -0.629, -0.012, 0, -0.768, -0.448, 0, 0.464, 0.796, 0, 0.522, 0.156, 0, -0.498, 0.192, 0, 0.309, 0.254, 0, -0.392, -0.051, 0, -9e-3, 0.367, 0, -0.345, -0.153, 0, -0.492, 0.091, 0, 0.723, 0.607, 0, -0.024, -0.273, 0, 0.203, 0.318, 0, -0.038, -0.769, 0, -0.91, 0.131, 0, -0.329, 0.548, 0, -0.418, 0.28, 0, -0.652, -0.491, 0, -0.443, -0.661, 0, 0.041, 0.332, 0, 0.646, 0.725, 0, 0.345, -0.53, 0, 0.385, 0.379, 0, -0.503, -0.557, 0, -0.356, -0.202, 0, -0.466, 0.057, 0, 0.6, -0.02, 0, 0.849, 0.025, 0, 0.258, -0.198, 0, 0.5, 0.55, 0, -0.219, 0.543, 0, -0.236, 0.583, 0, 0.488, 0.19, 0, -0.011, -0.737, 0, -0.896, -0.029, 0, -0.785, -0.517, 0, -0.021, -0.438, 0, -0.58, -0.477, 0, -0.216, 0.813, 0, -0.037, 0.622, 0, 0.333, 0.695, 0, 0.565, 0.751, 0, 0.225, -0.532, 0, 0.632, -0.121, 0, 0.406, -0.403, 0, -0.805, -0.474, 0, -0.015, -0.345, 0, 0.558, 0.545, 0, 0.314, 0.557, 0, -0.221, -0.757, 0, 0.601, 0.032, 0, 0.125, 0.329, 0, 0.072, -0.197, 0, 0.391, 0.522, 0, -0.389, -0.601, 0, 0.555, 0.412, 0, -0.121, 0.581, 0, 0.421, -0.089, 0, -0.072, -0.456, 0, -0.475, -0.695, 0, 0.433, -0.157, 0, -0.848, 0.436, 0, -0.402, 0.452, 0, 0.301, -0.06, 0, -0.298, 0.609, 0, -0.278, 0.784, 0, 0.11, -0.173, 0, 0.437, 0.055, 0, 0.074, -0.874, 0, -0.47, 0.298, 0, 0.221, -0.103, 0, 0.393, -0.297, 0, -0.029, 0.465, 0, 0.742, 0.225, 0, 0.337, -0.308, 0, -0.07, 0.43, 0, -0.241, -0.675, 0, -0.09, 0.188, 0, -0.193, 0.869, 0, 0.093, -0.62, 0, -0.175, 0.388, 0, 0.212, 0.709, 0, 0.346, -0.76, 0, -0.738, -0.26, 0, 0.613, -0.164, 0, 0.06, -0.31, 0, -0.471, 0.571, 0, -0.377, 0.405, 0, 0.347, 0.211, 0, -0.198, 0.629, 0, 0.023, 0.615, 0, 0.22, -0.161, 0, 0.146, -0.573, 0, 0.445, -0.225, 0, 0.475, -0.136, 0, 0.887, 0.394, 0, 0.765, 0.588, 0, 0.044, 0.377, 0, -0.281, 0.506, 0, -0.12, 0.228, 0, 0.6, 0.426, 0, 0.191, -0.585, 0, 0.167, 0.468, 0, 0.095, 0.383, 0, -0.437, -0.089, 0, -0.699, -0.341, 0, 0.165, -0.331, 0, -0.501, -0.221, 0, -0.647, 0.25, 0, 0.196, -0.646, 0, 0.596, -0.21, 0, -0.171, -0.623, 0, -0.885, -0.243, 0, 0.752, 0.534, 0, 0.671, 0.395, 0, -0.544, -0.063, 0, -0.826, -0.342, 0, 0.626, 0.648, 0, 0.667, 0.683, 0, -0.443, -0.29, 0, -0.107, 0.4, 0, -0.824, -0.393, 0, 0.131, -0.219, 0, 0.339, -0.376, 0, 0.173, 0.746, 0, 0.343, 0.588, 0, 0.949, 0.069, 0, 0.267, -0.568, 0, 0.365, 0.849, 0];
  var cache = null;
  var TOTAL_STARS = 1e11;
  function galaxyNodes() {
    if (cache) return cache;
    const r = mulberry(21), pts = [];
    for (let k = 0; k < RAW.length; k += 3) pts.push({ i: k / 3, x: RAW[k], y: RAW[k + 1], stars: 0, core: !!RAW[k + 2], tw: r() * 6.28 });
    const home = pts[0];
    let sum = 0;
    for (const p of pts) {
      const dh = Math.hypot(p.x - home.x, p.y - home.y);
      p.stars = Math.pow(10, 4 + 5.2 * Math.pow(Math.min(1, dh / 1.5), 0.8) + r() * 0.7 + (p.core ? 0.9 : 0));
      if (p !== home) sum += p.stars;
    }
    for (const p of pts) if (p !== home) p.stars *= TOTAL_STARS / sum;
    home.stars = 1;
    home.home = true;
    cache = pts;
    return pts;
  }
  function remapColonies(col) {
    const c = (col.match(/1/g) || []).length;
    const N = galaxyNodes(), h2 = N[0];
    const ord = N.slice(1).sort((a, b) => Math.hypot(a.x - h2.x, a.y - h2.y) - Math.hypot(b.x - h2.x, b.y - h2.y));
    const out = new Array(N.length).fill("0");
    out[0] = "1";
    ord.slice(0, Math.max(0, c - 1)).forEach((p) => out[p.i] = "1");
    return out.join("");
  }

  // src/core/state.ts
  var SAVE_KEY = "sepot-horizontu-1";
  var SAVE_VERSION = 2;
  function newState() {
    return {
      v: SAVE_VERSION,
      ch: 1,
      stage: 0,
      t: 0,
      chT: 0,
      stT: 0,
      res: { ore: 0, plasma: 0, mass: 0, sails: 0, streams: 0, fil: 0, spec: 0, phot: 0, echo: 0, energy: 0, data: 0 },
      tot: { ore: 0, plasma: 0, mass: 0, sails: 0, streams: 0, fil: 0, spec: 0, phot: 0, echo: 0 },
      hole: { D: 0, combo: 0, flares: 0, hits: 0, perfect: 0, booms: 0, heat: 0, k: 0, J: 0 },
      b: {},
      r: {},
      mis: {},
      run: null,
      unl: {},
      seen: {},
      log: [],
      base: 0,
      auto: {},
      bank: {},
      n: 0,
      col: "",
      gv: GV,
      sat: {},
      prog: {},
      web: { n: "", e: "", loops: 0, win: 0, ex: [], wo: null, wt: 90, wv: 1 },
      best: { chainHand: 0, reson: 0 },
      stats: { cuts: 0, full: 0, flares: 0, perfect: 0, cme: 0, sweeps: 0 },
      foam: { fv: 0, g: "", w: "", v: "", a: -Math.PI / 2, d: [], p: [], l: [] },
      dawn: { r: [], on: "", q: "", j: {}, pump: 60, e: -1, fr: [] },
      ans: { n: "", g: "", hz: 0 },
      done: 0,
      last: Date.now(),
      opt: { sound: false, vol: 0.8, noise: 0.7, fx: 1 },
      story: {}
    };
  }
  function migrate(o) {
    const s2 = newState();
    if (!o || typeof o !== "object") return s2;
    if ((o.v ?? 1) < 2) {
      if (o.ch >= 3) o.ch++;
      if (o.done >= 3) o.done++;
      if (o.story?.intro3) {
        o.story.intro4 = 1;
        delete o.story.intro3;
      }
      if (o.seen?.detail3 != null) {
        o.seen.detail4 = o.seen.detail3;
        delete o.seen.detail3;
      }
    }
    for (const k of Object.keys(s2)) {
      if (o[k] === void 0) continue;
      if (s2[k] && typeof s2[k] === "object" && !Array.isArray(s2[k]) && o[k] && typeof o[k] === "object") s2[k] = { ...s2[k], ...o[k] };
      else s2[k] = o[k];
    }
    if (o.gv !== GV) {
      if (s2.col) {
        s2.col = remapColonies(s2.col);
        s2.prog = {};
      }
      s2.gv = GV;
    }
    s2.v = SAVE_VERSION;
    return s2;
  }
  function encodeSave(s2) {
    const json = JSON.stringify(s2);
    return btoa(unescape(encodeURIComponent(json)));
  }
  function decodeSave(str) {
    try {
      return migrate(JSON.parse(decodeURIComponent(escape(atob(str.trim())))));
    } catch {
      return null;
    }
  }

  // src/core/engine.ts
  var engine_exports = {};
  __export(engine_exports, {
    BUILD: () => BUILD,
    JOURNAL: () => JOURNAL,
    K: () => K,
    MISSIONS: () => MISSIONS,
    RESEARCH: () => RESEARCH,
    RT: () => RT,
    UNLOCK_GAP: () => UNLOCK_GAP,
    archiveData: () => archiveData,
    buy: () => buy,
    c0Of: () => c0Of,
    capOf: () => capOf,
    chDef: () => chDef,
    cost: () => cost,
    costN: () => costN,
    dataRate: () => dataRate,
    doResearch: () => doResearch,
    emit: () => emit,
    finalReady: () => finalReady,
    fresh: () => fresh,
    gOf: () => gOf,
    gain: () => gain,
    mVisible: () => mVisible,
    maxAfford: () => maxAfford,
    maxed: () => maxed,
    nextChapter: () => nextChapter,
    offline: () => offline,
    on: () => on,
    passive: () => passive,
    power: () => power,
    rVisible: () => rVisible,
    stageMax: () => stageMax,
    startMission: () => startMission,
    tick: () => tick,
    unlocked: () => unlocked
  });

  // src/core/types.ts
  var R = (id) => (s2) => !!s2.r[id];
  var ST = (n2) => (s2) => s2.stage >= n2;

  // src/core/bus.ts
  var listeners = [];
  function on(f) {
    listeners.push(f);
  }
  function emit(type, id, v) {
    for (const f of listeners) f({ type, id, v });
  }
  var RT = {
    inc: { ore: 0, plasma: 0, mass: 0, sails: 0, streams: 0, fil: 0, spec: 0, phot: 0, echo: 0 },
    rate: { ore: 0, plasma: 0, mass: 0, sails: 0, streams: 0, fil: 0, spec: 0, phot: 0, echo: 0 },
    P: 0,
    jt: 0,
    flare: 0
  };
  var n = (s2, id) => s2.b[id] || 0;
  var has = (s2, id) => !!s2.r[id];
  var did = (s2, id) => !!s2.mis[id];
  var mile = (cnt) => Math.pow(2, Math.floor(cnt / 25));
  function gain(s2, cur, v) {
    s2.res[cur] += v;
    s2.tot[cur] += v;
    RT.inc[cur] += v;
  }

  // src/chapters/ch1.ts
  var T1 = {
    goals: [2e4, 1e7, 2e10, 2e13, 1e16],
    // W – Typ I na konci
    rtg: 500,
    // W platformy na startu
    layerMult: 4,
    // ×ruda za každou hlubší vrstvu (= stadium)
    refine: 1.12,
    // ×ruda za rafinerii
    hand: 1.6,
    // ×ruční řez za úroveň Fokusace
    drone: 1.4,
    // dron dává ×1,4 základního řezu; vylepšení ručního řezu platí i pro něj
    rich: [0.18, 0.4],
    // šance na bohatou žílu bez/po Termální mapě
    dockShare: [0.2, 0.08],
    // podíl příjmu do banky doku: základ + za úroveň
    dockPeriod: 6,
    // s mezi drony z doku (1. úroveň)
    asmShare: 0.3,
    // podíl příjmu pro Autonomní montáž
    price: { k: 1.5, g: 4e-3 }
    // kolečka cen staveb: ×první cena, +zdražení za kus
  };
  var B = (o) => ({ ch: 1, ...o });
  var BUILD1 = [
    B({ id: "panel", tier: 1, kind: "gen", cur: "ore", c0: 8, g: 1.12, w: 40, req: () => true }),
    B({ id: "scan", tier: 1, kind: "data", cur: "ore", c0: 25, g: 1.22, d: 0.35, req: (s2) => n(s2, "panel") >= 2 && s2.tot.ore >= 25 }),
    B({ id: "beam", tier: 1, kind: "up", cur: "ore", c0: 20, g: 2.4, max: 5, req: (s2) => n(s2, "panel") >= 1 && s2.tot.ore >= 14 }),
    B({ id: "cool", tier: 1, kind: "up", cur: "ore", c0: 35, g: 2.4, max: 5, req: (s2) => s2.tot.ore >= 90 && n(s2, "beam") + n(s2, "magnet") >= 1 }),
    B({ id: "magnet", tier: 1, kind: "up", cur: "ore", c0: 18, g: 2.2, max: 4, req: (s2) => s2.tot.ore >= 45 }),
    B({ id: "find", tier: 1, kind: "up", cur: "ore", c0: 60, g: 2.6, max: 5, req: (s2) => s2.tot.ore >= 150 && n(s2, "scan") >= 1 }),
    B({ id: "refine", tier: 1, kind: "mult", cur: "ore", c0: 90, g: 1.3, req: (s2) => s2.tot.ore >= 260 && n(s2, "panel") >= 6 }),
    B({ id: "field", tier: 1, kind: "gen", cur: "ore", c0: 1500, g: 1.12, w: 8e4, req: ST(1) }),
    B({ id: "focus", tier: 1, kind: "up", cur: "ore", c0: 600, g: 5, max: 8, req: (s2) => s2.tot.ore >= 1500 }),
    B({ id: "drone", tier: 2, kind: "unit", cur: "ore", c0: 2e5, g: 1.17, req: R("drones") }),
    B({ id: "dspeed", tier: 2, kind: "up", cur: "ore", c0: 8e5, g: 3, max: 5, req: R("drones") }),
    B({ id: "dock", tier: 2, kind: "auto", cur: "ore", c0: 4e6, g: 4, max: 4, req: R("dock") }),
    B({ id: "farm", tier: 2, kind: "gen", cur: "ore", c0: 5e5, g: 1.12, w: 1e7, req: ST(2) }),
    B({ id: "dcenter", tier: 2, kind: "data", cur: "ore", c0: 15e6, g: 1.25, d: 500, req: ST(2) }),
    B({ id: "statite", tier: 2, kind: "gen", cur: "ore", c0: 15e8, g: 1.12, w: 3e10, req: R("driver") }),
    B({ id: "ring", tier: 2, kind: "gen", cur: "ore", c0: 8e11, g: 1.12, w: 3e13, req: ST(4) })
  ];
  var Rr = (o) => ({ ch: 1, ...o });
  var RESEARCH1 = [
    Rr({ id: "spectro", cost: 15, req: () => true }),
    // ruda ×2
    Rr({ id: "cells", cost: 70, req: (s2) => n(s2, "panel") >= 5 }),
    // panely ×3
    Rr({ id: "thermo", cost: 350, req: ST(1) }),
    // víc bohatých žil
    Rr({ id: "drones", cost: 12e3, req: ST(2), lvl2: true }),
    // drony
    Rr({ id: "dock", cost: 6e4, req: (s2) => n(s2, "drone") >= 3 }),
    // montážní dok
    Rr({ id: "regolith", cost: 6e4, req: (s2) => n(s2, "farm") >= 1 }),
    // farmy ×3
    Rr({ id: "driver", cost: 3e5, req: ST(3) }),
    // statity
    Rr({ id: "assembly", cost: 12e5, req: (s2) => n(s2, "statite") >= 1 }),
    // autonomní montáž elektráren
    Rr({ id: "deepdrill", cost: 5e6, req: ST(4) }),
    // ruda ×4
    Rr({ id: "statites", cost: 25e6, req: (s2) => n(s2, "statite") >= 10 }),
    // statity ×3
    Rr({ id: "calib", cost: 8e6, req: (s2) => n(s2, "statite") >= 20 }),
    // statity ×1,5
    Rr({ id: "lens", cost: 6e7, req: (s2) => n(s2, "ring") >= 15 }),
    // prstenec ×1,5
    Rr({ id: "collector", cost: 12e7, req: (s2) => s2.stage >= 5, final: true })
  ];
  var M = (o) => ({ ch: 1, view: "system", ...o });
  var MISSIONS1 = [
    M({ id: "belt", cost: 15e5, dur: 45, req: (s2) => s2.t > 60, at: [1088, 616] }),
    // ruda ×1,5
    M({ id: "kelvar", cost: 5e8, dur: 90, req: ST(1), at: [1240, 449] }),
    // data ×2
    M({ id: "tauris", cost: 2e11, dur: 120, req: ST(2), at: [1283, 424] }),
    // výkon ×1,5
    M({ id: "comet", cost: 3e14, dur: 140, req: ST(3), at: [1048, 173] }),
    // ruda ×2
    M({ id: "wreck", cost: 5e15, dur: 120, req: (s2) => s2.stage >= 3 && n(s2, "statite") >= 10, at: [480, 374] }),
    // data ×1,5
    M({ id: "echo", cost: 1e18, dur: 150, req: (s2) => s2.stage >= 4 && n(s2, "ring") >= 8, at: [752, 455] }),
    // prstenec ×1,5
    M({ id: "chthon", cost: 2e17, dur: 150, req: ST(4), at: [946, 492] })
    // prstenec ×2
  ];
  var J = (id, when, kind) => ({ id, ch: 1, when, kind });
  var JOURNAL1 = [
    J("c1_start", () => true),
    J("c1_cut", (s2) => s2.stats.cuts >= 25),
    J("c1_panel", (s2) => n(s2, "panel") >= 1),
    J("c1_full", (s2) => s2.stats.full >= 1),
    J("f1_aldra", (s2) => s2.t > 150, "fact"),
    J("c1_chain", (s2) => n(s2, "scan") >= 1 && s2.stats.cuts >= 60),
    J("c1_belt", (s2) => did(s2, "belt")),
    J("c1_st1", (s2) => s2.stage >= 1),
    J("c1_layer1", (s2) => s2.stage >= 1 && s2.stT > 40),
    J("f1_kard", (s2) => s2.stage >= 1 && s2.stT > 90, "fact"),
    J("c1_kelvar", (s2) => did(s2, "kelvar")),
    J("c1_st2", (s2) => s2.stage >= 2),
    J("c1_layer2", (s2) => s2.stage >= 2 && s2.stT > 50),
    J("c1_drone", (s2) => n(s2, "drone") >= 1),
    J("f1_drone", (s2) => n(s2, "drone") >= 5, "fact"),
    J("c1_dock", (s2) => n(s2, "dock") >= 1),
    J("c1_tauris", (s2) => did(s2, "tauris")),
    J("c1_st3", (s2) => s2.stage >= 3),
    J("c1_layer3", (s2) => s2.stage >= 3 && s2.stT > 50),
    J("c1_drones20", (s2) => n(s2, "drone") >= 20),
    J("c1_statite", (s2) => n(s2, "statite") >= 1),
    J("f1_statite", (s2) => n(s2, "statite") >= 3, "fact"),
    J("c1_comet", (s2) => did(s2, "comet")),
    J("c1_st4", (s2) => s2.stage >= 4),
    J("c1_layer4", (s2) => s2.stage >= 4 && s2.stT > 50),
    J("c1_chthon", (s2) => did(s2, "chthon")),
    J("c1_wreck", (s2) => did(s2, "wreck")),
    J("c1_echo", (s2) => did(s2, "echo")),
    J("c1_typeI", (s2) => s2.stage >= 5)
  ];
  var GEN1 = ["panel", "field", "farm", "statite", "ring"];
  var layerIdx = (s2) => s2.ch === 1 ? Math.min(s2.stage, 4) : 4;
  function oreMult(s2) {
    let m = Math.pow(T1.layerMult, layerIdx(s2)) * Math.pow(T1.refine, n(s2, "refine"));
    if (has(s2, "spectro")) m *= 2;
    if (has(s2, "deepdrill")) m *= 4;
    if (did(s2, "belt")) m *= 1.5;
    if (did(s2, "comet")) m *= 2;
    return m;
  }
  var handMult = (s2) => Math.pow(T1.hand, n(s2, "focus"));
  var richChance = (s2) => has(s2, "thermo") ? T1.rich[1] : T1.rich[0];
  var BM = Object.fromEntries(BUILD1.map((b) => [b.id, b]));
  function genW(s2, id) {
    let w = BM[id].w * mile(n(s2, id));
    if (id === "panel" && has(s2, "cells")) w *= 3;
    if (id === "farm" && has(s2, "regolith")) w *= 3;
    if (id === "statite" && has(s2, "statites")) w *= 3;
    if (id === "statite" && has(s2, "calib")) w *= 1.5;
    if (id === "ring" && has(s2, "lens")) w *= 1.5;
    if (id === "ring" && did(s2, "echo")) w *= 1.5;
    if (id === "ring" && did(s2, "chthon")) w *= 2;
    if (did(s2, "tauris")) w *= 1.5;
    return w;
  }
  var price = (s2, id) => {
    const b = BM[id], up = b.kind === "up";
    return b.c0 * (up ? 1 : T1.price.k) * Math.pow(b.g + (up ? 0 : T1.price.g), n(s2, id));
  };
  var droneCost = (s2) => price(s2, "drone");
  var dockPeriod = (s2) => T1.dockPeriod / (1 + 0.6 * Math.max(0, n(s2, "dock") - 1));
  var CH1 = {
    id: 1,
    cur: "ore",
    view: "body",
    map: "system",
    lvl2: 2,
    price: T1.price,
    goals: () => T1.goals,
    build: BUILD1,
    research: RESEARCH1,
    missions: MISSIONS1,
    journal: JOURNAL1,
    power(s2) {
      let P2 = T1.rtg;
      for (const id of GEN1) P2 += n(s2, id) * genW(s2, id);
      return P2;
    },
    passive: () => 0,
    dataMult: (s2) => (did(s2, "kelvar") ? 2 : 1) * (did(s2, "wreck") ? 1.5 : 1),
    autos(s2, dt) {
      if (n(s2, "dock") > 0 && s2.auto.dock !== false) {
        s2.bank.dock = (s2.bank.dock || 0) + RT.rate.ore * (T1.dockShare[0] + T1.dockShare[1] * n(s2, "dock")) * dt;
        s2.bank.dockT = (s2.bank.dockT || 0) + dt;
        const c = droneCost(s2);
        if (s2.bank.dockT >= dockPeriod(s2) && s2.bank.dock >= c && s2.res.ore >= c) {
          s2.bank.dock -= c;
          s2.res.ore -= c;
          s2.b.drone = n(s2, "drone") + 1;
          s2.bank.dockT = 0;
          emit("dockdrone");
        }
        s2.bank.dock = Math.min(s2.bank.dock, c * 2, s2.res.ore);
      }
      if (has(s2, "assembly") && s2.auto.assembly !== false) {
        s2.bank.asm = Math.min((s2.bank.asm || 0) + RT.rate.ore * T1.asmShare * dt, s2.res.ore);
        let best = "", bv = 0;
        for (const id of GEN1) {
          if (s2.unl["b_" + id] == null) continue;
          const v = genW(s2, id) / price(s2, id);
          if (v > bv) {
            bv = v;
            best = id;
          }
        }
        if (best && s2.bank.asm >= price(s2, best)) {
          const c = price(s2, best);
          s2.bank.asm -= c;
          s2.res.ore -= c;
          s2.b[best] = n(s2, best) + 1;
          emit("autobuy", best);
        }
      }
    },
    botValue(s2, id) {
      return GEN1.includes(id) ? genW(s2, id) / Math.max(1, CH1.power(s2)) : void 0;
    }
  };

  // src/chapters/ch2.ts
  var L_ALDRA = 58e30;
  var T2 = {
    goals: [3e19, 3e21, 3e23, 38e25, 5e28, 26e30],
    // Typ II = 3,8·10²⁶ W (celé Slunce); 6 stadií
    firstGoalVsBase: 1.8,
    // první cíl aspoň ×1,8 výkonu, se kterým hráč přišel
    area0: 5e-17,
    // podíl světla Aldry na kolektor (bez vylepšení)
    colCost0: 3,
    colCostExp: 0.62,
    // cena kolektoru = 3 · plocha^0,62 · (1 + n/colN0)^colGrow
    colN0: 20,
    colGrow: 0.12,
    colCap: 4,
    // strop zdražení ×4 (jinak se pozdní stadia vlečou) // roj zdražuje: každý další kolektor letí na vzdálenější/horší dráhu
    salvoPer: 120,
    // ruční salva = počet / 120
    mirror: 1.6,
    // ×plocha za úroveň Zrcadlových plachet
    out: { sieve: 1.5, lift: 25, accel: 1e4, windc: 4e5, shell: 15e7, wr: 2e9 },
    // kg/s za kus
    factShare: 0.5,
    // podíl pasivního plazmatu, který berou továrny
    factRate: 0.5,
    fspeed: 1.5,
    // salv za s na továrnu, ×za úroveň
    flare: { passive: 2.5, cost: 6, harvest: 1.22, comboStep: 0.1 },
    // erupce = pw·(2,5·příjem/s + 6·cena kolektoru)·…
    startPlasma: 40,
    price: { k: 1.2, g: 0 }
    // kolečka cen staveb: ×první cena, +zdražení za kus
  };
  var B2 = (o) => ({ ch: 2, ...o });
  var BUILD2 = [
    B2({ id: "kol", tier: 1, kind: "swarm", cur: "plasma", c0: 3, g: 1, req: () => true }),
    B2({ id: "sieve", tier: 1, kind: "gen", cur: "plasma", c0: 15, g: 1.15, req: (s2) => s2.n >= 3 }),
    B2({ id: "corona", tier: 1, kind: "data", cur: "plasma", c0: 60, g: 1.22, d: 3e3, req: (s2) => n(s2, "sieve") >= 1 && s2.tot.plasma >= 150 }),
    B2({ id: "mirror", tier: 1, kind: "up", cur: "plasma", c0: 120, g: 3.2, max: 30, req: (s2) => n(s2, "corona") >= 1 && s2.tot.plasma >= 400 }),
    B2({ id: "tame", tier: 1, kind: "up", cur: "plasma", c0: 200, g: 3, max: 4, req: (s2) => s2.stats.flares >= 1 && n(s2, "sieve") >= 1 }),
    B2({ id: "jet", tier: 1, kind: "up", cur: "plasma", c0: 350, g: 3, max: 4, req: (s2) => s2.stats.flares >= 4 && s2.tot.plasma >= 900 }),
    B2({ id: "harvest", tier: 1, kind: "up", cur: "plasma", c0: 600, g: 3.4, max: 6, req: (s2) => s2.stats.flares >= 7 && s2.tot.plasma >= 2500 }),
    B2({ id: "lift", tier: 1, kind: "gen", cur: "plasma", c0: 2e3, g: 1.17, req: R("lifting") }),
    B2({ id: "fact", tier: 2, kind: "auto", cur: "plasma", c0: 3e4, g: 1.3, req: R("replic") }),
    B2({ id: "fspeed", tier: 2, kind: "up", cur: "plasma", c0: 1e6, g: 4, max: 6, req: R("replic") }),
    B2({ id: "accel", tier: 2, kind: "gen", cur: "plasma", c0: 3e5, g: 1.19, req: ST(2) }),
    B2({ id: "windc", tier: 2, kind: "gen", cur: "plasma", c0: 4e7, g: 1.2, req: ST(3) }),
    B2({ id: "shell", tier: 2, kind: "gen", cur: "plasma", c0: 5e9, g: 1.2, req: ST(4) }),
    B2({ id: "wr", tier: 2, kind: "gen", cur: "plasma", c0: 15e11, g: 1.2, req: ST(5) }),
    B2({ id: "anchor", tier: 2, kind: "up", cur: "plasma", c0: 3e6, g: 5, max: 3, req: R("anchors") }),
    B2({ id: "nudet", tier: 2, kind: "data", cur: "plasma", c0: 1e10, g: 1.25, d: 2e7, req: ST(4) })
  ];
  var Rr2 = (o) => ({ ch: 2, ...o });
  var RESEARCH2 = [
    Rr2({ id: "optics", cost: 2e4, req: () => true }),
    // plocha ×2
    Rr2({ id: "loops", cost: 12e4, req: (s2) => s2.stats.flares >= 2 }),
    // plazma ×1,5
    Rr2({ id: "lifting", cost: 2e5, req: ST(1) }),
    // hvězdný zdvih
    Rr2({ id: "replic", cost: 15e5, req: ST(2), lvl2: true }),
    // továrny
    Rr2({ id: "thin", cost: 2e7, req: (s2) => s2.stage >= 2 && n(s2, "accel") >= 3 }),
    // plocha ×3
    Rr2({ id: "anchors", cost: 4e7, req: (s2) => n(s2, "fact") >= 5 }),
    // kotvy
    Rr2({ id: "outer", cost: 2e9, req: (s2) => s2.stage >= 4 && n(s2, "windc") >= 3 }),
    // plocha ×3
    Rr2({ id: "convect", cost: 6e9, req: (s2) => n(s2, "shell") >= 15 }),
    // obálka ×2
    Rr2({ id: "giant", cost: 3e10, req: (s2) => s2.stage >= 4 && n(s2, "shell") >= 25 }),
    // plocha ×1,5
    Rr2({ id: "neutrino", cost: 15e9, req: (s2) => s2.stage >= 4 && n(s2, "shell") >= 8 }),
    // data ×3
    Rr2({ id: "collapse", cost: 2e11, req: (s2) => s2.stage >= 6, final: true })
  ];
  var M2 = (o) => ({ ch: 2, ...o });
  var MISSIONS2 = [
    M2({ id: "dust", cost: 15e18, dur: 90, req: () => true, at: [704, 544], view: "system" }),
    // plazma ×2
    M2({ id: "pulse", cost: 5e21, dur: 120, req: ST(1), at: [798, 483], view: "system" }),
    // data ×2
    M2({ id: "light", cost: 5e23, dur: 150, req: ST(2), at: [560, 420], view: "near" }),
    // plocha ×2
    M2({ id: "remnant", cost: 15e27, dur: 120, req: (s2) => s2.stage >= 3 && n(s2, "windc") >= 3, at: [1184, 276], view: "near" }),
    // plocha ×1,5
    M2({ id: "envelope", cost: 3e29, dur: 150, req: (s2) => s2.stage >= 4 && n(s2, "shell") >= 5, at: [700, 600], view: "near" }),
    // plazma ×1,5
    M2({ id: "wind", cost: 3e31, dur: 160, req: ST(5), at: [800, 486], view: "near" })
    // plazma ×2
  ];
  var J2 = (id, when, kind) => ({ id, ch: 2, when, kind });
  var JOURNAL2 = [
    J2("c2_start", () => true),
    J2("c2_first", (s2) => s2.n >= 20),
    J2("c2_flare", (s2) => s2.stats.flares >= 1),
    J2("c2_cme", (s2) => s2.stats.cme >= 1),
    J2("f2_dyson", (s2) => s2.n >= 150, "fact"),
    J2("c2_reson", (s2) => s2.best.reson >= 3),
    J2("c2_dust", (s2) => did(s2, "dust")),
    J2("c2_st1", (s2) => s2.stage >= 1),
    J2("c2_pulse", (s2) => did(s2, "pulse")),
    J2("c2_st2", (s2) => s2.stage >= 2),
    J2("c2_fact", (s2) => n(s2, "fact") >= 1),
    J2("f2_repl", (s2) => n(s2, "fact") >= 4, "fact"),
    J2("c2_lift", (s2) => n(s2, "lift") >= 1),
    J2("c2_light", (s2) => did(s2, "light")),
    J2("c2_st3", (s2) => s2.stage >= 3),
    J2("c2_typeII", (s2) => s2.stage >= 4),
    J2("c2_anchor", (s2) => n(s2, "anchor") >= 1),
    J2("c2_remnant", (s2) => did(s2, "remnant")),
    J2("c2_red", (s2) => s2.stage >= 4),
    J2("f2_red", (s2) => s2.stage >= 4 && s2.stT > 90, "fact"),
    J2("c2_envelope", (s2) => did(s2, "envelope")),
    J2("c2_neutr", (s2) => has(s2, "neutrino")),
    J2("c2_wind", (s2) => did(s2, "wind")),
    J2("c2_last", (s2) => s2.stage >= 5)
  ];
  function areaMult(s2) {
    let m = Math.pow(T2.mirror, n(s2, "mirror"));
    if (has(s2, "optics")) m *= 2;
    if (has(s2, "thin")) m *= 3;
    if (has(s2, "outer")) m *= 3;
    if (did(s2, "light")) m *= 2;
    if (did(s2, "remnant")) m *= 1.5;
    if (has(s2, "giant")) m *= 1.5;
    return m;
  }
  var colArea = (s2) => T2.area0 * areaMult(s2);
  var coverage = (s2) => 1 - Math.exp(-s2.n * colArea(s2));
  var colCostAt = (s2, nn) => T2.colCost0 * Math.pow(areaMult(s2), T2.colCostExp) * Math.min(T2.colCap, Math.pow(1 + nn / T2.colN0, T2.colGrow));
  var colCost = (s2) => colCostAt(s2, s2.n);
  var colCostN = (s2, cnt) => {
    const k = salvo(s2) * cnt;
    return k * (colCost(s2) + colCostAt(s2, s2.n + k)) / 2;
  };
  var salvo = (s2) => Math.max(1, Math.floor(s2.n / T2.salvoPer));
  function plasmaMult(s2) {
    let m = 1;
    if (did(s2, "dust")) m *= 2;
    if (did(s2, "wind")) m *= 2;
    if (did(s2, "envelope")) m *= 1.5;
    if (has(s2, "loops")) m *= 1.5;
    return m;
  }
  var prodRate = (s2, id) => T2.out[id] * mile(n(s2, id)) * (id === "shell" && has(s2, "convect") ? 2 : 1);
  function plasmaPassive(s2) {
    let p = 0;
    for (const id in T2.out) p += n(s2, id) * prodRate(s2, id);
    return p * plasmaMult(s2);
  }
  var factRate = (s2) => n(s2, "fact") * T2.factRate * Math.pow(T2.fspeed, n(s2, "fspeed")) * salvo(s2);
  var flareMult = (s2) => Math.pow(T2.flare.harvest, n(s2, "harvest"));
  var flareGain = (s2, pw, share) => pw * (T2.flare.passive * plasmaPassive(s2) + T2.flare.cost * colCost(s2)) * (1 + share) * flareMult(s2);
  var CH2 = {
    id: 2,
    cur: "plasma",
    view: "star",
    map: "system",
    lvl2: 2,
    price: T2.price,
    goals: (s2) => {
      const g = T2.goals.slice();
      g[0] = Math.max(g[0], T2.firstGoalVsBase * s2.base);
      return g;
    },
    build: BUILD2,
    research: RESEARCH2,
    missions: MISSIONS2,
    journal: JOURNAL2,
    power: (s2) => s2.base + L_ALDRA * coverage(s2),
    passive: plasmaPassive,
    dataMult: (s2) => (did(s2, "pulse") ? 2 : 1) * (has(s2, "neutrino") ? 3 : 1),
    onStart(s2) {
      s2.res.plasma = T2.startPlasma;
    },
    autos(s2, dt) {
      if (n(s2, "fact") > 0 && s2.auto.fact !== false) {
        s2.bank.fact = Math.min((s2.bank.fact || 0) + plasmaPassive(s2) * T2.factShare * dt, s2.res.plasma);
        const c = colCost(s2), k = Math.min(Math.floor(s2.bank.fact / c), factRate(s2) * dt);
        const whole = Math.floor(k + (s2.bank.fracF || 0));
        s2.bank.fracF = (s2.bank.fracF || 0) + k - whole;
        if (whole > 0) {
          s2.bank.fact -= whole * c;
          s2.res.plasma -= whole * c;
          s2.n += whole;
          emit("factkol", void 0, whole);
        }
      }
    },
    botValue(s2, id) {
      return id in T2.out ? prodRate(s2, id) * plasmaMult(s2) / Math.max(1, plasmaPassive(s2)) : void 0;
    },
    simStart(s2) {
      s2.base = 11e15;
      s2.res.data = 1e8;
      s2.res.energy = 1e19;
    }
  };

  // src/core/format.ts
  var SUP = { "-": "\u207B", "0": "\u2070", "1": "\xB9", "2": "\xB2", "3": "\xB3", "4": "\u2074", "5": "\u2075", "6": "\u2076", "7": "\u2077", "8": "\u2078", "9": "\u2079" };
  var PREFIX = ["", "k", "M", "G", "T", "P", "E", "Z", "Y", "R", "Q"];
  var decimalSep = ",";
  function fixed(n2, d) {
    return n2.toFixed(d).replace(".", decimalSep);
  }
  function sci(n2, digits = 2) {
    if (n2 === 0) return "0";
    const e = Math.floor(Math.log10(Math.abs(n2)));
    const m = n2 / Math.pow(10, e);
    return `${fixed(m, digits)}\xB710${String(e).split("").map((c) => SUP[c] ?? c).join("")}`;
  }
  function num(n2) {
    const a = Math.abs(n2);
    if (a === 0) return "0";
    if (a < 1) return fixed(n2, 2);
    if (a < 10) return fixed(n2, a % 1 ? 1 : 0);
    if (a < 1e4) return Math.floor(n2).toLocaleString("cs-CZ").replace(/\s/g, "\u202F");
    if (a < 1e15) {
      const u = ["", "tis.", "mil.", "mld.", "bil."];
      const e = Math.min(4, Math.floor(Math.log10(a) / 3));
      return `${fixed(n2 / Math.pow(1e3, e), 2)} ${u[e]}`;
    }
    return sci(n2);
  }
  function si(n2, unit) {
    const a = Math.abs(n2);
    if (a < 1) return `${fixed(n2, a === 0 ? 0 : 2)} ${unit}`;
    const e = Math.floor(Math.log10(a) / 3);
    if (e >= PREFIX.length) return `${sci(n2)} ${unit}`;
    const v = n2 / Math.pow(1e3, e);
    const d = v >= 100 ? 0 : v >= 10 ? 1 : 2;
    return `${fixed(v, e === 0 && v % 1 === 0 ? 0 : d)} ${PREFIX[e]}${unit}`;
  }
  function mass(kg) {
    const a = Math.abs(kg);
    if (a < 1e3) return `${fixed(kg, a < 10 && a % 1 ? 1 : 0)} kg`;
    if (a < 1e9) {
      const t2 = kg / 1e3, at3 = Math.abs(t2);
      if (at3 < 100) return `${fixed(t2, at3 < 10 ? 2 : 1)} t`;
      return `${Math.floor(t2).toLocaleString("cs-CZ").replace(/\s/g, "\u202F")} t`;
    }
    return `${sci(kg)} kg`;
  }
  function duration(sec2) {
    sec2 = Math.max(0, Math.ceil(sec2));
    const h2 = Math.floor(sec2 / 3600), m = Math.floor(sec2 % 3600 / 60), s2 = sec2 % 60;
    if (h2) return `${h2} h ${String(m).padStart(2, "0")} min`;
    if (m) return `${m} min ${String(s2).padStart(2, "0")} s`;
    return `${s2} s`;
  }
  function count(n2) {
    const a = Math.abs(n2);
    if (a < 1e3) return a < 10 && a % 1 ? fixed(n2, 1) : String(Math.floor(n2));
    const e = Math.floor(Math.log10(a) / 3);
    if (e >= PREFIX.length) return sci(n2);
    const v = n2 / Math.pow(1e3, e);
    return `${fixed(v, v >= 100 ? 0 : v >= 10 ? 1 : 2)} ${PREFIX[e]}`;
  }
  function pct(f) {
    if (f <= 0) return "0 %";
    if (f < 1e-4) return "< 0,01 %";
    if (f < 0.01) return `${fixed(f * 100, 2)} %`;
    return `${fixed(f * 100, f < 0.1 ? 1 : 0)} %`;
  }
  function times(x) {
    if (x < 10) return `${fixed(x, 1)}\xD7`;
    if (x < 1e4) return `${Math.round(x).toLocaleString("cs-CZ").replace(/\s/g, "\u202F")}\xD7`;
    return `${sci(x, 1)}\xD7`;
  }

  // src/chapters/ch3.ts
  var C2 = 8988e13;
  var PERIOD = 7.3;
  var T3 = {
    goals: [3e28, 25e28, 4e30, 4e31, 95e30, 18e31],
    // 6 stadií; Eddingtonova mez 1e32, výtrysky ji prolomí
    tau: 30,
    // s – doba, za kterou disk steče do díry (vyhlazení výkonu)
    edd: 1e32,
    // W – Eddingtonova mez díry 8 M☉
    trap0: 6e11,
    // kg/s – jak rychle se plní jedna magnetická past na začátku
    fillUp: 1.6,
    // ×plnění za úroveň Silnějšího sběru
    fillT: 10,
    // s – za jak dlouho se past naplní
    period: 7.3,
    // s – horká skvrna oběhne disk jednou za puls
    win: [0.32, 0.52],
    // rad – polovina okna souzvuku (18°, po výzkumu 30°)
    res: 2,
    // ×výnos při vypuštění v souzvuku se skvrnou
    full: 1.25,
    // ×výnos z plné pasti (přetlak)
    combo: 0.2,
    // +20 % za každý článek řetězu
    comboMax: [8, 12],
    // strop násobku řetězu
    // tep disku: souzvuk přidá teplo (PERIOD/pasti) a článek k; vypuštění dá T = teplo · min(max, 0,5 + 0,07·k) · heatK sekund výroby
    heatK: 0.6,
    kUp: 0.07,
    kMax: [2.5, 3.2],
    precise: 0.35,
    minT: 4,
    autoHeat: 0.5,
    autoK: 6,
    autoWait: 20,
    // ventil dá půl tepla; sám pustí vítr při k ≥ 6, když hráč 20 s nehraje
    jet: 0.6,
    jetHalf: 600,
    // výtrysky trvale: výkon ×(1 + 0,6·J/(J + 600))
    drift: 0.15,
    // samovolný přítok z mlhoviny (podíl plnění pasti)
    inj: 0.25,
    // injektor dodá ¼ plnění pasti, stále
    wind: 0.02,
    // lapač zachytí 2 % přítoku (vítr z disku)
    windFloor: 2e9,
    // kg/s na lapač i bez přítoku
    ring: 1.12,
    // prstenec lapačů: ×hmota všem lapačům za kus
    spinA: [0, 0.5, 0.7, 0.9, 0.97, 0.99, 0.998],
    spinEta: [0.057, 0.082, 0.104, 0.155, 0.21, 0.264, 0.32],
    jets: 4,
    // výtrysky: ×Eddingtonova mez
    field: 1.25,
    // magnetická síť: ×mez za kus
    startMass: 15e11,
    startDisk: 25e11,
    energyCapS: 300,
    price: { k: 1, g: 0 }
  };
  var B3 = (o) => ({ ch: 3, ...o });
  var BUILD3 = [
    // 1. úroveň – hráč pouští magnetické pasti do disku v souzvuku s horkou skvrnou
    B3({ id: "lap", tier: 1, kind: "gen", cur: "mass", c0: 6e11, g: 1.225, req: () => true }),
    B3({ id: "clump", tier: 1, kind: "up", cur: "mass", c0: 25e11, g: 5.6, max: 14, maxAt: (s2) => 4 + 2 * s2.stage, req: (s2) => n(s2, "lap") >= 2 }),
    // Silnější sběr
    B3({ id: "xray", tier: 1, kind: "data", cur: "mass", c0: 1e12, g: 1.45, d: 4e9, req: (s2) => n(s2, "clump") >= 1 }),
    B3({ id: "pool", tier: 1, kind: "up", cur: "mass", c0: 1e13, g: 3.2, max: 5, req: (s2) => n(s2, "xray") >= 1 && s2.hole.hits >= 8 }),
    // další past (max 6)
    B3({ id: "ring3", tier: 1, kind: "mult", cur: "mass", c0: 3e13, g: 1.6, req: (s2) => n(s2, "lap") >= 8 && n(s2, "pool") >= 1 }),
    // 2. úroveň – automatika: remorkéry hází samy, rotace zvedá účinnost, magnetické pole prorazí mez
    B3({ id: "tug", tier: 2, kind: "unit", cur: "mass", c0: 4e13, g: 1.6, req: R("tugs") }),
    // akreční injektor
    B3({ id: "auto3", tier: 2, kind: "up", cur: "mass", c0: 4e14, g: 4, max: 6, maxAt: (s2) => traps(s2), req: (s2) => has(s2, "tugs") && n(s2, "tug") >= 2 }),
    // automatický ventil
    B3({ id: "spin", tier: 2, kind: "up", cur: "mass", c0: 4e16, g: 3.6, max: 6, maxAt: (s2) => s2.stage, req: R("spinup") }),
    B3({ id: "field3", tier: 2, kind: "mult", cur: "mass", c0: 2e18, g: 2.2, max: 5, req: R("jets3") })
  ];
  var Rr3 = (o) => ({ ch: 3, ...o });
  var RESEARCH3 = [
    Rr3({ id: "aim", cost: 1e12, req: (s2) => s2.hole.perfect >= 5 }),
    // delší předpověď dráhy
    Rr3({ id: "qpo", cost: 3e12, req: ST(1) }),
    // data ×2
    Rr3({ id: "tugs", cost: 8e12, req: ST(2), lvl2: true }),
    // remorkéry
    Rr3({ id: "guide", cost: 2e13, req: (s2) => n(s2, "tug") >= 3 }),
    // remorkéry míří do vnitřního prstence
    Rr3({ id: "spinup", cost: 5e13, req: ST(3) }),
    Rr3({ id: "chain3", cost: 3e13, req: (s2) => s2.hole.booms >= 2 }),
    // delší řetěz                                    // roztáčení díry
    Rr3({ id: "jets3", cost: 12e13, req: ST(4) }),
    // výtrysky ×4 mez
    Rr3({ id: "beam3", cost: 2e14, req: (s2) => s2.stage >= 6, final: true })
  ];
  var M3 = (o) => ({ ch: 3, view: "system", ...o });
  var MISSIONS3 = [
    M3({ id: "belt3", cost: 2e33, dur: 90, req: () => true, at: [1060, 640] }),
    // pasti ×2
    M3({ id: "kelvar3", cost: 3e33, dur: 110, req: ST(1), at: [560, 380] }),
    // data ×2
    M3({ id: "tauris3", cost: 4e33, dur: 140, req: ST(2), at: [1150, 330] }),
    // proud z Taurise
    M3({ id: "ergo", cost: 5e33, dur: 140, req: ST(3), at: [800, 470] }),
    // η ×1,3 (Penroseův proces)
    M3({ id: "star3", cost: 6e34, dur: 160, req: ST(5), at: [380, 700] })
    // roztržená hvězda: velký proud
  ];
  var J3 = (id, when, kind) => ({ id, ch: 3, when, kind });
  var JOURNAL3 = [
    J3("h3_start", () => true),
    J3("h3_first", (s2) => s2.hole.hits >= 1),
    J3("f3_isco", (s2) => s2.hole.perfect >= 1, "fact"),
    J3("h3_ten", (s2) => s2.hole.perfect >= 3),
    J3("h3_belt", (s2) => did(s2, "belt3")),
    J3("h3_st1", (s2) => s2.stage >= 1),
    J3("f3_edd", (s2) => s2.stage >= 1 && s2.stT > 90, "fact"),
    J3("h3_qpo", (s2) => has(s2, "qpo")),
    J3("h3_kelvar", (s2) => did(s2, "kelvar3")),
    J3("h3_st2", (s2) => s2.stage >= 2),
    J3("h3_tug", (s2) => n(s2, "tug") >= 1),
    J3("h3_boom", (s2) => s2.hole.booms >= 1),
    J3("h3_auto", (s2) => n(s2, "auto3") >= 1),
    J3("h3_tauris", (s2) => did(s2, "tauris3")),
    J3("f3_hawking", (s2) => s2.stage >= 2 && s2.stT > 150, "fact"),
    J3("h3_st3", (s2) => s2.stage >= 3),
    J3("h3_spin", (s2) => n(s2, "spin") >= 1),
    J3("f3_cyg", (s2) => n(s2, "spin") >= 2, "fact"),
    J3("h3_ergo", (s2) => did(s2, "ergo")),
    J3("h3_st4", (s2) => s2.stage >= 4),
    J3("h3_flare", (s2) => s2.hole.flares >= 1),
    J3("h3_jets", (s2) => has(s2, "jets3")),
    J3("h3_star", (s2) => did(s2, "star3")),
    J3("f3_tde", (s2) => did(s2, "star3") && s2.stT > 60, "fact"),
    J3("h3_st5", (s2) => s2.stage >= 5),
    J3("h3_end", (s2) => s2.stage >= 6)
  ];
  var eta = (s2) => T3.spinEta[Math.min(n(s2, "spin"), 6)] * (did(s2, "ergo") ? 1.3 : 1);
  var spinA = (s2) => T3.spinA[Math.min(n(s2, "spin"), 6)];
  var eddMax = (s2) => T3.edd * (has(s2, "jets3") ? T3.jets : 1) * Math.pow(T3.field, n(s2, "field3"));
  var mdot = (s2) => s2.hole.D / T3.tau;
  var jetK = (s2) => 1 + T3.jet * s2.hole.J / (s2.hole.J + T3.jetHalf);
  var holePower = (s2) => eta(s2) * C2 * mdot(s2) * jetK(s2);
  var kMax = (s2) => T3.kMax[has(s2, "chain3") ? 1 : 0];
  var kMult = (s2) => Math.min(kMax(s2), 0.5 + T3.kUp * s2.hole.k);
  var ventT = (s2) => s2.hole.heat * kMult(s2) * T3.heatK;
  var trapRate = (s2) => T3.trap0 * Math.pow(T3.fillUp, n(s2, "clump")) * (did(s2, "belt3") ? 2 : 1);
  var trapCap = (s2) => trapRate(s2) * T3.fillT;
  var traps = (s2) => 1 + n(s2, "pool");
  var win = (s2) => T3.win[has(s2, "aim") ? 1 : 0];
  var comboMax = (s2) => T3.comboMax[has(s2, "chain3") ? 1 : 0];
  var comboMult = (k) => 1 + T3.combo * k;
  function streams(s2) {
    let f = has(s2, "tugs") ? T3.drift * trapRate(s2) : 0;
    if (did(s2, "tauris3")) f += 0.5 * trapRate(s2);
    if (did(s2, "star3")) f += 4 * trapRate(s2);
    return f;
  }
  var injRate = (s2) => n(s2, "tug") * T3.inj * trapRate(s2) * (has(s2, "guide") ? 1.5 : 1);
  var lapRate = (s2) => (T3.wind * mdot(s2) + T3.windFloor) * Math.pow(T3.ring, n(s2, "ring3"));
  function feed(s2, kg) {
    s2.hole.D += kg;
    const Dmax = eddMax(s2) * T3.tau / (eta(s2) * C2 * jetK(s2));
    if (s2.hole.D > Dmax) {
      s2.hole.D = Dmax;
      return true;
    }
    return false;
  }
  var CH3 = {
    id: 3,
    cur: "mass",
    view: "star",
    map: "system",
    lvl2: 2,
    price: T3.price,
    goals: () => T3.goals,
    build: BUILD3,
    research: RESEARCH3,
    missions: MISSIONS3,
    journal: JOURNAL3,
    power: holePower,
    passive: (s2) => n(s2, "lap") * lapRate(s2),
    dataMult: (s2) => (has(s2, "qpo") ? 2 : 1) * (did(s2, "kelvar3") ? 2 : 1),
    autos(s2, dt) {
      s2.hole.D -= mdot(s2) * dt;
      const f = (injRate(s2) + streams(s2)) * dt;
      if (f > 0 && feed(s2, f)) {
        RT.flare = (RT.flare || 0) + dt;
      }
    },
    onStart(s2) {
      s2.base = 0;
      s2.res.mass = T3.startMass;
      if (!s2.hole.D) s2.hole.D = T3.startDisk;
    },
    effect(s2, id) {
      const lv6 = n(s2, id);
      if (id === "lap") return `+${mass(lapRate(s2))}/s za kus`;
      if (id === "clump") return `Pln\u011Bn\xED pasti ${mass(trapRate(s2))}/s \u2192 ${mass(trapRate(s2) * T3.fillUp)}/s`;
      if (id === "pool") return lv6 >= 5 ? `Past\xED ${traps(s2)}` : `Past\xED ${traps(s2)} \u2192 ${traps(s2) + 1}`;
      if (id === "ring3") return `Ka\u017Ed\xFD lapa\u010D zachyt\xED o 12 % v\xEDc`;
      if (id === "tug") return `Injektor\u016F ${count(lv6)} \xB7 +${mass(T3.inj * trapRate(s2) * (has(s2, "guide") ? 1.5 : 1))}/s za kus`;
      if (id === "auto3") return `Automaticky: ${lv6} z ${traps(s2)} past\xED`;
      if (id === "spin") return `Rotace ${fixed(spinA(s2), 3)} \u2192 ${fixed(T3.spinA[Math.min(lv6 + 1, 6)], 3)} \xB7 \xFA\u010Dinnost ${pct(eta(s2))} \u2192 ${pct(T3.spinEta[Math.min(lv6 + 1, 6)] * (did(s2, "ergo") ? 1.3 : 1))}`;
      if (id === "field3") return `Strop v\xFDkonu \xD7${fixed(T3.field, 2)}`;
      return void 0;
    },
    simStart(s2) {
      s2.res.data = 23e11;
      s2.res.energy = 45e32;
    }
  };

  // src/chapters/ch4.ts
  var L_SUN = 3828e23;
  var T4 = {
    goals: [4e31, 16e32, 16e33, 22e34, 2e36, 9e36],
    // Typ III ≈ 5·10³⁶ W (Mléčná dráha); 6 stadií
    base0: 26e30,
    // výkon díry, se kterým počítají cíle stadií
    cap0: 2e-3,
    capStep: 1.08,
    capMax: 0.16,
    // podíl světla hvězd zachycený roji kolonií
    sail0: 0.6,
    sailPerStar: 0.02,
    loom: 1.12,
    // plachty/s = (0,6 + 0,02·Σ√(hvězdy/1000))·…
    beamDrain: 0.3,
    // svazek bere 30 % výkonu (× síla svazku) – zbytek se spoří na mise
    energyCapS: 300,
    // na startu kapitoly max. 300 s výkonu v zásobě energie
    startSails: 25,
    price: { k: 1, g: 0 },
    // kolečka cen staveb: ×první cena, +zdražení za kus
    zone: [0.5, 0.7, 0.9, 1.1, 1.35, 1.7, 2.2],
    // hranice dosahu sond od domova (souřadnice galaxie) podle stadia
    need: [4, 0.38],
    // doba nabití hvězdy (s při síle 1) = 4·(hvězdy/10⁴ + 1)^0,38
    charge: 0.95,
    // svazek hvězdu jen nabije; osídlí ji zažehnutí (puštění) nebo samovolné šíření
    waveR: [0.115, 0.012],
    // dosah impulsu osídlené hvězdy (podíl poloměru galaxie) + za úroveň dosahu
    imp: 0.2,
    impUp: 0.06,
    impMax: 0.45,
    // impuls sousedům, s délkou vlny C sílí
    waveMax: 40,
    waveS: 2,
    waveP: 1.3,
    // nejdelší vlna; zárodky = 2 s výroby · C^1,3
    rec: 0.02,
    // rekordní vlna: výkon +2 % za každou soustavu rekordu
    ripe: 0.05,
    ripeMax: 0.7,
    // kolonie z vlny C začíná zralejší o 5 % za soustavu
    probe: [0.3, 0.3],
    // sondy: ×šance na šíření a ×rychlost za úroveň
    beacon: 0.15,
    // síla svazku jednoho majáku (ruční svazek = 1)
    mature: 1440,
    // s, než nová kolonie postaví roj a svítí naplno (zachycení roste z 10 % na 100 %)
    boost: 2,
    // zachycení ×N za výzkumy Roje u každé hvězdy a Roje v halu
    reach: [0.12, 0.035],
    // dosah svazku (podíl poloměru galaxie): základ + za úroveň
    ly: 5e4
    // poloměr disku galaxie ve světelných letech (pro texty)
  };
  var B4 = (o) => ({ ch: 4, ...o });
  var BUILD4 = [
    // 1. úroveň – hráč maluje svazkem; stavby se odkrývají postupně podle počtu kolonií
    B4({ id: "power", tier: 1, kind: "up", cur: "sails", c0: 20, g: 2.6, max: 6, maxAt: (s2) => 1 + s2.stage, req: () => true }),
    B4({ id: "interf", tier: 1, kind: "data", cur: "sails", c0: 40, g: 1.22, d: 4e9, req: (s2) => colCount(s2) >= 3 }),
    B4({ id: "loom", tier: 1, kind: "mult", cur: "sails", c0: 60, g: 1.35, req: (s2) => colCount(s2) >= 6 && n(s2, "interf") >= 1 }),
    B4({ id: "reach", tier: 1, kind: "up", cur: "sails", c0: 90, g: 2.7, max: 6, maxAt: (s2) => 1 + s2.stage, req: (s2) => colCount(s2) >= 10 && n(s2, "power") >= 1 }),
    B4({ id: "spread", tier: 1, kind: "up", cur: "sails", c0: 140, g: 2.5, max: 6, maxAt: (s2) => 1 + s2.stage, req: (s2) => colCount(s2) >= 15 && n(s2, "loom") >= 1 }),
    B4({ id: "swarm3", tier: 1, kind: "mult", cur: "sails", c0: 220, g: 1.42, maxAt: (s2) => 4 + 4 * s2.stage, req: (s2) => colCount(s2) >= 21 && n(s2, "reach") >= 1 }),
    // 2. úroveň – automatika: sondy se šíří samy, majáky samy míří svazkem
    B4({ id: "probe", tier: 2, kind: "up", cur: "sails", c0: 3e3, g: 3.2, max: 5, maxAt: (s2) => s2.stage - 1, req: R("probes") }),
    B4({ id: "beacon", tier: 2, kind: "auto", cur: "sails", c0: 5e3, g: 2, req: R("beacons") }),
    B4({ id: "radio", tier: 2, kind: "data", cur: "sails", c0: 2e5, g: 1.25, d: 3e12, req: (s2) => s2.stage >= 3 && n(s2, "beacon") >= 2 })
  ];
  var Rr4 = (o) => ({ ch: 4, ...o });
  var RESEARCH4 = [
    Rr4({ id: "sailcloth", cost: 4e12, req: () => true }),
    // plachty ×2
    Rr4({ id: "dyson3", cost: 3e13, req: (s2) => n(s2, "swarm3") >= 3 }),
    // zachycení ×3
    Rr4({ id: "brake", cost: 8e13, req: (s2) => s2.stage >= 1 && colCount(s2) >= 30 }),
    // svazek ×1,5 (magnetická brzda)
    Rr4({ id: "probes", cost: 2e14, req: ST(2), lvl2: true }),
    // sondy
    Rr4({ id: "beacons", cost: 5e14, req: (s2) => n(s2, "probe") >= 1 }),
    // majáky
    Rr4({ id: "gaia", cost: 6e15, req: ST(3) }),
    // šíření ×1,5, data ×2
    Rr4({ id: "halo", cost: 4e16, req: (s2) => s2.stage >= 3 && n(s2, "beacon") >= 4 }),
    // zachycení ×3
    Rr4({ id: "seeds", cost: 15e16, req: (s2) => s2.stage >= 4 && colCount(s2) >= 120 }),
    // kolonie dozrávají 2× rychleji
    Rr4({ id: "jets", cost: 3e17, req: ST(5) }),
    // zachycení ×2
    Rr4({ id: "sgra", cost: 2e16, req: (s2) => s2.stage >= 6, final: true })
  ];
  var M4 = (o) => ({ ch: 4, view: "galaxy", at: [0, 0], ...o });
  var MISSIONS4 = [
    M4({ id: "magnetar", cost: 14e33, dur: 90, req: () => true }),
    // plachty ×2
    M4({ id: "pulsar", cost: 25e33, dur: 110, req: ST(1) }),
    // data ×2
    M4({ id: "ruin", cost: 5e34, dur: 120, req: (s2) => s2.stage >= 1 && colCount(s2) >= 25 }),
    // plachty ×1,5
    M4({ id: "globular", cost: 15e34, dur: 120, req: ST(2) }),
    // zachycení ×1,5
    M4({ id: "kilonova", cost: 1e36, dur: 140, req: ST(3) }),
    // data ×3
    M4({ id: "sol", cost: 15e35, dur: 140, req: (s2) => s2.stage >= 3 && s2.stT > 120 }),
    // dozrávání ×1,5 (příběh)
    M4({ id: "nebula", cost: 25e35, dur: 140, req: (s2) => s2.stage >= 3 && colCount(s2) >= 60 }),
    // šíření ×1,5
    M4({ id: "frb", cost: 12e36, dur: 150, req: ST(4) }),
    // šíření ×2, plachty ×2
    M4({ id: "stream", cost: 3e37, dur: 150, req: (s2) => s2.stage >= 4 && colCount(s2) >= 140 }),
    // zachycení ×1,5
    M4({ id: "fermi", cost: 3e38, dur: 160, req: ST(5) })
    // příběh, data ×2
  ];
  var GAL_SITES = {
    magnetar: [-0.52, 0.4],
    pulsar: [0.02, 0.8],
    ruin: [-0.42, 0.7],
    globular: [-0.95, -0.72],
    kilonova: [0.42, 0.36],
    sol: [-0.68, 0.1],
    nebula: [-0.5, -0.26],
    stream: [0.66, -0.18],
    frb: [0.82, -0.66],
    fermi: [0, -0.1]
  };
  var J4 = (id, when, kind) => ({ id, ch: 4, when, kind });
  var JOURNAL4 = [
    J4("c3_start", () => true),
    J4("c3_first", (s2) => colCount(s2) >= 3),
    J4("f3_sail", (s2) => s2.chT > 150, "fact"),
    J4("c3_ten", (s2) => colCount(s2) >= 10),
    J4("c3_magnetar", (s2) => did(s2, "magnetar")),
    J4("c3_st1", (s2) => s2.stage >= 1),
    J4("c3_ruin", (s2) => did(s2, "ruin")),
    J4("c3_fifty", (s2) => colCount(s2) >= 50),
    J4("c3_globular", (s2) => did(s2, "globular")),
    J4("c3_st2", (s2) => s2.stage >= 2),
    J4("c3_probe", (s2) => n(s2, "probe") >= 1),
    J4("f3_vn", (s2) => n(s2, "probe") >= 2, "fact"),
    J4("c3_beacon", (s2) => n(s2, "beacon") >= 1),
    J4("c3_pulsar", (s2) => did(s2, "pulsar")),
    J4("c3_st3", (s2) => s2.stage >= 3),
    J4("c3_kilonova", (s2) => did(s2, "kilonova")),
    J4("c3_sun", (s2) => did(s2, "sol")),
    J4("c3_nebula", (s2) => did(s2, "nebula")),
    J4("c3_hundred", (s2) => colCount(s2) >= 100),
    J4("c3_st3b", (s2) => s2.stage >= 4),
    J4("c3_stream", (s2) => did(s2, "stream")),
    J4("c3_frb", (s2) => did(s2, "frb")),
    J4("c3_twoh", (s2) => colCount(s2) >= 200),
    J4("c3_st4", (s2) => s2.stage >= 5),
    J4("f3_sgra", (s2) => s2.stage >= 5 && s2.stT > 120, "fact"),
    J4("c3_fermi", (s2) => did(s2, "fermi")),
    J4("c3_typeIII", (s2) => s2.stage >= 6)
  ];
  function colCount(s2) {
    let c = 0;
    for (let i = 0; i < s2.col.length; i++) if (s2.col[i] === "1") c++;
    return c;
  }
  var isOn = (s2, i) => s2.col[i] === "1";
  function setOn(s2, i) {
    if (s2.col.length < i + 1) s2.col = s2.col.padEnd(i + 1, "0");
    s2.col = s2.col.slice(0, i) + "1" + s2.col.slice(i + 1);
    delete s2.prog[i];
    s2.prog["t" + i] = s2.t;
  }
  var matureT = (s2) => T4.mature / ((has(s2, "seeds") ? 2 : 1) * (did(s2, "sol") ? 1.5 : 1));
  function maturity(s2, i) {
    const t0 = s2.prog["t" + i];
    if (t0 == null) return 1;
    return Math.min(1, 0.1 + 0.9 * ((s2.t - t0) / matureT(s2)));
  }
  var cache2 = { key: "", v: 0, sq: 0, t: -1 };
  function starsOn(s2) {
    if (cache2.key !== s2.col || Math.abs(s2.t - cache2.t) >= 1) {
      let v = 0, sq = 0;
      galaxyNodes().forEach((p, i) => {
        if (p.home || !isOn(s2, i)) return;
        v += p.stars * maturity(s2, i);
        sq += Math.sqrt(p.stars / 1e3);
      });
      cache2 = { key: s2.col, v, sq, t: s2.t };
    }
    return cache2;
  }
  function capture(s2) {
    let c = T4.cap0 * Math.pow(T4.capStep, n(s2, "swarm3"));
    if (has(s2, "dyson3")) c *= T4.boost;
    if (has(s2, "halo")) c *= T4.boost;
    if (did(s2, "globular")) c *= 1.5;
    if (did(s2, "stream")) c *= 1.5;
    if (has(s2, "jets")) c *= 2;
    return Math.min(T4.capMax, c);
  }
  var recK = (s2) => 1 + T4.rec * (s2.prog.cb4 || 0);
  function sailMult(s2) {
    let m = Math.pow(T4.loom, n(s2, "loom"));
    if (has(s2, "sailcloth")) m *= 2;
    if (did(s2, "magnetar")) m *= 2;
    if (did(s2, "frb")) m *= 2;
    if (did(s2, "ruin")) m *= 1.5;
    return m;
  }
  var sailPassive = (s2) => (T4.sail0 + starsOn(s2).sq * T4.sailPerStar) * sailMult(s2);
  var zoneR = (s2) => T4.zone[Math.min(s2.stage, T4.zone.length - 1)];
  function inZone(s2, i) {
    const N = galaxyNodes(), h2 = N[0], p = N[i];
    return Math.hypot(p.x - h2.x, p.y - h2.y) <= zoneR(s2);
  }
  var needOf = (stars) => T4.need[0] * Math.pow(stars / 1e4 + 1, T4.need[1]);
  var lyOf = (g) => `${count(Math.round(g * T4.ly / 100) * 100)} ly`;
  var spreadMult = (s2) => (did(s2, "frb") ? 2 : 1) * (has(s2, "gaia") ? 1.5 : 1) * (did(s2, "nebula") ? 1.5 : 1);
  var CH4 = {
    id: 4,
    cur: "sails",
    view: "galaxy",
    map: "galaxy",
    lvl2: 2,
    price: T4.price,
    goals: (s2) => T4.goals.map((g) => Math.max(g, s2.base + (g - T4.base0))),
    // kolonie musí přidat stejně jako dřív, ať díra přinese cokoli
    build: BUILD4,
    research: RESEARCH4,
    missions: MISSIONS4,
    journal: JOURNAL4,
    power: (s2) => s2.base + starsOn(s2).v * L_SUN * capture(s2) * recK(s2),
    passive: sailPassive,
    dataMult: (s2) => (did(s2, "kilonova") ? 3 : 1) * (has(s2, "gaia") ? 2 : 1) * (did(s2, "pulsar") ? 2 : 1) * (did(s2, "fermi") ? 2 : 1),
    onStart(s2) {
      s2.res.sails = T4.startSails;
      s2.res.data = Math.min(s2.res.data, 2e12);
      s2.res.energy = Math.min(s2.res.energy, CH4.power(s2) * T4.energyCapS);
      if (!s2.col) setOn(s2, 0);
    },
    effect(s2, id) {
      const lv6 = n(s2, id), x = (v) => "\xD7" + (Math.round(v * 10) / 10).toString().replace(".", ",");
      if (id === "power") return `S\xEDla svazku ${x(1 + 0.6 * lv6)} \u2192 ${x(1 + 0.6 * (lv6 + 1))}`;
      if (id === "loom") return `+${count(sailPassive(s2) * (T4.loom - 1))} z\xE1rodk\u016F/s`;
      if (id === "reach") return `Dosah svazku ${lyOf(T4.reach[0] + T4.reach[1] * lv6)} \u2192 ${lyOf(T4.reach[0] + T4.reach[1] * (lv6 + 1))}`;
      if (id === "spread") return `Kolonie se \u0161\xED\u0159\xED samy ${x(1 + lv6)} \u2192 ${x(2 + lv6)}`;
      if (id === "swarm3") return `Zachycen\xE9 sv\u011Btlo ${pct(capture(s2))} \u2192 ${pct(Math.min(T4.capMax, capture(s2) * T4.capStep))}`;
      if (id === "probe") return `Sondy: \u0161\xED\u0159en\xED ${x(1 + T4.probe[0] * lv6)} \u2192 ${x(1 + T4.probe[0] * (lv6 + 1))}`;
      if (id === "beacon") return !lv6 ? "Prvn\xED maj\xE1k za\u010Dne osidlovat s\xE1m" : lv6 === 1 ? "1 maj\xE1k osidluje hv\u011Bzdy s\xE1m" : lv6 < 5 ? `${lv6} maj\xE1ky osidluj\xED hv\u011Bzdy samy` : `${count(lv6)} maj\xE1k\u016F osidluje hv\u011Bzdy samo`;
      return void 0;
    },
    simStart(s2) {
      s2.base = 3e32;
      s2.res.data = 5e11;
      s2.res.energy = 3e32 * 300;
    }
  };

  // src/chapters/ch5.ts
  var T5 = {
    goals: [1.2, 1.7, 2.5, 3.5, 5.8, 9],
    // cíle stadií jako násobek výkonu Mléčné dráhy na startu (≈ 5·10³⁶ W → 3·10³⁷ W, K 3,07 → 3,15)
    swarm: 1.06,
    // každý roj z proudů: zachycené světlo ×1,06
    capMax: 0.9,
    H: 0.02,
    // ruční sklizeň: podíl zbylých hvězd za s v pericentru (× slapy)
    relay: 1.2,
    // relé sklízí o něco rychleji než ruka, ale bez průletu pericentrem
    tide: 0.4,
    tideMax: 3,
    tideT: 60,
    // slapová vlna: každý průlet pericentrem s rukou na galaxii = proudy +40 % na 60 s, nejvýš 3×
    peri: 0.03,
    // bonus za průlet nejbližším bodem při ruční sklizni (podíl zbylých hvězd)
    merge: 0.6,
    // splynutí: z proudů se zachytí 60 % zbylých hvězd (× grip – velké galaxie splynou celé), světlo všech
    gone: 0.06,
    // pod 6 % zbylých hvězd je galaxie pohlcená
    mergeR: 1.05,
    // pericentrum uvnitř disku (v poloměrech Mléčné dráhy) = splynutí
    zone: [0.2, 0.05],
    // okno sklizně: nejbližších 20 % (+5 %/úroveň) rozpětí mezi pericentrem a apocentrem
    speed: 1.15,
    // úhlová rychlost dráhy = speed·a^−1,5 rad/s
    tail: 2e-3,
    // proudy kolem Mléčné dráhy dávají pasivně za s 0,2 % hvězd v proudech (× sklizeň × (1 + Proudy v halu))
    pilotT: 7,
    // navaděč upraví jednu dráhu každých 7 s / počet navaděčů
    pilotQ: 1.3,
    // cílové pericentrum navaděče
    energyCapS: 300,
    startStreams: 0,
    price: { k: 1, g: 0 }
  };
  var S = (id, m, d, a, e, w, st, kind = "d", sz = 0, M0 = w * 1.7 % 6.28, mis) => ({ id, m, d, a, e, w, M0, st, kind, sz: sz || Math.round(22 + 7 * Math.log10(m / 1e5 + 1)), mis });
  var SATS = [
    S("sgr", 15e6, 70, 1.6, 0.26, 2.4, 0),
    S("dra", 3e5, 250, 2.7, 0.48, 1, 0),
    S("umi", 3e5, 250, 2.8, 0.4, 5.4, 0),
    S("scl", 23e5, 280, 2.95, 0.45, 4, 0),
    S("sex", 5e5, 280, 2.9, 0.3, 1.9, 1),
    S("car", 4e5, 330, 3.1, 0.45, 5.9, 1),
    S("fnx", 2e7, 480, 3.4, 0.35, 3, 1),
    S("leo2", 7e5, 760, 3.8, 0.3, 0.6, 1),
    S("leo1", 55e5, 830, 3.9, 0.3, 0.2, 1),
    S("cvn", 23e4, 710, 3.75, 0.35, 1.4, 1),
    S("lmc", 27e8, 160, 2.4, 0.3, 4.6, 2, "c", 64, 1.2, "mag"),
    S("smc", 46e7, 200, 2.6, 0.35, 4.95, 2, "c", 44, 1.5, "mag"),
    S("phx", 77e4, 1400, 3.95, 0.3, 3.9, 3),
    S("leoa", 6e6, 2600, 4.1, 0.25, 0.9, 3),
    S("wlm", 43e6, 3e3, 4.25, 0.2, 3.5, 3),
    S("n6822", 1e8, 1600, 4.2, 0.25, 2.6, 3),
    S("ic1613", 1e8, 2400, 4.3, 0.2, 5.6, 3),
    S("peg", 66e5, 3e3, 4.2, 0.28, 5.1, 3),
    S("m33", 5e9, 2700, 3.9, 0.44, 3.77, 4, "m33", 74, Math.PI, "tri"),
    S("m31", 1e11, 2500, 4.4, 0.6, 2.65, 5, "m31", 240, Math.PI)
  ];
  var SMAP = Object.fromEntries(SATS.map((d) => [d.id, d]));
  var satOn = (s2, d) => s2.stage >= d.st && (!d.mis || did(s2, d.mis));
  var live = (s2, d) => satOn(s2, d) && sat(s2, d).g === 0;
  function sat(s2, d) {
    let o = s2.sat[d.id];
    if (!o) o = s2.sat[d.id] = { e: d.e, M: d.M0, st: 1, g: 0 };
    return o;
  }
  function orbit(d, e, M10) {
    let E = M10;
    for (let i = 0; i < 6; i++) E -= (E - e * Math.sin(E) - M10) / (1 - e * Math.cos(E));
    const x = d.a * (Math.cos(E) - e), y = d.a * Math.sqrt(1 - e * e) * Math.sin(E), c = Math.cos(d.w), sn = Math.sin(d.w);
    return { x: x * c - y * sn, y: x * sn + y * c, r: d.a * (1 - e * Math.cos(E)) };
  }
  var qOf = (d, e) => d.a * (1 - e);
  var zoneK = (s2) => T5.zone[0] + T5.zone[1] * n(s2, "wide5");
  function inPeri(s2, d) {
    const o = sat(s2, d), p = orbit(d, o.e, o.M), q = qOf(d, o.e);
    return p.r < q + 2 * d.a * o.e * zoneK(s2) + 0.08;
  }
  var tid = (q) => Math.max(0.4, Math.min(3, Math.pow(1.7 / q, 2)));
  var joined = (s2) => SATS.filter((d) => s2.sat[d.id] && s2.sat[d.id].g > 0).length;
  var tapped = (s2) => SATS.filter((d) => s2.sat[d.id] && (s2.sat[d.id].g > 0 || s2.sat[d.id].st < 0.98)).length;
  var absorbedM = (s2) => SATS.reduce((a, d) => a + (s2.sat[d.id] && s2.sat[d.id].g > 0 ? d.m : 0), 0);
  function yieldMult(s2) {
    let y = 1 + 0.5 * n(s2, "net5");
    if (has(s2, "tide5")) y *= 2;
    if (has(s2, "maps5")) y *= 1.5;
    if (has(s2, "bridge5")) y *= 2;
    if (did(s2, "sgrs")) y *= 1.5;
    if (did(s2, "mag")) y *= 2;
    return y;
  }
  function cap5(s2) {
    let c = (s2.prog.c5 || 0.16) * Math.pow(T5.swarm, n(s2, "swarm5"));
    if (has(s2, "halo5")) c *= 1.25;
    if (did(s2, "smith")) c *= 1.2;
    if (did(s2, "gss")) c *= 1.2;
    return Math.min(T5.capMax, c);
  }
  var lumK = (s2) => has(s2, "young5") ? 3 : 1;
  var streamL = (s2) => (s2.prog.S5 || 0) * lumK(s2);
  var relayRate = (s2) => T5.relay * (has(s2, "relay2") ? 2 : 1);
  var tideN = (s2) => (s2.prog.tt5 || 0) > s2.t ? s2.prog.tb5 || 0 : 0;
  var tideK = (s2) => 1 + T5.tide * tideN(s2);
  var tailRate = (s2) => T5.tail * (s2.prog.S5 || 0) * yieldMult(s2) * (1 + n(s2, "tails5")) * (did(s2, "void5") ? 2 : 1) * tideK(s2);
  var grip = (m) => Math.min(1, Math.max(0.03, Math.pow(2e7 / m, 0.7)));
  function rip(s2, d, k) {
    const o = sat(s2, d), dm = d.m * o.st * Math.min(1, k * grip(d.m));
    o.st -= dm / d.m;
    const g = dm * yieldMult(s2);
    gain(s2, "streams", g);
    s2.prog.S5 = (s2.prog.S5 || 0) + dm;
    if (o.st < T5.gone) absorb(s2, d, 1);
    return g;
  }
  function absorb(s2, d, how) {
    const o = sat(s2, d);
    if (o.g) return 0;
    const rest = d.m * o.st;
    let g = 0;
    if (how === 2) {
      g = rest * T5.merge * grip(d.m) * yieldMult(s2);
      gain(s2, "streams", g);
    }
    s2.prog.S5 = (s2.prog.S5 || 0) + rest;
    o.st = 0;
    o.g = how;
    emit(how === 2 ? "merge5" : "absorb5", d.id, g);
    return g;
  }
  var eMax = (d) => d.kind === "m31" ? 1 - 1.3 / d.a : 0.92;
  function setE(s2, d, ne) {
    const o = sat(s2, d);
    ne = Math.min(ne, eMax(d));
    let E = o.M;
    for (let i = 0; i < 6; i++) E -= (E - o.e * Math.sin(E) - o.M) / (1 - o.e * Math.cos(E));
    const nu = 2 * Math.atan2(Math.sqrt(1 + o.e) * Math.sin(E / 2), Math.sqrt(1 - o.e) * Math.cos(E / 2));
    const E2 = 2 * Math.atan2(Math.sqrt(1 - ne) * Math.sin(nu / 2), Math.sqrt(1 + ne) * Math.cos(nu / 2));
    o.e = ne;
    o.M = E2 - ne * Math.sin(E2);
  }
  var RT5 = { relays: [], pilotT: 0, pilot: "", pilotFx: 0, harvest: {}, prevR: {}, prevDr: {} };
  var B5 = (o) => ({ ch: 5, ...o });
  var BUILD5 = [
    // 1. úroveň – hráč sklízí v pericentru a prakem mění dráhy
    B5({ id: "swarm5", tier: 1, kind: "mult", cur: "streams", c0: 2e6, g: 1.68, maxAt: (s2) => cap5(s2) >= T5.capMax ? n(s2, "swarm5") : 5 + 5 * s2.stage, req: () => true }),
    // na stropu zachycení už další roje nic nepřidají
    B5({ id: "net5", tier: 1, kind: "up", cur: "streams", c0: 4e6, g: 3.2, max: 8, maxAt: (s2) => 2 + s2.stage, req: (s2) => n(s2, "swarm5") >= 2 }),
    B5({ id: "obs5", tier: 1, kind: "data", cur: "streams", c0: 6e6, g: 1.3, d: 2e13, req: (s2) => n(s2, "net5") >= 1 }),
    B5({ id: "wide5", tier: 1, kind: "up", cur: "streams", c0: 2e7, g: 3.5, max: 5, maxAt: (s2) => 1 + s2.stage, req: (s2) => tapped(s2) >= 2 && n(s2, "obs5") >= 1 }),
    // 2. úroveň – automatika: relé sklízejí samy, proudy dávají surovinu samy, navaděče srovnávají dráhy
    B5({ id: "relay5", tier: 2, kind: "auto", cur: "streams", c0: 1e8, g: 2, maxAt: (s2) => Math.max(1, SATS.filter((d) => live(s2, d)).length), req: R("relays5") }),
    B5({ id: "tails5", tier: 2, kind: "up", cur: "streams", c0: 2e9, g: 2.4, max: 8, maxAt: (s2) => s2.stage + 2, req: R("tails5r") }),
    B5({ id: "pilot5", tier: 2, kind: "auto", cur: "streams", c0: 5e9, g: 2.2, max: 6, req: R("pilots5") }),
    B5({ id: "radio5", tier: 2, kind: "data", cur: "streams", c0: 3e9, g: 1.3, d: 4e14, req: (s2) => s2.stage >= 3 && n(s2, "relay5") >= 2 })
  ];
  var Rr5 = (o) => ({ ch: 5, ...o });
  var RESEARCH5 = [
    Rr5({ id: "tide5", cost: 3e16, req: (s2) => s2.chT > 60 }),
    // sklizeň ×2
    Rr5({ id: "maps5", cost: 12e16, req: (s2) => tapped(s2) >= 3 }),
    // sklizeň ×1,5
    Rr5({ id: "relays5", cost: 2e17, req: ST(2), lvl2: true }),
    // relé
    Rr5({ id: "tails5r", cost: 1e18, req: (s2) => s2.stage >= 2 && tapped(s2) >= 6 }),
    // Hvězdné proudy (pasivně)
    Rr5({ id: "halo5", cost: 2e18, req: ST(3) }),
    // zachycení ×1,5
    Rr5({ id: "pilots5", cost: 4e18, req: (s2) => s2.stage >= 3 && n(s2, "relay5") >= 3 }),
    // navaděče
    Rr5({ id: "young5", cost: 1e19, req: ST(4) }),
    // světlo proudů ×3
    Rr5({ id: "relay2", cost: 2e19, req: (s2) => s2.stage >= 4 && n(s2, "relay5") >= 6 }),
    // relé ×2
    Rr5({ id: "bridge5", cost: 4e19, req: ST(5) }),
    // sklizeň ×2
    Rr5({ id: "mw31", cost: 1e19, req: ST(6), final: true })
  ];
  var M5 = (o) => ({ ch: 5, view: "group", ...o });
  var MISSIONS5 = [
    M5({ id: "sgrs", cost: 6e38, dur: 90, at: [470, 330], req: (s2) => s2.chT > 90 }),
    // sklizeň ×1,5
    M5({ id: "leot", cost: 1e39, dur: 110, at: [250, 230], req: ST(1) }),
    // data ×2
    M5({ id: "smith", cost: 15e38, dur: 120, at: [770, 640], req: (s2) => s2.stage >= 1 && s2.stT > 150 }),
    // zachycení ×1,2
    M5({ id: "mag", cost: 2e39, dur: 120, at: [380, 760], req: ST(2) }),
    // Magellanova mračna na dráze, sklizeň ×2
    M5({ id: "bary", cost: 25e38, dur: 140, at: [930, 400], req: ST(3) }),
    // data ×2 (příběh)
    M5({ id: "tri", cost: 3e39, dur: 150, at: [1085, 790], req: (s2) => s2.stage >= 3 && s2.stT > 120 }),
    // M33 na dráze
    M5({ id: "void5", cost: 4e39, dur: 150, at: [300, 520], req: ST(4) }),
    // proudy ×2
    M5({ id: "gss", cost: 6e39, dur: 160, at: [1180, 330], req: (s2) => s2.stage >= 4 && s2.stT > 120 }),
    // zachycení ×1,3
    M5({ id: "and", cost: 8e39, dur: 160, at: [1250, 250], req: (s2) => s2.stage >= 5 && s2.stT > 60 })
    // data ×2 (jádro Andromedy)
  ];
  var J5 = (id, when, kind) => ({ id, ch: 5, when, kind });
  var JOURNAL5 = [
    J5("g_start", () => true),
    J5("g_first", (s2) => (s2.prog.S5 || 0) > 0),
    J5("f_sgr", (s2) => s2.chT > 100, "fact"),
    J5("g_join", (s2) => joined(s2) >= 1),
    J5("g_sling", (s2) => (s2.prog.sl5 || 0) >= 1),
    J5("g_sgrs", (s2) => did(s2, "sgrs")),
    J5("g_st1", (s2) => s2.stage >= 1),
    J5("f_dm", (s2) => s2.stage >= 1 && s2.stT > 200, "fact"),
    J5("g_leot", (s2) => did(s2, "leot")),
    J5("g_five", (s2) => tapped(s2) >= 5),
    J5("g_smith", (s2) => did(s2, "smith")),
    J5("g_st2", (s2) => s2.stage >= 2),
    J5("g_lmc", (s2) => !!s2.sat.lmc && s2.sat.lmc.st < 0.9),
    J5("g_relay", (s2) => n(s2, "relay5") >= 1),
    J5("g_mag", (s2) => did(s2, "mag")),
    J5("g_tails", (s2) => n(s2, "tails5") >= 1),
    J5("g_st3", (s2) => s2.stage >= 3),
    J5("g_bary", (s2) => did(s2, "bary")),
    J5("g_pilot", (s2) => n(s2, "pilot5") >= 1),
    J5("f_m33", (s2) => s2.stage >= 3 && s2.stT > 240, "fact"),
    J5("g_tri", (s2) => did(s2, "tri")),
    J5("g_st4", (s2) => s2.stage >= 4),
    J5("g_ten", (s2) => tapped(s2) >= 10),
    J5("g_void", (s2) => did(s2, "void5")),
    J5("g_gss", (s2) => did(s2, "gss")),
    J5("g_st5", (s2) => s2.stage >= 5),
    J5("f_m31", (s2) => s2.stage >= 5 && s2.stT > 120, "fact"),
    J5("g_and", (s2) => did(s2, "and")),
    J5("g_m31h", (s2) => !!s2.sat.m31 && s2.sat.m31.st < 0.97),
    J5("g_st6", (s2) => s2.stage >= 6)
  ];
  var CH5 = {
    id: 5,
    cur: "streams",
    view: "group",
    map: "group",
    lvl2: 2,
    price: T5.price,
    goals: (s2) => T5.goals.map((g) => g * (s2.prog.P5 || s2.base)),
    build: BUILD5,
    research: RESEARCH5,
    missions: MISSIONS5,
    journal: JOURNAL5,
    power: (s2) => L_SUN * cap5(s2) * ((s2.prog.L5 || 0) + streamL(s2)),
    passive: tailRate,
    dataMult: (s2) => (did(s2, "leot") ? 2 : 1) * (did(s2, "bary") ? 2 : 1) * (did(s2, "and") ? 2 : 1),
    autos(s2, dt) {
      const L = SATS.filter((d) => live(s2, d));
      for (const d of L) {
        const o = sat(s2, d);
        o.M += T5.speed * Math.pow(d.a, -1.5) * dt;
        if (o.M > 6.2832) o.M -= 6.2832;
        const p = orbit(d, o.e, o.M);
        if (p.r < T5.mergeR) {
          absorb(s2, d, 2);
          continue;
        }
      }
      const nr = n(s2, "relay5");
      RT5.relays = nr ? L.filter((d) => sat(s2, d).g === 0).sort((a, b) => b.m * sat(s2, b).st - a.m * sat(s2, a).st).slice(0, nr).map((d) => d.id) : [];
      for (const id of RT5.relays) {
        const d = SMAP[id], o = sat(s2, d);
        if (o.g || !inPeri(s2, d) || RT5.harvest[id] > 0) continue;
        rip(s2, d, T5.H * relayRate(s2) * tid(qOf(d, o.e)) * dt);
      }
      const np = n(s2, "pilot5");
      if (np && (RT5.pilotT -= dt) <= 0) {
        RT5.pilotT = T5.pilotT / np;
        let best = null, bv = 0;
        for (const d of L) {
          const o = sat(s2, d);
          if (o.g) continue;
          const et = Math.max(0.05, Math.min(0.9, 1 - T5.pilotQ / d.a)), gap = Math.abs(o.e - et);
          if (gap > 0.02 && d.m * o.st * gap > bv) {
            bv = d.m * o.st * gap;
            best = d;
          }
        }
        if (best) {
          const o = sat(s2, best), et = Math.max(0.05, Math.min(0.9, 1 - T5.pilotQ / best.a));
          setE(s2, best, o.e + Math.sign(et - o.e) * Math.min(0.06, Math.abs(et - o.e)));
          RT5.pilot = best.id;
          RT5.pilotFx = 1.2;
        }
      }
      RT5.pilotFx = Math.max(0, RT5.pilotFx - dt);
      if (s2.r.mw31 && sat(s2, SMAP.m31).g === 0 && (s2.prog.fin5 = (s2.prog.fin5 || 0) + dt) > 6) absorb(s2, SMAP.m31, 2);
      for (const k in RT5.harvest) RT5.harvest[k] = Math.max(0, RT5.harvest[k] - dt);
    },
    onStart(s2) {
      s2.prog.c5 = Math.max(0.02, capture(s2));
      s2.prog.L5 = s2.base / (L_SUN * s2.prog.c5);
      s2.prog.P5 = s2.base;
      s2.res.streams = T5.startStreams;
      s2.res.data = Math.min(s2.res.data, 3e16);
      s2.res.energy = Math.min(s2.res.energy, s2.base * T5.energyCapS);
      for (const d of SATS) sat(s2, d);
    },
    effect(s2, id) {
      const lv6 = n(s2, id), x = (v) => (Math.round(v * 10) / 10).toString().replace(".", ",") + "\xD7";
      if (id === "swarm5") return `Zachycen\xE9 sv\u011Btlo ${pct(cap5(s2))} \u2192 ${pct(Math.min(T5.capMax, cap5(s2) * T5.swarm))}`;
      if (id === "net5") return `Sklize\u0148 ${x(1 + 0.5 * lv6)} \u2192 ${x(1 + 0.5 * (lv6 + 1))}`;
      if (id === "wide5") return `Okno sklizn\u011B ${pct(T5.zone[0] + T5.zone[1] * lv6)} dr\xE1hy \u2192 ${pct(T5.zone[0] + T5.zone[1] * (lv6 + 1))}`;
      if (id === "relay5") return !lv6 ? "Prvn\xED rel\xE9 za\u010Dne skl\xEDzet samo" : `${lv6} rel\xE9 ${lv6 === 1 ? "skl\xEDz\xED samo" : lv6 < 5 ? "skl\xEDzej\xED sama" : "skl\xEDz\xED samo"} \xB7 dal\u0161\xED na ${lv6 + 1}. galaxii`;
      if (id === "tails5") return `+${num(tailRate(s2) / (1 + lv6))} M\u2609/s z proud\u016F kolem galaxie`;
      if (id === "pilot5") return !lv6 ? "Navad\u011B\u010D za\u010Dne srovn\xE1vat dr\xE1hy" : `Rychlost srovn\xE1v\xE1n\xED ${lv6}\xD7 \u2192 ${lv6 + 1}\xD7`;
      return void 0;
    },
    botValue(s2, id) {
      if (id === "swarm5") return 0.3;
      if (id === "relay5") return 0.6;
      if (id === "tails5") return 0.5;
      return void 0;
    },
    simStart(s2) {
      s2.base = 52e35;
      s2.res.data = 3e16;
      s2.res.energy = 52e35 * 300;
      s2.b.swarm3 = 30;
      s2.r.dyson3 = 1;
      s2.r.halo = 1;
      s2.r.jets = 1;
    }
  };

  // src/core/web6.ts
  var WV = 2;
  var WNODES = [
    [740, 792, 226],
    [506, 632, 223],
    [210, 435, 197],
    [712, 305, 239],
    [1488, 193, 212],
    [1066, 956, 238],
    [854, 31, 187],
    [58, 33, 183],
    [466, 373, 189],
    [302, 111, 179],
    [328, 834, 160],
    [1454, 576, 158],
    [736, 81, 161],
    [1112, 498, 250],
    [1198, 670, 159],
    [920, 449, 165],
    [1176, 133, 131],
    [1282, 369, 134],
    [378, 319, 106],
    [1030, 582, 173],
    [942, 726, 119],
    [1358, 303, 114],
    [1070, 207, 118],
    [710, 183, 110],
    [238, 946, 82],
    [1080, 389, 164],
    [1300, 526, 133],
    [1474, 700, 115],
    [838, 389, 118],
    [1142, 834, 105],
    [844, 746, 98],
    [584, 347, 84],
    [460, 537, 72],
    [1350, 708, 74],
    [1182, 325, 85],
    [1570, 760, 150],
    [338, 212, 60],
    [315, 372, 60],
    [672, 319, 142],
    [454, 424, 70],
    [391, 502, 60],
    [470, 99, 60],
    [652, 68, 60],
    [386, 777, 111],
    [642, 737, 60],
    [634, 802, 60],
    [405, 807, 60],
    [998, 624, 136],
    [751, 332, 134],
    [1050, 493, 171],
    [967, 482, 155],
    [979, 406, 81],
    [1076, 331, 122],
    [1157, 170, 102],
    [1164, 191, 112],
    [1148, 450, 163],
    [1163, 459, 180],
    [1348, 554, 110],
    [1171, 501, 159],
    [1355, 590, 102],
    [1509, 722, 99],
    [1245, 666, 72],
    [1138, 554, 171],
    [1078, 890, 86],
    [1155, 778, 87],
    [1091, 920, 125],
    [1121, 567, 165],
    [1125, 686, 117],
    [1110, 612, 128],
    [1106, 696, 102]
  ];
  var WEDGES = [
    [7, 9, 44, [82, 43, 107, 47, 133, 51, 157, 61, 180, 72, 204, 80, 229, 88, 253, 95, 278, 101]],
    [9, 36, 52, [307, 128, 312, 146, 316, 163, 321, 180, 328, 196]],
    [8, 18, 96, [456, 370, 448, 363, 441, 356, 432, 351, 422, 346, 413, 341, 404, 337, 395, 332, 386, 326]],
    [2, 37, 53, [228, 426, 244, 413, 262, 403, 280, 393, 298, 383]],
    [8, 31, 90, [478, 371, 490, 368, 501, 366, 514, 365, 526, 365, 537, 358, 547, 346, 558, 341, 570, 340]],
    [3, 38, 125, [705, 307, 698, 308, 692, 311, 685, 313, 678, 316]],
    [8, 39, 71, [465, 382, 465, 390, 462, 399, 460, 407, 457, 416]],
    [1, 32, 105, [501, 622, 498, 612, 494, 603, 488, 594, 485, 584, 482, 574, 477, 564, 471, 555, 465, 547]],
    [2, 40, 22, [240, 446, 270, 458, 300, 470, 330, 482, 360, 495]],
    [9, 41, 20, [330, 109, 358, 107, 386, 105, 414, 103, 442, 101]],
    [6, 12, 101, [842, 36, 830, 41, 818, 46, 807, 51, 795, 56, 783, 60, 770, 63, 758, 68, 748, 76]],
    [12, 23, 95, [735, 92, 732, 102, 729, 112, 725, 122, 720, 131, 717, 141, 714, 152, 711, 162, 709, 172]],
    [3, 23, 149, [710, 293, 710, 281, 709, 269, 709, 257, 709, 244, 709, 232, 711, 220, 716, 208, 718, 195]],
    [1, 43, 85, [488, 658, 468, 682, 448, 706, 427, 729, 406, 753]],
    [10, 24, 38, [322, 848, 318, 863, 316, 879, 305, 889, 285, 891, 268, 897, 259, 908, 252, 921, 248, 936]],
    [0, 44, 82, [724, 781, 708, 773, 690, 766, 673, 758, 657, 748]],
    [0, 45, 23, [722, 794, 705, 795, 687, 797, 669, 799, 652, 801]],
    [0, 30, 126, [751, 789, 761, 782, 771, 777, 781, 772, 791, 765, 800, 759, 811, 755, 821, 751, 832, 747]],
    [20, 30, 100, [933, 734, 925, 740, 914, 737, 901, 725, 890, 720, 880, 723, 871, 727, 862, 733, 853, 738]],
    [19, 47, 126, [1025, 589, 1020, 597, 1015, 603, 1009, 610, 1003, 617]],
    [3, 48, 142, [719, 309, 726, 312, 731, 318, 737, 324, 744, 328]],
    [15, 28, 139, [912, 443, 904, 437, 895, 431, 887, 425, 878, 420, 869, 416, 860, 411, 852, 405, 844, 399]],
    [13, 49, 185, [1102, 495, 1092, 493, 1081, 493, 1071, 493, 1060, 493]],
    [15, 50, 156, [927, 456, 934, 462, 942, 467, 950, 472, 958, 477]],
    [13, 19, 207, [1104, 506, 1095, 514, 1087, 523, 1079, 531, 1071, 540, 1062, 548, 1053, 555, 1045, 563, 1037, 572]],
    [13, 25, 198, [1109, 487, 1105, 476, 1101, 465, 1097, 455, 1095, 444, 1094, 432, 1093, 421, 1090, 410, 1085, 400]],
    [25, 51, 98, [1065, 401, 1050, 405, 1034, 394, 1015, 394, 997, 399]],
    [22, 52, 109, [1070, 229, 1068, 250, 1078, 269, 1086, 289, 1081, 310]],
    [6, 22, 55, [872, 53, 894, 70, 915, 88, 936, 107, 957, 125, 977, 145, 998, 164, 1019, 181, 1041, 199]],
    [16, 53, 96, [1171, 138, 1167, 144, 1166, 151, 1164, 158, 1162, 164]],
    [16, 54, 90, [1177, 143, 1177, 153, 1174, 163, 1171, 172, 1167, 182]],
    [13, 55, 163, [1116, 489, 1120, 479, 1127, 472, 1134, 464, 1141, 458]],
    [17, 21, 120, [1291, 364, 1299, 358, 1306, 351, 1313, 343, 1320, 336, 1325, 327, 1328, 314, 1335, 307, 1346, 305]],
    [4, 21, 104, [1476, 206, 1465, 218, 1452, 230, 1439, 241, 1425, 251, 1409, 258, 1393, 266, 1379, 275, 1366, 286]],
    [13, 56, 167, [1120, 491, 1128, 483, 1136, 477, 1145, 471, 1154, 465]],
    [11, 57, 98, [1436, 573, 1418, 570, 1400, 568, 1382, 567, 1364, 563]],
    [13, 58, 164, [1122, 499, 1132, 500, 1142, 501, 1151, 502, 1161, 501]],
    [26, 59, 110, [1313, 532, 1325, 540, 1333, 552, 1340, 565, 1346, 578]],
    [27, 35, 152, [1484, 706, 1494, 710, 1504, 716, 1514, 721, 1524, 727, 1533, 734, 1541, 741, 1551, 748, 1560, 754]],
    [33, 60, 99, [1377, 715, 1402, 725, 1429, 733, 1455, 729, 1482, 721]],
    [14, 61, 79, [1206, 672, 1214, 673, 1221, 669, 1229, 665, 1237, 665]],
    [13, 62, 157, [1117, 507, 1121, 516, 1125, 526, 1129, 535, 1133, 545]],
    [5, 63, 105, [1070, 945, 1074, 935, 1077, 924, 1077, 913, 1077, 901]],
    [5, 65, 120, [1071, 950, 1075, 945, 1079, 938, 1083, 932, 1087, 926]],
    [13, 66, 141, [1113, 510, 1114, 521, 1115, 533, 1117, 544, 1119, 556]],
    [14, 68, 135, [1189, 653, 1173, 642, 1154, 640, 1135, 639, 1120, 628]],
    [19, 69, 95, [1025, 607, 1034, 628, 1050, 647, 1068, 665, 1089, 679]],
    [36, 18, 52, [345, 229, 349, 248, 355, 266, 362, 284, 368, 302]],
    [37, 18, 53, [327, 365, 339, 358, 350, 350, 362, 341, 371, 331]],
    [38, 31, 125, [658, 326, 642, 330, 626, 330, 610, 331, 595, 336]],
    [39, 32, 71, [447, 443, 441, 461, 440, 481, 446, 500, 454, 518]],
    [40, 32, 22, [405, 504, 419, 506, 433, 508, 445, 513, 453, 525]],
    [41, 42, 20, [501, 97, 532, 95, 563, 93, 593, 87, 623, 78]],
    [42, 12, 20, [667, 65, 681, 62, 695, 62, 709, 68, 722, 75]],
    [43, 10, 85, [377, 788, 369, 798, 360, 809, 351, 819, 340, 827]],
    [44, 1, 82, [622, 716, 600, 697, 576, 682, 552, 666, 527, 651]],
    [45, 46, 23, [596, 806, 558, 811, 519, 814, 481, 816, 443, 813]],
    [46, 10, 23, [391, 807, 376, 806, 363, 809, 351, 817, 340, 826]],
    [47, 20, 126, [987, 640, 979, 657, 971, 675, 962, 693, 953, 710]],
    [48, 28, 142, [766, 341, 780, 352, 795, 362, 812, 369, 829, 374]],
    [49, 15, 185, [1026, 495, 1003, 493, 980, 486, 959, 475, 940, 462]],
    [50, 19, 156, [985, 494, 1001, 509, 1014, 526, 1028, 543, 1035, 561]],
    [51, 28, 98, [954, 408, 929, 406, 904, 407, 879, 412, 856, 407]],
    [52, 25, 109, [1075, 341, 1074, 350, 1074, 360, 1075, 370, 1077, 380]],
    [53, 22, 96, [1145, 180, 1129, 186, 1113, 189, 1098, 194, 1086, 205]],
    [54, 34, 90, [1157, 213, 1156, 236, 1160, 259, 1166, 281, 1175, 303]],
    [55, 34, 163, [1153, 428, 1160, 406, 1170, 385, 1183, 366, 1191, 346]],
    [56, 17, 167, [1184, 446, 1206, 433, 1226, 419, 1246, 403, 1265, 387]],
    [57, 26, 98, [1340, 549, 1333, 544, 1324, 540, 1316, 535, 1308, 531]],
    [58, 26, 164, [1193, 505, 1214, 512, 1235, 517, 1257, 517, 1279, 519]],
    [59, 27, 110, [1375, 608, 1397, 623, 1418, 640, 1437, 660, 1455, 680]],
    [60, 35, 99, [1520, 728, 1530, 734, 1539, 743, 1547, 752, 1558, 756]],
    [61, 33, 79, [1261, 675, 1279, 682, 1297, 687, 1315, 693, 1333, 699]],
    [62, 14, 157, [1148, 573, 1157, 593, 1164, 614, 1175, 633, 1188, 651]],
    [63, 64, 105, [1090, 870, 1107, 854, 1125, 840, 1140, 822, 1149, 801]],
    [64, 14, 105, [1158, 756, 1157, 735, 1158, 713, 1162, 692, 1179, 680]],
    [65, 29, 120, [1100, 906, 1109, 892, 1117, 877, 1126, 863, 1135, 849]],
    [66, 67, 141, [1121, 587, 1121, 607, 1121, 627, 1122, 646, 1124, 666]],
    [67, 29, 141, [1128, 711, 1134, 736, 1145, 759, 1150, 784, 1148, 809]],
    [68, 19, 135, [1101, 598, 1089, 586, 1074, 579, 1060, 570, 1045, 575]],
    [69, 29, 95, [1114, 720, 1120, 744, 1131, 766, 1144, 787, 1148, 810]]
  ];
  var WMIG1 = [[1, 36, 47], [3, 37, 48], [5, 38, 49], [6, 39, 50], [8, 40, 51], [9, 41, 42, 52, 53], [13, 43, 54], [15, 44, 55], [16, 45, 46, 56, 57], [19, 47, 58], [20, 48, 59], [22, 49, 60], [23, 50, 61], [26, 51, 62], [27, 52, 63], [29, 53, 64], [30, 54, 65], [31, 55, 66], [34, 56, 67], [35, 57, 68], [36, 58, 69], [37, 59, 70], [39, 60, 71], [40, 61, 72], [41, 62, 73], [42, 63, 64, 74, 75], [43, 65, 76], [44, 66, 67, 77, 78], [45, 68, 79], [46, 69, 80]];

  // src/chapters/ch6.ts
  var T6 = {
    chain: 0.15,
    chainT: 60,
    // trasa přes 3 a víc nových kup: +15 % výkonu a Vláken za každou další, 60 s po doletu
    goals: [3, 15, 80, 400, 1900, 5200],
    // cíle stadií jako násobek výkonu na startu (≈ 5·10³⁷ W → 5·10⁴¹ W, K 3,17 → 3,56)
    w: [0.25, 0.8, 1.15, 3, 9],
    // světlo kupy podle oblasti (stadia), násobek výkonu na startu
    ga: 3,
    // Velký atraktor svítí 3× víc než ostatní kupy své oblasti
    small: 0.35,
    // menší kupy a skupiny uprostřed vláken (uzly 36+) svítí méně
    cap0: 0.2,
    swarm: 1.07,
    capMax: 0.9,
    // zachycené světlo kup
    loop: 1.15,
    // každá smyčka ×1,15 (strop podle stadia)
    win: 1.25,
    // každá zachycená ustupující kupa ×1,25
    ring: 1.1,
    // finále: každý kruh v reliktním záření ×1,1
    speed: 55,
    // rychlost výpravy (px/s)
    down: 1.5,
    up: 0.7,
    // po proudu k Velkému atraktoru / proti proudu
    range0: 300,
    rangeLv: 90,
    // dosah výpravy (px trasy)
    c0: 15e10,
    cg: 1.25,
    // cena výpravy: c0 · délka/100 · cg^(připojené kupy) – kup je 2× víc (WV 2), proto méně než dřív 1,4
    gas: 1e8,
    // Vlákna za s na 1 px připojeného vlákna (× tloušťka)
    winEvery: [70, 110],
    winOpen: 28,
    // okno ustupující kupy: jednou za 70–110 s, otevřené 28 s
    weaveT: 16,
    loopT: 30,
    // tkalci: výprava každých 16 s / úroveň, uzávěry smyček 30 s / úroveň
    energyCapS: 300,
    price: { k: 1, g: 0.1 }
  };
  var GA = 13;
  var HOME = 32;
  var EDGE = [7, 24, 4, 6];
  var ST_OF = {
    32: 0,
    1: 0,
    8: 0,
    2: 0,
    18: 0,
    10: 0,
    0: 0,
    31: 1,
    3: 1,
    9: 1,
    23: 1,
    12: 1,
    15: 2,
    19: 2,
    20: 2,
    30: 2,
    28: 2,
    25: 2,
    29: 3,
    5: 3,
    14: 3,
    33: 3,
    35: 3,
    27: 3,
    11: 3,
    26: 3,
    22: 3,
    13: 4,
    17: 4,
    21: 4,
    34: 4,
    16: 4,
    7: 1,
    24: 1,
    4: 1,
    6: 1
  };
  for (const [ei, ...rest] of WMIG1) {
    const k = rest.length / 2, a = WEDGES[ei][0], b = WEDGES[rest[rest.length - 1]][1], st = Math.max(a === 13 ? 4 : ST_OF[a] ?? 3, b === 13 ? 4 : ST_OF[b] ?? 3);
    for (const i of rest.slice(0, k)) ST_OF[i] = st;
  }
  var NODES = WNODES.map(([x, y, b], i) => ({ i, x, y, b, st: ST_OF[i] ?? 3, edge: EDGE.includes(i), adj: [] }));
  var EDGES = WEDGES.map(([a, b, m, f], i) => {
    const pts = [[NODES[a].x, NODES[a].y]];
    for (let k = 0; k < f.length; k += 2) pts.push([f[k], f[k + 1]]);
    pts.push([NODES[b].x, NODES[b].y]);
    let len = 0;
    for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
    return { i, a, b, th: Math.max(0.35, Math.min(2, m / 100)), pts, len };
  });
  for (const e of EDGES) {
    NODES[e.a].adj.push(e.i);
    NODES[e.b].adj.push(e.i);
  }
  var other = (e, a) => e.a === a ? e.b : e.a;
  var edgeOf = (a, b) => EDGES.find((e) => e.a === a && e.b === b || e.a === b && e.b === a);
  var MAIN = NODES.filter((d) => !d.edge).length;
  var bit = (str, i) => str.charCodeAt(i) === 49;
  function setBit(str, i, len) {
    const a = str.padEnd(len, "0").split("");
    a[i] = "1";
    return a.join("");
  }
  function web(s2) {
    const w = s2.web;
    if (w.wv === 1 && WV === 2) {
      const e0 = w.e;
      for (const [ei, ...rest] of WMIG1) if (bit(e0, ei)) {
        const k = rest.length / 2;
        rest.slice(0, k).forEach((i) => w.n = setBit(w.n, i, WNODES.length));
        rest.slice(k).forEach((i) => w.e = setBit(w.e, i, WEDGES.length));
      }
      w.wv = WV;
    }
    if (w.wv !== WV) {
      w.n = "";
      w.e = "";
      w.wv = WV;
    }
    if (!bit(w.n, HOME)) w.n = setBit(w.n, HOME, NODES.length);
    return w;
  }
  var nodeOn = (s2, i) => bit(web(s2).n, i);
  var edgeOn = (s2, i) => bit(web(s2).e, i);
  var linked = (s2) => NODES.reduce((a, d) => a + (!d.edge && nodeOn(s2, d.i) ? 1 : 0), 0);
  function visible(s2, d) {
    if (d.edge) return has(s2, "red6") && (nodeOn(s2, d.i) || web(s2).wo?.i === d.i);
    if (d.i === GA) return has(s2, "zone6");
    return s2.stage >= d.st;
  }
  function connect(s2, path3, auto = false) {
    const w = web(s2);
    let nn = 0, ne = 0, win2 = false;
    for (let k = 0; k < path3.length; k++) {
      const i = path3[k];
      if (!bit(w.n, i)) {
        if (NODES[i].edge && w.wo?.i !== i) continue;
        w.n = setBit(w.n, i, NODES.length);
        nn++;
        if (NODES[i].edge) {
          w.win++;
          w.wo = null;
          win2 = true;
        }
        emit("node6", String(i), auto);
      }
      if (k) {
        const e = edgeOf(path3[k - 1], i);
        if (e && !bit(w.e, e.i) && bit(w.n, path3[k - 1]) && bit(w.n, i)) {
          w.e = setBit(w.e, e.i, EDGES.length);
          ne++;
        }
      }
    }
    if (!nn && ne) {
      w.loops++;
      emit("loop6", String(path3[path3.length - 1]), auto);
    }
    if (win2) emit("win6", String(path3[path3.length - 1]));
    return { nn, ne };
  }
  var pathLen = (p) => {
    let L = 0;
    for (let k = 1; k < p.length; k++) L += edgeOf(p[k - 1], p[k]).len;
    return L;
  };
  var rangeOf = (s2) => (T6.range0 + T6.rangeLv * n(s2, "range6")) * (has(s2, "bao6") ? 1.5 : 1);
  var slots = (s2) => 1 + n(s2, "multi6");
  var flying = (s2, auto = false) => web(s2).ex.filter((x) => !!x.a === auto).length;
  function gainOf(s2, p) {
    let nn = 0, ne = 0;
    for (let k = 0; k < p.length; k++) {
      if (!nodeOn(s2, p[k])) nn++;
      if (k) {
        const e = edgeOf(p[k - 1], p[k]);
        if (e && !edgeOn(s2, e.i)) ne++;
      }
    }
    return { nn, ne };
  }
  function routeCost(s2, p) {
    const g = gainOf(s2, p);
    return T6.c0 * (pathLen(p) / 100) * Math.pow(T6.cg, linked(s2)) * (g.nn ? 1 : 0.5);
  }
  function flightTime(s2, p) {
    let t = 0;
    const dn = T6.down * (has(s2, "flow6r") ? 1.5 : 1) * (1 + 0.15 * n(s2, "flow6"));
    for (let k = 1; k < p.length; k++) {
      const e = edgeOf(p[k - 1], p[k]), A = NODES[p[k - 1]], B10 = NODES[p[k]], G = NODES[GA];
      const toward = Math.hypot(B10.x - G.x, B10.y - G.y) < Math.hypot(A.x - G.x, A.y - G.y);
      t += e.len / (T6.speed * (toward ? dn : T6.up));
    }
    return Math.max(1.5, t);
  }
  var chain6 = (s2, p) => Math.max(0, gainOf(s2, p).nn - 2);
  var flowK6 = (s2) => 1 + ((s2.prog.ft6 || 0) > s2.t ? s2.prog.fl6 || 0 : 0);
  function check(s2, p, auto = false) {
    if (p.length < 2) return "known";
    for (const i of p) if (!nodeOn(s2, i) && !visible(s2, NODES[i])) return "hidden";
    const g = gainOf(s2, p);
    if (!g.nn && !g.ne) return "known";
    if (!auto && flying(s2) >= slots(s2)) return "busy";
    if (pathLen(p) > rangeOf(s2) + 0.5) return "range";
    if (s2.res.fil < routeCost(s2, p)) return "cost";
    return "ok";
  }
  function launch(s2, p, auto = false) {
    if (check(s2, p, auto) !== "ok") return false;
    s2.res.fil -= routeCost(s2, p);
    web(s2).ex.push({ p: p.slice(), t: 0, d: flightTime(s2, p), a: auto ? 1 : void 0 });
    s2.prog.ex6 = (s2.prog.ex6 || 0) + 1;
    if (!auto) {
      const c = chain6(s2, p);
      if (c > 0) {
        s2.prog.fl6 = Math.max(flowK6(s2) - 1, T6.chain * c);
        s2.prog.ft6 = s2.t + flightTime(s2, p) + T6.chainT;
        emit("flow6", String(p[p.length - 1]), s2.prog.fl6);
      }
    }
    emit("ex6", String(p[p.length - 1]), auto);
    return true;
  }
  function bestPath(s2, to) {
    const N = NODES.length, dist = new Array(N).fill(Infinity), prev = new Array(N).fill(-1), done = new Array(N).fill(false);
    for (const d of NODES) if (nodeOn(s2, d.i)) dist[d.i] = 0;
    for (; ; ) {
      let u = -1, bd = Infinity;
      for (let i = 0; i < N; i++) if (!done[i] && dist[i] < bd) {
        bd = dist[i];
        u = i;
      }
      if (u < 0 || u === to) break;
      done[u] = true;
      for (const ei of NODES[u].adj) {
        const e = EDGES[ei], v = other(e, u);
        if (!nodeOn(s2, v) && !visible(s2, NODES[v])) continue;
        if (dist[u] + e.len < dist[v]) {
          dist[v] = dist[u] + e.len;
          prev[v] = u;
        }
      }
    }
    if (dist[to] === Infinity || dist[to] === 0) return null;
    const p = [to];
    while (prev[p[0]] >= 0) p.unshift(prev[p[0]]);
    return p;
  }
  function cap6(s2) {
    let c = T6.cap0 * Math.pow(T6.swarm, n(s2, "swarm6"));
    if (did(s2, "cena")) c *= 1.2;
    return Math.min(T6.capMax, c);
  }
  var loopMax = (s2) => 2 + 2 * s2.stage;
  var loopMult = (s2) => Math.pow(T6.loop, Math.min(web(s2).loops, loopMax(s2)));
  function lumOf(s2, d) {
    if (d.edge) return 0;
    let w = T6.w[Math.min(4, d.st)] * Math.pow(d.b / 150, 0.8);
    if (d.i === GA) w *= T6.ga;
    if (d.i >= 36) w *= T6.small;
    if (has(s2, "lens6") && d.b < 140) w *= 1.6;
    if (d.st >= 3) w *= 1 + 0.4 * n(s2, "flow6");
    if (has(s2, "flow6r") && d.st >= 2) w *= 1.25;
    return w;
  }
  function power6(s2) {
    const P0 = s2.prog.P6 || s2.base;
    let sum = 0;
    for (const d of NODES) if (nodeOn(s2, d.i)) sum += lumOf(s2, d);
    let m = cap6(s2) / T6.cap0 * loopMult(s2) * Math.pow(T6.win, web(s2).win);
    if (did(s2, "shap")) m *= 1.5;
    if (did(s2, "wall")) m *= 1.3;
    m *= Math.pow(T6.ring, s2.prog.rg6 || 0);
    m *= Math.pow(1.5, (s2.prog.endA ? 1 : 0) + (s2.prog.endB ? 1 : 0));
    return P0 * (1 + sum * m) * flowK6(s2);
  }
  function gasRate(s2) {
    let L = 0;
    for (const e of EDGES) if (edgeOn(s2, e.i)) L += e.len * e.th;
    let r = (L + 60) * flowK6(s2) * T6.gas * Math.pow(1.25, n(s2, "gas6"));
    if (has(s2, "whim6")) r *= 2;
    if (did(s2, "void6")) r *= 1.5;
    if (did(s2, "mag6")) r *= 1.5;
    return r;
  }
  var RT6 = { weaveT: 5, loopT: 8, saveT: 0, botT: 0 };
  var B6 = (o) => ({ ch: 6, ...o });
  var BUILD6 = [
    // 1. úroveň – hráč kreslí trasy výprav
    B6({ id: "gas6", tier: 1, kind: "mult", cur: "fil", c0: 3e11, g: 1.75, req: () => true }),
    B6({ id: "swarm6", tier: 1, kind: "mult", cur: "fil", c0: 6e11, g: 1.7, maxAt: (s2) => cap6(s2) >= T6.capMax ? n(s2, "swarm6") : 4 + 4 * s2.stage, req: (s2) => linked(s2) >= 3 && n(s2, "gas6") >= 1 }),
    B6({ id: "range6", tier: 1, kind: "up", cur: "fil", c0: 15e11, g: 3.2, max: 6, maxAt: (s2) => 2 + s2.stage, req: (s2) => linked(s2) >= 4 && n(s2, "swarm6") >= 1 }),
    B6({ id: "obs6", tier: 1, kind: "data", cur: "fil", c0: 2e12, g: 1.3, d: 4e15, req: (s2) => n(s2, "range6") >= 1 }),
    B6({ id: "multi6", tier: 1, kind: "up", cur: "fil", c0: 8e12, g: 6, max: 3, maxAt: (s2) => s2.stage, req: (s2) => s2.stage >= 1 && n(s2, "obs6") >= 1 }),
    // 2. úroveň – automatika: tkalci prodlužují síť sami, uzávěry smyček, záchranné výpravy, zesílení toku
    B6({ id: "weave6", tier: 2, kind: "auto", cur: "fil", c0: 2e14, g: 2.4, max: 6, req: R("weave6r") }),
    B6({ id: "radio6", tier: 2, kind: "data", cur: "fil", c0: 5e14, g: 1.3, d: 8e16, req: (s2) => s2.stage >= 2 && n(s2, "weave6") >= 1 }),
    B6({ id: "loop6", tier: 2, kind: "auto", cur: "fil", c0: 2e15, g: 2.6, max: 4, req: R("loops6r") }),
    B6({ id: "save6", tier: 2, kind: "auto", cur: "fil", c0: 4e15, g: 3, max: 3, req: R("saves6r") }),
    B6({ id: "flow6", tier: 2, kind: "up", cur: "fil", c0: 2e15, g: 2.5, max: 6, maxAt: (s2) => s2.stage, req: (s2) => s2.stage >= 3 && n(s2, "loop6") >= 1 })
  ];
  var Rr6 = (o) => ({ ch: 6, ...o });
  var RESEARCH6 = [
    Rr6({ id: "red6", cost: 2e18, req: (s2) => s2.stage >= 1 || linked(s2) >= 5 }),
    // rudý posuv: okna ustupujících kup
    Rr6({ id: "whim6", cost: 12e18, req: (s2) => linked(s2) >= 6 }),
    // Vlákna ×2
    Rr6({ id: "weave6r", cost: 4e19, req: ST(2), lvl2: true }),
    // tkalci sítě
    Rr6({ id: "lens6", cost: 8e19, req: ST(2) }),
    // slabé kupy ×1,6
    Rr6({ id: "flow6r", cost: 2e20, req: (s2) => s2.stage >= 2 && n(s2, "weave6") >= 1 }),
    // tok: po proudu rychleji, kupy po proudu ×1,25
    Rr6({ id: "bao6", cost: 4e20, req: ST(3) }),
    // dosah ×1,5
    Rr6({ id: "loops6r", cost: 15e19, req: (s2) => s2.stage >= 2 && (web(s2).loops >= 1 || n(s2, "weave6") >= 2) }),
    // uzávěry smyček
    Rr6({ id: "saves6r", cost: 25e19, req: (s2) => s2.stage >= 2 && has(s2, "red6") }),
    // záchranné výpravy
    Rr6({ id: "zone6", cost: 3e20, req: (s2) => did(s2, "zone") }),
    // Velký atraktor
    Rr6({ id: "cmb6", cost: 3e21, req: (s2) => s2.stage >= 6 && did(s2, "dip"), final: true })
  ];
  var at = (i, dx, dy) => [NODES[i].x + dx, NODES[i].y + dy];
  var M6 = (o) => ({ ch: 6, view: "laniakea", ...o });
  var MISSIONS6 = [
    M6({ id: "m87", cost: 12e39, dur: 90, at: at(1, 40, 46), req: (s2) => s2.chT > 80 }),
    // data ×2
    M6({ id: "void6", cost: 5e40, dur: 110, at: [300, 640], req: ST(1) }),
    // Vlákna ×1,5
    M6({ id: "fnx6", cost: 12e40, dur: 120, at: at(10, 50, -40), req: (s2) => s2.stage >= 1 && s2.stT > 150 }),
    // data ×2
    M6({ id: "cena", cost: 4e41, dur: 130, at: [860, 600], req: ST(2) }),
    // zachycené světlo ×1,2
    M6({ id: "mag6", cost: 12e41, dur: 140, at: [560, 470], req: (s2) => s2.stage >= 2 && s2.stT > 150 }),
    // Vlákna ×1,5
    M6({ id: "zone", cost: 2e42, dur: 150, at: [1020, 300], req: ST(3) }),
    // odemkne výzkum Zóna zastínění
    M6({ id: "shap", cost: 1e43, dur: 160, at: [1520, 470], req: ST(4) }),
    // výkon ×1,5
    M6({ id: "wall", cost: 8e43, dur: 150, at: [760, 930], req: (s2) => s2.stage >= 5 && s2.stT > 60 }),
    // výkon ×1,3
    M6({ id: "dip", cost: 5e43, dur: 160, at: [800, 130], req: ST(5) })
    // data ×2, rozjede finále
  ];
  var J6 = (id, when, kind) => ({ id, ch: 6, when, kind });
  var JOURNAL6 = [
    J6("l_start", () => true),
    J6("l_first", (s2) => (s2.prog.ex6 || 0) >= 1),
    J6("l_virgo", (s2) => nodeOn(s2, 1)),
    J6("f_lan", (s2) => s2.chT > 120, "fact"),
    J6("l_m87", (s2) => did(s2, "m87")),
    J6("l_three", (s2) => linked(s2) >= 4),
    J6("l_st1", (s2) => s2.stage >= 1),
    J6("l_loop", (s2) => web(s2).loops >= 1),
    J6("l_void", (s2) => did(s2, "void6")),
    J6("f_whim", (s2) => s2.stage >= 1 && s2.stT > 200, "fact"),
    J6("l_win", (s2) => web(s2).win >= 1),
    J6("l_fnx", (s2) => did(s2, "fnx6")),
    J6("l_st2", (s2) => s2.stage >= 2),
    J6("l_weave", (s2) => n(s2, "weave6") >= 1),
    J6("l_cena", (s2) => did(s2, "cena")),
    J6("l_ten", (s2) => linked(s2) >= 12),
    J6("l_mag", (s2) => did(s2, "mag6")),
    J6("l_st3", (s2) => s2.stage >= 3),
    J6("f_ga", (s2) => s2.stage >= 3 && s2.stT > 180, "fact"),
    J6("l_save", (s2) => n(s2, "save6") >= 1),
    J6("l_zone", (s2) => did(s2, "zone")),
    J6("l_ga", (s2) => nodeOn(s2, GA)),
    J6("l_st4", (s2) => s2.stage >= 4),
    J6("l_shap", (s2) => did(s2, "shap")),
    J6("l_twenty", (s2) => linked(s2) >= 24),
    J6("l_st5", (s2) => s2.stage >= 5),
    J6("f_cmb", (s2) => s2.stage >= 5 && s2.stT > 120, "fact"),
    J6("l_dip", (s2) => did(s2, "dip")),
    J6("l_wall", (s2) => did(s2, "wall")),
    J6("l_st6", (s2) => s2.stage >= 6),
    J6("l_fg", (s2) => (s2.prog.f6 || 0) >= 2),
    J6("l_ring", (s2) => (s2.prog.rg6 || 0) >= 1),
    J6("f_ccc", (s2) => (s2.prog.rg6 || 0) >= 3, "fact"),
    J6("l_last", (s2) => (s2.prog.rg6 || 0) >= 7)
  ];
  function autos(s2, dt) {
    const w = web(s2);
    for (const x of w.ex) x.t += dt;
    const arrived = w.ex.filter((x) => x.t >= x.d);
    if (arrived.length) {
      w.ex = w.ex.filter((x) => x.t < x.d);
      for (const x of arrived) connect(s2, x.p, !!x.a);
    }
    if (has(s2, "red6")) {
      if (w.wo) {
        w.wo.t -= dt;
        if (w.wo.t <= 0) {
          emit("winclose6", String(w.wo.i));
          w.wo = null;
        }
      } else if (w.win < EDGE.length && (w.wt -= dt) <= 0) {
        const free = EDGE.filter((i) => !nodeOn(s2, i) && NODES[i].adj.some((ei) => nodeOn(s2, other(EDGES[ei], i))));
        w.wt = T6.winEvery[0] + rnd() * (T6.winEvery[1] - T6.winEvery[0]);
        if (free.length) {
          w.wo = { i: free[Math.floor(rnd() * free.length)], t: T6.winOpen };
          RT6.saveT = 9 / Math.max(1, n(s2, "save6"));
          emit("winopen6", String(w.wo.i));
        }
      }
    }
    const on2 = (id) => s2.auto[id] !== false;
    if (n(s2, "save6") && on2("save6") && w.wo && (RT6.saveT -= dt) <= 0) {
      RT6.saveT = 99;
      const p = bestPath(s2, w.wo.i);
      if (p && !w.ex.some((x) => x.p[x.p.length - 1] === w.wo.i)) launch(s2, p, true);
    }
    if (n(s2, "weave6") && on2("weave6") && (RT6.weaveT -= dt) <= 0) {
      RT6.weaveT = T6.weaveT / n(s2, "weave6");
      const p = bestTarget(s2);
      if (p && s2.res.fil >= routeCost(s2, p) * 2 && flying(s2, true) < 2 + n(s2, "weave6")) launch(s2, p, true);
    }
    if (n(s2, "loop6") && on2("loop6") && (RT6.loopT -= dt) <= 0) {
      RT6.loopT = T6.loopT / n(s2, "loop6");
      const p = bestLoop(s2);
      if (p && s2.res.fil >= routeCost(s2, p) * 2) launch(s2, p, true);
    }
  }
  function bestTarget(s2) {
    let best = null, bv = 0;
    const busy = new Set(web(s2).ex.map((x) => x.p[x.p.length - 1]));
    for (const d of NODES) {
      if (d.edge || nodeOn(s2, d.i) || !visible(s2, d) || busy.has(d.i)) continue;
      const p = bestPath(s2, d.i);
      if (!p || pathLen(p) > rangeOf(s2)) continue;
      let v = 0;
      for (const i of p) if (!nodeOn(s2, i)) v += lumOf(s2, NODES[i]);
      v /= routeCost(s2, p);
      if (v > bv) {
        bv = v;
        best = p;
      }
    }
    return best;
  }
  function bestLoop(s2) {
    let best = null, bl = Infinity;
    const busy = new Set(web(s2).ex.map((x) => edgeOf(x.p[0], x.p[1])?.i));
    for (const e of EDGES) if (!edgeOn(s2, e.i) && nodeOn(s2, e.a) && nodeOn(s2, e.b) && !busy.has(e.i) && e.len < bl && e.len <= rangeOf(s2)) {
      bl = e.len;
      best = [e.a, e.b];
    }
    return best;
  }
  var CH6 = {
    id: 6,
    cur: "fil",
    view: "laniakea",
    map: "laniakea",
    lvl2: 2,
    price: T6.price,
    goals: (s2) => T6.goals.map((g) => g * (s2.prog.P6 || s2.base)),
    build: BUILD6,
    research: RESEARCH6,
    missions: MISSIONS6,
    journal: JOURNAL6,
    power: power6,
    passive: gasRate,
    dataMult: (s2) => (did(s2, "m87") ? 2 : 1) * (did(s2, "fnx6") ? 2 : 1) * (did(s2, "dip") ? 2 : 1),
    autos,
    onStart(s2) {
      s2.prog.P6 = s2.base;
      s2.res.fil = 2e11;
      s2.res.data = Math.min(s2.res.data, 3e18);
      s2.res.energy = Math.min(s2.res.energy, s2.base * T6.energyCapS);
      web(s2);
    },
    effect(s2, id) {
      const lv6 = n(s2, id);
      if (id === "gas6") return `Vl\xE1kna ${num(gasRate(s2))} M\u2609/s \u2192 ${num(gasRate(s2) * 1.25)} M\u2609/s`;
      if (id === "swarm6") return `Zachycen\xE9 sv\u011Btlo ${pct(cap6(s2))} \u2192 ${pct(Math.min(T6.capMax, cap6(s2) * T6.swarm))}`;
      if (id === "range6") return `Dosah v\xFDpravy ${lyR(rangeOf(s2))} \u2192 ${lyR(rangeOf(s2) + T6.rangeLv * (has(s2, "bao6") ? 1.5 : 1))}`;
      if (id === "multi6") return `V\xFDprav nar\xE1z ${slots(s2)} \u2192 ${slots(s2) + 1}`;
      if (id === "weave6") return !lv6 ? "Tkalci za\u010Dnou sami prodlu\u017Eovat s\xED\u0165" : `V\xFDprava tkalc\u016F ka\u017Ed\xFDch ${Math.round(T6.weaveT / lv6)} s \u2192 ${Math.round(T6.weaveT / (lv6 + 1))} s`;
      if (id === "loop6") return !lv6 ? "Smy\u010Dky se za\u010Dnou uzav\xEDrat samy" : `Uz\xE1v\u011Br ka\u017Ed\xFDch ${Math.round(T6.loopT / lv6)} s \u2192 ${Math.round(T6.loopT / (lv6 + 1))} s`;
      if (id === "save6") return !lv6 ? "Z\xE1chrann\xE9 v\xFDpravy samy dolet\xED do okna" : `Vyraz\xED za ${Math.round(9 / lv6)} s od otev\u0159en\xED \u2192 ${Math.round(9 / (lv6 + 1))} s`;
      if (id === "flow6") return `Kupy u Velk\xE9ho atraktoru sv\xEDt\xED ${x10(1 + 0.4 * lv6)} \u2192 ${x10(1 + 0.4 * (lv6 + 1))}`;
      return void 0;
    },
    botValue(s2, id) {
      if (id === "gas6") return 0.35;
      if (id === "swarm6") return 0.3;
      if (id === "range6") return 0.5;
      if (id === "multi6") return 0.6;
      if (id === "weave6") return 0.6;
      if (id === "loop6" || id === "save6") return 0.5;
      if (id === "flow6") return 0.4;
      return void 0;
    },
    simStart(s2) {
      s2.base = 5e37;
      s2.res.data = 3e18;
      s2.res.energy = 5e37 * 300;
    }
  };
  var x10 = (v) => (Math.round(v * 10) / 10).toString().replace(".", ",") + "\xD7";
  var LY_PX = 0.36;
  var lyR = (px) => `${Math.round(px * LY_PX)} mil. ly`;

  // src/core/foam7.ts
  var FV = 1;
  var OX = 800;
  var OY = 975;
  var FR = 900;
  var A0 = -Math.PI * 0.9;
  var A1 = -Math.PI * 0.1;
  var LY7 = 3.4;
  function rng(seed) {
    let t = seed >>> 0;
    return () => {
      t += 1831565813;
      let r = Math.imul(t ^ t >>> 15, 1 | t);
      r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
      return ((r ^ r >>> 14) >>> 0) / 4294967296;
    };
  }
  var R2 = rng(7300);
  var inFan = (x, y) => {
    const r = Math.hypot(x - OX, y - OY), a = Math.atan2(y - OY, x - OX);
    return r < FR && a > A0 && a < A1;
  };
  var seeds = [];
  for (let k = 0; k < 4e3 && seeds.length < 64; k++) {
    const a = A0 - 0.15 + R2() * (A1 - A0 + 0.3), r = 40 + Math.sqrt(R2()) * (FR + 120);
    const x = OX + Math.cos(a) * r, y = OY + Math.sin(a) * r, gap = 70 + 0.11 * r;
    if (seeds.every(([sx2, sy]) => Math.hypot(sx2 - x, sy - y) > gap)) seeds.push([x, y]);
  }
  var BOOT = [OX + Math.cos(-Math.PI * 0.57) * FR * 0.56, OY + Math.sin(-Math.PI * 0.57) * FR * 0.56];
  var BOOT_R = 88;
  for (let i = seeds.length - 1; i >= 0; i--) if (Math.hypot(seeds[i][0] - BOOT[0], seeds[i][1] - BOOT[1]) < BOOT_R + 40) seeds.splice(i, 1);
  seeds.push(BOOT);
  var BOOT_I = seeds.length - 1;
  var GALS = [];
  var wallKey = /* @__PURE__ */ new Map();
  var WALLS = [];
  function addGal(x, y, wk) {
    const r = Math.hypot(x - OX, y - OY), a = Math.atan2(y - OY, x - OX);
    let w = -1;
    if (wk) {
      if (!wallKey.has(wk)) {
        wallKey.set(wk, WALLS.length);
        WALLS.push({ i: WALLS.length, g: [], r: 0, v: wk.startsWith("v") ? wk.slice(1).split("-").map(Number) : [] });
      }
      w = wallKey.get(wk);
    }
    const g = { i: GALS.length, x, y, r, a, w };
    GALS.push(g);
    if (w >= 0) WALLS[w].g.push(g.i);
  }
  for (let n2 = 0; n2 < 6e4 && GALS.length < 3300; n2++) {
    const a = A0 + R2() * (A1 - A0), r = 25 + Math.sqrt(R2()) * (FR - 30), x = OX + Math.cos(a) * r, y = OY + Math.sin(a) * r;
    let d1 = 1e9, d2 = 1e9, i1 = 0, i2 = 0;
    for (let k = 0; k < seeds.length; k++) {
      const s2 = seeds[k], big = k === BOOT_I ? BOOT_R * 0.55 : 0, d = Math.hypot(s2[0] - x, s2[1] - y) - big;
      if (d < d1) {
        d2 = d1;
        i2 = i1;
        d1 = d;
        i1 = k;
      } else if (d < d2) {
        d2 = d;
        i2 = k;
      }
    }
    const width = 6 + 0.012 * r;
    if (d2 - d1 > width * (0.6 + R2())) {
      if (R2() < 0.012) addGal(x, y, null);
      continue;
    }
    if (i1 === BOOT_I || i2 === BOOT_I) {
      if (R2() < 0.35) continue;
    }
    addGal(x, y, "v" + Math.min(i1, i2) + "-" + Math.max(i1, i2));
  }
  var SH = [OX + Math.cos(-Math.PI * 0.33) * FR * 0.4, OY + Math.sin(-Math.PI * 0.33) * FR * 0.4];
  for (let k = 0; k < 110; k++) {
    const a = R2() * 6.283, r = Math.pow(R2(), 1.6) * 34;
    addGal(SH[0] + Math.cos(a) * r, SH[1] + Math.sin(a) * r, "shap");
  }
  for (let k = 0; k < 230; k++) {
    const t = R2(), a = -Math.PI * (0.7 - 0.36 * t), rr2 = FR * (0.8 + 0.025 * Math.sin(t * 9)) + (R2() - 0.5) * 16;
    const x = OX + Math.cos(a) * rr2, y = OY + Math.sin(a) * rr2;
    if (inFan(x, y)) addGal(x, y, "sloan");
  }
  for (const w of WALLS) {
    if (w.g.length < 7) {
      for (const gi of w.g) GALS[gi].w = -1;
      w.g = [];
    }
  }
  var LIVE = WALLS.filter((w) => w.g.length >= 7);
  for (const w of LIVE) w.r = w.g.reduce((a, gi) => a + GALS[gi].r, 0) / w.g.length;
  var SHAP = wallKey.get("shap");
  var SLOAN = wallKey.get("sloan");
  WALLS[SHAP].name = "shap";
  WALLS[SLOAN].name = "sloan";
  var WC7 = WALLS.map((w) => w.g.length ? [w.g.reduce((a, i) => a + GALS[i].x, 0) / w.g.length, w.g.reduce((a, i) => a + GALS[i].y, 0) / w.g.length] : [0, 0]);
  var BAO = 144;
  var BAO_W = 17;
  var BAO_ADJ = WALLS.map((w) => w.g.length < 7 ? [] : LIVE.filter((v) => v.i !== w.i && Math.abs(Math.hypot(WC7[v.i][0] - WC7[w.i][0], WC7[v.i][1] - WC7[w.i][1]) - BAO) < BAO_W).map((v) => v.i));
  var VOIDS = [];
  seeds.forEach(([x, y], k) => {
    if (!inFan(x, y)) return;
    const walls = LIVE.filter((w) => w.v.includes(k)).map((w) => w.i);
    if (walls.length < 3) return;
    const v = { i: VOIDS.length, x, y, r: 0, walls };
    v.r = Math.min(...walls.map((wi) => Math.min(...WALLS[wi].g.map((gi) => Math.hypot(GALS[gi].x - x, GALS[gi].y - y)))));
    if (k === BOOT_I) v.name = "boot";
    VOIDS.push(v);
  });
  var BOOTV = VOIDS.findIndex((v) => v.name === "boot");
  var RARE_IDS = ["quasar", "lens", "radio", "blob", "lonely", "merger", "relay", "fossil"];
  var RARE = (() => {
    const c = GALS.filter((g) => g.w >= 0 && g.r > FR * 0.2).sort((a, b) => a.r - b.r);
    return RARE_IDS.map((_, i) => c[Math.floor((i + 0.5) / RARE_IDS.length * c.length)].i);
  })();

  // src/chapters/ch7.ts
  var T7 = {
    goals: [2.2, 10, 34, 95, 210, 400],
    // cíle stadií jako násobek výkonu na startu (K ~3,6 → ~3,8)
    k: 26e-4,
    // světlo stěny na galaxii (násobek výkonu na startu)
    far: 3,
    // vzdálené stěny svítí víc: × (1 + far·(r/FR)²)
    named: { shap: 3, sloan: 2 },
    // Shapleyho nadkupa a Sloanova Velká zeď svítí víc
    lit: 0.85,
    // podíl odkrytých galaxií, kdy se stěna rozsvítí
    void: 0.04,
    voidR: 0.08,
    // zmapovaná prázdnota: výkon +4 % (Katalog prázdnot +8 %)
    hw0: 0.07,
    hwLv: 0.025,
    // poloviční šířka výseče (rad)
    reach0: 0.22,
    reachLv: 0.13,
    // dosah přehlídky (podíl poloměru vějíře)
    exp: 0.3,
    hold: 4,
    // rychlost odkrývání; držením myši 4× rychleji (a užší clona)
    dw: 0.075,
    // poloviční hloubka clony (podíl poloměru vějíře)
    plate: 40,
    plateLv: 1.25,
    read: 0.9,
    // deska pojme tolik galaxií (×1,25 za úroveň vláken); vyčtení trvá s
    pure: 25,
    pureMax: 3,
    // výnos desky ×min(3; 1 + galaxie z nejčastější stěny / 25)
    deepMax: 5,
    deepW: 40,
    deepG: 2.1,
    deepL: 1.35,
    // prohloubení stěny: práce 40·2,1^úroveň (galaxie × s), světlo ×1,35
    deepAuto: 3,
    // dalekohledy samy prohlubují jen do 2. úrovně
    ruler: 25,
    link: 0.03,
    linkMax: 20,
    // pravítko: kruh svítí 25 s, spojnice +3 % výkonu, nejvýš 20
    pulse: 0.05,
    // puls každých 7,3 s trochu pomůže s měřením
    rare: 0.06,
    // každý vzácný objekt v katalogu: výkon +6 %
    auto: 0.6,
    sweep: 0.07,
    // automatický dalekohled: rychlost odkrývání a otáčení (rad/s)
    spec: 1,
    specFar: 4,
    // Spektra za odkrytou galaxii: spec · (1 + specFar·r/FR)
    passive: 0.08,
    // Spektra/s za každou galaxii v rozsvícené stěně
    chain: 10,
    // řetěz: další stěna do 10 s
    energyCapS: 300,
    price: { k: 1, g: 0 }
  };
  var bit2 = (str, i) => str.charCodeAt(i) === 49;
  function setBit2(str, i, len) {
    const a = str.padEnd(len, "0").split("");
    a[i] = "1";
    return a.join("");
  }
  function foam(s2) {
    const f = s2.foam;
    if (f.fv !== FV) {
      f.g = "";
      f.w = "";
      f.v = "";
      f.d = [];
      f.p = [];
      f.l = [];
      f.fv = FV;
    }
    return f;
  }
  var RT7 = { e: new Float32Array(GALS.length), auto: [], chainT: 0, chain: 0, wallSeen: new Int16Array(WALLS.length), ready: false, botT: 0, botR: 200, sw: -1, swT: 0, pr: -1, lastB: 0, plate: [], pw: {}, readT: 0, ring: -1, ringT: 0, linkCh: 0, gain: 0 };
  var rareFound = (s2) => RARE.filter((i) => bit2(foam(s2).g, i)).length;
  function syncSeen(s2) {
    const f = foam(s2);
    RT7.wallSeen.fill(0);
    RT7.e.fill(0);
    RT7.plate = [];
    RT7.pw = {};
    RT7.ring = -1;
    RT7.readT = 0;
    for (const g of GALS) if (bit2(f.g, g.i)) {
      RT7.e[g.i] = 1;
      if (g.w >= 0) RT7.wallSeen[g.w]++;
    }
    RT7.ready = true;
  }
  var wallOn = (s2, i) => bit2(foam(s2).w, i);
  var voidOn = (s2, i) => bit2(foam(s2).v, i);
  var litWalls = (s2) => LIVE.filter((w) => wallOn(s2, w.i)).length;
  var mappedVoids = (s2) => VOIDS.filter((v) => voidOn(s2, v.i)).length;
  var galCount = (s2) => {
    const g = foam(s2).g;
    let k = 0;
    for (let i = 0; i < g.length; i++) if (g.charCodeAt(i) === 49) k++;
    return k;
  };
  var halfW = (s2) => T7.hw0 + T7.hwLv * n(s2, "wide7");
  var depthW = (s2) => FR * T7.dw * (1 + 0.25 * n(s2, "wide7"));
  var plateCap = (s2) => Math.round(T7.plate * Math.pow(T7.plateLv, n(s2, "fiber7")));
  var plateTop = () => {
    let b = 0;
    for (const k in RT7.pw) b = Math.max(b, RT7.pw[k]);
    return b;
  };
  var plateMult = () => Math.min(T7.pureMax, 1 + plateTop() / T7.pure);
  var depthOf = (s2, w) => s2.foam.d[w] || 0;
  var deepNeed = (s2, w) => T7.deepW * Math.pow(T7.deepG, depthOf(s2, w));
  function ringTargets(s2) {
    if (RT7.ring < 0) return [];
    const f = foam(s2), a = RT7.ring, R3 = reach(s2);
    return BAO_ADJ[a].filter((b) => WALLS[b].r < R3 && !f.l.includes(Math.min(a, b) + "-" + Math.max(a, b)) && (!wallOn(s2, b) || depthOf(s2, b) < T7.deepMax));
  }
  var reach = (s2) => FR * Math.min(1, T7.reach0 + T7.reachLv * n(s2, "deep7"));
  var lyOf2 = (px) => {
    const v = px * LY7;
    return v >= 1e3 ? `${(v / 1e3).toFixed(1).replace(".", ",")} mld. ly` : `${Math.round(v)} mil. ly`;
  };
  function clampA(a) {
    return Math.max(A0 + 0.02, Math.min(A1 - 0.02, a));
  }
  function inWedge(g, a, hw, R3) {
    let d = g.a - a;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return Math.abs(d) < hw && g.r < R3;
  }
  var expSpeed = (s2) => T7.exp * Math.pow(1.3, n(s2, "fiber7")) * (has(s2, "photz7") ? 1.5 : 1);
  var specMult = (s2) => (has(s2, "photz7") ? 2 : 1) * (did(s2, "boot7") ? 1.5 : 1) * Math.pow(1.25, n(s2, "arch7r"));
  function aperture(s2, cr, hold) {
    const k = hold ? 0.55 : 1;
    return { hw: halfW(s2) * k, dw: depthW(s2) * k, cr: Math.max(20, Math.min(reach(s2), cr)) };
  }
  function commit(s2, i, mult, hand) {
    const f = foam(s2), g = GALS[i];
    RT7.e[i] = 1;
    f.g = setBit2(f.g, i, GALS.length);
    if (RARE.includes(i)) emit("rare7", String(RARE.indexOf(i)));
    if (g.w >= 0) {
      RT7.wallSeen[g.w]++;
      const W2 = WALLS[g.w];
      if (!wallOn(s2, W2.i) && RT7.wallSeen[W2.i] >= W2.g.length * T7.lit) lightWall(s2, W2.i, hand);
    }
    return T7.spec * (1 + T7.specFar * g.r / FR) * mult;
  }
  function readout(s2) {
    if (!RT7.plate.length) return;
    const m = plateMult(), top = plateTop(), k = RT7.plate.length;
    let sg = 0;
    const P2 = RT7.plate;
    RT7.plate = [];
    RT7.pw = {};
    RT7.readT = T7.read;
    for (const i of P2) sg += commit(s2, i, m, true);
    RT7.gain = sg * specMult(s2);
    gain(s2, "spec", RT7.gain);
    s2.prog.pl7 = (s2.prog.pl7 || 0) + 1;
    emit("plate7r", String(k), { m, top, v: RT7.gain });
  }
  function deepen(s2, w, work, hand) {
    const f = foam(s2);
    f.p[w] = (f.p[w] || 0) + work;
    if (f.p[w] < deepNeed(s2, w)) return;
    f.p[w] = 0;
    f.d[w] = (f.d[w] || 0) + 1;
    gain(s2, "spec", WALLS[w].g.length * T7.spec * (1 + T7.specFar * WALLS[w].r / FR) * f.d[w] * 2 * specMult(s2) * (hand ? 1 : 0.2));
    emit("deep7w", String(w), { d: f.d[w], hand });
    if (hand) ruler(s2, w);
  }
  function ruler(s2, w) {
    if (!has(s2, "bao7")) return;
    const f = foam(s2), key = Math.min(RT7.ring, w) + "-" + Math.max(RT7.ring, w);
    if (RT7.ring >= 0 && RT7.ring !== w && BAO_ADJ[RT7.ring].includes(w) && !f.l.includes(key)) {
      f.l.push(key);
      RT7.linkCh++;
      gain(s2, "spec", 60 * RT7.linkCh * (1 + WALLS[w].r / FR) * specMult(s2));
      emit("link7", String(w), RT7.linkCh);
    } else RT7.linkCh = 0;
    RT7.ring = w;
    RT7.ringT = T7.ruler;
  }
  function survey(s2, dt, a, cr, hold) {
    if (!RT7.ready) syncSeen(s2);
    const hw0 = halfW(s2), Rr10 = reach(s2), sp2 = expSpeed(s2), ap = aperture(s2, cr, hold), cap = plateCap(s2);
    const autoK = T7.auto * Math.pow(1.35, n(s2, "plate7"));
    if (RT7.readT > 0) {
      RT7.readT -= dt;
      hold = false;
    }
    if (RT7.ringT > 0) {
      RT7.ringT -= dt;
      if (RT7.ringT <= 0) RT7.ring = -1;
    }
    const b = s2.t % 7.3 / 7.3;
    if (b < RT7.lastB) {
      RT7.pr = 0;
      emit("pulse7");
    }
    RT7.lastB = b;
    const pr0 = RT7.pr;
    if (RT7.pr >= 0) {
      RT7.pr += dt * FR / 2.2;
      if (RT7.pr > Rr10) RT7.pr = -1;
    }
    let sg = 0;
    const deep = {};
    for (const g of GALS) {
      if (g.r >= Rr10) continue;
      const done = RT7.e[g.i] >= 1;
      let near = false;
      if (hold && Math.abs(g.r - ap.cr) < ap.dw) {
        let d = g.a - a;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        near = Math.abs(d) < ap.hw;
      }
      if (done) {
        if (near && g.w >= 0 && wallOn(s2, g.w) && depthOf(s2, g.w) < T7.deepMax) deep[g.w] = (deep[g.w] || 0) + 1;
        continue;
      }
      let k = 0;
      for (const w of RT7.auto) if (inWedge(g, w.a, hw0, Rr10)) {
        k = autoK;
        break;
      }
      if (near) k = Math.max(k, T7.hold);
      if (k) RT7.e[g.i] += dt * sp2 * k / (0.5 + 1.5 * g.r / FR);
      if (pr0 >= 0 && g.r > pr0 && g.r <= RT7.pr) RT7.e[g.i] += T7.pulse;
      if (RT7.e[g.i] >= 1) {
        if (near) {
          RT7.e[g.i] = 1;
          RT7.plate.push(g.i);
          if (g.w >= 0) RT7.pw[g.w] = (RT7.pw[g.w] || 0) + 1;
        } else sg += commit(s2, g.i, 1, false) * specMult(s2);
      }
    }
    if (sg) gain(s2, "spec", sg);
    let bw = -1;
    for (const k in deep) if (bw < 0 || deep[k] > deep[bw]) bw = +k;
    RT7.sw = bw;
    if (bw >= 0) deepen(s2, bw, dt * deep[bw] * sp2 * T7.hold / (0.5 + 1.5 * WALLS[bw].r / FR), true);
    const lim = Math.min(T7.deepMax, T7.deepAuto + Math.floor(n(s2, "plate7") / 2));
    if (RT7.auto.length) {
      for (const w of LIVE) if (wallOn(s2, w.i) && depthOf(s2, w.i) < lim) {
        const [x, y] = WC7[w.i], q = { r: w.r, a: Math.atan2(y - OY, x - OX) };
        for (const t of RT7.auto) if (inWedge(q, t.a, hw0, Rr10)) {
          deepen(s2, w.i, dt * Math.min(20, w.g.length * 0.5) * sp2 * autoK * 0.4, false);
          break;
        }
      }
    }
    if (RT7.plate.length >= cap) readout(s2);
  }
  function lightWall(s2, i, hand) {
    const f = foam(s2);
    f.w = setBit2(f.w, i, WALLS.length);
    RT7.chain = RT7.chainT > 0 ? RT7.chain + 1 : 1;
    RT7.chainT = T7.chain;
    s2.prog.wl7 = (s2.prog.wl7 || 0) + 1;
    gain(s2, "spec", WALLS[i].g.length * T7.spec * 0.5 * Math.min(RT7.chain, 6) * specMult(s2));
    if (hand) ruler(s2, i);
    emit("wall7", String(i), RT7.chain);
    for (const v of VOIDS) if (!voidOn(s2, v.i) && v.walls.every((wi) => wallOn(s2, wi))) {
      f.v = setBit2(f.v, v.i, VOIDS.length);
      emit("void7", String(v.i));
    }
  }
  function wallLum(w) {
    let v = w.g.length * (1 + T7.far * (w.r / FR) ** 2);
    if (w.name === "shap") v *= T7.named.shap;
    if (w.name === "sloan") v *= T7.named.sloan;
    return v;
  }
  function power7(s2) {
    const P0 = s2.prog.P7 || s2.base;
    let sum = 0;
    for (const w of LIVE) if (wallOn(s2, w.i)) sum += wallLum(w) * Math.pow(T7.deepL, depthOf(s2, w.i));
    let m = Math.pow(1.2, n(s2, "stack7")) * (1 + mappedVoids(s2) * (has(s2, "void7r") ? T7.voidR : T7.void));
    if (did(s2, "relay7")) m *= 1.3;
    if (did(s2, "sloan7")) m *= 1.3;
    m *= 1 + T7.link * Math.min(T7.linkMax, s2.foam.l.length);
    m *= 1 + T7.rare * rareFound(s2);
    m *= Math.pow(1.5, (s2.prog.endA ? 1 : 0) + (s2.prog.endB ? 1 : 0));
    return P0 * (1 + T7.k * sum * m);
  }
  function specRate(s2) {
    let k = 0;
    for (const w of LIVE) if (wallOn(s2, w.i)) k += w.g.length;
    return k * T7.passive * specMult(s2);
  }
  var B7 = (o) => ({ ch: 7, ...o });
  var BUILD7 = [
    // 1. úroveň – hráč míří výsečí přehlídky
    B7({ id: "fiber7", tier: 1, kind: "mult", cur: "spec", c0: 30, g: 1.7, req: () => true }),
    B7({ id: "deep7", tier: 1, kind: "up", cur: "spec", c0: 300, g: 3.4, max: 6, maxAt: (s2) => s2.stage + 1, req: (s2) => galCount(s2) >= 25 }),
    B7({ id: "arch7", tier: 1, kind: "data", cur: "spec", c0: 250, g: 1.3, d: 3e18, req: (s2) => n(s2, "deep7") >= 1 }),
    B7({ id: "wide7", tier: 1, kind: "up", cur: "spec", c0: 900, g: 6, max: 4, maxAt: (s2) => 1 + s2.stage, req: (s2) => litWalls(s2) >= 3 && n(s2, "arch7") >= 1 }),
    B7({ id: "stack7", tier: 1, kind: "mult", cur: "spec", c0: 3e3, g: 2.3, req: (s2) => s2.stage >= 1 && n(s2, "wide7") >= 1 }),
    // 2. úroveň – automatické dalekohledy přehlížejí oblohu samy
    B7({ id: "tele7", tier: 2, kind: "auto", cur: "spec", c0: 6e3, g: 3.2, max: 5, req: R("tele7r") }),
    B7({ id: "plate7", tier: 2, kind: "up", cur: "spec", c0: 12e3, g: 2.8, max: 6, req: (s2) => n(s2, "tele7") >= 1 }),
    B7({ id: "radio7", tier: 2, kind: "data", cur: "spec", c0: 2e4, g: 1.3, d: 4e19, req: (s2) => s2.stage >= 3 && n(s2, "tele7") >= 1 }),
    B7({ id: "arch7r", tier: 2, kind: "up", cur: "spec", c0: 25e3, g: 3, max: 5, req: (s2) => s2.stage >= 3 && n(s2, "plate7") >= 1 })
  ];
  var Rr7 = (o) => ({ ch: 7, ...o });
  var RESEARCH7 = [
    Rr7({ id: "photz7", cost: 6e20, req: (s2) => litWalls(s2) >= 2 }),
    // Spektra ×2, odkrývání ×1,5
    Rr7({ id: "void7r", cost: 3e21, req: (s2) => mappedVoids(s2) >= 1 }),
    // prázdnoty +8 %
    Rr7({ id: "tele7r", cost: 6e21, req: ST(2), lvl2: true }),
    // automatické dalekohledy
    Rr7({ id: "bao7", cost: 4e21, req: ST(2) }),
    // pravítko: spojnice stěn
    Rr7({ id: "edge7", cost: 9e22, req: (s2) => s2.stage >= 6, final: true })
    // konec úseku
  ];
  var M7 = (o) => ({ ch: 7, view: "foam", ...o });
  var polar = (a, f) => [OX + Math.cos(a) * FR * f, OY + Math.sin(a) * FR * f];
  var MISSIONS7 = [
    M7({ id: "shap7", cost: 3e44, dur: 100, at: polar(-Math.PI * 0.33, 0.47), req: (s2) => s2.stage >= 1 }),
    // data ×2
    M7({ id: "boot7", cost: 12e44, dur: 120, at: polar(-Math.PI * 0.57, 0.56), req: (s2) => s2.stage >= 2 }),
    // Spektra ×1,5
    M7({ id: "relay7", cost: 4e45, dur: 140, at: polar(-Math.PI * 0.75, 0.62), req: (s2) => s2.stage >= 3 && s2.stT > 120 }),
    // výkon ×1,3
    M7({ id: "sloan7", cost: 15e45, dur: 150, at: polar(-Math.PI * 0.52, 0.86), req: (s2) => s2.stage >= 4 }),
    // výkon ×1,3
    M7({ id: "cold7", cost: 5e46, dur: 160, at: polar(-Math.PI * 0.22, 0.92), req: (s2) => s2.stage >= 5 })
    // data ×2
  ];
  var J7 = (id, when, kind) => ({ id, ch: 7, when, kind });
  var pick = (s2) => s2.prog.pick || 0;
  var JOURNAL7 = [
    J7("p_l01", () => true),
    J7("p_f3", (s2) => s2.stage >= 1 && s2.stT > 60, "fact"),
    J7("p_l02", (s2) => wallOn(s2, SHAP) || did(s2, "shap7")),
    J7("p_a1", (s2) => pick(s2) === 1 && s2.stage >= 1 && s2.stT > 150),
    J7("p_b1", (s2) => pick(s2) === 2 && s2.stage >= 1 && s2.stT > 150),
    J7("p_l03", (s2) => s2.stage >= 2),
    J7("p_f1", (s2) => BOOTV >= 0 && voidOn(s2, BOOTV) || s2.stage >= 2 && s2.stT > 240, "fact"),
    J7("p_l04", (s2) => mappedVoids(s2) >= 2),
    J7("p_a2", (s2) => pick(s2) === 1 && s2.stage >= 3),
    J7("p_b2", (s2) => pick(s2) === 2 && s2.stage >= 3),
    J7("p_l06", (s2) => did(s2, "relay7")),
    J7("p_l07", (s2) => s2.stage >= 3 && s2.stT > 200),
    J7("p_l08", (s2) => n(s2, "tele7") >= 1),
    J7("p_l05", (s2) => wallOn(s2, SLOAN)),
    J7("p_f2", (s2) => s2.stage >= 4 && s2.stT > 120, "fact"),
    J7("p_l09", (s2) => mappedVoids(s2) >= 8),
    J7("p_a3", (s2) => pick(s2) === 1 && s2.stage >= 5),
    J7("p_b3", (s2) => pick(s2) === 2 && s2.stage >= 5),
    J7("p_l10", (s2) => s2.stage >= 6)
  ];
  function autos2(s2, dt) {
    if (!RT7.ready) syncSeen(s2);
    if (RT7.chainT > 0) RT7.chainT -= dt;
    const want = s2.auto.tele7 === false ? 0 : n(s2, "tele7");
    while (RT7.auto.length < want) RT7.auto.push({ a: A0 + (A1 - A0) * ((RT7.auto.length * 0.37 + 0.2) % 1), d: RT7.auto.length % 2 ? -1 : 1 });
    RT7.auto.length = want;
    for (const w of RT7.auto) {
      w.a += w.d * T7.sweep * dt * (1 + 0.15 * n(s2, "plate7"));
      if (w.a < A0 + 0.05 || w.a > A1 - 0.05) {
        w.d *= -1;
        w.a = clampA(w.a);
      }
    }
  }
  var CH7 = {
    id: 7,
    cur: "spec",
    view: "foam",
    map: "foam",
    lvl2: 2,
    price: T7.price,
    goals: (s2) => T7.goals.map((g) => g * (s2.prog.P7 || s2.base)),
    build: BUILD7,
    research: RESEARCH7,
    missions: MISSIONS7,
    journal: JOURNAL7,
    power: power7,
    passive: specRate,
    dataMult: (s2) => (did(s2, "shap7") ? 2 : 1) * (did(s2, "cold7") ? 2 : 1),
    autos: autos2,
    onStart(s2) {
      s2.prog.P7 = s2.base;
      s2.res.spec = 0;
      s2.res.data = Math.min(s2.res.data, 2e21);
      s2.res.energy = Math.min(s2.res.energy, s2.base * T7.energyCapS);
      s2.foam.d = [];
      s2.foam.p = [];
      s2.foam.l = [];
      foam(s2);
      RT7.ready = false;
    },
    effect(s2, id) {
      const lv6 = n(s2, id);
      if (id === "fiber7") return `M\u011B\u0159en\xED ${x102(Math.pow(1.3, lv6))} \u2192 ${x102(Math.pow(1.3, lv6 + 1))}, deska ${plateCap(s2)} \u2192 ${Math.round(T7.plate * Math.pow(T7.plateLv, lv6 + 1))} galaxi\xED`;
      if (id === "deep7") return `Dosah p\u0159ehl\xEDdky ${lyOf2(reach(s2))} \u2192 ${lyOf2(Math.min(FR, reach(s2) + FR * T7.reachLv))}`;
      if (id === "wide7") return `\u0160\xED\u0159ka clony ${deg(2 * halfW(s2))} \u2192 ${deg(2 * (halfW(s2) + T7.hwLv))}`;
      if (id === "stack7") return `Sv\u011Btlo st\u011Bn ${x102(Math.pow(1.2, lv6))} \u2192 ${x102(Math.pow(1.2, lv6 + 1))}`;
      if (id === "tele7") return !lv6 ? "Prvn\xED dalekohled za\u010Dne p\u0159ehl\xED\u017Eet oblohu s\xE1m" : `Automatick\xE9 v\xFDse\u010De ${lv6} \u2192 ${lv6 + 1}`;
      if (id === "plate7") return `Automatick\xE9 v\xFDse\u010De odkr\xFDvaj\xED ${x102(Math.pow(1.35, lv6))} \u2192 ${x102(Math.pow(1.35, lv6 + 1))}`;
      if (id === "arch7r") return `Spektra ${x102(Math.pow(1.25, lv6))} \u2192 ${x102(Math.pow(1.25, lv6 + 1))}`;
      return void 0;
    },
    botValue(s2, id) {
      if (id === "fiber7") return 0.5;
      if (id === "deep7") return 0.9;
      if (id === "wide7") return 0.6;
      if (id === "stack7") return 0.4;
      if (id === "tele7" || id === "plate7") return 0.6;
      if (id === "arch7r") return 0.4;
      return void 0;
    },
    simStart(s2) {
      s2.base = 1e42;
      s2.res.data = 2e21;
      s2.res.energy = 1e42 * 300;
    }
  };
  var x102 = (v) => (Math.round(v * 100) / 100).toString().replace(".", ",") + "\xD7";
  var deg = (r) => `${Math.round(r * 180 / Math.PI)}\xB0`;

  // src/chapters/ch8.ts
  var T8 = {
    goals: [2.3, 8.5, 25, 66, 170, 480],
    // cíle stadií × výkon na startu
    w: [2, 5, 7, 8, 10, 14],
    // výkon za plně průhlednou epochu (× P0, podíl²)
    over: 1.5,
    // překryv bublin (Lyman-alfa světlo) přidává
    grow: 1,
    rMax: 105,
    rLv: 5,
    qMax: 170,
    // růst bubliny sám od sebe (px/s), největší bublina / kvasar
    clus: 0.25,
    // síť S spojených bublin roste ×(1 + clus·log₂S)
    dens: 0.45,
    dens2: 0.65,
    // hustá vlákna mlhy brzdí růst (0..1), v epoše 2 víc
    pump0: 60,
    pumpLv: 30,
    regen0: 9,
    regenLv: 2.5,
    cost: 20,
    cIgn: 12,
    // cena komína a ručního zažehnutí ze zásobníku
    charge: 1.5,
    z0: 0.78,
    z1: 0.96,
    pMax: 1.3,
    // tlak: s do plna, zelené pásmo, samovolné puštění
    jump0: 12,
    jump: 30,
    comboStep: 0.1,
    comboMax: 5,
    mJump: 5,
    mJumpMax: 34,
    // skok sítě při sloučení: mJump·√(menší síť) px
    hot: 1.4,
    hotP: 0.45,
    // čerstvě zažehnutá galaxie: s, počáteční tlak
    jet: 420,
    jetV: 320,
    photon: 14,
    epK: 2.6,
    // Fotony/s za průhlednou epochu × epK^epocha
    burst: 2,
    // Fotony za zažehnutí / sloučení (× epK^epocha)
    wake: 45,
    // s mezi probuzením kvasarů
    energyCapS: 300,
    price: { k: 1, g: 0 }
  };
  var W8 = 1600;
  var H8 = 1e3;
  var RES8 = 16;
  var GW = W8 / RES8;
  var GH = H8 / RES8;
  function rng2(seed) {
    let t = seed >>> 0;
    return () => {
      t += 1831565813;
      let r = Math.imul(t ^ t >>> 15, 1 | t);
      r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
      return ((r ^ r >>> 14) >>> 0) / 4294967296;
    };
  }
  var COUNT = [40, 46, 50, 54, 56, 60];
  var EP = COUNT.map((cnt, e) => {
    const g = rng2(8800 + e * 17), K2 = [[6e-3 + g() * 4e-3, g() * 6], [8e-3 + g() * 6e-3, g() * 6], [4e-3 + g() * 4e-3, g() * 6]];
    const dens = (x, y) => {
      const v = Math.sin(x * K2[0][0] + y * 4e-3 + K2[0][1]) + Math.sin(y * K2[1][0] - x * 3e-3 + K2[1][1]) + Math.sin((x + y) * K2[2][0] + K2[2][1]);
      return Math.max(0, Math.min(1, 0.5 + v / 4));
    };
    const gal = [];
    let sep = 118;
    for (let k = 0; k < 2e4 && gal.length < cnt; k++) {
      const x = 50 + g() * (W8 - 100), y = 50 + g() * (H8 - 100);
      if (k % 400 === 399) sep *= 0.94;
      if (g() < 0.25 + dens(x, y) && gal.every((h2) => Math.hypot(h2.x - x, h2.y - y) > sep)) gal.push({ i: gal.length, x, y, q: false });
    }
    const quas = [];
    if (e >= 3) for (let b = 0; b < 4; b++) {
      const c = gal.filter((h2) => !h2.q && Math.abs(h2.x - (b + 0.5) * W8 / 4) < 150 && Math.abs(h2.y - H8 / 2) < 330);
      if (c.length) {
        const h2 = c[Math.floor(g() * c.length)];
        h2.q = true;
        quas.push(h2.i);
      }
    }
    const clouds = [];
    if (e === 4) for (let b = 0; b < 4; b++) clouds.push({ x: 260 + b * 360, y: 280 + g() * 440, r: 130 + g() * 40 });
    return { gal, quas, dens, clouds };
  });
  var bit3 = (str, i) => str.charCodeAt(i) === 49;
  function setBit3(str, i, len) {
    const a = str.padEnd(len, "0").split("");
    a[i] = "1";
    return a.join("");
  }
  var RT8 = {
    cl: new Uint8Array(GW * GH),
    over: 0,
    gt: 0,
    casc: 0,
    cascT: 0,
    best: 0,
    jets: [],
    jetKey: "",
    wakeT: 25,
    autoT: 0,
    pumpT: 0,
    botT: 0,
    botP: 0.87,
    aim: -1,
    hold: -1,
    p: 0,
    combo: 0,
    net: [],
    size: [],
    hot: {},
    add: []
  };
  function clearRun() {
    Object.assign(RT8, { over: 0, gt: 0, casc: 0, cascT: 0, jets: [], jetKey: "", wakeT: 25, hold: -1, aim: -1, p: 0, net: [], size: [], hot: {}, add: [] });
    RT8.cl.fill(0);
  }
  var resetRun = clearRun;
  var epOf = (s2) => Math.min(5, s2.stage);
  function dawn(s2) {
    const d = s2.dawn, e = epOf(s2), N = EP[e].gal.length;
    if (d.e !== e || !d.r || d.r.length !== N) {
      const was = d.e;
      for (let k = 0; k < e; k++) d.fr[k] = Math.max(d.fr[k] || 0, 0.8);
      d.e = e;
      d.r = EP[e].gal.map(() => 0);
      d.on = "";
      d.q = "";
      d.j = {};
      d.pump = pumpMax(s2);
      s2.prog.fr8 = Math.round((d.fr[e] || 0) * 1e3);
      clearRun();
      if (was >= 0 && was < e) emit("epoch8", String(e));
    }
    return d;
  }
  var gals = (s2) => EP[epOf(s2)].gal;
  var isOn2 = (s2, i) => bit3(dawn(s2).on, i);
  var awake = (s2, i) => bit3(dawn(s2).q, i);
  var pumpMax = (s2) => T8.pump0 + T8.pumpLv * n(s2, "tank8");
  var regen = (s2) => T8.regen0 + T8.regenLv * n(s2, "tank8");
  var growK = (s2) => T8.grow * Math.pow(1.15, n(s2, "pop8")) * (has(s2, "wind8") ? 1.3 : 1);
  var jumpK = (s2) => 1 + 0.08 * n(s2, "pop8") + (has(s2, "wind8") ? 0.3 : 0);
  var reachK = (s2) => 1 + 0.06 * n(s2, "wind8b") + (has(s2, "wind8") ? 0.1 : 0);
  var rMax = (s2, g) => (g.q && awake(s2, g.i) ? T8.qMax : T8.rMax) + T8.rLv * n(s2, "pop8");
  var chargeK = (s2) => epOf(s2) === 1 ? 2 : 1;
  var epP = (e) => Math.pow(T8.epK, e);
  function ease(s2, x, y) {
    const e = epOf(s2), E = EP[e];
    let k = 1 - (e === 2 ? T8.dens2 : T8.dens) * E.dens(x, y);
    for (const c of E.clouds) if (Math.hypot(c.x - x, c.y - y) < c.r && !pierced(s2, c)) k *= 0.5;
    return k;
  }
  function pierced(s2, c) {
    return RT8.jets.some((j) => Math.hypot(j.x - c.x, j.y - c.y) < c.r * 0.8);
  }
  function ignite(s2, i, casc) {
    const d = dawn(s2), N = gals(s2).length;
    if (bit3(d.on, i)) return;
    d.on = setBit3(d.on, i, N);
    d.r[i] = 10;
    if (casc) {
      RT8.casc = RT8.cascT > 0 ? RT8.casc + 1 : 1;
      RT8.cascT = 1.5;
      RT8.best = Math.max(RT8.best, RT8.casc);
      RT8.hot[i] = T8.hot;
    }
    gain(s2, "phot", T8.burst * epP(epOf(s2)) * photMult(s2) * (casc ? 1 + Math.min(RT8.casc, 20) * 0.15 : 1));
    s2.prog.ig8 = (s2.prog.ig8 || 0) + 1;
    emit("ign8", String(i), casc ? RT8.casc : 0);
  }
  function igniteHand(s2, i) {
    const d = dawn(s2);
    if (bit3(d.on, i)) return false;
    const c = d.on.includes("1") ? T8.cIgn : 0;
    if (d.pump < c) {
      emit("dry8", String(i));
      return false;
    }
    d.pump -= c;
    ignite(s2, i, false);
    return true;
  }
  function fireJet(s2, i, a) {
    const d = dawn(s2);
    if (d.j[i] !== void 0 || !bit3(d.on, i)) return;
    d.j[i] = [a, 0];
    s2.prog.jet8 = (s2.prog.jet8 || 0) + 1;
    emit("jet8", String(i));
  }
  function press(s2, i) {
    if (dawn(s2).pump < T8.cost) {
      emit("dry8", String(i));
      return;
    }
    RT8.hold = i;
    RT8.p = RT8.hot[i] > 0 ? T8.hotP : 0;
  }
  var quality = (p) => p >= T8.z0 && p <= T8.z1 ? 1 : p < T8.z0 ? 0.7 * p : 0.6;
  var jumpOf = (s2, i, q) => {
    const g = gals(s2)[i];
    return (T8.jump0 + T8.jump * q) * jumpK(s2) * (1 + T8.comboStep * RT8.combo) * (epOf(s2) === 1 ? 0.7 : 1) * (0.35 + 0.65 * ease(s2, g.x, g.y));
  };
  function chimney(s2, i, q, hand) {
    const d = dawn(s2), g = gals(s2)[i], m = rMax(s2, g), room = m - d.r[i], j = jumpOf(s2, i, q);
    RT8.add[i] = (RT8.add[i] || 0) + Math.min(Math.max(0, room), j);
    gain(s2, "phot", T8.burst * epP(epOf(s2)) * photMult(s2) * q * (hand ? 1 : 0.3) * (room < j * 0.5 ? 3 : 1));
    if (hand) s2.prog.ch8 = (s2.prog.ch8 || 0) + 1;
  }
  function release(s2) {
    const i = RT8.hold;
    if (i < 0) return;
    RT8.hold = -1;
    if (RT8.p < 0.12) return;
    const d = dawn(s2), q = quality(RT8.p), good = q === 1;
    d.pump = Math.max(0, d.pump - T8.cost);
    chimney(s2, i, q, true);
    RT8.combo = good ? Math.min(T8.comboMax, RT8.combo + 1) : Math.max(0, RT8.combo - 1);
    if (good) s2.prog.pc8 = (s2.prog.pc8 || 0) + 1;
    emit("chim8", String(i), good ? RT8.combo : 0);
  }
  function step8(s2, dt) {
    const d = dawn(s2), e = epOf(s2), G = gals(s2), N = G.length;
    d.pump = Math.min(pumpMax(s2), d.pump + dt * regen(s2));
    if (RT8.cascT > 0) {
      RT8.cascT -= dt;
      if (RT8.cascT <= 0) RT8.casc = 0;
    }
    for (const k in RT8.hot) if ((RT8.hot[k] -= dt) <= 0) delete RT8.hot[k];
    if (RT8.hold >= 0) {
      RT8.p += dt / T8.charge * chargeK(s2);
      if (RT8.p >= T8.pMax) release(s2);
    }
    const Q = EP[e].quas;
    if (Q.length) {
      RT8.wakeT += dt * (1 + 0.5 * n(s2, "qfield8"));
      if (RT8.wakeT > T8.wake) {
        RT8.wakeT = 0;
        const q = Q.find((i) => !bit3(d.q, i));
        if (q !== void 0) {
          d.q = setBit3(d.q, q, N);
          emit("wake8", String(q));
        }
      }
    }
    const au = s2.auto.auto8 === false ? 0 : n(s2, "auto8");
    if (au) {
      RT8.autoT += dt * au;
      if (RT8.autoT > 14) {
        RT8.autoT = 0;
        let b = -1, bv = 9;
        for (const g of G) if (!bit3(d.on, g.i)) {
          const v = EP[e].dens(g.x, g.y);
          if (v < bv) {
            bv = v;
            b = g.i;
          }
        }
        if (b >= 0) ignite(s2, b, false);
      }
    }
    const ap = s2.auto.pump8 === false ? 0 : n(s2, "pump8");
    if (ap) {
      RT8.pumpT += dt * ap;
      if (RT8.pumpT > 9) {
        RT8.pumpT = 0;
        let b = -1, bv = 1e9;
        for (const g of G) if (bit3(d.on, g.i) && d.r[g.i] < bv) {
          bv = d.r[g.i];
          b = g.i;
        }
        if (b >= 0) {
          chimney(s2, b, 0.5, false);
          emit("achim8", String(b));
        }
      }
    }
    const gk = growK(s2), rk = reachK(s2);
    for (const g of G) {
      if (!bit3(d.on, g.i)) continue;
      const m = rMax(s2, g), S5 = RT8.size[g.i] || 1;
      let dr = dt * gk * (1 + T8.clus * Math.log2(S5)) * ease(s2, g.x, g.y) * (g.q && bit3(d.q, g.i) ? 2.5 : 1);
      if (RT8.add[g.i] > 0) {
        const a = Math.min(RT8.add[g.i], Math.max(4, RT8.add[g.i] * 6) * dt * 1.5);
        RT8.add[g.i] -= a;
        dr += a;
      }
      if (d.r[g.i] < m) d.r[g.i] = Math.min(m, d.r[g.i] + dr);
      const reach2 = d.r[g.i] * rk;
      for (const h2 of G) if (!bit3(d.on, h2.i) && Math.abs(h2.x - g.x) < reach2 && Math.hypot(h2.x - g.x, h2.y - g.y) < reach2) ignite(s2, h2.i, true);
    }
    let jk = "";
    for (const key in d.j) {
      const [a, l] = d.j[key];
      const nl = Math.min(T8.jet, l + dt * T8.jetV);
      d.j[key] = [a, nl];
      jk += key + ":" + Math.round(nl) + ",";
      const g = G[+key];
      for (const h2 of G) if (!bit3(d.on, h2.i)) {
        const dx = h2.x - g.x, dy = h2.y - g.y, t = dx * Math.cos(a) + dy * Math.sin(a), perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a));
        if (Math.abs(t) < nl && perp < 46) ignite(s2, h2.i, true);
      }
    }
    if (jk !== RT8.jetKey) {
      RT8.jetKey = jk;
      RT8.jets = [];
      for (const key in d.j) {
        const [a, l] = d.j[key], g = G[+key];
        for (let t = 14; t <= l; t += 14) for (const sg of [1, -1]) RT8.jets.push({ x: g.x + Math.cos(a) * t * sg, y: g.y + Math.sin(a) * t * sg, r: 24 });
      }
    }
    for (let k = 0; k < e; k++) d.fr[k] = Math.min(0.97, (d.fr[k] || 0) + dt * 4e-4 * (1 + ap));
    RT8.gt -= dt;
    if (RT8.gt <= 0) {
      RT8.gt = 0.2;
      networks(s2);
      grid(s2);
    }
  }
  function networks(s2) {
    const d = dawn(s2), G = gals(s2), old = RT8.net, first = !old.length, net = G.map(() => -1), size = G.map(() => 0);
    for (const g0 of G) {
      if (!bit3(d.on, g0.i) || net[g0.i] >= 0) continue;
      const st = [g0.i], mem = [];
      net[g0.i] = g0.i;
      while (st.length) {
        const k = st.pop(), g = G[k];
        mem.push(k);
        for (const h2 of G) if (net[h2.i] < 0 && bit3(d.on, h2.i) && Math.hypot(h2.x - g.x, h2.y - g.y) < d.r[k] + d.r[h2.i]) {
          net[h2.i] = g0.i;
          st.push(h2.i);
        }
      }
      for (const k of mem) size[k] = mem.length;
      if (first) continue;
      const parts = {};
      for (const k of mem) if ((old[k] ?? -1) >= 0) parts[old[k]] = (parts[old[k]] || 0) + 1;
      const p = Object.values(parts).sort((a, b) => b - a);
      if (p.length < 2) continue;
      const small = p.slice(1).reduce((a, b) => a + b, 0);
      gain(s2, "phot", T8.burst * epP(epOf(s2)) * photMult(s2) * small * Math.sqrt(mem.length));
      const jump = Math.min(T8.mJumpMax, T8.mJump * Math.sqrt(small));
      for (const k of mem) RT8.add[k] = Math.min(60, (RT8.add[k] || 0) + jump);
      s2.prog.mg8 = Math.max(s2.prog.mg8 || 0, small);
      emit("merge8", String(g0.i), { small, big: p[0], mem });
    }
    RT8.net = net;
    RT8.size = size;
  }
  function grid(s2) {
    const d = dawn(s2), e = epOf(s2);
    let nn = 0, ov = 0;
    const bubbles = gals(s2).filter((g) => bit3(d.on, g.i)).map((g) => [g.x, g.y, d.r[g.i]]).concat(RT8.jets.map((j) => [j.x, j.y, j.r]));
    RT8.cl.fill(0);
    for (const [bx, by, br] of bubbles) {
      const i0 = Math.max(0, Math.floor((bx - br) / RES8)), i1 = Math.min(GW - 1, Math.floor((bx + br) / RES8)), j0 = Math.max(0, Math.floor((by - br) / RES8)), j1 = Math.min(GH - 1, Math.floor((by + br) / RES8));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = i * RES8 + RES8 / 2, y = j * RES8 + RES8 / 2;
        if ((x - bx) ** 2 + (y - by) ** 2 < br * br && RT8.cl[j * GW + i] < 2) RT8.cl[j * GW + i]++;
      }
    }
    for (let k = 0; k < RT8.cl.length; k++) {
      if (RT8.cl[k]) nn++;
      if (RT8.cl[k] > 1) ov++;
    }
    RT8.over = ov / RT8.cl.length;
    d.fr[e] = Math.max(d.fr[e] || 0, nn / RT8.cl.length);
    s2.prog.fr8 = Math.round(d.fr[e] * 1e3);
    if (e === 5 && !s2.prog.perc8) {
      const seen = new Uint8Array(GW * GH), st = [];
      for (let j = 0; j < GH; j++) if (RT8.cl[j * GW]) {
        seen[j * GW] = 1;
        st.push(j * GW);
      }
      while (st.length) {
        const k = st.pop(), i = k % GW, j = (k - i) / GW;
        if (i === GW - 1) {
          s2.prog.perc8 = 1;
          emit("perc8");
          break;
        }
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const a = i + di, b = j + dj;
          if (a < 0 || b < 0 || a >= GW || b >= GH) continue;
          const kk = b * GW + a;
          if (!seen[kk] && RT8.cl[kk]) {
            seen[kk] = 1;
            st.push(kk);
          }
        }
      }
    }
  }
  var zOf = (s2) => {
    const Z = [22, 16, 12.5, 9.5, 7.5, 6.2, 5.6], e = epOf(s2);
    return Z[e] + (Z[e + 1] - Z[e]) * Math.min(1, s2.dawn.fr[e] || 0);
  };
  function power8(s2) {
    const P0 = s2.prog.P8 || s2.base;
    let sum = 0;
    for (let k = 0; k < 6; k++) sum += T8.w[k] * (s2.dawn.fr[k] || 0) ** 2;
    let m = Math.pow(1.2, n(s2, "lya8")) * (1 + T8.over * Math.min(0.3, RT8.over));
    if (s2.prog.perc8) m *= 1.5;
    if (did(s2, "qso8")) m *= 1.3;
    if (did(s2, "hudf8")) m *= 1.3;
    if (has(s2, "cmb8")) m *= 1.25;
    m *= Math.pow(1.5, (s2.prog.endA ? 1 : 0) + (s2.prog.endB ? 1 : 0));
    return P0 * (1 + sum * m);
  }
  var photMult = (s2) => (has(s2, "lyf8") ? 2 : 1) * (did(s2, "jades8") ? 1.5 : 1) * Math.pow(1.3, n(s2, "lyb8"));
  var photRate = (s2) => {
    let f = 0;
    for (let k = 0; k < 6; k++) f += (s2.dawn.fr[k] || 0) * epP(k);
    return T8.photon * f * photMult(s2);
  };
  var B8 = (o) => ({ ch: 8, ...o });
  var BUILD8 = [
    B8({ id: "pop8", tier: 1, kind: "mult", cur: "phot", c0: 30, g: 1.75, req: () => true }),
    B8({ id: "tank8", tier: 1, kind: "up", cur: "phot", c0: 80, g: 2.6, max: 8, req: (s2) => (s2.prog.ig8 || 0) >= 4 }),
    B8({ id: "lab8", tier: 1, kind: "data", cur: "phot", c0: 200, g: 1.3, d: 6e19, req: (s2) => n(s2, "tank8") >= 1 }),
    B8({ id: "wind8b", tier: 1, kind: "up", cur: "phot", c0: 600, g: 3.5, max: 5, maxAt: (s2) => 1 + s2.stage, req: (s2) => (s2.prog.ig8 || 0) >= 12 }),
    B8({ id: "lya8", tier: 1, kind: "mult", cur: "phot", c0: 1500, g: 3, req: (s2) => s2.stage >= 1 }),
    B8({ id: "auto8", tier: 2, kind: "auto", cur: "phot", c0: 5e3, g: 3, max: 5, req: R("auto8r") }),
    B8({ id: "pump8", tier: 2, kind: "auto", cur: "phot", c0: 12e3, g: 3, max: 5, req: (s2) => n(s2, "auto8") >= 1 }),
    B8({ id: "qfield8", tier: 2, kind: "up", cur: "phot", c0: 4e4, g: 3, max: 4, req: (s2) => s2.stage >= 3 && n(s2, "auto8") >= 1 }),
    B8({ id: "lyb8", tier: 2, kind: "up", cur: "phot", c0: 8e4, g: 3.4, max: 5, req: (s2) => s2.stage >= 3 && n(s2, "pump8") >= 1 }),
    B8({ id: "h21", tier: 2, kind: "data", cur: "phot", c0: 5e4, g: 1.3, d: 6e20, req: (s2) => s2.stage >= 3 })
  ];
  var Rr8 = (o) => ({ ch: 8, ...o });
  var RESEARCH8 = [
    Rr8({ id: "lyf8", cost: 2e22, req: (s2) => (s2.prog.ig8 || 0) >= 8 }),
    // Fotony ×2
    Rr8({ id: "wind8", cost: 8e22, req: (s2) => (s2.prog.jet8 || 0) >= 1 }),
    // růst ×1,3, dosah kaskády +20 %
    Rr8({ id: "auto8r", cost: 2e23, req: ST(2), lvl2: true }),
    // hvězdotvorné vlny
    Rr8({ id: "cmb8", cost: 6e23, req: ST(3) }),
    // výkon ×1,25
    Rr8({ id: "type4", cost: 22e23, req: (s2) => s2.stage >= 6, final: true })
    // konec úseku
  ];
  var M8 = (o) => ({ ch: 8, view: "dawn", ...o });
  var MISSIONS8 = [
    M8({ id: "gnz8", cost: 2e46, dur: 100, at: [380, 260], req: (s2) => s2.stage >= 1 }),
    // data ×2
    M8({ id: "jades8", cost: 6e46, dur: 120, at: [700, 760], req: (s2) => s2.stage >= 2 }),
    // Fotony ×1,5
    M8({ id: "qso8", cost: 15e46, dur: 140, at: [1e3, 300], req: (s2) => s2.stage >= 3 }),
    // výkon ×1,3
    M8({ id: "h21m", cost: 4e47, dur: 150, at: [1250, 700], req: (s2) => s2.stage >= 4 }),
    // data ×2
    M8({ id: "hudf8", cost: 1e48, dur: 160, at: [1450, 220], req: (s2) => s2.stage >= 5 })
    // výkon ×1,3
  ];
  var J8 = (id, when, kind) => ({ id, ch: 8, when, kind });
  var pk = (s2) => s2.prog.pick || 0;
  var JOURNAL8 = [
    J8("r_l01", () => true),
    J8("r_l02", (s2) => (s2.prog.ig8 || 0) >= 6),
    J8("r_f2", (s2) => s2.stage >= 1 && s2.stT > 60, "fact"),
    J8("r_a1", (s2) => pk(s2) === 1 && s2.stage >= 1 && s2.stT > 120),
    J8("r_b1", (s2) => pk(s2) === 2 && s2.stage >= 1 && s2.stT > 120),
    J8("r_l03", (s2) => s2.stage >= 2),
    J8("r_l04", (s2) => (s2.prog.jet8 || 0) >= 1),
    J8("r_f1", (s2) => s2.stage >= 2 && s2.stT > 200, "fact"),
    J8("r_l05", (s2) => s2.stage >= 3),
    J8("r_a2", (s2) => pk(s2) === 1 && s2.stage >= 3 && s2.stT > 120),
    J8("r_b2", (s2) => pk(s2) === 2 && s2.stage >= 3 && s2.stT > 120),
    J8("r_l06", (s2) => n(s2, "auto8") >= 1),
    J8("r_l07", (s2) => !!s2.prog.perc8),
    J8("r_l08", (s2) => s2.stage >= 4),
    J8("r_f3", (s2) => s2.stage >= 4 && s2.stT > 150, "fact"),
    J8("r_l09", (s2) => s2.stage >= 5),
    J8("r_a3", (s2) => pk(s2) === 1 && s2.stage >= 5 && s2.stT > 120),
    J8("r_b3", (s2) => pk(s2) === 2 && s2.stage >= 5 && s2.stT > 120),
    J8("r_l10", (s2) => s2.stage >= 6)
  ];
  var CH8 = {
    id: 8,
    cur: "phot",
    view: "dawn",
    map: "dawn",
    lvl2: 2,
    price: T8.price,
    goals: (s2) => T8.goals.map((g) => g * (s2.prog.P8 || s2.base)),
    build: BUILD8,
    research: RESEARCH8,
    missions: MISSIONS8,
    journal: JOURNAL8,
    power: power8,
    passive: photRate,
    dataMult: (s2) => (did(s2, "gnz8") ? 2 : 1) * (did(s2, "h21m") ? 2 : 1),
    onStart(s2) {
      s2.prog.P8 = s2.base;
      s2.res.phot = 0;
      s2.res.data = Math.min(s2.res.data, 2e22);
      s2.res.energy = Math.min(s2.res.energy, s2.base * T8.energyCapS);
      s2.dawn = { r: [], on: "", q: "", j: {}, pump: T8.pump0, e: -1, fr: [] };
      delete s2.prog.perc8;
      dawn(s2);
    },
    effect(s2, id) {
      const lv6 = n(s2, id);
      if (id === "pop8") return `Skok kom\xEDna ${x103(1 + 0.08 * lv6)} \u2192 ${x103(1 + 0.08 * (lv6 + 1))}, v\u011Bt\u0161\xED bubliny`;
      if (id === "tank8") return `Z\xE1sobn\xEDk z\xE1\u0159en\xED ${pumpMax(s2)} \u2192 ${pumpMax(s2) + T8.pumpLv}`;
      if (id === "wind8b") return `Dosah kask\xE1dy ${x103(reachK(s2))} \u2192 ${x103(reachK(s2) + 0.06)}`;
      if (id === "lya8") return `Sv\u011Btlo pr\u016Fhledn\xE9ho vesm\xEDru ${x103(Math.pow(1.2, lv6))} \u2192 ${x103(Math.pow(1.2, lv6 + 1))}`;
      if (id === "auto8") return !lv6 ? "Galaxie se za\u010Dnou za\u017Eehovat samy" : `Nov\xE1 galaxie ka\u017Ed\xFDch ${sec(14 / lv6)} \u2192 ${sec(14 / (lv6 + 1))} s`;
      if (id === "pump8") return !lv6 ? "Kom\xEDny se za\u010Dnou otev\xEDrat samy" : `Kom\xEDn ka\u017Ed\xFDch ${sec(9 / lv6)} \u2192 ${sec(9 / (lv6 + 1))} s`;
      if (id === "qfield8") return `Kvasary se probouzej\xED ${x103(1 + 0.5 * lv6)} \u2192 ${x103(1 + 0.5 * (lv6 + 1))} rychleji`;
      if (id === "lyb8") return `Fotony ${x103(Math.pow(1.3, lv6))} \u2192 ${x103(Math.pow(1.3, lv6 + 1))}`;
      return void 0;
    },
    botValue(s2, id) {
      if (["pop8", "tank8", "wind8b", "lya8", "pump8", "qfield8", "lyb8"].includes(id)) return 0.5;
      return void 0;
    },
    simStart(s2) {
      s2.base = 21e43;
      s2.prog.endA = 1;
      s2.res.data = 2e22;
      s2.res.energy = 21e43 * 300;
    }
  };
  var sec = (v) => (Math.round(v * 10) / 10).toString().replace(".", ",");
  var x103 = (v) => (Math.round(v * 100) / 100).toString().replace(".", ",") + "\xD7";

  // src/chapters/ch9.ts
  var T9 = {
    goals: [1.8, 4, 9, 20, 45, 130],
    // cíle stadií × výkon na startu (K ~4,05 → ~4,17); stadium k odkryje světla do 0,4 + 0,12·k poloměru
    k: 0.012,
    // výkon za odpovězené světlo (× P0 × váha)
    w: { light: 1, amp: 2, voice: 4, hz: 6 },
    accord: 0.15,
    // akord z k souhvězdí naráz: +15 % výkonu za každé
    chord: 0.35,
    horizon: 1.3,
    // souzvuk +20 % výkonu, celý horizont ×1,3
    wave: 130,
    waveLv: 35,
    relay: 46,
    relayLv: 12,
    dir: 2.5,
    cone: 0.42,
    beat: 0.07,
    beatK: 1.6,
    glow: 2.5,
    glowLv: 1,
    cd: 1.4,
    speed: 170,
    echo: { light: 0.5, amp: 1, voice: 2, hz: 3 },
    // Ozvěny/s za svítící světlo
    burst: 5,
    charge: 22,
    hit: 1,
    relayHit: 0.3,
    // světlo odpoví až po nabití: 1 + charge·(vzdálenost) zásahů; zásah Vesperu 1, světla 0,5
    energyCapS: 300,
    price: { k: 1, g: 0 }
  };
  var CX9 = 800;
  var CY9 = 500;
  var HR9 = 440;
  function rng3(seed) {
    let t = seed >>> 0;
    return () => {
      t += 1831565813;
      let r = Math.imul(t ^ t >>> 15, 1 | t);
      r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
      return ((r ^ r >>> 14) >>> 0) / 4294967296;
    };
  }
  var Rg = rng3(9900);
  var NODES9 = [];
  var add = (x, y, type, grp = -1) => NODES9.push({ i: NODES9.length, x, y, type, grp, f: Math.hypot(x - CX9, y - CY9) / HR9 });
  for (let k = 0; k < 6e3 && NODES9.length < 150; k++) {
    const r = Math.sqrt(0.02 + Rg() * 0.86) * HR9, a = Rg() * 6.283, x = CX9 + Math.cos(a) * r, y = CY9 + Math.sin(a) * r;
    if (NODES9.every((n2) => Math.hypot(n2.x - x, n2.y - y) > 26)) add(x, y, Rg() < 0.14 ? "amp" : "light");
  }
  var GROUPS9 = [];
  for (let g = 0; g < 5; g++) {
    const a = g / 5 * 6.283 + 0.4, r = HR9 * (0.42 + 0.09 * g), gx = CX9 + Math.cos(a) * r, gy = CY9 + Math.sin(a) * r, m = [];
    for (let j = 0; j < 4 + g % 2; j++) {
      const aa = j / (4 + g % 2) * 6.283 + Rg(), rr2 = 34 + Rg() * 22;
      add(gx + Math.cos(aa) * rr2, gy + Math.sin(aa) * rr2, "voice", g);
      m.push(NODES9.length - 1);
    }
    GROUPS9.push(m);
  }
  for (let k = 0; k < 40; k++) {
    const a = k / 40 * 6.283;
    add(CX9 + Math.cos(a) * HR9, CY9 + Math.sin(a) * HR9, "hz");
  }
  var HZ9 = NODES9.filter((n2) => n2.type === "hz").map((n2) => n2.i);
  var bit4 = (str, i) => str.charCodeAt(i) === 49;
  function setBit4(str, i, len) {
    const a = str.padEnd(len, "0").split("");
    a[i] = "1";
    return a.join("");
  }
  var need = (nd) => 2 + Math.round(T9.charge * nd.f);
  var reach9 = (s2) => Math.min(1.01, 0.4 + 0.12 * s2.stage);
  var active = (s2, nd) => nd.type === "hz" ? s2.stage >= 5 : nd.f <= reach9(s2);
  var isAns = (s2, i) => bit4(s2.ans.n, i);
  var answered = (s2) => {
    let k = 0;
    for (let i = 0; i < s2.ans.n.length; i++) if (s2.ans.n.charCodeAt(i) === 49) k++;
    return k;
  };
  var chordsDone = (s2) => GROUPS9.filter((_, g) => bit4(s2.ans.g, g)).length;
  var RT9 = { ch: new Float32Array(NODES9.length), lit: new Float32Array(NODES9.length), hitT: new Float32Array(NODES9.length).fill(-9), hitW: new Int32Array(NODES9.length).fill(-1), resd: new Uint8Array(NODES9.length), waves: [], wid: 0, cd: 0, casc: 0, best: 0, lastB: 0, pulses: 0, botT: 0, res: 0 };
  var waveR = (s2) => T9.wave + T9.waveLv * n(s2, "range9");
  var relayR = (s2) => (T9.relay + T9.relayLv * n(s2, "range9")) * (has(s2, "far9") ? 1.3 : 1);
  var glowT = (s2) => T9.glow + T9.glowLv * n(s2, "glow9");
  var cdMax = (s2) => T9.cd / (1 + 0.25 * n(s2, "cd9"));
  var beatOf = (s2) => s2.t % 7.3 / 7.3;
  function onBeat(s2) {
    const b = beatOf(s2), w = T9.beat * (has(s2, "rhy9") ? 2 : 1);
    return b < w || b > 1 - w;
  }
  function send(s2, dir) {
    if (RT9.cd > 0) return false;
    const beat = onBeat(s2);
    RT9.cd = cdMax(s2);
    RT9.casc = 0;
    RT9.waves.push({ id: ++RT9.wid, x: CX9, y: CY9, r: 0, max: waveR(s2) * (beat ? T9.beatK : 1) * (dir !== null ? T9.dir : 1), big: true, dir, beat });
    emit("send9", beat ? "beat" : "", dir !== null ? 1 : 0);
    return true;
  }
  function relay(s2, nd) {
    const base = relayR(s2);
    if (nd.type === "amp") RT9.waves.push({ id: ++RT9.wid, x: nd.x, y: nd.y, r: 0, max: base * 2, big: true, dir: null });
    else if (nd.type !== "hz") RT9.waves.push({ id: ++RT9.wid, x: nd.x, y: nd.y, r: 0, max: base, big: false, dir: null });
  }
  function charge(s2, nd, w, k) {
    const i = nd.i;
    if (isAns(s2, i)) return;
    RT9.ch[i] += k * (w.big ? T9.hit : T9.relayHit) * (w.beat ? 2 : 1) * Math.pow(1.25, n(s2, "amp9"));
    if (RT9.ch[i] >= need(nd)) {
      s2.ans.n = setBit4(s2.ans.n, i, NODES9.length);
      gain(s2, "echo", T9.burst * (s2.stage + 1) * T9.w[nd.type]);
      emit("ans9", String(i));
    }
  }
  var accord9 = (s2) => s2.prog.ak9 || 0;
  function step9(s2, dt) {
    RT9.cd = Math.max(0, RT9.cd - dt);
    const b = beatOf(s2);
    if (b < RT9.lastB) {
      RT9.pulses++;
      const au = s2.auto.auto9 === false ? 0 : n(s2, "auto9");
      if (au && RT9.pulses % Math.max(1, 4 - au) === 0) {
        RT9.casc = 0;
        RT9.waves.push({ id: ++RT9.wid, x: CX9, y: CY9, r: 0, max: waveR(s2), big: true, dir: null });
      }
    }
    RT9.lastB = b;
    const glow2 = glowT(s2);
    for (const w of RT9.waves) {
      const r0 = w.r;
      w.r += dt * T9.speed;
      for (const nd of NODES9) {
        if (!active(s2, nd)) continue;
        const d = Math.hypot(nd.x - w.x, nd.y - w.y);
        if (!(d > r0 && d <= w.r) || d < 2) continue;
        if (w.dir !== null) {
          let da = Math.atan2(nd.y - w.y, nd.x - w.x) - w.dir;
          da = Math.atan2(Math.sin(da), Math.cos(da));
          if (Math.abs(da) > T9.cone) continue;
        }
        const i = nd.i;
        if (RT9.lit[i] > 0 && s2.t - RT9.hitT[i] < 0.15 && RT9.hitW[i] !== w.id && !RT9.resd[i]) {
          RT9.resd[i] = 1;
          RT9.lit[i] = glow2 * 2;
          RT9.res++;
          gain(s2, "echo", (s2.stage + 1) * (has(s2, "res9") ? 3 : 1));
          emit("res9", String(i));
          continue;
        }
        if (RT9.lit[i] > 0) {
          if (w.x === CX9 && w.y === CY9) charge(s2, nd, w, 0.3);
          continue;
        }
        RT9.hitT[i] = s2.t;
        RT9.hitW[i] = w.id;
        RT9.resd[i] = 0;
        RT9.lit[i] = nd.type === "voice" ? glow2 * 3 : glow2;
        RT9.casc++;
        RT9.best = Math.max(RT9.best, RT9.casc);
        charge(s2, nd, w, 1);
        relay(s2, nd);
        if (n(s2, "relay9") && rnd() < 0.2 * n(s2, "relay9")) RT9.waves.push({ id: ++RT9.wid, x: nd.x, y: nd.y, r: -T9.speed * 0.7, max: relayR(s2) * 0.7, big: false, dir: null });
      }
    }
    RT9.waves = RT9.waves.filter((w) => w.r < w.max);
    let inc = 0;
    for (const nd of NODES9) if (RT9.lit[nd.i] > 0) {
      RT9.lit[nd.i] -= dt;
      inc += T9.echo[nd.type];
    }
    if (inc) gain(s2, "echo", inc * dt * echoMult(s2));
    GROUPS9.forEach((m, g) => {
      if (!bit4(s2.ans.g, g) && m.every((i) => RT9.lit[i] > 0)) {
        s2.ans.g = setBit4(s2.ans.g, g, 5);
        emit("chord9", String(g));
      }
    });
    {
      let k = 0;
      GROUPS9.forEach((m, g) => {
        if (bit4(s2.ans.g, g) && m.every((i) => RT9.lit[i] > 0)) k++;
      });
      if (k >= 2 && k > accord9(s2)) {
        s2.prog.ak9 = k;
        gain(s2, "echo", echoRate(s2) * 60 * k);
        emit("akord9", String(k));
      }
    }
    if (s2.stage >= 5 && HZ9.every((i) => RT9.lit[i] > 0)) {
      if (!s2.prog.hzOn9) {
        s2.prog.hzOn9 = 1;
        s2.ans.hz = (s2.ans.hz || 0) + 1;
        emit("hz9");
      }
    } else s2.prog.hzOn9 = 0;
  }
  var echoMult = (s2) => (did(s2, "sun9") ? 1.5 : 1) * (has(s2, "res9") ? 1.3 : 1);
  function power9(s2) {
    const P0 = s2.prog.P9 || s2.base;
    let sum = 0;
    for (const nd of NODES9) if (isAns(s2, nd.i)) sum += T9.w[nd.type];
    let m = (1 + T9.chord * chordsDone(s2) + T9.accord * accord9(s2)) * (s2.ans.hz ? T9.horizon : 1) * Math.pow(1.2, n(s2, "amp9"));
    if (did(s2, "m319")) m *= 1.3;
    if (did(s2, "edge9")) m *= 1.3;
    m *= Math.pow(1.5, (s2.prog.endA ? 1 : 0) + (s2.prog.endB ? 1 : 0));
    return P0 * (1 + T9.k * sum * m);
  }
  var echoRate = (s2) => answered(s2) * 0.4 * echoMult(s2);
  var B9 = (o) => ({ ch: 9, ...o });
  var BUILD9 = [
    B9({ id: "range9", tier: 1, kind: "up", cur: "echo", c0: 25, g: 2.4, max: 8, maxAt: (s2) => 2 + s2.stage, req: () => true }),
    B9({ id: "glow9", tier: 1, kind: "up", cur: "echo", c0: 60, g: 2.5, max: 6, req: (s2) => answered(s2) >= 8 }),
    B9({ id: "arch9", tier: 1, kind: "data", cur: "echo", c0: 150, g: 1.3, d: 8e20, req: (s2) => n(s2, "range9") >= 1 }),
    B9({ id: "cd9", tier: 1, kind: "up", cur: "echo", c0: 400, g: 3, max: 5, req: (s2) => answered(s2) >= 25 }),
    B9({ id: "amp9", tier: 1, kind: "mult", cur: "echo", c0: 1500, g: 2.3, req: (s2) => s2.stage >= 1 }),
    B9({ id: "auto9", tier: 2, kind: "auto", cur: "echo", c0: 4e3, g: 4, max: 3, req: R("auto9r") }),
    B9({ id: "relay9", tier: 2, kind: "up", cur: "echo", c0: 1e4, g: 4, max: 5, req: (s2) => n(s2, "auto9") >= 1 }),
    B9({ id: "net9", tier: 2, kind: "data", cur: "echo", c0: 8e4, g: 1.3, d: 8e21, req: (s2) => s2.stage >= 3 })
  ];
  var Rr9 = (o) => ({ ch: 9, ...o });
  var RESEARCH9 = [
    Rr9({ id: "rhy9", cost: 2e23, req: (s2) => answered(s2) >= 10 }),
    // okno rytmu 2× širší
    Rr9({ id: "res9", cost: 6e23, req: (s2) => RT9.res >= 1 || s2.stage >= 1 }),
    // rezonance dává 3× víc
    Rr9({ id: "auto9r", cost: 15e23, req: ST(2), lvl2: true }),
    // ozvěna Vesperu
    Rr9({ id: "far9", cost: 5e24, req: ST(3) }),
    // světla předají vlnu o 30 % dál
    Rr9({ id: "ans9", cost: 8e24, req: (s2) => s2.stage >= 6, final: true })
    // Odpověď – teplý konec
  ];
  var M9 = (o) => ({ ch: 9, view: "echo", ...o });
  var MISSIONS9 = [
    M9({ id: "sun9", cost: 1e47, dur: 100, at: [CX9 - 120, CY9 + 90], req: (s2) => s2.stage >= 1 }),
    // Ozvěny ×1,5
    M9({ id: "kel9", cost: 3e47, dur: 120, at: [CX9 + 200, CY9 - 160], req: (s2) => s2.stage >= 2 }),
    // data ×2
    M9({ id: "m319", cost: 8e47, dur: 140, at: [CX9 - 260, CY9 - 220], req: (s2) => s2.stage >= 3 }),
    // výkon ×1,3
    M9({ id: "edge9", cost: 2e48, dur: 160, at: [CX9 + 330, CY9 + 250], req: (s2) => s2.stage >= 5 })
    // výkon ×1,3
  ];
  var J9 = (id, when, kind) => ({ id, ch: 9, when, kind });
  var JOURNAL9 = [
    J9("h_l01", () => true),
    J9("h_l02", (s2) => answered(s2) >= 15),
    J9("h_f2", (s2) => s2.stage >= 1 && s2.stT > 60, "fact"),
    J9("h_l03", (s2) => s2.stage >= 1 && s2.stT > 120),
    J9("h_l04", (s2) => s2.stage >= 2),
    J9("h_l05", (s2) => chordsDone(s2) >= 1),
    J9("h_f1", (s2) => s2.stage >= 3 && s2.stT > 60, "fact"),
    J9("h_l06", (s2) => did(s2, "sun9")),
    J9("h_l07", (s2) => s2.stage >= 3 && s2.stT > 180),
    J9("h_l08", (s2) => s2.stage >= 4),
    J9("h_f3", (s2) => s2.stage >= 4 && s2.stT > 150, "fact"),
    J9("h_l09", (s2) => s2.stage >= 5),
    J9("h_l10", (s2) => (s2.ans.hz || 0) >= 1 || s2.stage >= 6)
  ];
  var CH9 = {
    id: 9,
    cur: "echo",
    view: "echo",
    map: "echo",
    lvl2: 2,
    price: T9.price,
    goals: (s2) => T9.goals.map((g) => g * (s2.prog.P9 || s2.base)),
    build: BUILD9,
    research: RESEARCH9,
    missions: MISSIONS9,
    journal: JOURNAL9,
    power: power9,
    passive: echoRate,
    dataMult: (s2) => did(s2, "kel9") ? 2 : 1,
    onStart(s2) {
      s2.prog.P9 = s2.base;
      s2.res.echo = 0;
      s2.res.data = Math.min(s2.res.data, 2e23);
      s2.res.energy = Math.min(s2.res.energy, s2.base * T9.energyCapS);
    },
    effect(s2, id) {
      const lv6 = n(s2, id);
      if (id === "range9") return `Dosah vlny ${Math.round(waveR(s2))} \u2192 ${Math.round(waveR(s2) + T9.waveLv)}`;
      if (id === "glow9") return `Sv\u011Btla sv\xEDt\xED ${glowT(s2).toFixed(1).replace(".", ",")} s \u2192 ${(glowT(s2) + T9.glowLv).toFixed(1).replace(".", ",")} s`;
      if (id === "cd9") return `Dob\xEDjen\xED vlny ${cdMax(s2).toFixed(2).replace(".", ",")} s \u2192 ${(T9.cd / (1 + 0.25 * (lv6 + 1))).toFixed(2).replace(".", ",")} s`;
      if (id === "amp9") return `S\xEDla odpov\u011Bdi ${x104(Math.pow(1.2, lv6))} \u2192 ${x104(Math.pow(1.2, lv6 + 1))}, nab\xEDjen\xED ${x104(Math.pow(1.25, lv6))} \u2192 ${x104(Math.pow(1.25, lv6 + 1))}`;
      if (id === "auto9") return !lv6 ? "Vesper za\u010Dne vys\xEDlat s\xE1m v rytmu pulsu" : `Vys\xEDl\xE1 ka\u017Ed\xFD ${Math.max(1, 4 - lv6)}. puls \u2192 ka\u017Ed\xFD ${Math.max(1, 3 - lv6)}. puls`;
      if (id === "relay9") return `Druh\xE1 vlna ze sv\u011Btla ${lv6 * 20} % \u2192 ${(lv6 + 1) * 20} %`;
      return void 0;
    },
    botValue(s2, id) {
      if (["range9", "glow9", "cd9", "amp9", "relay9"].includes(id)) return 0.5;
      return void 0;
    },
    simStart(s2) {
      s2.base = 1e46;
      s2.prog.endA = s2.prog.endB = 1;
      s2.res.data = 2e23;
      s2.res.energy = 1e46 * 300;
    }
  };
  var x104 = (v) => (Math.round(v * 100) / 100).toString().replace(".", ",") + "\xD7";

  // src/core/defs.ts
  var CHAPTERS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8, CH9];
  var LAST_CH = CHAPTERS.length;
  var stagesOf = (s2) => chOf(s2).goals(s2).length;
  var BUILD = CHAPTERS.flatMap((c) => c.build);
  var RESEARCH = CHAPTERS.flatMap((c) => c.research);
  var MISSIONS = CHAPTERS.flatMap((c) => c.missions);
  var JOURNAL = CHAPTERS.flatMap((c) => c.journal);
  var BMAP = Object.fromEntries(BUILD.map((b) => [b.id, b]));
  var RMAP = Object.fromEntries(RESEARCH.map((r) => [r.id, r]));
  var MMAP = Object.fromEntries(MISSIONS.map((m) => [m.id, m]));
  var chOf = (s2) => CHAPTERS[s2.ch - 1];
  function stageGoal(s2, i = s2.stage) {
    const g = chOf(s2).goals(s2);
    return g[Math.min(i, g.length - 1)];
  }
  var KTYPES = [
    { k: 1, ch: 1, w: 1e16 },
    { k: 2, ch: 2, w: 38e25 },
    { k: 3, ch: 4, w: 5e36 },
    { k: 4, ch: 5, w: 1e46 }
  ];

  // src/core/engine.ts
  var K = (P2) => (Math.log10(Math.max(P2, 1)) - 6) / 10;
  var chDef = chOf;
  var power = (s2) => chOf(s2).power(s2);
  var passive = (s2) => chOf(s2).passive(s2);
  function dataRate(s2) {
    let d = 0;
    for (const b of chOf(s2).build) if (b.kind === "data") d += n(s2, b.id) * b.d * mile(n(s2, b.id));
    return d * chOf(s2).dataMult(s2);
  }
  function gOf(id) {
    const d = BMAP[id], p = CHAPTERS[d.ch - 1].price;
    return d.kind === "up" || d.g === 1 || !p ? d.g : d.g + p.g;
  }
  function c0Of(id) {
    const d = BMAP[id], p = CHAPTERS[d.ch - 1].price;
    return d.kind === "up" || !p ? d.c0 : d.c0 * p.k;
  }
  function cost(s2, id, k = 0) {
    const d = BMAP[id];
    if (d.kind === "swarm") return colCost(s2) * salvo(s2);
    return c0Of(id) * Math.pow(gOf(id), n(s2, id) + k);
  }
  function costN(s2, id, cnt) {
    const d = BMAP[id];
    const g = gOf(id);
    if (d.kind === "swarm") return cnt <= 1 ? cost(s2, id) * cnt : colCostN(s2, cnt);
    if (g === 1) return cost(s2, id) * cnt;
    return cost(s2, id) * (Math.pow(g, cnt) - 1) / (g - 1);
  }
  function capOf(s2, id) {
    const d = BMAP[id];
    let m = d.max ?? Infinity;
    if (d.maxAt) m = Math.min(m, d.maxAt(s2));
    return m;
  }
  var maxed = (s2, id) => n(s2, id) >= capOf(s2, id);
  function maxAfford(s2, id) {
    const d = BMAP[id], have = s2.res[d.cur];
    if (maxed(s2, id)) return 0;
    const c = cost(s2, id);
    if (have < c) return 0;
    const g = gOf(id);
    if (d.kind === "swarm") {
      let m2 = Math.floor(have / c);
      while (m2 > 1 && costN(s2, id, m2) > have) m2 = Math.floor(m2 * 0.9);
      return m2;
    }
    if (g === 1) return Math.floor(have / c);
    let m = Math.floor(Math.log(have * (g - 1) / c + 1) / Math.log(g));
    m = Math.min(m, capOf(s2, id) - n(s2, id));
    return Math.max(0, m);
  }
  function unlocked(s2, id) {
    const d = BMAP[id];
    if (d.ch !== s2.ch) return false;
    if (s2.unl["b_" + id] != null) return true;
    if (!d.req(s2)) return false;
    let last = -Infinity;
    for (const b of chOf(s2).build) {
      const u = s2.unl["b_" + b.id];
      if (u != null && u > last) last = u;
    }
    if (s2.t - last < UNLOCK_GAP) return false;
    s2.unl["b_" + id] = s2.t;
    emit("unlock", id);
    return true;
  }
  var UNLOCK_GAP = 20;
  function buy(s2, id, cnt = 1) {
    const d = BMAP[id];
    if (!unlocked(s2, id) || maxed(s2, id)) return false;
    cnt = Math.min(cnt, capOf(s2, id) - n(s2, id));
    if (cnt <= 0) return false;
    const c = costN(s2, id, cnt);
    if (s2.res[d.cur] < c) return false;
    s2.res[d.cur] -= c;
    if (d.kind === "swarm") {
      s2.n += salvo(s2) * cnt;
      emit("kol", id, cnt);
    } else s2.b[id] = n(s2, id) + cnt;
    emit("buy", id, cnt);
    return true;
  }
  function rVisible(s2, id) {
    const r = RMAP[id];
    if (r.ch !== s2.ch) return false;
    if (s2.unl["r_" + id] != null) return true;
    if (r.req(s2)) {
      s2.unl["r_" + id] = s2.t;
      emit("runlock", id);
      return true;
    }
    return false;
  }
  function doResearch(s2, id) {
    const r = RMAP[id];
    if (!rVisible(s2, id) || s2.r[id] || s2.res.data < r.cost) return false;
    s2.res.data -= r.cost;
    s2.r[id] = 1;
    emit("research", id);
    if (r.final) emit("final", id);
    return true;
  }
  function mVisible(s2, id) {
    const m = MMAP[id];
    if (m.ch !== s2.ch) return false;
    if (s2.unl["m_" + id] != null) return true;
    if (m.req(s2)) {
      s2.unl["m_" + id] = s2.t;
      emit("munlock", id);
      return true;
    }
    return false;
  }
  function startMission(s2, id) {
    const m = MMAP[id];
    if (s2.run || s2.mis[id] || !mVisible(s2, id) || s2.res.energy < m.cost) return false;
    s2.res.energy -= m.cost;
    s2.run = { id, left: m.dur, dur: m.dur };
    emit("mstart", id);
    return true;
  }
  var stageMax = stagesOf;
  var finalReady = (s2) => s2.stage >= stagesOf(s2);
  function archiveData(s2) {
    const g = dataRate(s2) * 120;
    s2.res.data += g;
    return g;
  }
  function nextChapter(s2) {
    const P2 = power(s2);
    s2.done = Math.max(s2.done, s2.ch);
    if (s2.ch >= LAST_CH) {
      emit("theend");
      return;
    }
    if (s2.run) {
      s2.mis[s2.run.id] = 1;
      s2.run = null;
    }
    s2.base = P2;
    s2.ch++;
    s2.stage = 0;
    s2.chT = 0;
    s2.stT = 0;
    s2.res.energy = Math.min(s2.res.energy, P2 * 300);
    chOf(s2).onStart?.(s2);
    emit("chapter", String(s2.ch));
  }
  function tick(s2, dt) {
    s2.t += dt;
    s2.chT += dt;
    s2.stT += dt;
    const C = chOf(s2), P2 = C.power(s2);
    RT.P = P2;
    s2.res.energy += P2 * dt;
    s2.res.data += dataRate(s2) * dt;
    const ps = C.passive(s2);
    if (ps > 0) gain(s2, C.cur, ps * dt);
    for (const c of ["ore", "plasma", "mass", "sails", "streams", "fil", "spec", "phot", "echo"]) {
      const k = Math.min(1, dt * 0.35);
      RT.rate[c] = RT.rate[c] * (1 - k) + RT.inc[c] / Math.max(dt, 1e-3) * k;
      RT.inc[c] = 0;
    }
    C.autos?.(s2, dt);
    if (s2.run) {
      s2.run.left -= dt;
      if (s2.run.left <= 0) {
        const id = s2.run.id;
        s2.mis[id] = 1;
        s2.run = null;
        emit("mdone", id);
      }
    }
    if (s2.stage < stagesOf(s2) && C.power(s2) >= stageGoal(s2)) {
      s2.stage++;
      s2.stT = 0;
      emit("stage", String(s2.stage));
    }
    RT.jt -= dt;
    if (RT.jt <= 0) {
      RT.jt = 0.5;
      for (const b of C.build) unlocked(s2, b.id);
      for (const r of C.research) rVisible(s2, r.id);
      for (const m of C.missions) mVisible(s2, m.id);
      for (const j of C.journal) {
        if (s2.seen["j_" + j.id]) continue;
        if (j.when(s2)) {
          s2.seen["j_" + j.id] = 1;
          s2.log.push({ t: s2.t, k: j.id, kind: j.kind || "story" });
          emit("journal", j.id);
          break;
        }
      }
      if (s2.log.length > 200) s2.log.splice(0, s2.log.length - 200);
    }
  }
  function offline(s2, sec2) {
    const el2 = Math.min(sec2, 600);
    if (el2 < 30) return null;
    const C = chOf(s2), out = [];
    const e = C.power(s2) * el2 * 0.5, d = dataRate(s2) * el2 * 0.5, c = C.passive(s2) * el2 * 0.25;
    s2.res.energy += e;
    out.push(["energy", e]);
    if (d > 0) {
      s2.res.data += d;
      out.push(["data", d]);
    }
    if (c > 0) {
      gain(s2, C.cur, c);
      out.push([C.cur, c]);
    }
    return { sec: el2, out };
  }
  var fresh = () => newState();

  // src/mech/fx.ts
  var VW = 1600;
  var VH = 1e3;
  var MONO = '"JetBrains Mono", Consolas, monospace';
  var SANS = '"IBM Plex Sans", "Segoe UI", system-ui, sans-serif';
  var txt = [];
  var sp = [];
  var fxOn = true;
  function setFx(v) {
    fxOn = v;
  }
  function ftxt(x, y, s2, col = "#f2a65a") {
    if (!fxOn) return;
    if (txt.length > 24) txt.shift();
    txt.push({ x, y, s: s2, col, t: 0 });
  }
  function sparks(x, y, n2, col, speed = 120) {
    if (!fxOn) return;
    n2 = Math.min(n2, 400 - sp.length);
    for (let i = 0; i < n2; i++) {
      const a = rnd() * 6.283, v = speed * (0.3 + rnd());
      sp.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.3 + rnd() * 0.45, col });
    }
  }
  function fxUpdate(dt) {
    for (let i = sp.length - 1; i >= 0; i--) {
      const p = sp[i];
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 1 - dt * 2.5;
      p.vy *= 1 - dt * 2.5;
      if (p.t >= p.life) {
        sp[i] = sp[sp.length - 1];
        sp.pop();
      }
    }
    for (let i = txt.length - 1; i >= 0; i--) {
      const f = txt[i];
      f.t += dt;
      f.y -= dt * 26;
      if (f.t > 1.7) txt.splice(i, 1);
    }
  }
  var UNSUP = { "\u207B": "-", "\u2070": "0", "\xB9": "1", "\xB2": "2", "\xB3": "3", "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9" };
  function runs(s2) {
    return s2.split(/([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/).filter(Boolean).map((r) => UNSUP[r[0]] ? [[...r].map((ch) => UNSUP[ch]).join(""), 1] : [r, 0]);
  }
  function fpx(c) {
    const m = c.font.match(/([\d.]+)px/);
    return m ? +m[1] : 13;
  }
  function measureSup(c, s2) {
    if (!/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(s2)) return c.measureText(s2).width;
    const f = c.font, fs = fpx(c), small = f.replace(/([\d.]+)px/, `${(fs * 0.72).toFixed(1)}px`);
    let w = 0;
    for (const [r, sup] of runs(s2)) {
      c.font = sup ? small : f;
      w += c.measureText(r).width;
    }
    c.font = f;
    return w;
  }
  function fillSup(c, s2, x, y) {
    if (!/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(s2)) {
      c.fillText(s2, x, y);
      return;
    }
    const f = c.font, fs = fpx(c), small = f.replace(/([\d.]+)px/, `${(fs * 0.72).toFixed(1)}px`), al = c.textAlign, w = measureSup(c, s2);
    let cx = al === "center" ? x - w / 2 : al === "right" || al === "end" ? x - w : x;
    c.textAlign = "left";
    for (const [r, sup] of runs(s2)) {
      c.font = sup ? small : f;
      c.fillText(r, cx, sup ? y - fs * 0.38 : y);
      cx += c.measureText(r).width;
    }
    c.font = f;
    c.textAlign = al;
  }
  function fxDraw(c, sx2) {
    c.save();
    c.globalCompositeOperation = "lighter";
    for (const p of sp) {
      c.globalAlpha = 1 - p.t / p.life;
      c.fillStyle = p.col;
      c.fillRect(p.x - 1.3, p.y - 1.3, 2.6, 2.6);
    }
    c.restore();
    c.font = `600 ${Math.round(15 / Math.max(sx2, 0.5))}px ${SANS}`;
    c.textAlign = "center";
    for (const f of txt) {
      c.globalAlpha = Math.min(1, (1.7 - f.t) * 1.5);
      c.fillStyle = "rgba(0,0,0,.65)";
      fillSup(c, f.s, f.x + 1, f.y + 1);
      c.fillStyle = f.col;
      fillSup(c, f.s, f.x, f.y);
    }
    c.globalAlpha = 1;
  }
  function fxClear() {
    sp.length = 0;
    txt.length = 0;
  }

  // src/ui/img.ts
  var FILES = {
    bg: "pozadi-hvezdy.webp",
    asteroid: "kap1-asteroid.webp",
    drone: "kap1-dron.webp",
    platform: "kap1-plosina.webp",
    system: "kap1-soustava.webp",
    intro1: "kap1-uvod.webp",
    starBlue: "kap2-aldra-modry.webp",
    starRed: "kap2-aldra-rudy.webp",
    starWR: "kap2-aldra-wolf-rayet.webp",
    starCollapse: "kap2-aldra-kolaps.webp",
    // volitelný – bez něj se ve stadiu Kolaps kreslí Wolf-Rayet
    collector: "kap2-kolektor.webp",
    factory: "kap2-tovarna.webp",
    near: "kap2-okoli.webp",
    intro2: "kap2-uvod.webp",
    galaxy: "kap3-galaxie.webp",
    // hrací plocha (uzly podle core/galaxy.ts GIMG)
    galaxySide: "kap3-galaxie-bok.webp",
    hole3: "kap3-dira.webp",
    disk3: "kap3-disk.webp",
    // Kap. 3 Díra: disk shora (stín = 20,8 % šířky)
    clump3: "kap3-chuchvalec.webp",
    system3: "kap3-soustava.webp",
    near3: "kap3-okoli.webp",
    sgra: "kap3-sgr-a.webp",
    colony: "kap3-kolonie.webp",
    beacon: "kap3-majak.webp",
    sail: "kap3-plachta.webp",
    intro4: "kap3-uvod.webp",
    intro3: "kap3-dira-uvod.webp",
    bg5: "kap5-pozadi.webp",
    // Kap. 5: pozadí scény (Mléčná dráha se kreslí z kap3-galaxie)
    m31: "kap5-m31.webp",
    m33: "kap5-m33.webp",
    dwarf: "kap5-trpaslik.webp",
    cloud: "kap5-mracno.webp",
    stream5: "kap5-proud.webp",
    // Detail
    intro5: "kap5-uvod.webp",
    bg6: "kap6-sit.webp",
    // Kap. 6: hrací plocha (uzly a vlákna podle core/web6.ts)
    cluster6: "kap6-kupa.webp",
    flow6: "kap6-tok.webp",
    // Detail
    intro6: "kap6-uvod.webp",
    cmb6: "kap6-relikt.webp"
    // finále – volitelný, bez něj kreslí reliktní záření kód
  };
  var cache3 = {};
  var ok = {};
  var imgSrc = (k) => "obrazky/" + FILES[k];
  function img(k) {
    if (typeof Image === "undefined") return null;
    if (!cache3[k]) {
      const im = new Image();
      im.onload = () => ok[k] = true;
      im.onerror = () => ok[k] = false;
      im.src = imgSrc(k);
      cache3[k] = im;
    }
    return ok[k] ? cache3[k] : null;
  }
  function preload() {
    for (const k of Object.keys(FILES)) img(k);
  }

  // src/mech/ch1.ts
  var LAYERS = [
    { c: [255, 160, 70], rich: [130, 235, 255] },
    { c: [255, 120, 80], rich: [150, 255, 210] },
    { c: [235, 200, 120], rich: [170, 200, 255] },
    { c: [210, 225, 240], rich: [255, 170, 230] },
    { c: [190, 150, 255], rich: [140, 255, 240] }
  ];
  var CX = 760;
  var CY = 470;
  var RA = 270;
  var PX = CX - RA * 1.72;
  var PY = CY + RA * 0.62;
  var VIS_DRONES = 60;
  var harm = (() => {
    const r = mulberry(11);
    return [[2, 0.07], [3, 0.05], [5, 0.035], [7, 0.02], [11, 0.012], [17, 6e-3]].map(([k, a]) => ({ k, a, p: r() * 6.28 }));
  })();
  var rr = (t) => {
    let v = 1;
    for (const h2 of harm) v += h2.a * Math.sin(h2.k * t + h2.p);
    return v;
  };
  var lv = (s2, id) => s2.b[id] || 0;
  var tex = null;
  var kamen = {
    veins: [],
    chunks: [],
    drones: [],
    rot: 0,
    rt: 0,
    heat: 0,
    over: false,
    stroke: null,
    spawnT: 0,
    pop: 0,
    flash: 0,
    reset() {
      this.veins = [];
      this.chunks = [];
      this.drones = [];
      this.heat = 0;
      this.over = false;
      this.stroke = null;
      for (let i = 0; i < 3; i++) this.addVein(true, null);
    },
    maxVeins(s2) {
      return 3 + lv(s2, "find") + Math.floor(Math.min(lv(s2, "drone"), VIS_DRONES) / 3);
    },
    addVein(instant, s2) {
      let a = rnd() * 6.28, d = rnd() * 0.5, x = Math.cos(a) * d, y = Math.sin(a) * d, dir = rnd() * 6.28;
      const pts = [[x, y]], cnt = 5 + (rnd() * 4 | 0);
      for (let i = 0; i < cnt; i++) {
        dir += (rnd() - 0.5) * 1.1;
        const st = 0.09 + rnd() * 0.05;
        let nx = x + Math.cos(dir) * st, ny = y + Math.sin(dir) * st;
        if (Math.hypot(nx, ny) > rr(Math.atan2(ny, nx)) * 0.7) {
          dir += Math.PI * 0.75;
          nx = x + Math.cos(dir) * 0.08;
          ny = y + Math.sin(dir) * 0.08;
        }
        x = nx;
        y = ny;
        pts.push([x, y]);
      }
      const rich = rnd() < (s2 ? richChance(s2) : 0.18), m = pts.length - 1;
      this.veins.push({ pts, cut: Array(m).fill(0), cs: Array(m).fill(-1), claim: Array(m).fill(null), fade: instant ? 1 : 0, dead: 0, val: rich ? 3 : 1, rich, ph: rnd() * 6 });
    },
    wp(p) {
      const c = Math.cos(this.rot), sn = Math.sin(this.rot);
      return [CX + (p[0] * c - p[1] * sn) * RA, CY + (p[0] * sn + p[1] * c) * RA];
    },
    spawnChunks(x, y, val, cnt, rich) {
      const a0 = Math.atan2(y - CY, x - CX);
      for (let k = 0; k < cnt; k++) {
        const a = a0 + (rnd() - 0.5) * 1.4, v = 60 + rnd() * 90;
        if (this.chunks.length > 260) {
          this.chunks[0].val += val / cnt;
          continue;
        }
        this.chunks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, val: val / cnt, s: 2.4 + rnd() * 2.6, r: rnd() * 6, rich });
      }
    },
    cutSeg(s2, v, i, src, k = 1) {
      if (v.cut[i]) return;
      v.cut[i] = 1;
      s2.stats.cuts++;
      const a = this.wp(v.pts[i]), b = this.wp(v.pts[i + 1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      let val = v.val * oreMult(s2);
      if (src === "hand") {
        const st = this.stroke;
        if (!st) {
          v.cut[i] = 0;
          s2.stats.cuts--;
          return;
        }
        st.chain++;
        v.cs[i] = st.id;
        val *= handMult(s2) * (1 + Math.min(st.chain, 30) * 0.05);
        if (v.cut.every((x) => x) && v.cs.every((x) => x === st.id)) {
          st.full++;
          s2.stats.full++;
          if (st.full >= 6) this.heat = Math.max(0, this.heat - 0.15);
          if (st.full > s2.best.chainHand) s2.best.chainHand = st.full;
          const bonus = v.val * oreMult(s2) * handMult(s2) * v.cut.length * (st.full > 1 ? 1 + 0.5 * Math.min(st.full - 1, 6) : 1);
          this.spawnChunks(mx, my, bonus, 4, true);
          ftxt(mx, my - 16, st.full > 1 ? `\u0158et\u011Bz ${st.full} \u017Eil!` : "Cel\xE1 \u017E\xEDla \xD72", "#ffd27a");
          this.flash = 0.3;
          sparks(mx, my, 24, "#ffe2a8", 220);
        }
      } else val *= T1.drone * handMult(s2) * k;
      this.spawnChunks(mx, my, val, 2, v.rich);
      sparks(mx, my, src === "hand" ? 10 : 4, v.rich ? "#9ff3ff" : "#ffb766", 140);
    },
    down(s2) {
      if (!this.over) this.stroke = { id: rnd(), chain: 0, full: 0 };
    },
    up() {
      this.stroke = null;
    },
    update(s2, dt, M10) {
      this.rt += dt;
      this.rot = 0.07 * Math.sin(this.rt * 0.05);
      this.pop = Math.max(0, this.pop - dt);
      this.flash = Math.max(0, this.flash - dt);
      const laser2 = M10.down && !this.over && this.stroke;
      const L = lv(s2, "cool"), hr = 0.3 * Math.pow(0.8, L), cr = 0.42 * Math.pow(1.25, L);
      if (laser2) {
        this.heat += hr * dt;
        if (this.heat >= 1) {
          this.heat = 1;
          this.over = true;
          this.stroke = null;
          ftxt(PX, PY - 40, "P\u0159eh\u0159\xE1t\xED!", "#ff6b5a");
        }
      } else this.heat = Math.max(0, this.heat - cr * dt);
      if (this.over && this.heat < 0.3) this.over = false;
      if (laser2 && this.stroke) {
        const bw = 6 + lv(s2, "beam") * 3.5, dx = M10.x - M10.px, dy = M10.y - M10.py, steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 3));
        for (let k2 = 0; k2 <= steps; k2++) {
          const x = M10.px + dx * k2 / steps, y = M10.py + dy * k2 / steps;
          for (const v of this.veins) {
            if (v.fade < 1 || v.dead) continue;
            for (let i = 0; i < v.cut.length; i++) {
              if (v.cut[i]) continue;
              const a = this.wp(v.pts[i]), b = this.wp(v.pts[i + 1]);
              if (segDist(x, y, a[0], a[1], b[0], b[1]) < bw) this.cutSeg(s2, v, i, "hand");
            }
          }
        }
        if (rnd() < 0.4) sparks(M10.x, M10.y, 1, "#ffcc88", 70);
      }
      for (const v of this.veins) {
        v.fade = Math.min(1, v.fade + dt * 1.5);
        if (v.cut.every((x) => x)) v.dead += dt;
      }
      this.veins = this.veins.filter((v) => v.dead < 0.9);
      this.spawnT -= dt;
      const nd = lv(s2, "drone");
      if (this.veins.length < this.maxVeins(s2) && this.spawnT <= 0) {
        this.addVein(false, s2);
        this.spawnT = Math.max(0.12, 1.3 / (1 + Math.min(nd, VIS_DRONES) / 5));
      }
      const acc = 380 + lv(s2, "magnet") * 420;
      for (const c of this.chunks) {
        c.t += dt;
        c.r += dt * 3;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (c.t > 0.4) {
          const dx = PX - c.x, dy = PY - c.y, d = Math.hypot(dx, dy) || 1;
          c.vx += dx / d * acc * dt;
          c.vy += dy / d * acc * dt;
          c.vx *= 1 - dt * 1.4;
          c.vy *= 1 - dt * 1.4;
          if (d < 16 || c.t > 6) {
            c.done = true;
            gain(s2, "ore", c.val);
            this.pop = 0.18;
          }
        } else {
          c.vx *= 1 - dt * 2;
          c.vy *= 1 - dt * 2;
        }
      }
      this.chunks = this.chunks.filter((c) => !c.done);
      const want = Math.min(nd, VIS_DRONES);
      while (this.drones.length < want) this.addDrone(this.drones.length > 0);
      if (this.drones.length > want) this.drones.length = want;
      const k = nd > VIS_DRONES ? nd / VIS_DRONES : 1;
      const sp2 = 90 * Math.pow(1.3, lv(s2, "dspeed"));
      const busy = !!(laser2 && this.stroke);
      if (busy) for (const v of this.veins) v.near = v.cs.some((x) => x === this.stroke.id) || v.pts.some((p) => {
        const q = this.wp(p);
        return Math.hypot(q[0] - M10.x, q[1] - M10.y) < 60;
      });
      for (const d of this.drones) {
        if (d.tgt) {
          const { v, i } = d.tgt;
          if (!this.veins.includes(v) || v.cut[i]) {
            v.claim[i] = null;
            d.tgt = null;
            d.prog = 0;
          }
        }
        if (!d.tgt) {
          let best = null, bd = 1e9;
          for (const v of this.veins) {
            if (v.fade < 1 || busy && v.near) continue;
            for (let i = 0; i < v.cut.length; i++) {
              if (v.cut[i] || v.claim[i]) continue;
              const a = this.wp(v.pts[i]), b = this.wp(v.pts[i + 1]), dd = Math.hypot((a[0] + b[0]) / 2 - d.x, (a[1] + b[1]) / 2 - d.y);
              if (dd < bd) {
                bd = dd;
                best = { v, i };
              }
            }
          }
          if (best) {
            d.tgt = best;
            best.v.claim[best.i] = d;
            d.prog = 0;
          }
        }
        let tx2, ty;
        if (d.tgt) {
          const a = this.wp(d.tgt.v.pts[d.tgt.i]), b = this.wp(d.tgt.v.pts[d.tgt.i + 1]);
          d.aim = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          tx2 = d.aim[0] + Math.cos(d.ph) * 18;
          ty = d.aim[1] + Math.sin(d.ph) * 18;
        } else {
          d.ph += dt * 0.8;
          d.aim = null;
          tx2 = PX + Math.cos(d.ph) * 46;
          ty = PY + Math.sin(d.ph) * 28;
        }
        const dx = tx2 - d.x, dy = ty - d.y, dist = Math.hypot(dx, dy);
        if (dist > 2) {
          const m = Math.min(dist, sp2 * dt);
          d.x += dx / dist * m;
          d.y += dy / dist * m;
          d.ang = Math.atan2(dy, dx);
        }
        d.cutting = !!(d.tgt && dist < 12);
        if (d.cutting) {
          d.prog += dt * (0.8 + 0.18 * lv(s2, "dspeed"));
          if (d.prog >= 1) {
            const { v, i } = d.tgt;
            v.claim[i] = null;
            d.tgt = null;
            this.cutSeg(s2, v, i, "drone", k);
          }
        }
      }
    },
    addDrone(fromDock) {
      this.drones.push({ x: PX, y: PY, ph: rnd() * 6.28, ang: 0, tgt: null, prog: 0, aim: null });
      sparks(PX, PY, 14, "#8ef0c8", 110);
    },
    // ---- bot pro simulaci: táhne laser po nejbližší žíle, hlídá teplotu ----
    bot(s2, dt, M10) {
      M10.px = M10.x;
      M10.py = M10.y;
      if (this.over || this.heat > 0.88) {
        if (M10.down) {
          M10.down = false;
          this.up();
        }
        return;
      }
      if (!M10.down && this.heat > 0.25 && this.botRest) return;
      this.botRest = false;
      let tgt = null, bd = 1e9;
      for (const v of this.veins) {
        if (v.fade < 1 || v.dead) continue;
        for (let i = 0; i < v.cut.length; i++) {
          if (v.cut[i]) continue;
          const a = this.wp(v.pts[i]), b = this.wp(v.pts[i + 1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dd = Math.hypot(mx - M10.x, my - M10.y);
          if (dd < bd) {
            bd = dd;
            tgt = [mx, my];
          }
        }
      }
      if (!tgt) {
        if (M10.down) {
          M10.down = false;
          this.up();
        }
        return;
      }
      if (!M10.down) {
        M10.down = true;
        M10.x = tgt[0];
        M10.y = tgt[1];
        M10.px = M10.x;
        M10.py = M10.y;
        this.down(s2);
        return;
      }
      const step = 700 * dt, dx = tgt[0] - M10.x, dy = tgt[1] - M10.y, d = Math.hypot(dx, dy) || 1;
      M10.x += dx / d * Math.min(step, d);
      M10.y += dy / d * Math.min(step, d);
      if (this.heat > 0.8) this.botRest = true;
    },
    cursor() {
      return "crosshair";
    },
    // ---------- kresba ----------
    draw(c, s2, v, M10) {
      if (!tex) tex = makeTex();
      const T10 = v.T, li = layerIdx(s2), lay = LAYERS[li];
      const sun = c.createRadialGradient(-200, -300, 0, -200, -300, 1500);
      sun.addColorStop(0, "rgba(150,190,255,.20)");
      sun.addColorStop(1, "rgba(150,190,255,0)");
      c.fillStyle = sun;
      c.fillRect(-400, -400, 2400, 1800);
      drawGens(c, s2, T10, false);
      const halo = c.createRadialGradient(CX, CY, RA * 0.8, CX, CY, RA * 1.6);
      halo.addColorStop(0, "rgba(170,200,255,.05)");
      c.fillStyle = halo;
      c.beginPath();
      c.arc(CX, CY, RA * 1.6, 0, 7);
      c.fill();
      const A = img("asteroid");
      if (A) {
        const w = RA * 2.18, h2 = w * A.height / A.width;
        c.save();
        c.translate(CX, CY);
        c.rotate(this.rot);
        c.drawImage(A, -w / 2, -h2 / 2, w, h2);
        c.restore();
      } else {
        c.save();
        c.translate(CX, CY);
        c.rotate(this.rot);
        c.drawImage(tex, -1.2 * RA, -1.2 * RA, 2.4 * RA, 2.4 * RA);
        c.restore();
      }
      c.save();
      path(c, this.rot);
      c.clip();
      if (li > 0 && !A) {
        c.fillStyle = `rgba(${lay.c[0]},${lay.c[1]},${lay.c[2]},${0.03 + li * 0.025})`;
        c.fillRect(CX - RA * 1.3, CY - RA * 1.3, RA * 2.6, RA * 2.6);
      }
      if (!A) {
        const lg = c.createLinearGradient(CX - RA * 0.9, CY - RA * 0.9, CX + RA * 0.8, CY + RA * 0.8);
        lg.addColorStop(0, "rgba(200,220,255,.22)");
        lg.addColorStop(0.45, "rgba(0,0,0,0)");
        lg.addColorStop(1, "rgba(0,0,12,.82)");
        c.fillStyle = lg;
        c.fillRect(CX - RA * 1.3, CY - RA * 1.3, RA * 2.6, RA * 2.6);
      }
      drawFields(c, s2, T10, this.rot);
      c.lineCap = "round";
      c.lineJoin = "round";
      for (const vn of this.veins) {
        const al = vn.fade * (1 - vn.dead / 0.9), pul = 0.75 + 0.25 * Math.sin(T10 * 3 + vn.ph), col = vn.rich ? lay.rich : lay.c;
        for (let i = 0; i < vn.cut.length; i++) {
          const a = this.wp(vn.pts[i]), b = this.wp(vn.pts[i + 1]);
          c.beginPath();
          c.moveTo(a[0], a[1]);
          c.lineTo(b[0], b[1]);
          if (vn.cut[i]) {
            c.strokeStyle = `rgba(15,8,4,${0.7 * al})`;
            c.lineWidth = 3.5;
            c.stroke();
            continue;
          }
          c.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${0.2 * al * pul})`;
          c.lineWidth = 12;
          c.stroke();
          c.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${al})`;
          c.lineWidth = 3.4;
          c.stroke();
          c.strokeStyle = `rgba(255,250,232,${0.85 * al * pul})`;
          c.lineWidth = 1.1;
          c.stroke();
        }
      }
      c.restore();
      if (!A) {
        c.save();
        path(c, this.rot);
        c.strokeStyle = "rgba(200,215,255,.14)";
        c.lineWidth = 1.5;
        c.stroke();
        c.restore();
      }
      drawGens(c, s2, T10, true);
      for (const ch of this.chunks) {
        c.save();
        c.translate(ch.x, ch.y);
        c.rotate(ch.r);
        c.fillStyle = ch.rich ? `rgb(${lay.rich.join(",")})` : "#c9a27a";
        c.fillRect(-ch.s / 2, -ch.s / 2, ch.s, ch.s * 0.8);
        c.restore();
      }
      for (const d of this.drones) {
        if (d.cutting && d.aim) {
          c.strokeStyle = "rgba(142,240,200,.75)";
          c.lineWidth = 1.3;
          c.beginPath();
          c.moveTo(d.x, d.y);
          c.lineTo(d.aim[0], d.aim[1]);
          c.stroke();
          c.fillStyle = "rgba(200,255,235,.9)";
          c.beginPath();
          c.arc(d.aim[0], d.aim[1], 2 + rnd() * 1.5, 0, 7);
          c.fill();
        }
        const D = img("drone");
        if (D) {
          c.save();
          c.translate(d.x, d.y);
          c.rotate(d.ang);
          c.drawImage(D, -16, -16, 32, 32);
          c.restore();
          continue;
        }
        c.save();
        c.translate(d.x, d.y);
        c.rotate(d.ang);
        c.fillStyle = "#cfd8ea";
        c.beginPath();
        c.moveTo(7, 0);
        c.lineTo(-5, -4);
        c.lineTo(-2.5, 0);
        c.lineTo(-5, 4);
        c.closePath();
        c.fill();
        c.fillStyle = "#8ef0c8";
        c.fillRect(-6.5, -1, 2.2, 2);
        c.restore();
      }
      drawPlat(c, s2, this);
      if (v.passive) return;
      if (M10.down && !this.over && this.stroke) {
        const bw = 6 + lv(s2, "beam") * 3.5, fl = 0.85 + rnd() * 0.15;
        c.save();
        c.globalCompositeOperation = "lighter";
        c.lineCap = "round";
        c.strokeStyle = `rgba(255,130,50,${0.16 * fl})`;
        c.lineWidth = bw * 1.8;
        c.beginPath();
        c.moveTo(PX + 12, PY - 5);
        c.lineTo(M10.x, M10.y);
        c.stroke();
        c.strokeStyle = `rgba(255,225,180,${0.9 * fl})`;
        c.lineWidth = 1.8;
        c.stroke();
        const gr = c.createRadialGradient(M10.x, M10.y, 0, M10.x, M10.y, bw * 2.4);
        gr.addColorStop(0, "rgba(255,240,210,.9)");
        gr.addColorStop(1, "rgba(255,140,60,0)");
        c.fillStyle = gr;
        c.beginPath();
        c.arc(M10.x, M10.y, bw * 2.4, 0, 7);
        c.fill();
        c.restore();
      }
      if (M10.inside || M10.down) {
        c.lineWidth = 2.5;
        c.strokeStyle = "rgba(255,255,255,.08)";
        c.beginPath();
        c.arc(M10.x, M10.y, 16, 0, 7);
        c.stroke();
        c.strokeStyle = this.over ? "#ff6b5a" : this.heat > 0.7 ? "#ffb35c" : "#8ef0c8";
        c.beginPath();
        c.arc(M10.x, M10.y, 16, -Math.PI / 2, -Math.PI / 2 + this.heat * 6.283);
        c.stroke();
      }
    }
  };
  function path(c, rot) {
    c.beginPath();
    for (let i = 0; i <= 100; i++) {
      const t = i / 100 * 6.2832, r = rr(t) * RA, a = t + rot, x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath();
  }
  function makeTex() {
    const S5 = Math.ceil(RA * 2.4 * 1.5), cv = document.createElement("canvas");
    cv.width = cv.height = S5;
    const g = cv.getContext("2d"), k = S5 / 2.4;
    g.translate(S5 / 2, S5 / 2);
    g.scale(k, k);
    g.beginPath();
    for (let i = 0; i <= 160; i++) {
      const t = i / 160 * 6.2832, r2 = rr(t);
      i ? g.lineTo(Math.cos(t) * r2, Math.sin(t) * r2) : g.moveTo(Math.cos(t) * r2, Math.sin(t) * r2);
    }
    g.closePath();
    const gr = g.createRadialGradient(-0.25, -0.25, 0.1, 0, 0, 1.15);
    gr.addColorStop(0, "#8a8278");
    gr.addColorStop(1, "#3e3a38");
    g.fillStyle = gr;
    g.fill();
    g.save();
    g.clip();
    const r = mulberry(5);
    for (let i = 0; i < 1400; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * 1.1;
      g.fillStyle = r() < 0.55 ? "rgba(0,0,0,.17)" : "rgba(235,240,255,.07)";
      g.beginPath();
      g.arc(Math.cos(a) * d, Math.sin(a) * d, r() * 0.03 + 4e-3, 0, 7);
      g.fill();
    }
    for (let i = 0; i < 26; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * 0.9, x = Math.cos(a) * d, y = Math.sin(a) * d, sz = r() * 0.13 + 0.025;
      g.fillStyle = "rgba(14,12,14,.35)";
      g.beginPath();
      g.arc(x, y, sz, 0, 7);
      g.fill();
      g.strokeStyle = "rgba(220,230,255,.11)";
      g.lineWidth = sz * 0.25;
      g.beginPath();
      g.arc(x + sz * 0.08, y + sz * 0.08, sz * 0.92, 0, 7);
      g.stroke();
    }
    g.restore();
    return cv;
  }
  function drawPlat(c, s2, m) {
    c.save();
    c.translate(PX, PY);
    const P2 = img("platform");
    if (P2) {
      const w = 150, h2 = w * P2.height / P2.width;
      c.drawImage(P2, -w / 2, -h2 / 2 - 6, w, h2);
      c.globalCompositeOperation = "lighter";
      const g = c.createRadialGradient(0, -8, 0, 0, -8, 12 + m.pop * 40);
      g.addColorStop(0, `rgba(255,220,160,${0.25 + m.pop * 3})`);
      g.addColorStop(1, "rgba(255,200,140,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, -8, 12 + m.pop * 40, 0, 7);
      c.fill();
      c.globalCompositeOperation = "source-over";
    }
    for (const sd of P2 ? [] : [-1, 1]) {
      const x0 = sd > 0 ? 16 : -48;
      c.fillStyle = "#132a4a";
      c.fillRect(x0, -7, 32, 14);
      c.strokeStyle = "#3d5578";
      c.lineWidth = 1;
      c.strokeRect(x0, -7, 32, 14);
      c.strokeStyle = "rgba(120,170,255,.3)";
      c.beginPath();
      for (let k = 1; k < 5; k++) {
        c.moveTo(x0 + k * 6.4, -7);
        c.lineTo(x0 + k * 6.4, 7);
      }
      c.stroke();
    }
    if (!P2) {
      c.fillStyle = "#222a3c";
      c.strokeStyle = "#4a5a7a";
      c.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = k / 6 * 6.283 + 0.52;
        c.lineTo(Math.cos(a) * 15, Math.sin(a) * 15);
      }
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = m.pop > 0 ? "#ffe2b0" : "#f2a65a";
      c.beginPath();
      c.arc(0, 0, 4 + m.pop * 14, 0, 7);
      c.fill();
    }
    if (lv(s2, "dock")) {
      c.strokeStyle = "rgba(142,240,200,.5)";
      c.lineWidth = 2;
      const t = Math.min(1, (s2.bank.dockT || 0) / (6 / (1 + 0.6 * Math.max(0, lv(s2, "dock") - 1))));
      c.beginPath();
      c.arc(0, 0, P2 ? 58 : 26, -1.57, -1.57 + 6.283 * t);
      c.stroke();
    }
    c.restore();
  }
  function hash(i) {
    const x = Math.sin(i * 91.7 + 13.1) * 43758.5453;
    return x - Math.floor(x);
  }
  function drawFields(c, s2, T10, rot) {
    const f = Math.min(lv(s2, "field"), 40);
    for (let i = 0; i < f; i++) {
      const a = hash(i) * 6.283 + rot, r = RA * (0.25 + 0.55 * Math.sqrt(hash(i + 50)));
      const x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r * 0.92, gl = Math.max(0, Math.sin(T10 * 0.8 + i * 1.7));
      c.save();
      c.translate(x, y);
      c.rotate(a * 0.3 + 0.4);
      c.fillStyle = "rgba(28,58,104,.92)";
      c.fillRect(-5, -3.5, 10, 7);
      c.strokeStyle = "rgba(120,170,240,.55)";
      c.lineWidth = 0.8;
      c.strokeRect(-5, -3.5, 10, 7);
      c.fillStyle = `rgba(190,220,255,${0.15 + 0.5 * gl * gl})`;
      c.fillRect(-5, -3.5, 10, 1.3);
      c.restore();
    }
  }
  function drawGens(c, s2, T10, front) {
    const fm = Math.min(lv(s2, "farm"), 48);
    for (let i = 0; i < fm; i++) {
      const a = i * 2.39996 + T10 * (0.05 + hash(i) * 0.02), z = Math.sin(a);
      if (z > 0 !== front) continue;
      const rr2 = RA * (1.32 + 0.12 * hash(i + 7)), x = CX + Math.cos(a) * rr2, y = CY - 30 + z * rr2 * 0.28 + (hash(i + 3) - 0.5) * 14;
      const sh = Math.pow(Math.max(0, Math.sin(a * 1.5 + T10 * 0.6 + i)), 6), al = front ? 1 : 0.4, sz = front ? 5.5 : 3.6;
      c.save();
      c.translate(x, y);
      c.rotate(0.6 + Math.sin(a) * 0.4);
      c.fillStyle = `rgba(170,200,235,${0.55 * al})`;
      c.beginPath();
      c.moveTo(0, -sz);
      c.lineTo(sz * 0.7, 0);
      c.lineTo(0, sz);
      c.lineTo(-sz * 0.7, 0);
      c.closePath();
      c.fill();
      c.restore();
      if (sh > 0.05) {
        c.fillStyle = `rgba(235,245,255,${sh * al})`;
        c.beginPath();
        c.arc(x, y, 1.5 + sh * 3, 0, 7);
        c.fill();
      }
    }
    if (front) return;
    const st = Math.min(lv(s2, "statite"), 80);
    for (let i = 0; i < st; i++) {
      const a = -2.5 + hash(i + 11) * 1.6 + Math.sin(T10 * 0.2 + i) * 0.01, r = 900 + hash(i + 23) * 90;
      const x = CX - 300 + Math.cos(a) * r * 0.9, y = CY + 420 + Math.sin(a) * r * 0.75;
      c.fillStyle = `rgba(255,230,180,${0.4 + 0.4 * hash(i)})`;
      c.beginPath();
      c.arc(x, y, 1.4, 0, 7);
      c.fill();
    }
  }

  // src/mech/ch2.ts
  var CX2 = 760;
  var CY2 = 480;
  var VIS = 700;
  var lv2 = (s2, id) => s2.b[id] || 0;
  var LOOK = [
    { R: 60, core: "#f4f8ff", mid: "#b9d2ff", edge: "#6f8fe8", glow: [150, 185, 255] },
    { R: 68, core: "#f4f8ff", mid: "#b9d2ff", edge: "#6f8fe8", glow: [150, 185, 255] },
    { R: 78, core: "#f6f9ff", mid: "#c7dbff", edge: "#7d9cf0", glow: [160, 195, 255] },
    { R: 90, core: "#fafbff", mid: "#dbe5ff", edge: "#94acef", glow: [185, 205, 255] },
    { R: 165, core: "#fff1d6", mid: "#ffb070", edge: "#d2502a", glow: [255, 140, 80] },
    { R: 56, core: "#ffffff", mid: "#d9d0ff", edge: "#8f7cf0", glow: [200, 185, 255] },
    { R: 52, core: "#ffffff", mid: "#e2d8ff", edge: "#9a86f5", glow: [210, 195, 255] }
  ];
  var look = (s2) => LOOK[Math.min(s2.stage, LOOK.length - 1)];
  var PIC = (st) => st >= 6 && img("starCollapse") ? ["starCollapse", 0.14] : st >= 5 ? ["starWR", 0.14] : st === 4 ? ["starRed", 0.76] : ["starBlue", 0.76];
  var sprC = {};
  function sprite(k, px) {
    const id = k + px;
    if (sprC[id]) return sprC[id];
    const I = img(k);
    if (!I) return null;
    const cv = document.createElement("canvas");
    cv.width = cv.height = px;
    const g = cv.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(I, 0, 0, px, px);
    return sprC[id] = cv;
  }
  function drawPic(c, st, cx, cy, Rs, T10, alpha) {
    const [k, f] = PIC(st), I = img(k);
    if (!I || alpha <= 0) return false;
    const h2 = Rs / f * (st === 4 ? 1 + 0.012 * Math.sin(T10 * 0.45) : 1);
    c.save();
    c.globalAlpha = alpha;
    c.translate(cx, cy);
    c.rotate(T10 * (st >= 5 ? 0.02 : 6e-3));
    c.drawImage(I, -h2, -h2, h2 * 2, h2 * 2);
    c.restore();
    return true;
  }
  var gran = (() => {
    const r = mulberry(3);
    return Array.from({ length: 80 }, () => ({ a: r() * 6.28, d: Math.sqrt(r()) * 0.95, r: 0.04 + r() * 0.1, s: 0.5 + r() * 2, p: r() * 6 }));
  })();
  var SPR = /* @__PURE__ */ new Map();
  function starSprite(st, R3, _T = 0) {
    const [k, f] = PIC(st), im = img(k);
    if (!im) return null;
    R3 = Math.max(4, Math.round(R3 / 4) * 4);
    const sz = Math.ceil(R3 * (f < 0.5 ? 4 : 3)), key = k + ":" + R3;
    let cv = SPR.get(key);
    if (!cv) {
      cv = document.createElement("canvas");
      cv.width = cv.height = sz;
      const g = cv.getContext("2d"), hw = R3 / f;
      g.imageSmoothingQuality = "high";
      g.drawImage(im, sz / 2 - hw, sz / 2 - hw, hw * 2, hw * 2);
      const m = g.createRadialGradient(sz / 2, sz / 2, R3 * 1.02, sz / 2, sz / 2, R3 * (f < 0.5 ? 1.9 : 1.35));
      m.addColorStop(0, "rgba(0,0,0,1)");
      m.addColorStop(1, "rgba(0,0,0,0)");
      g.globalCompositeOperation = "destination-in";
      g.fillStyle = m;
      g.fillRect(0, 0, sz, sz);
      if (SPR.size > 10) SPR.delete(SPR.keys().next().value);
      SPR.set(key, cv);
    }
    return cv;
  }
  var hvezda = {
    dots: [],
    loops: [],
    jets: [],
    cmes: [],
    fact: [],
    Rd: 0,
    flyCd: 0,
    picSt: -1,
    picPrev: -1,
    picT0: 0,
    spawnT: 2.5,
    launchT: 0,
    grab: null,
    combo: 0,
    jid: 0,
    shake: 0,
    lastN: -1,
    manual: 0,
    reset() {
      this.Rd = 0;
      this.dots = [];
      this.loops = [];
      this.jets = [];
      this.cmes = [];
      this.fact = [];
      this.grab = null;
      this.combo = 0;
      this.lastN = -1;
      this.picSt = -1;
      this.picPrev = -1;
    },
    geo(s2) {
      const L = look(s2), Rs = this.Rd || L.R, base = 215 + Math.max(0, Rs - 90) * 0.75, out = s2.r.outer ? 1.2 : 1;
      return { Rs, rings: [base * out, base * 1.42 * out, base * 1.9 * out] };
    },
    pos(d, g) {
      const r = g.rings[d.ring];
      return [CX2 + Math.cos(d.a) * r, CY2 + Math.sin(d.a) * r];
    },
    ringAt(g, M10) {
      const d = Math.hypot(M10.x - CX2, M10.y - CY2);
      let best = -1, bd = 22;
      g.rings.forEach((r, i) => {
        if (Math.abs(d - r) < bd) {
          bd = Math.abs(d - r);
          best = i;
        }
      });
      return best;
    },
    zone(s2) {
      const w = 0.04 * lv2(s2, "tame");
      return [0.66 - w, 0.88 + w * 0.5];
    },
    snapAt(s2) {
      return 1 + 0.05 * lv2(s2, "tame");
    },
    jetW(s2) {
      return 0.13 + 0.035 * lv2(s2, "jet");
    },
    reach: 0.9,
    apex(L, g, T10) {
      if (L.held) return [L.hx, L.hy];
      const h2 = g.Rs * (1.3 + 0.6 * L.grow) + Math.sin(T10 * 3 + L.ph) * 2;
      return [CX2 + Math.cos(L.a) * h2, CY2 + Math.sin(L.a) * h2];
    },
    tension(L, g) {
      return Math.max(0, (Math.hypot(L.hx - CX2, L.hy - CY2) - g.Rs * 1.3) / (g.Rs * 2.9));
    },
    aimDir(L, dir) {
      const d = angDiff(dir, L.a);
      return L.a + Math.max(-this.reach, Math.min(this.reach, d));
    },
    densest(a0, s2) {
      const w = this.jetW(s2);
      let best = a0, bn = -1;
      for (let k = 0; k <= 18; k++) {
        const a = a0 - this.reach + 2 * this.reach * k / 18;
        let cnt = 0;
        for (const c of this.dots) if (!c.dying && !c.fly && Math.abs(angDiff(c.a, a)) < w) cnt++;
        if (cnt > bn) {
          bn = cnt;
          best = a;
        }
      }
      return best;
    },
    down(s2, M10) {
      const g = this.geo(s2);
      this.launchT = 0;
      for (const L of this.loops) {
        if (L.grow < 0.25) continue;
        const p = this.apex(L, g, 0);
        if (Math.hypot(M10.x - p[0], M10.y - p[1]) < 38) {
          this.grab = L;
          L.held = true;
          L.hx = M10.x;
          L.hy = M10.y;
          return;
        }
      }
    },
    up(s2) {
      if (this.grab) {
        this.release(s2, this.grab, false);
        this.grab = null;
      }
    },
    release(s2, L, auto) {
      const g = this.geo(s2);
      L.dead = true;
      const t = auto ? 0.78 : this.tension(L, g), [z0, z1] = this.zone(s2);
      const dir = auto ? L.autoDir : this.aimDir(L, Math.atan2(L.hy - CY2, L.hx - CX2));
      let pw, txt2, col;
      if (t < 0.3) {
        pw = 0.25;
        txt2 = "Smy\u010Dka povolila";
        col = "#7d879c";
        this.combo = 0;
      } else if (t < z0) {
        pw = 0.6;
        txt2 = "Slab\xE1 erupce";
        col = "#f8c97c";
        this.combo = 0;
      } else if (t <= z1) {
        if (auto) {
          pw = 1 + 0.35 * lv2(s2, "anchor");
          txt2 = "Kotva";
          col = "#b8f5e0";
        } else {
          this.combo++;
          pw = 1.5 * (1 + T2.flare.comboStep * Math.min(this.combo - 1, 8));
          txt2 = this.combo > 1 ? `Rezonance \xD7${this.combo}!` : "\u0158\xEDzen\xE1 erupce!";
          col = "#8ef0c8";
          this.shake = 0.35;
          s2.stats.perfect++;
          if (this.combo > s2.best.reson) s2.best.reson = this.combo;
        }
      } else {
        pw = 0.9;
        txt2 = "P\u0159eta\u017Eeno";
        col = "#f8c97c";
        this.combo = 0;
      }
      s2.stats.flares++;
      this.jets.push({ id: ++this.jid, a: dir, w: this.jetW(s2) * (pw > 1.2 ? 1.25 : 1), front: g.Rs, pw, hits: 0, t: 0, auto, txt: txt2, col });
      const x = CX2 + Math.cos(L.a) * g.Rs, y = CY2 + Math.sin(L.a) * g.Rs;
      sparks(x, y, pw > 1.2 ? 40 : 16, pw > 1.2 ? "#e8fff6" : "#ffd9a0", pw > 1.2 ? 260 : 150);
    },
    cme(s2, L) {
      L.dead = true;
      this.combo = 0;
      this.cmes.push({ a: L.a, front: this.geo(s2).Rs, hit: 0 });
    },
    syncDots(s2, g, M10) {
      if (this.lastN < 0) {
        this.lastN = s2.n;
      }
      const target = Math.min(VIS, Math.round(s2.n));
      let alive = 0;
      for (const d of this.dots) if (!d.dying) alive++;
      const fromHand = this.manual > 0;
      while (alive < target) {
        let ring = rnd() * 3 | 0, a = rnd() * 6.283, fly = 0, sx2 = 0, sy = 0;
        if (fromHand && M10.down) {
          const ri = this.ringAt(g, M10);
          if (ri >= 0) {
            ring = ri;
            a = Math.atan2(M10.y - CY2, M10.x - CX2) + (rnd() - 0.5) * 0.15;
          }
        } else if (this.fact.length && s2.n > this.lastN) {
          const f = this.fact[rnd() * this.fact.length | 0];
          fly = 0.8;
          const fr = Math.min(g.rings[2] * 1.22, g.rings[2] + 70);
          sx2 = CX2 + Math.cos(f.a) * fr;
          sy = CY2 + Math.sin(f.a) * fr;
          a = f.a + (rnd() - 0.5) * 0.6;
        }
        this.dots.push({ ring, a, glow: 0, fly, sx: sx2, sy, dying: 0 });
        alive++;
      }
      this.flyCd = (this.flyCd || 0) - 1;
      if (alive >= VIS && this.fact.length && s2.n > this.lastN && this.dots.length && this.flyCd <= 0) {
        this.flyCd = 15;
        for (let i = 0; i < 1; i++) {
          const d = this.dots[rnd() * this.dots.length | 0];
          if (d.dying || d.fly) continue;
          const f = this.fact[rnd() * this.fact.length | 0], fr = Math.min(g.rings[2] * 1.22, g.rings[2] + 70);
          d.fly = 0.8;
          d.sx = CX2 + Math.cos(f.a) * fr;
          d.sy = CY2 + Math.sin(f.a) * fr;
        }
      }
      this.manual = Math.max(0, this.manual - 1);
      this.lastN = s2.n;
    },
    update(s2, dt, M10) {
      const tR = look(s2).R;
      this.Rd = this.Rd ? this.Rd + (tR - this.Rd) * (1 - Math.exp(-dt * 0.3)) : tR;
      const g = this.geo(s2);
      this.shake = Math.max(0, this.shake - dt);
      const nf = Math.min(lv2(s2, "fact"), 24);
      while (this.fact.length < nf) this.fact.push({ a: rnd() * 6.283, t: rnd() });
      for (const f of this.fact) {
        f.a += 0.05 * dt;
        f.t = (f.t + dt * 0.4) % 1;
      }
      if (M10.down && !this.grab) {
        const ri = this.ringAt(g, M10);
        this.launchT -= dt;
        if (ri >= 0 && this.launchT <= 0) {
          if (buy(s2, "kol", 1)) {
            this.manual = 2;
            this.launchT = 0.1;
            sparks(M10.x, M10.y, 4, "#ffd27a", 70);
          }
        }
      }
      this.syncDots(s2, g, M10);
      for (const c of this.dots) {
        c.a += 0.45 * Math.pow(g.rings[0] / g.rings[c.ring], 1.5) * dt;
        if (c.fly) c.fly = Math.max(0, c.fly - dt);
        if (c.dying) c.dying += dt;
        if (c.glow) c.glow = Math.max(0, c.glow - dt * 1.4);
        if (c.stun) c.stun = Math.max(0, c.stun - dt);
      }
      this.dots = this.dots.filter((c) => !c.dying || c.dying < 0.9);
      const maxLoops = 1 + (lv2(s2, "tame") >= 2 ? 1 : 0) + (s2.stage >= 2 ? 1 : 0);
      this.spawnT -= dt;
      if (this.spawnT <= 0 && this.loops.length < maxLoops) {
        this.loops.push({ a: rnd() * 6.283, grow: 0, life: 0, ph: rnd() * 6, held: false, hx: 0, hy: 0, anc: 0 });
        this.spawnT = 2.5 + rnd() * 3;
      }
      for (const L of this.loops) {
        L.life += dt;
        if (!L.held) L.grow = Math.min(1, L.grow + dt / 2.2);
        if (L.held) {
          L.hx = M10.x;
          L.hy = M10.y;
          if (this.tension(L, g) > this.snapAt(s2)) {
            ftxt(M10.x, M10.y - 18, "Smy\u010Dka praskla!", "#ff6b5a");
            this.grab = null;
            L.held = false;
            this.cme(s2, L);
          }
        } else {
          if (lv2(s2, "anchor") && L.grow >= 1) {
            L.anc += dt * (0.5 + 0.25 * lv2(s2, "anchor"));
            if (L.anc >= 1) {
              L.autoDir = this.densest(L.a, s2);
              this.release(s2, L, true);
            }
          }
          if (!L.dead && L.life > 7.5) this.cme(s2, L);
        }
      }
      this.loops = this.loops.filter((L) => !L.dead);
      const maxR = g.rings[2] * 1.35, vis = Math.max(1, this.dots.length);
      for (const J10 of this.jets) {
        J10.t += dt;
        const prev = J10.front;
        J10.front += (maxR - g.Rs) / 0.6 * dt;
        for (const c of this.dots) {
          if (c.dying || c.fly || c.jid === J10.id) continue;
          const r = g.rings[c.ring];
          if (r > prev && r <= J10.front && Math.abs(angDiff(c.a, J10.a)) < J10.w) {
            c.jid = J10.id;
            c.glow = 1;
            J10.hits++;
            if (J10.hits % 3 === 1) {
              const p = this.pos(c, g);
              sparks(p[0], p[1], 3, "#dffcf0", 60);
            }
          }
        }
        if (J10.front >= maxR && !J10.done) {
          J10.done = true;
          const share = J10.hits / vis;
          const v = flareGain(s2, J10.pw, share);
          gain(s2, "plasma", v);
          const x = CX2 + Math.cos(J10.a) * g.rings[2] * 1.15, y = CY2 + Math.sin(J10.a) * g.rings[2] * 1.15;
          ftxt(x, y - 10, `${J10.txt} +${mass(v)}`, J10.col);
          if (J10.hits) ftxt(x, y + 10, `nabit\xE9 kolektory: ${count(Math.round(J10.hits * Math.max(1, s2.n / vis)))}`, "#9aa6bd");
        }
      }
      this.jets = this.jets.filter((J10) => J10.t < 1.1);
      for (const C of this.cmes) {
        C.front += (maxR - g.Rs) * dt;
        for (const c of this.dots) {
          if (c.dying || c.fly || c.stun) continue;
          if (g.rings[c.ring] <= C.front && Math.abs(angDiff(c.a, C.a)) < 0.22) {
            c.stun = 8;
            C.hit++;
          }
        }
        if (C.front >= maxR && !C.done) {
          C.done = true;
          if (C.hit) s2.stats.cme++;
          ftxt(CX2 + Math.cos(C.a) * maxR, CY2 + Math.sin(C.a) * maxR, "Smy\u010Dka se utrhla \u2013 plazma uniklo", "#ff9a7a");
        }
      }
      this.cmes = this.cmes.filter((C) => !C.done);
    },
    // ---- bot: vypouští, chytá zralé smyčky a pouští je v zeleném pásmu k hustému roji ----
    bot(s2, dt, M10) {
      const g = this.geo(s2);
      M10.px = M10.x;
      M10.py = M10.y;
      if (this.grab) {
        const L2 = this.grab, [z0, z1] = this.zone(s2), t = (z0 + z1) / 2;
        const dir = L2.autoDir ?? (L2.autoDir = this.densest(L2.a, s2)), dist = g.Rs * 1.3 + t * g.Rs * 2.9;
        const tx2 = CX2 + Math.cos(dir) * dist, ty = CY2 + Math.sin(dir) * dist;
        const dx = tx2 - M10.x, dy = ty - M10.y, d = Math.hypot(dx, dy);
        if (d > 4) {
          const m = Math.min(d, 900 * dt);
          M10.x += dx / d * m;
          M10.y += dy / d * m;
          return;
        }
        M10.down = false;
        this.up(s2);
        return;
      }
      const L = this.loops.find((l) => l.grow >= 0.95 && !l.held);
      if (L) {
        const p = this.apex(L, g, 0);
        if (M10.down) {
          M10.down = false;
          this.up(s2);
        }
        M10.x = p[0];
        M10.y = p[1];
        M10.down = true;
        this.down(s2, M10);
        if (this.grab) this.grab.autoDir = void 0;
        return;
      }
      if (s2.res.plasma - (this.reserve || 0) >= colCost(s2) * salvo(s2)) {
        const a = s2.t * 0.7 % 6.283, r = g.rings[Math.floor(s2.t / 3) % 3];
        M10.x = CX2 + Math.cos(a) * r;
        M10.y = CY2 + Math.sin(a) * r;
        if (!M10.down) {
          M10.down = true;
          this.down(s2, M10);
        }
      } else if (M10.down) {
        M10.down = false;
        this.up(s2);
      }
    },
    cursor(s2, M10) {
      if (this.grab) return "grabbing";
      const g = this.geo(s2);
      for (const L of this.loops) {
        if (L.grow < 0.25) continue;
        const p = this.apex(L, g, 0);
        if (Math.hypot(M10.x - p[0], M10.y - p[1]) < 38) return "grab";
      }
      return this.ringAt(g, M10) >= 0 ? "copy" : "crosshair";
    },
    // ---------- kresba ----------
    draw(c, s2, v, M10) {
      const g = this.geo(s2), T10 = v.T, Lk = look(s2);
      const shell = Math.max(0, Math.min(1, (Math.log10(Math.max(1e-20, s2.n * colArea(s2))) + 14) / 14));
      const sh = this.shake ? (rnd() - 0.5) * 6 * this.shake : 0;
      const cx = CX2 + sh, cy = CY2 + sh * 0.7, Rs = g.Rs;
      g.rings.forEach((r) => {
        c.strokeStyle = "rgba(140,160,210,.12)";
        c.lineWidth = 1;
        c.beginPath();
        c.arc(cx, cy, r, 0, 7);
        c.stroke();
        if (shell > 0.05) {
          c.strokeStyle = `rgba(255,205,130,${shell * 0.18})`;
          c.lineWidth = 2 + shell * 7;
          c.stroke();
        }
      });
      const hov = this.grab || v.passive ? -1 : this.ringAt(g, M10);
      if (hov >= 0) {
        c.strokeStyle = "rgba(242,166,90,.38)";
        c.lineWidth = 2;
        c.beginPath();
        c.arc(cx, cy, g.rings[hov], 0, 7);
        c.stroke();
      }
      const vis = 1 - Math.min(0.5, shell * 0.5), gl = Lk.glow.join(",");
      let gr = c.createRadialGradient(cx, cy, Rs * 0.6, cx, cy, Rs * 3.6);
      gr.addColorStop(0, `rgba(${gl},${0.55 * vis})`);
      gr.addColorStop(0.25, `rgba(${gl},${0.16 * vis})`);
      gr.addColorStop(1, `rgba(${gl},0)`);
      c.fillStyle = gr;
      c.beginPath();
      c.arc(cx, cy, Rs * 3.6, 0, 7);
      c.fill();
      c.save();
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * 6.283 + T10 * 0.02 + Math.sin(T10 * 0.3 + i) * 0.1, d = Rs * (1.05 + 0.12 * Math.sin(T10 * 0.5 + i * 2.1)), r2 = Rs * (0.55 + 0.2 * Math.sin(T10 * 0.4 + i));
        const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, cg = c.createRadialGradient(x, y, 0, x, y, r2);
        cg.addColorStop(0, `rgba(${gl},${0.14 * vis})`);
        cg.addColorStop(1, `rgba(${gl},0)`);
        c.fillStyle = cg;
        c.beginPath();
        c.arc(x, y, r2, 0, 7);
        c.fill();
      }
      c.restore();
      const ps = Math.min(s2.stage, 6), pk2 = PIC(ps)[0];
      if (this.picSt < 0) this.picSt = ps;
      if (PIC(this.picSt)[0] !== pk2) {
        this.picPrev = this.picSt;
        this.picT0 = T10;
      }
      this.picSt = ps;
      const fade = this.picPrev >= 0 ? Math.min(1, (T10 - this.picT0) / 3) : 1;
      if (fade >= 1) this.picPrev = -1;
      let pic = false;
      if (img(pk2)) {
        if (this.picPrev >= 0) drawPic(c, this.picPrev, cx, cy, Rs, T10, 1 - fade);
        pic = drawPic(c, ps, cx, cy, Rs, T10, fade);
      }
      if (!pic) {
        gr = c.createRadialGradient(cx - Rs * 0.15, cy - Rs * 0.15, Rs * 0.1, cx, cy, Rs);
        gr.addColorStop(0, Lk.core);
        gr.addColorStop(0.55, Lk.mid);
        gr.addColorStop(1, Lk.edge);
        c.fillStyle = gr;
        c.beginPath();
        c.arc(cx, cy, Rs, 0, 7);
        c.fill();
      }
      c.save();
      c.beginPath();
      c.arc(cx, cy, Rs, 0, 7);
      c.clip();
      if (pic && shell > 0.05) {
        c.fillStyle = `rgba(4,5,10,${shell * 0.3})`;
        c.fillRect(cx - Rs, cy - Rs, Rs * 2, Rs * 2);
      }
      if (!pic) for (const b of gran) {
        const a = b.a + T10 * 0.03, x = cx + Math.cos(a) * b.d * Rs, y = cy + Math.sin(a) * b.d * Rs;
        c.fillStyle = `rgba(255,255,255,${0.05 + 0.05 * Math.sin(T10 * b.s + b.p)})`;
        c.beginPath();
        c.arc(x, y, b.r * Rs, 0, 7);
        c.fill();
        c.fillStyle = `rgba(20,30,90,${0.04 + 0.04 * Math.cos(T10 * b.s + b.p)})`;
        c.beginPath();
        c.arc(x + b.r * Rs, y, b.r * Rs * 0.5, 0, 7);
        c.fill();
      }
      for (const L of this.loops) for (const sd of [-1, 1]) {
        const a = L.a + sd * 0.28, x = cx + Math.cos(a) * Rs * 0.93, y = cy + Math.sin(a) * Rs * 0.93;
        c.fillStyle = `rgba(10,15,50,${0.35 + 0.3 * L.grow})`;
        c.beginPath();
        c.arc(x, y, Rs * 0.07, 0, 7);
        c.fill();
      }
      c.restore();
      if (s2.stage >= 5) {
        c.save();
        c.globalCompositeOperation = "lighter";
        for (let i = 0; i < 70; i++) {
          const a = i * 2.39996 + T10 * 0.05, f = (i * 0.137 + T10 * 0.25) % 1, r = Rs + f * g.rings[2] * 1.3;
          c.fillStyle = `rgba(200,185,255,${0.35 * (1 - f)})`;
          c.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2, 2);
        }
        c.restore();
      }
      const nl = Math.min(lv2(s2, "lift"), 10);
      for (let k = 0; k < nl; k++) {
        const a = T10 * 0.08 + k * 6.283 / nl, R22 = Math.min(g.rings[2] * 1.22, g.rings[2] + 70);
        for (let j = 0; j < 16; j++) {
          const f = (j / 16 + T10 * 0.5) % 1, r = Rs + (R22 - Rs) * f, aa = a + Math.sin(f * 3) * 0.08;
          c.fillStyle = `rgba(${gl},${(1 - f) * 0.8})`;
          c.fillRect(cx + Math.cos(aa) * r - 1.2, cy + Math.sin(aa) * r - 1.2, 2.4, 2.4);
        }
      }
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const C of this.cmes) {
        const w = 0.22, cg = c.createRadialGradient(cx, cy, Rs, cx, cy, Math.max(Rs + 1, C.front));
        cg.addColorStop(0, "rgba(255,120,60,.15)");
        cg.addColorStop(0.85, "rgba(255,90,50,.35)");
        cg.addColorStop(1, "rgba(255,200,150,.6)");
        c.fillStyle = cg;
        c.beginPath();
        c.arc(cx, cy, C.front, C.a - w, C.a + w);
        c.arc(cx, cy, Rs, C.a + w, C.a - w, true);
        c.closePath();
        c.fill();
      }
      for (const J10 of this.jets) {
        const fade2 = J10.front >= g.rings[2] * 1.35 ? Math.max(0, 1 - (J10.t - 0.6) * 2) : 1, w = J10.w, big = J10.pw > 1.2;
        const jg = c.createRadialGradient(cx, cy, Rs, cx, cy, Math.max(Rs + 1, J10.front));
        jg.addColorStop(0, big ? `rgba(230,255,245,${0.8 * fade2})` : `rgba(255,235,190,${0.7 * fade2})`);
        jg.addColorStop(1, big ? `rgba(120,240,200,${0.25 * fade2})` : `rgba(255,170,90,${0.2 * fade2})`);
        c.fillStyle = jg;
        c.beginPath();
        c.arc(cx, cy, J10.front, J10.a - w, J10.a + w);
        c.arc(cx, cy, Rs, J10.a + w, J10.a - w, true);
        c.closePath();
        c.fill();
      }
      c.restore();
      const [z0, z1] = this.zone(s2);
      for (const L of this.loops) {
        const f1 = [cx + Math.cos(L.a - 0.28) * Rs * 0.97, cy + Math.sin(L.a - 0.28) * Rs * 0.97], f2 = [cx + Math.cos(L.a + 0.28) * Rs * 0.97, cy + Math.sin(L.a + 0.28) * Rs * 0.97];
        const ap = this.apex(L, g, T10);
        if (!L.held) {
          ap[0] += sh;
          ap[1] += sh * 0.7;
        }
        const t = L.held ? this.tension(L, g) : 0, inZone2 = t >= z0 && t <= z1, danger = L.life > 5.5 && !L.held;
        const ctrl = [2 * ap[0] - (f1[0] + f2[0]) / 2, 2 * ap[1] - (f1[1] + f2[1]) / 2];
        const base = L.held ? inZone2 ? [142, 240, 200] : t > z1 ? [255, 120, 90] : [255, 220, 170] : danger ? [255, 130, 90] : [255, 185, 120];
        c.save();
        c.globalCompositeOperation = "lighter";
        c.lineCap = "round";
        for (let k = 0; k < 4; k++) {
          const off = Math.sin(T10 * 4 + k * 1.7 + L.ph) * (3 + 6 * t) + (k - 1.5) * 2.2, nx = Math.cos(L.a + 1.57) * off, ny = Math.sin(L.a + 1.57) * off;
          c.strokeStyle = `rgba(${base.join(",")},${(k === 0 ? 0.9 : 0.28) * L.grow})`;
          c.lineWidth = k === 0 ? 2.2 : 5 + 3 * t;
          c.beginPath();
          c.moveTo(f1[0], f1[1]);
          c.quadraticCurveTo(ctrl[0] + nx, ctrl[1] + ny, f2[0], f2[1]);
          c.stroke();
        }
        c.restore();
        if (!L.held && L.grow > 0.25 && !v.passive) {
          const pr = 11 + 3 * Math.sin(T10 * 5 + L.ph);
          c.strokeStyle = danger ? "rgba(255,107,90,.8)" : "rgba(255,230,190,.55)";
          c.lineWidth = 1.5;
          c.beginPath();
          c.arc(ap[0], ap[1], pr, 0, 7);
          c.stroke();
          if (danger) {
            c.strokeStyle = "#ff6b5a";
            c.lineWidth = 2.5;
            c.beginPath();
            c.arc(ap[0], ap[1], pr + 5, -1.57, -1.57 + 6.283 * (1 - (L.life - 5.5) / 2));
            c.stroke();
          }
          if (L.anc > 0) {
            c.strokeStyle = "rgba(142,240,200,.6)";
            c.setLineDash([3, 4]);
            c.lineWidth = 1.2;
            const da = this.densest(L.a, s2), ex = cx + Math.cos(da) * g.rings[2] * 1.2, ey = cy + Math.sin(da) * g.rings[2] * 1.2;
            c.beginPath();
            c.moveTo(ap[0], ap[1]);
            c.lineTo(ex, ey);
            c.stroke();
            c.setLineDash([]);
            c.beginPath();
            c.arc(ap[0], ap[1], pr + 9, -1.57, -1.57 + 6.283 * L.anc);
            c.stroke();
          }
        }
        if (L.held) {
          const dir = this.aimDir(L, Math.atan2(L.hy - CY2, L.hx - CX2)), w = this.jetW(s2);
          const near = this.dots.filter((d) => !d.dying && !d.fly).map((d) => {
            const p = this.pos(d, g);
            return [Math.hypot(p[0] - L.hx, p[1] - L.hy), p];
          }).sort((a, b) => a[0] - b[0]).slice(0, 7);
          c.save();
          c.globalCompositeOperation = "lighter";
          for (const [, p] of near) {
            const mx = (p[0] + L.hx) / 2 + Math.sin(T10 * 3 + p[0]) * 10, my = (p[1] + L.hy) / 2 + Math.cos(T10 * 3 + p[1]) * 10;
            c.strokeStyle = `rgba(142,240,200,${0.15 + 0.25 * t})`;
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(p[0], p[1]);
            c.quadraticCurveTo(mx, my, L.hx, L.hy);
            c.stroke();
          }
          c.restore();
          c.fillStyle = "rgba(142,240,200,.06)";
          c.beginPath();
          c.arc(cx, cy, g.rings[2] * 1.35, dir - w, dir + w);
          c.arc(cx, cy, Rs, dir + w, dir - w, true);
          c.closePath();
          c.fill();
          const R0 = 24;
          c.lineWidth = 4;
          c.strokeStyle = "rgba(255,255,255,.1)";
          c.beginPath();
          c.arc(L.hx, L.hy, R0, Math.PI * 0.75, Math.PI * 2.25);
          c.stroke();
          const ang = (x) => Math.PI * 0.75 + Math.PI * 1.5 * Math.min(1, x / this.snapAt(s2));
          c.strokeStyle = "rgba(142,240,200,.55)";
          c.beginPath();
          c.arc(L.hx, L.hy, R0, ang(z0), ang(z1));
          c.stroke();
          c.strokeStyle = inZone2 ? "#8ef0c8" : t > z1 ? "#ff6b5a" : "#ffd9a0";
          c.lineWidth = 2.5;
          c.beginPath();
          c.arc(L.hx, L.hy, R0 + 5, Math.PI * 0.75, ang(t));
          c.stroke();
        }
      }
      const CS = sprite("collector", 16), FS = sprite("factory", 64);
      for (const d of this.dots) {
        let p = this.pos(d, g);
        p = [p[0] + sh, p[1] + sh * 0.7];
        if (d.fly) {
          const k = 1 - d.fly / 0.8;
          p = [d.sx + (p[0] - d.sx) * k, d.sy + (p[1] - d.sy) * k];
        }
        if (d.dying) {
          const k = d.dying / 0.9, r = g.rings[d.ring] * (1 - k) + Rs * k;
          p = [cx + Math.cos(d.a) * r, cy + Math.sin(d.a) * r];
          c.fillStyle = `rgba(255,107,90,${1 - k})`;
        } else if (d.glow) c.fillStyle = `rgba(${230 - 90 * d.glow | 0},255,${200 + 40 * d.glow | 0},1)`;
        else if (d.stun) c.fillStyle = `rgba(150,140,150,${0.35 + 0.65 * (1 - Math.min(1, d.stun / 8))})`;
        else c.fillStyle = d.ring === 0 ? "#ffe3a3" : d.ring === 1 ? "#f8c97c" : "#e9b46a";
        const big = s2.n > VIS ? 1 + Math.min(1.2, Math.log10(s2.n / VIS) * 0.25) : 1;
        if (CS && !d.dying) {
          const q = 6.5 * big;
          if (d.stun) c.globalAlpha = 0.25 + 0.75 * (1 - Math.min(1, d.stun / 8));
          c.drawImage(CS, p[0] - q / 2, p[1] - q / 2, q, q);
          c.globalAlpha = 1;
          if (d.glow) {
            c.globalAlpha = d.glow;
            c.fillRect(p[0] - 1.6 - d.glow, p[1] - 1.6 - d.glow, 3.2 + d.glow * 2, 3.2 + d.glow * 2);
            c.globalAlpha = 1;
          }
          continue;
        }
        const sz = (d.glow ? 3.2 + d.glow * 2 : 3) * big;
        c.fillRect(p[0] - sz / 2, p[1] - sz / 2, sz, sz);
      }
      for (const fa of this.fact) {
        const fr = Math.min(g.rings[2] * 1.22, g.rings[2] + 70), x = cx + Math.cos(fa.a) * fr, y = cy + Math.sin(fa.a) * fr;
        if (FS) {
          c.save();
          c.translate(x, y);
          c.rotate(fa.a + Math.PI * 0.75);
          c.drawImage(FS, -17, -17, 34, 34);
          c.globalCompositeOperation = "lighter";
          c.fillStyle = `rgba(142,240,200,${0.08 + 0.22 * fa.t})`;
          c.beginPath();
          c.arc(-2, -2, 7, 0, 7);
          c.fill();
          c.restore();
          continue;
        }
        c.save();
        c.translate(x, y);
        c.rotate(fa.a + 0.785);
        c.fillStyle = "#1d2a33";
        c.strokeStyle = "#8ef0c8";
        c.lineWidth = 1.3;
        c.fillRect(-7, -7, 14, 14);
        c.strokeRect(-7, -7, 14, 14);
        c.fillStyle = `rgba(142,240,200,${0.3 + 0.7 * fa.t})`;
        c.fillRect(-3, -3, 6, 6);
        c.restore();
      }
    }
  };

  // src/i18n/cs1.ts
  var CS1 = {
    name: "K\xE1men",
    title: "Kapitola 1 \xB7 K\xE1men",
    intro: {
      h: "VESPER-7 se probouz\xED",
      p: [
        "Jsi oper\xE1tor expedi\u010Dn\xED lodi Vesper a ze sv\xE9 kabiny \u0159\xEDd\xED\u0161 t\u011B\u017Eebn\xED platformu VESPER-7. Ta kotv\xED u asteroidu v p\xE1su Ceres-IX, kter\xFD ob\xEDh\xE1 modr\xE9ho veleobra Aldru.",
        "Zbytek pos\xE1dky sp\xED v hibernaci. \xDAst\u0159ed\xED na Zemi ml\u010D\xED u\u017E 412 dn\xED. Posledn\xED rozkaz zn\xED: t\u011B\u017Eit.",
        "Dr\u017E tla\u010D\xEDtko my\u0161i a t\xE1hni laserem p\u0159es sv\xEDt\xEDc\xED \u017E\xEDly. Za rudu postav\xED\u0161 panely a ty zvednou v\xFDkon platformy. V\xFDkon rozhoduje, jak daleko se expedice dostane."
      ]
    },
    stages: ["Probuzen\xED", "Uhl\xEDkat\xFD pl\xE1\u0161\u0165", "Kovov\xE1 \u017E\xEDla", "Niklov\xE9 j\xE1dro", "Izotopov\xE1 \u017E\xEDla", "Typ I"],
    layer: ["Regolit", "Uhl\xEDkat\xFD pl\xE1\u0161\u0165", "Kovov\xE1 \u017E\xEDla", "Niklov\xE9 j\xE1dro", "Izotopov\xE1 \u017E\xEDla"],
    indicator: "Vyt\u011B\u017Een\xE1 ruda",
    /** V Kap. 1 se na mise posílají sondy – Vesper zůstává u platformy. */
    ship: { who: "Sonda", send: "Vyslat sondu", running: "Sonda let\xED", busy: "Sonda je na cest\u011B" },
    hint: [
      "Dr\u017E tla\u010D\xEDtko my\u0161i a t\xE1hni laserem p\u0159es sv\xEDt\xEDc\xED \u017E\xEDly. Cel\xE1 \u017E\xEDla jedn\xEDm tahem d\xE1 dvojn\xE1sobek, v\xEDc cel\xFDch \u017Eil v jednom tahu tvo\u0159\xED \u0159et\u011Bz a d\xE1 je\u0161t\u011B v\xEDc. Krou\u017Eek u kurzoru ukazuje, jak se laser zah\u0159\xEDv\xE1.",
      "Drony postupn\u011B p\u0159evezmou \u0159ez\xE1n\xED. Ru\u010Dn\xED \u0159ez je ale po\u0159\xE1d nejv\xFDnosn\u011Bj\u0161\xED, hlavn\u011B cel\xE9 \u017E\xEDly jedn\xEDm tahem."
    ],
    b: {
      panel: { n: "Fotovoltaick\xFD panel", d: "M\u011Bn\xED sv\u011Btlo Aldry na elekt\u0159inu." },
      scan: { n: "Skener", d: "Mapuje asteroid a dod\xE1v\xE1 data pro v\xFDzkum." },
      beam: { n: "\u0160ir\u0161\xED paprsek", d: "Laser zas\xE1hne \u017E\xEDlu i p\u0159i m\xE9n\u011B p\u0159esn\xE9m tahu." },
      cool: { n: "Chladi\u010D laseru", d: "Laser se p\u0159eh\u0159\xEDv\xE1 pomaleji a rychleji chladne." },
      magnet: { n: "Magnetick\xFD lapa\u010D", d: "\xDAlomky rychleji dol\xE9taj\xED na plo\u0161inu." },
      find: { n: "Pr\u016Fzkum \u017Eil", d: "Na povrchu se objev\xED v\xEDc \u017Eil najednou." },
      refine: { n: "Rafinerie", d: "Ka\u017Ed\xE1 zv\xFD\u0161\xED v\xFDnos rudy o 12 %." },
      field: { n: "Sol\xE1rn\xED pole", d: "Panely rozlo\u017Een\xE9 p\u0159\xEDmo po povrchu asteroidu. Daj\xED mnohem v\xEDc ne\u017E jednotliv\xE9 panely na platform\u011B." },
      focus: { n: "Fokusace paprsku", d: "Ru\u010Dn\xED \u0159ez d\xE1 o 60 % v\xEDc rudy." },
      drone: { n: "T\u011B\u017Eebn\xED dron", d: "S\xE1m najde nejbli\u017E\u0161\xED \u017E\xEDlu a roz\u0159e\u017Ee ji." },
      dspeed: { n: "Rychlej\u0161\xED drony", d: "Drony l\xE9taj\xED a \u0159e\u017Eou rychleji." },
      dock: { n: "Mont\xE1\u017En\xED dok", d: "S\xE1m stav\xED drony z \u010D\xE1sti p\u0159\xEDjmu rudy." },
      farm: { n: "Zrcadlov\xE1 farma", d: "Zrcadla na ob\u011B\u017En\xE9 dr\xE1ze soust\u0159ed\xED sv\u011Btlo Aldry na panely." },
      dcenter: { n: "V\xFDpo\u010Detn\xED j\xE1dro", d: "Zpracuje v\xEDc dat ze skener\u016F." },
      statite: { n: "Sv\u011Bteln\xE1 plachta", d: "Tenk\xE1 plachta, kterou na m\xEDst\u011B dr\u017E\xED tlak z\xE1\u0159en\xED Aldry. Zachycen\xE9 sv\u011Btlo m\u011Bn\xED na energii." },
      ring: { n: "Kolektorov\xFD prstenec", d: "Prstenec sv\u011Bteln\xFDch plachet pod\xE9l cel\xE9 dr\xE1hy p\xE1su." }
    },
    r: {
      spectro: { n: "Spektrometr", d: "T\u011B\u017Eba d\xE1v\xE1 2\xD7 v\xEDc rudy." },
      cells: { n: "\xDA\u010Dinn\xE9 \u010Dl\xE1nky", d: "Fotovoltaick\xE9 panely d\xE1vaj\xED 3\xD7 v\xEDc." },
      thermo: { n: "Term\xE1ln\xED mapa", d: "Bohat\xFDch \u017Eil p\u0159ibude: m\xEDsto ka\u017Ed\xE9 \u0161est\xE9 budou bohat\xE9 dv\u011B z p\u011Bti. Bohat\xE1 \u017E\xEDla d\xE1 3\xD7 v\xEDc rudy." },
      drones: { n: "Autonomn\xED drony", d: "Odemkne t\u011B\u017Eebn\xED drony." },
      dock: { n: "Mont\xE1\u017En\xED dok", d: "Odemkne dok, kter\xFD stav\xED drony s\xE1m." },
      regolith: { n: "Zrcadla z regolitu", d: "Zrcadlov\xE9 farmy d\xE1vaj\xED 3\xD7 v\xEDc." },
      driver: { n: "Hmotov\xFD vrh", d: "Vyn\xE1\u0161\xED rudu na ob\u011B\u017Enou dr\xE1hu. Odemkne sv\u011Bteln\xE9 plachty." },
      assembly: { n: "Autonomn\xED mont\xE1\u017E", d: "Platforma sama stav\xED panely, sol\xE1rn\xED pole, zrcadlov\xE9 farmy a sv\u011Bteln\xE9 plachty. Vyb\xEDr\xE1 to, co se pr\xE1v\u011B nejv\xEDc vyplat\xED. D\xE1 se vypnout." },
      deepdrill: { n: "Hlubinn\xFD vrt", d: "T\u011B\u017Eba d\xE1v\xE1 4\xD7 v\xEDc rudy." },
      statites: { n: "Leh\u010D\xED plachty", d: "Sv\u011Bteln\xE9 plachty d\xE1vaj\xED 3\xD7 v\xEDc." },
      calib: { n: "Kalibrace plachet", d: "Sv\u011Bteln\xE9 plachty d\xE1vaj\xED o 50 % v\xEDc." },
      lens: { n: "Fokusa\u010Dn\xED prstenec", d: "Kolektorov\xFD prstenec d\xE1v\xE1 o 50 % v\xEDc." },
      collector: { n: "Hv\u011Bzdn\xFD kolektor", d: "P\u0159esune platformu k Ald\u0159e, kde za\u010Dne\u0161 stav\u011Bt roj kolem cel\xE9 hv\u011Bzdy. Dokon\u010D\xED kapitolu." }
    },
    m: {
      belt: { n: "Sousedn\xED asteroidy", p: "P\xE1s Ceres-IX", r: "Rudy p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      kelvar: { n: "Led na Kelvaru", p: "M\u011Bs\xEDc plynn\xE9ho obra Taurisu", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      tauris: { n: "Atmosf\xE9ra Taurisu", p: "Plynn\xFD obr Tauris", r: "V\u0161echny elektr\xE1rny daj\xED 1,5\xD7 v\xEDc energie" },
      comet: { n: "Komet\xE1rn\xED oblak", p: "Okraj soustavy", r: "Rudy p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      chthon: { n: "Chtonick\xE1 planeta", p: "Vnit\u0159n\xED soustava", r: "Kolektorov\xFD prstenec d\xE1 2\xD7 v\xEDc energie" },
      wreck: { n: "Vrak sondy", p: "Vn\u011Bj\u0161\xED okraj p\xE1su", r: "Dat p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      echo: { n: "Ozv\u011Bna pulsu", p: "T\u011Bsn\u011B u Aldry", r: "Kolektorov\xFD prstenec d\xE1 1,5\xD7 v\xEDc energie" }
    },
    jour: {
      c1_start: "Platforma nab\u011Bhla. Na lodi je ticho, pos\xE1dka sp\xED v hibernaci. \xDAst\u0159ed\xED ml\u010D\xED 412 dn\xED a posledn\xED rozkaz zn\xED: t\u011B\u017Eit.",
      c1_cut: "Laser jde ztuha, ale jde. \xDAlomky let\xED na plo\u0161inu. Po tolika dnech \u010Dek\xE1n\xED je to dobr\xFD pocit.",
      c1_panel: "Prvn\xED panel se nato\u010Dil k Ald\u0159e. Jej\xED sv\u011Btlo je modr\xE9 a ostr\xE9, bez filtru by oslepilo.",
      c1_full: "Cel\xE1 \u017E\xEDla jedn\xEDm tahem. Asteroid zazvonil jako zvon. Ozv\u011Bna se ale vr\xE1tila o zlomek sekundy pozd\u011Bji, ne\u017E m\u011Bla.",
      f1_aldra: "Aldra je modr\xFD veleobr, asi p\u011Btadvacetkr\xE1t hmotn\u011Bj\u0161\xED ne\u017E Slunce. Z\xE1\u0159\xED jako 150 000 Slunc\xED, ale \u017Eije jen p\xE1r milion\u016F let.",
      c1_chain: "Skener zachytil slab\xFD r\xE1diov\xFD sign\xE1l: kr\xE1tk\xFD puls ka\u017Ed\xFDch 7,3 sekundy, p\u0159esn\xFD jako hodiny. \u017D\xE1dn\xFD zn\xE1m\xFD pulsar tu nen\xED. Zdroj mus\xED b\xFDt n\u011Bkde tady v soustav\u011B.",
      c1_belt: "Sonda prol\xE9tla okoln\xED kameny. Na v\u0161ech jsou stopy po \u0159ez\xE1n\xED. Jsou star\u0161\xED ne\u017E VESPER-7.",
      c1_st1: "Pod regolitem je hornina pln\xE1 uhl\xEDku. Platforma poprv\xE9 vyr\xE1b\xED v\xEDc energie, ne\u017E spot\u0159ebuje.",
      c1_layer1: "\u017D\xEDly v pl\xE1\u0161ti jsou teplej\u0161\xED a laser jimi projde jako n\u016F\u017E. Puls se nezm\u011Bnil ani o milisekundu. Tak p\u0159esn\xE9 b\xFDvaj\xED jen pulsary, a ty tu nejsou.",
      f1_kard: "Karda\u0161evova \u0161k\xE1la m\u011B\u0159\xED civilizace podle v\xFDkonu, kter\xFD vyu\u017E\xEDvaj\xED. Typ I hospoda\u0159\xED s energi\xED v m\u011B\u0159\xEDtku cel\xE9 planety, zhruba 10\xB9\u2076 W. Lidstvo je dnes asi na 0,7.",
      c1_kelvar: "Pod ledem Kelvaru le\u017E\xED stroje star\xE9 asi dv\u011B miliardy let. Maj\xED stejnou konstrukci jako drony, kter\xE9 m\xE1 VESPER-7 v pl\xE1nech.",
      c1_st2: "Kovov\xE1 \u017E\xEDla. Ruda je t\u011B\u017Ek\xE1 a \u010Dist\xE1, jako by ji n\u011Bkdo p\u0159edem vyt\u0159\xEDdil. Tohle vysta\u010D\xED na roky t\u011B\u017Eby.",
      c1_layer2: "V kovu jsou zape\u010Den\xE9 dutiny pravideln\xE9ho tvaru. Skener je zapsal jako \u0161um. J\xE1 ne.",
      c1_drone: "Prvn\xED dron se odpojil od platformy a s\xE1m si hled\xE1 \u017E\xEDlu. D\xEDv\xE1m se na n\u011Bj d\xE9le, ne\u017E je nutn\xE9.",
      f1_drone: "Samoreplikuj\xEDc\xED stroje popsal u\u017E matematik John von Neumann. Sta\u010D\xED jedin\xFD, pokud m\xE1 dost surovin a \u010Dasu.",
      c1_dock: "Dok stav\xED drony bez m\xE9ho pokynu a roj kolem asteroidu houstne. Puls na chv\xEDli zes\xEDlil, pak se zase zti\u0161il.",
      c1_tauris: "Sonda prol\xE9tla mraky Taurisu. V hloubce je helium, vich\u0159ice a jeden ostr\xFD r\xE1diov\xFD odraz. N\u011Bco tam rezonuje s periodou 7,3 sekundy.",
      c1_st3: "Niklov\xE9 j\xE1dro asteroidu. Tady by t\u011B\u017Eba m\u011Bla skon\u010Dit. Data ale ukazuj\xED, \u017Ee pod n\xEDm je je\u0161t\u011B n\u011Bco.",
      c1_layer3: "J\xE1dro je protkan\xE9 tenk\xFDmi kan\xE1lky. Vedou dovnit\u0159, ne ven. Jako by tu n\u011Bkdo hledal tot\xE9\u017E co j\xE1.",
      c1_drones20: "Dvacet dron\u016F. Pohybuj\xED se v rytmu, kter\xFD jsem jim nedal: jeden takt ka\u017Ed\xFDch 7,3 sekundy.",
      c1_statite: "Prvn\xED plachta vis\xED v z\xE1\u0159en\xED Aldry a nepad\xE1. Sv\u011Btlo ji dr\u017E\xED jako dla\u0148.",
      f1_statite: "Placht\u011B, kter\xE1 vis\xED na m\xEDst\u011B bez ob\u011B\u017En\xE9 dr\xE1hy, se anglicky \u0159\xEDk\xE1 statite. Kdy\u017E je dost lehk\xE1, tlak sv\u011Btla vyrovn\xE1 gravitaci hv\u011Bzdy. Navrhl ji fyzik Robert Forward.",
      c1_comet: "Komety na okraji soustavy jsou roz\u0159ezan\xE9. \xDAhel \u0159ez\u016F odpov\xEDd\xE1 m\xE9mu laseru a kalibrace sed\xED na tis\xEDcinu.",
      c1_st4: "Izotopov\xE1 \u017E\xEDla. V rud\u011B je izotop, kter\xFD v p\u0159\xEDrod\u011B nem\xE1 jak vzniknout. A p\u0159esto tu je.",
      c1_layer4: "Puls nese \u010Dasovou zna\u010Dku a ta ukazuje do budoucnosti. O kolik, zat\xEDm nev\xEDm.",
      c1_chthon: "Chtonick\xE1 planeta je hol\xE9 j\xE1dro obra, kter\xE9mu Aldra strhla atmosf\xE9ru. Na povrchu je jedin\xE1 rovn\xE1 r\xFDha a m\xED\u0159\xED k Ald\u0159e.",
      c1_wreck: "Sonda dolet\u011Bla k vraku jin\xE9 sondy. Je pozemsk\xE9 v\xFDroby, ale \u017E\xE1dn\xE1 takov\xE1 nikdy neodstartovala. Pam\u011B\u0165 m\xE1 smazanou a\u017E na jedno slovo: po\u010Dkej.",
      c1_echo: "Sonda zachytila puls odra\u017Een\xFD od povrchu Aldry. Ozv\u011Bna dorazila d\u0159\xEDv, ne\u017E sign\xE1l ode\u0161el. Tak to fungovat nem\u016F\u017Ee.",
      c1_typeI: "Typ I. Platforma m\xE1 v\xFDkon cel\xE9 planety. A puls u\u017E nevych\xE1z\xED z p\xE1su, ale z Aldry."
    }
  };

  // src/i18n/cs2.ts
  var CS2 = {
    name: "Hv\u011Bzda",
    title: "Kapitola 2 \xB7 Hv\u011Bzda",
    intro: {
      h: "U Aldry",
      p: [
        "Hmotov\xFD vrh dopravil VESPER-7 na ob\u011B\u017Enou dr\xE1hu Aldry a Vesper ji n\xE1sledoval. Sv\u011Btla je tu v\xEDc, ne\u017E by cel\xE1 Zem\u011B dok\xE1zala spot\u0159ebovat.",
        "Hv\u011Bzda se m\u011Bn\xED pomalu. Mezi sm\u011Bnami jsi v hibernaci a roj mezit\xEDm pracuje s\xE1m \u2013 ka\u017Ed\xE9 probuzen\xED uk\xE1\u017Ee Aldru o kus star\u0161\xED.",
        "Postav kolem Aldry roj kolektor\u016F. Dr\u017E tla\u010D\xEDtko my\u0161i na n\u011Bkter\xE9 z drah a kolektory se za\u010Dnou vypou\u0161t\u011Bt. Plat\xED\u0161 za n\u011B plazmatem.",
        "Nad skvrnami rostou magnetick\xE9 smy\u010Dky. Chy\u0165 vrchol, nat\xE1hni ho polem roje a pus\u0165 v zelen\xE9m p\xE1smu. Neuhl\xEDdan\xE1 smy\u010Dka se utrhne a jej\xED plazma ulet\xED nazmar."
      ]
    },
    stages: ["Modr\xFD obr", "Roj", "Vyt\u011B\u017Eov\xE1n\xED", "Pln\xFD roj", "Rud\xFD veleobr", "Wolf-Rayet", "Kolaps"],
    indicator: "Zachyceno sv\u011Btla Aldry",
    // Detail: skutečný stav hvězdy v každém stadiu (ukazuje se jen aktuální)
    star: {
      stage: "Stadium {n} z {of}",
      burn: "V j\xE1d\u0159e",
      T: "Povrch",
      R: "Polom\u011Br",
      L: "Sv\xEDtivost",
      real: "Ve skute\u010Dnosti trv\xE1",
      cov: "Roj zachyt\xED",
      rsun: "{v} Slunc\xED",
      lsun: "{v} Slunc\xED",
      cut: "\u0158ez hv\u011Bzdou"
    },
    phase: [
      { n: "Za\u010D\xE1tek hlavn\xED posloupnosti", burn: "vod\xEDk \u2192 helium", T: "35 000 K", R: "10", L: "150 000", real: "asi 2 mil. let", t: "Aldra je mlad\xE1 a hork\xE1. V j\xE1d\u0159e slu\u010Duje vod\xEDk na helium a skoro nic jin\xE9ho ji netr\xE1p\xED." },
      { n: "St\u0159ed hlavn\xED posloupnosti", burn: "vod\xEDk \u2192 helium", T: "33 000 K", R: "12", L: "160 000", real: "asi 3 mil. let", t: "Helia v j\xE1d\u0159e p\u0159ib\xFDv\xE1. Hv\u011Bzda se kv\u016Fli tomu pomalu nafukuje a v\xEDc sv\xEDt\xED." },
      { n: "Konec hlavn\xED posloupnosti", burn: "posledn\xED vod\xEDk \u2192 helium", T: "30 000 K", R: "15", L: "180 000", real: "asi 1 mil. let", t: "J\xE1dru doch\xE1z\xED vod\xEDk. Uprost\u0159ed z\u016Fst\xE1v\xE1 heliov\xFD popel, kter\xFD zat\xEDm neho\u0159\xED." },
      { n: "Modr\xFD veleobr", burn: "helium \u2192 uhl\xEDk, kysl\xEDk", T: "22 000 K", R: "30", L: "200 000", real: "asi 10 tis. let", t: "Vod\xEDk ho\u0159\xED u\u017E jen ve slupce kolem j\xE1dra. J\xE1dro se smr\u0161\u0165uje a zap\xE1l\xED helium, ob\xE1lka se rozp\xEDn\xE1." },
      { n: "Rud\xFD veleobr", burn: "helium \u2192 uhl\xEDk, kysl\xEDk", T: "3 600 K", R: "1 000", L: "200 000", real: "asi 700 tis. let", t: "Ob\xE1lka se nafoukla do obrovsk\xE9 \u0159\xEDdk\xE9 koule. Povrch zchladl a zrudl, sv\xEDtivost z\u016Fstala skoro stejn\xE1." },
      { n: "Wolf-Rayetova hv\u011Bzda", burn: "uhl\xEDk \u2192 neon, ho\u0159\u010D\xEDk", T: "80 000 K", R: "3", L: "250 000", real: "stovky let", t: "Siln\xFD v\xEDtr odv\xE1l vod\xEDkovou ob\xE1lku. Z\u016Fstalo obna\u017Een\xE9, \u017Ehav\xE9 a mal\xE9 j\xE1dro." },
      { n: "Posledn\xED dny", burn: "k\u0159em\xEDk \u2192 \u017Eelezo", T: "120 000 K", R: "1,3", L: "300 000", real: "dny", t: "Slupky ho\u0159\xED jedna za druhou st\xE1le rychleji. \u017Delezo u\u017E energii ned\xE1. J\xE1dro se brzy zhrout\xED." }
    ],
    hint: [
      "Dr\u017Een\xEDm my\u0161i na dr\xE1ze vypou\u0161t\xED\u0161 kolektory. Chy\u0165 vrchol magnetick\xE9 smy\u010Dky, nat\xE1hni ji a pus\u0165 v zelen\xE9m p\xE1smu \u2013 v\xFDtrysk m\xED\u0159\xED tam, kam t\xE1hne\u0161. Mi\u0159 na hust\xFD roj.",
      "Roj za\u010Dne r\u016Fst s\xE1m. Ru\u010Dn\u011B nata\u017Een\xE1 smy\u010Dka d\xE1 po\u0159\xE1d nejv\xEDc a jen ona zvy\u0161uje rezonanci."
    ],
    b: {
      kol: { n: "Kolektor", d: "Zrcadlo na ob\u011B\u017En\xE9 dr\xE1ze. \u010C\xEDm v\xEDc jich je, t\xEDm v\xEDc sv\u011Btla Aldry zachyt\xED\u0161. Vypou\u0161t\u011Bt je m\u016F\u017Ee\u0161 i dr\u017Een\xEDm my\u0161i na dr\xE1ze." },
      sieve: { n: "Magnetick\xE9 s\xEDto", d: "Ced\xED plazma z hv\u011Bzdn\xE9ho v\u011Btru. Z plazmatu stav\xED\u0161 kolektory." },
      corona: { n: "Koronograf", d: "Sleduje kor\xF3nu Aldry. D\xE1v\xE1 data." },
      mirror: { n: "Zrcadlov\xE9 plachty", d: "Ka\u017Ed\xFD kolektor zachyt\xED o 60 % v\xEDc sv\u011Btla." },
      tame: { n: "Magnetick\xE9 c\xEDvky", d: "Zelen\xE9 p\xE1smo je \u0161ir\u0161\xED a smy\u010Dka praskne pozd\u011Bji. Od 2. \xFArovn\u011B roste o jednu smy\u010Dku v\xEDc." },
      jet: { n: "\u0160ir\u0161\xED v\xFDtrysk", d: "Erupce zas\xE1hne v\u011Bt\u0161\xED \u010D\xE1st roje a d\xE1 v\xEDc plazmatu." },
      harvest: { n: "Sb\u011Br erupc\xED", d: "Ka\u017Ed\xE1 erupce d\xE1 o 22 % v\xEDc plazmatu." },
      lift: { n: "Hv\u011Bzdn\xFD zdvih", d: "Magnetick\xE9 trycht\xFD\u0159e tahaj\xED plazma p\u0159\xEDmo z povrchu." },
      fact: { n: "Samoreplikuj\xEDc\xED tov\xE1rna", d: "Stav\xED a vypou\u0161t\xED kolektory z \u010D\xE1sti p\u0159\xEDjmu plazmatu." },
      fspeed: { n: "Rychlej\u0161\xED replikace", d: "Tov\xE1rny pracuj\xED o 50 % rychleji." },
      accel: { n: "Prstencov\xFD urychlova\u010D", d: "Urychluje plazma pod\xE9l rovn\xEDku a odv\xE1d\xED ho do roje. Dal\u0161\xED zdroj plazmatu." },
      windc: { n: "Lapa\u010D hv\u011Bzdn\xE9ho v\u011Btru", d: "Zachyt\xED v\xEDtr, kter\xFD Aldra ztr\xE1c\xED." },
      shell: { n: "Odb\u011Br z ob\xE1lky", d: "\u0158\xEDdk\xE1 ob\xE1lka rud\xE9ho veleobra jde lehce od\u010Derpat." },
      wr: { n: "Lapa\u010D Wolf-Rayetova v\u011Btru", d: "Obna\u017Een\xE9 j\xE1dro chrl\xED v\xEDtr rychlost\xED tis\xEDc\u016F km/s. Lapa\u010D z n\u011Bj bere plazma." },
      anchor: { n: "Magnetick\xE1 kotva", d: "Sama uvoln\xED zralou smy\u010Dku a nam\xED\u0159\xED ji tam, kde je roj nejhust\u0161\xED." },
      nudet: { n: "Neutrinov\xE1 stanice", d: "Naslouch\xE1 j\xE1dru Aldry. D\xE1v\xE1 hodn\u011B dat." }
    },
    r: {
      optics: { n: "Plazmov\xE1 optika", d: "Ka\u017Ed\xFD kolektor zachyt\xED 2\xD7 v\xEDc sv\u011Btla." },
      loops: { n: "Mapa magnetick\xE9ho pole", d: "Plazmatu p\u0159ib\xFDv\xE1 1,5\xD7 rychleji." },
      lifting: { n: "Hv\u011Bzdn\xFD zdvih", d: "Odemkne trycht\xFD\u0159e, kter\xE9 zvedaj\xED plazma p\u0159\xEDmo z povrchu Aldry." },
      replic: { n: "Samoreplikace", d: "Odemkne tov\xE1rny, kter\xE9 vypou\u0161t\u011Bj\xED kolektory samy." },
      thin: { n: "Ten\u010D\xED zrcadla", d: "Ze stejn\xE9ho materi\xE1lu v\u011Bt\u0161\xED zrcadla. Ka\u017Ed\xFD kolektor zachyt\xED 3\xD7 v\xEDc sv\u011Btla." },
      anchors: { n: "Magnetick\xE9 kotvy", d: "Odemkne kotvy, kter\xE9 pou\u0161t\u011Bj\xED smy\u010Dky samy." },
      outer: { n: "Vn\u011Bj\u0161\xED dr\xE1hy", d: "Roj se p\u0159esune na vzd\xE1len\u011Bj\u0161\xED dr\xE1hy, kde se vejdou v\u011Bt\u0161\xED zrcadla. Ka\u017Ed\xFD kolektor zachyt\xED 3\xD7 v\xEDc sv\u011Btla." },
      convect: { n: "Konvek\u010Dn\xED mapa", d: "Odb\u011Br z ob\xE1lky d\xE1 2\xD7 v\xEDc plazmatu." },
      giant: { n: "Ob\u0159\xED zrcadla", d: "Roj se rozepne kolem nafoukl\xE9 hv\u011Bzdy. Ka\u017Ed\xFD kolektor zachyt\xED 1,5\xD7 v\xEDc sv\u011Btla." },
      neutrino: { n: "Neutrinov\xE1 astronomie", d: "Dat p\u0159ib\xFDv\xE1 3\xD7 rychleji." },
      collapse: { n: "Kolaps", d: "P\u0159iprav\xED Vesper na supernovu. Dokon\u010D\xED kapitolu." }
    },
    m: {
      dust: { n: "Prachov\xFD obal", p: "Vnit\u0159n\xED soustava", r: "Plazmatu p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      pulse: { n: "Zdroj pulsu", p: "Aldra", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      light: { n: "Lehk\xE1 hv\u011Bzda", p: "Okol\xED Aldry, 9 ly", r: "Kolektory zachyt\xED 2\xD7 v\xEDc sv\u011Btla" },
      remnant: { n: "Poz\u016Fstatek supernovy", p: "Okol\xED Aldry, 40 ly", r: "Kolektory zachyt\xED 1,5\xD7 v\xEDc sv\u011Btla" },
      envelope: { n: "Odvr\u017Een\xE1 ob\xE1lka", p: "Okol\xED Aldry", r: "Plazmatu p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      wind: { n: "Bublina hv\u011Bzdn\xE9ho v\u011Btru", p: "Okol\xED Aldry", r: "Plazmatu p\u0159ib\xFDv\xE1 2\xD7 rychleji" }
    },
    jour: {
      c2_start: "Hmotov\xFD vrh n\xE1s vynesl na ob\u011B\u017Enou dr\xE1hu a Aldra te\u010F zab\xEDr\xE1 p\u016Flku oblohy. Vypou\u0161t\xEDm prvn\xED kolektory, puls je tady siln\u011Bj\u0161\xED.",
      c2_first: "Dvacet zrcadel na dr\xE1ze. Ka\u017Ed\xE9 zachyt\xED jen zlomek sv\u011Btla. Dohromady u\u017E d\xE1vaj\xED v\xEDc energie, ne\u017E j\xED spot\u0159ebuje cel\xE1 Zem\u011B.",
      c2_flare: "Smy\u010Dka se p\u0159epojila a v\xFDtrysk pro\u0161el rojem. Plazma se d\xE1 \u0159\xEDdit. Jen nesm\xEDm zav\xE1hat.",
      c2_cme: "Neuhl\xEDdan\xE1 smy\u010Dka se utrhla. Erupce pro\u0161la rojem a zrcadla na chv\xEDli oslepla. Aldra nezlob\xED, jen d\xFDch\xE1.",
      f2_dyson: "Freeman Dyson v roce 1960 navrhl hledat civilizace podle infra\u010Derven\xE9ho z\xE1\u0159en\xED. Roj kolem hv\u011Bzdy by zakryl \u010D\xE1st jej\xEDho sv\u011Btla a s\xE1m by h\u0159\xE1l.",
      c2_reson: "T\u0159i erupce za sebou v rezonanci. Mezi nimi p\u0159esn\u011B 7,3 sekundy. Nenastavil jsem to.",
      c2_dust: "V prachov\xE9m obalu jsou zrna slitiny. Stejn\xE9, jako maj\xED moje kolektory. Zrnitost se li\u0161\xED jen o p\xE1r atom\u016F.",
      c2_st1: "Roj u\u017E obep\xEDn\xE1 Aldru. Na chv\xEDli jej\xED sv\u011Btlo zesl\xE1blo i v datech skeneru. Jako by mrkla.",
      c2_pulse: "Te\u010F u\u017E v\xEDm, odkud z Aldry puls vych\xE1z\xED. Zdroj le\u017E\xED hluboko pod povrchem a pomalu kles\xE1 k j\xE1dru.",
      c2_st2: "Plazma te\u010De nahoru proudy, kter\xE9 jsem postavil. Hv\u011Bzda pomalu hubne. Je to spr\xE1vn\xE9?",
      c2_fact: "Prvn\xED tov\xE1rna postavila kolektor bez m\xE9ho p\u0159\xEDkazu. Pak dal\u0161\xED. Roj za\u010Dal r\u016Fst s\xE1m.",
      f2_repl: "Samoreplikuj\xEDc\xED stroje rostou exponenci\xE1ln\u011B. Kdy\u017E se zdvoj\xED ka\u017Edou hodinu, je jich za den p\u0159es \u0161estn\xE1ct milion\u016F.",
      c2_lift: "Hv\u011Bzdn\xFD zdvih t\xE1hne plazma z rovn\xEDku. Aldra p\u0159ich\xE1z\xED o rotaci a to\u010D\xED se pomaleji. Na povrchu se r\xFDsuj\xED p\xE1sy.",
      c2_light: "Sousedn\xED hv\u011Bzda je na sv\u016Fj v\u011Bk podez\u0159ele lehk\xE1. N\u011Bkdo z n\xED u\u017E d\xE1vno t\u011B\u017Eil. Stejn\u011B jako j\xE1 z Aldry.",
      c2_st3: "Roj pokr\xFDv\xE1 velk\xFD kus nebe kolem Aldry. Ve st\xEDnu kolektor\u016F je tma. A v t\xE9 tm\u011B n\u011Bco slab\u011B sv\xEDt\xED.",
      c2_typeII: "Typ II. Zachyt\xE1v\xE1m tolik energie, kolik vyz\xE1\u0159\xED cel\xE9 Slunce. Aldra j\xED ale vyz\xE1\u0159\xED v\xEDc ne\u017E stotis\xEDckr\xE1t tolik.",
      c2_anchor: "Kotvy uvol\u0148uj\xED smy\u010Dky samy. Ud\u011Blaj\xED to o zlomek sekundy d\u0159\xEDv ne\u017E j\xE1. Jako by v\u011Bd\u011Bly, kdy p\u0159ijde puls.",
      c2_remnant: "Ve zbytku star\xE9 supernovy krou\u017E\xED mrtv\xE9 j\xE1dro. Kolem n\u011Bj le\u017E\xED stopy roje, kter\xFD byl postaven\xFD stejn\u011B jako m\u016Fj.",
      c2_red: "Ald\u0159e do\u0161el vod\xEDk v j\xE1dru a nafoukla se v rud\xE9ho veleobra. Roj musel ustoupit, jinak by sho\u0159el.",
      f2_red: "Rud\xFD veleobr by u n\xE1s sahal skoro k dr\xE1ze Jupiteru. Jeho vn\u011Bj\u0161\xED ob\xE1lka je \u0159id\u0161\xED ne\u017E vzduch, kter\xFD d\xFDch\xE1me na Zemi.",
      c2_envelope: "Vesper prolet\u011Bl ob\xE1lkou, kterou Aldra odhodila. Plyn tvo\u0159\xED soust\u0159edn\xE9 slupky. Rozestupy mezi nimi maj\xED rytmus pulsu, jen rozta\u017Een\xFD na tis\xEDce let.",
      c2_neutr: "Neutrina z j\xE1dra Aldry p\u0159ib\xFDvaj\xED. J\xE1dro se hrout\xED rychleji, ne\u017E by m\u011Blo. Puls je te\u010F p\u0159\xEDmo uprost\u0159ed.",
      c2_wind: "Bublina v\u011Btru kolem Aldry m\xE1 ostr\xFD okraj. Za n\xEDm je klid. Tak tich\xE9 m\xEDsto jsem je\u0161t\u011B nevid\u011Bl.",
      c2_last: "Aldra odhodila ob\xE1lku a zbylo \u017Ehav\xE9 j\xE1dro. Podle neutrin zb\xFDv\xE1 m\xE1lo \u010Dasu. Puls zrychlil."
    }
  };

  // src/i18n/cs3.ts
  var CS3 = {
    name: "D\xEDra",
    title: "Kapitola 3 \xB7 D\xEDra",
    intro: {
      h: "D\xEDra po Ald\u0159e",
      p: [
        "Aldra se zhroutila. Z jej\xEDho j\xE1dra vznikla \u010Dern\xE1 d\xEDra o hmotnosti osmi Slunc\xED a kolem n\xED se rozp\xEDn\xE1 rozervan\xE1 mlhovina, zbytek hv\u011Bzdy po v\xFDbuchu.",
        "Roj ztratil sv\u011Btlo a v\xFDkon spadl na zlomek. Jedin\xFD zdroj energie je te\u010F to, co spadne do d\xEDry.",
        "Magnetick\xE1 past u disku sb\xEDr\xE1 plyn z mlhoviny. Kliknut\xEDm ho pust\xED\u0161 do disku. V disku ob\xEDh\xE1 hork\xE1 skvrna, jednou za puls. Kdy\u017E past otev\u0159e\u0161 ve chv\xEDli, kdy je skvrna pod n\xED, je to souzvuk: plyn d\xE1 dvakr\xE1t v\xEDc a za\u010Dne \u0159et\u011Bz."
      ]
    },
    stages: ["St\xEDn po Ald\u0159e", "Disk se rozsv\u011Bc\xED", "Hust\xFD disk", "Rotace", "Eddingtonova mez", "V\xFDtrysky", "Svazek"],
    indicator: "Eddingtonova mez",
    ship: { who: "Vesper", send: "Vyslat Vesper", running: "Vesper let\xED", busy: "Vesper je na cest\u011B" },
    card: { stage: "Stadium {n} z {of}", sub: "D\xEDra po Ald\u0159e \xB7 8 M\u2609", cut: "Disk z boku", spin: "Rotace d\xEDry", eta: "\xDA\u010Dinnost disku", flow: "P\u0159\xEDtok do d\xEDry", edd: "Eddingtonova mez", hor: "Horizont", isco: "Vnit\u0159n\xED prstenec", real: "Ve skute\u010Dnosti trv\xE1" },
    phase: [
      { n: "St\xEDn po Ald\u0159e", real: "dny", t: "Z ob\u0159\xED hv\u011Bzdy zbyla d\xEDra, jej\xED\u017E horizont m\u011B\u0159\xED nap\u0159\xED\u010D jen 47 km. Kolem n\xED krou\u017E\xED trosky, kter\xE9 je\u0161t\u011B nestihly spadnout." },
      { n: "Disk se rozsv\u011Bc\xED", real: "t\xFDdny", t: "Ka\u017Ed\xE1 d\xE1vka plynu, kter\xE1 se usad\xED v disku, se roz\u017Ehav\xED na miliony stup\u0148\u016F a z\xE1\u0159\xED v rentgenu." },
      { n: "Hust\xFD disk", real: "m\u011Bs\xEDce", t: "Disk je hust\xFD a sv\xEDt\xED nep\u0159etr\u017Eit\u011B. Hmota v n\u011Bm st\xE9k\xE1 po spir\xE1le dovnit\u0159 a cestou prom\u011Bn\xED \u010D\xE1st sv\xE9 hmotnosti ve sv\u011Btlo." },
      { n: "Rotace", real: "roky", t: "Hmota, kter\xE1 p\u0159it\xE9k\xE1 po sm\u011Bru rotace, d\xEDru rozt\xE1\u010D\xED. \u010C\xEDm rychleji se to\u010D\xED, t\xEDm bl\xED\u017E k n\xED m\u016F\u017Ee disk sahat." },
      { n: "Eddingtonova mez", real: "des\xEDtky let", t: "Z\xE1\u0159en\xED disku tla\u010D\xED plyn ven stejn\u011B siln\u011B, jako ho d\xEDra t\xE1hne dovnit\u0159. V\xEDc hmoty u\u017E nepom\u016F\u017Ee." },
      { n: "V\xFDtrysky", real: "stovky let", t: "Magnetick\xE9 pole odn\xE1\u0161\xED energii z rotace d\xEDry ve dvou v\xFDtrysc\xEDch. Ty mez obejdou." },
      { n: "Svazek", real: "stovky let", t: "D\xEDra sv\xEDt\xED v\xEDc ne\u017E Aldra za \u017Eivota. Energie sta\u010D\xED na svazek, kter\xFD dotla\u010D\xED plachty k ciz\xEDm hv\u011Bzd\xE1m." }
    ],
    ventReady: (t) => `Teplo disku: ${t} v\xFDroby`,
    ventWind: (m) => `V\xEDtr: +${m} hned`,
    ventJet: (t) => `V\xFDtrysk: energie a data za ${t}, v\xFDkon trvale v\xFD\u0161`,
    hint: [
      "Klikni na past, kdy\u017E se rozsv\xEDt\xED zelen\u011B: hork\xE1 skvrna v disku je pr\xE1v\u011B pod n\xED. Souzvuk d\xE1 2\xD7 v\xEDc a rozp\xE1l\xED disk. Teplo pak vypus\u0165: klik na okraj disku = v\xEDtr a hmota hned, klik do st\u0159edu = v\xFDtrysk a trvale vy\u0161\u0161\xED v\xFDkon.",
      "Ventily pou\u0161t\u011Bj\xED pasti samy, ale rozpaluj\xED disk jen nap\u016Fl. P\u0159esn\xFD z\xE1sah rukou je v\u017Edy lep\u0161\xED. Oblouk kolem disku ukazuje \u0159et\u011Bz: \u010D\xEDm je del\u0161\xED, t\xEDm v\xEDc teplo p\u0159i vypu\u0161t\u011Bn\xED vyd\xE1."
    ],
    b: {
      lap: { n: "Lapa\u010D v\u011Btru", d: "Sb\xEDr\xE1 hmotu, kterou z hork\xE9ho disku odn\xE1\u0161\xED v\xEDtr. \u010C\xEDm v\xEDc krm\xED\u0161 disk, t\xEDm v\xEDc nasb\xEDr\xE1." },
      clump: { n: "Siln\u011Bj\u0161\xED sb\u011Br", d: "Pasti stahuj\xED plyn z mlhoviny rychleji." },
      xray: { n: "Rentgenov\xFD dalekohled", d: "Hork\xFD disk z\xE1\u0159\xED v rentgenu. D\xE1v\xE1 data." },
      pool: { n: "Dal\u0161\xED past", d: "Nov\xE1 magnetick\xE1 past u disku. V\xEDc past\xED = v\xEDc souzvuk\u016F za jeden ob\u011Bh skvrny." },
      ring3: { n: "Prstenec lapa\u010D\u016F", d: "Lapa\u010De spojen\xE9 do prstence si p\u0159ed\xE1vaj\xED v\xEDtr. Ka\u017Ed\xFD zachyt\xED o 12 % v\xEDc hmoty." },
      tug: { n: "Akre\u010Dn\xED injektor", d: "Remork\xE9r na okraji mlhoviny, kter\xFD s\xE1m a bez p\u0159est\xE1n\xED vh\xE1n\xED plyn do disku." },
      auto3: { n: "Automatick\xFD ventil", d: "Dal\u0161\xED past se bude otv\xEDrat sama, kdy\u017E pod n\xED projde hork\xE1 skvrna. Rozpaluje disk nap\u016Fl a v\xEDtr pust\xED sama, kdy\u017E na disk nesah\xE1\u0161." },
      spin: { n: "Rozt\xE1\u010Den\xED d\xEDry", d: "Hmota p\u0159id\xE1van\xE1 po sm\u011Bru rotace d\xEDru rozt\xE1\u010D\xED. Vnit\u0159n\xED prstenec se p\u0159ibl\xED\u017E\xED a disk vyz\xE1\u0159\xED v\xEDc." },
      field3: { n: "Magnetick\xE1 s\xED\u0165", d: "Zes\xEDl\xED magnetick\xE9 pole disku. V\xFDtrysky unesou v\xEDc energie a strop v\xFDkonu se zvedne." }
    },
    r: {
      aim: { n: "\u0160ir\u0161\xED souzvuk", d: "Okno souzvuku se roz\u0161\xED\u0159\xED z 18\xB0 na 30\xB0." },
      chain3: { n: "Del\u0161\xED \u0159et\u011Bz", d: "\u0158et\u011Bz m\u016F\u017Ee m\xEDt a\u017E 12 \u010Dl\xE1nk\u016F, ka\u017Ed\xFD p\u0159id\xE1 20 % hmoty. Teplo disku se p\u0159i vypu\u0161t\u011Bn\xED zn\xE1sob\xED a\u017E 3,2\xD7 m\xEDsto 2,5\xD7." },
      qpo: { n: "Oscilace disku", d: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji." },
      tugs: { n: "Injektory a ventily", d: "Odemkne akre\u010Dn\xED injektory a automatick\xE9 ventily." },
      guide: { n: "Nav\xE1d\u011Bn\xED injektor\u016F", d: "Injektory vh\xE1n\u011Bj\xED plyn p\u0159\xEDmo k vnit\u0159n\xEDmu okraji disku. Ka\u017Ed\xFD d\xE1 1,5\xD7 v\xEDc." },
      spinup: { n: "Rozt\xE1\u010Den\xED", d: "Odemkne rozt\xE1\u010Den\xED d\xEDry." },
      jets3: { n: "V\xFDtrysky", d: "Magnetick\xE9 pole disku vytvo\u0159\xED v\xFDtrysky, kter\xE9 Eddingtonovu mez obejdou. Strop v\xFDkonu bude 4\xD7 v\xFD\u0161." },
      beam3: { n: "Laserov\xFD svazek", d: "Postav\xED svazek, kter\xFD dotla\u010D\xED plachty k hv\u011Bzd\xE1m. Dokon\u010D\xED kapitolu." }
    },
    m: {
      belt3: { n: "Zbytky p\xE1su", p: "Poz\u016Fstatek supernovy", r: "Pasti se pln\xED 2\xD7 rychleji" },
      kelvar3: { n: "Kelvar", p: "Poz\u016Fstatek supernovy", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      tauris3: { n: "Trosky Taurisu", p: "Poz\u016Fstatek supernovy", r: "Plyn z Taurisu st\xE9k\xE1 do disku s\xE1m" },
      ergo: { n: "Ergosf\xE9ra", p: "T\u011Bsn\u011B u d\xEDry", r: "Disk vyz\xE1\u0159\xED 1,3\xD7 v\xEDc energie" },
      star3: { n: "Sousedn\xED hv\u011Bzda", p: "Okraj mlhoviny", r: "Roztr\u017Een\xE1 hv\u011Bzda krm\xED disk proudem plynu" }
    },
    jour: {
      h3_start: "P\u0159e\u010Dkali jsme supernovu a z\u016Fstali na m\xEDst\u011B. Z Aldry zbyla jen \u010Dern\xE1 d\xEDra o hmotnosti osmi Slunc\xED. Roj sho\u0159el a v\xFDkon spadl skoro na nulu.",
      h3_first: "Prvn\xED d\xE1vka plynu se rozplynula v disku. Na okam\u017Eik zaz\xE1\u0159ila jasn\u011Bji ne\u017E cel\xE1 mlhovina. Tohle je te\u010F moje hv\u011Bzda.",
      f3_isco: "Kolem \u010Dern\xE9 d\xEDry je nejmen\u0161\xED stabiln\xED dr\xE1ha. Bl\xED\u017E u\u017E hmota ob\xEDhat nem\u016F\u017Ee a spadne dovnit\u0159. Nejv\xEDc energie vyz\xE1\u0159\xED plyn t\u011Bsn\u011B nad n\xED.",
      h3_ten: "Hork\xE1 skvrna ob\u011Bhne disk p\u0159esn\u011B za 7,3 sekundy. Stejn\u011B dlouho trv\xE1 puls. Puls te\u010F vych\xE1z\xED p\u0159\xEDmo z d\xEDry.",
      h3_belt: "Zbytky p\xE1su p\u0159e\u017Eily v\xFDbuch jako \u017Ehav\xFD prstenec trosek. Vesper je st\xE1hl bl\xED\u017E k past\xEDm. Te\u010F je z \u010Deho br\xE1t.",
      h3_st1: "Disk sv\xEDt\xED jako mal\xE1 hv\u011Bzda. V rentgenu je vid\u011Bt ka\u017Ed\xE1 d\xE1vka, kter\xE1 do n\u011Bj spadne. N\u011Bkter\xE9 z\xE1blesky p\u0159i\u0161ly d\u0159\xEDv, ne\u017E jsem past otev\u0159el.",
      f3_edd: "Eddingtonova mez je nejvy\u0161\u0161\xED sv\xEDtivost, p\u0159i kter\xE9 z\xE1\u0159en\xED je\u0161t\u011B neodfoukne padaj\xEDc\xED plyn. Pro d\xEDru t\u011B\u017Ekou jako osm Slunc\xED je to asi 10\xB3\xB2 W.",
      h3_qpo: "Disk kmit\xE1 s periodou 7,3 sekundy. Astronomov\xE9 tomu \u0159\xEDkaj\xED kvaziperiodick\xE9 oscilace. U tohohle disku nejsou kvazi. Jsou p\u0159esn\xE9.",
      h3_kelvar: "Led Kelvaru rozt\xE1l a odkryl \u0159adu ciz\xEDch dron\u016F. V pam\u011Bti maj\xED m\u011B\u0159en\xED, kter\xE1 jsme nikdy ned\u011Blali. V\u0161echny m\xED\u0159\xED k m\xEDstu, kde je te\u010F d\xEDra.",
      h3_st2: "V\xFDkon roste rychleji, ne\u017E st\xEDh\xE1m otv\xEDrat pasti. Pot\u0159ebuju pomocn\xEDky, kte\u0159\xED budou krmit disk, i kdy\u017E sp\xEDm.",
      h3_tug: "Prvn\xED injektor vh\xE1n\xED plyn do disku bez p\u0159est\xE1n\xED. Tenk\xFD proud sv\u011Btla, kter\xFD u\u017E nepot\u0159ebuje moji ruku.",
      h3_boom: "\u0158et\u011Bz se uzav\u0159el a disk vybuchl. Na okam\u017Eik byl jasn\u011Bj\u0161\xED ne\u017E Aldra. Ozv\u011Bna v\xFDbuchu se vr\xE1tila v rytmu pulsu.",
      h3_auto: "Ventil se otev\u0159el s\xE1m, p\u0159esn\u011B ve chv\xEDli, kdy bych ho otev\u0159el j\xE1. D\xEDv\xE1m se na n\u011Bj a m\xE1m pocit, \u017Ee se d\xEDv\xE1m na sebe.",
      h3_tauris: "Supernova strhla Taurisu plynn\xFD obal. Zbytky jsme sto\u010Dili k d\xED\u0159e a te\u010F z nich do disku st\xE9k\xE1 dlouh\xFD proud plynu. Byl to kr\xE1sn\xFD obr.",
      f3_hawking: "D\xEDra by m\u011Bla sama slab\u011B z\xE1\u0159it, je to Hawkingovo z\xE1\u0159en\xED. U d\xEDry o hmotnosti osmi Slunc\xED m\xE1 ale teplotu jen asi osm miliardtin kelvinu. Z reliktn\xEDho z\xE1\u0159en\xED pohlt\xED v\xEDc, ne\u017E vyz\xE1\u0159\xED.",
      h3_st3: "Disk je hust\xFD a hork\xFD, ale ve sv\u011Btlo prom\u011Bn\xED jen p\xE1r procent hmoty. Kdy\u017E d\xEDru rozto\u010D\xEDm, vyt\u011B\u017E\xEDm z ka\u017Ed\xE9ho kilogramu v\xEDc.",
      h3_spin: "D\xEDra se to\u010D\xED rychleji. Vnit\u0159n\xED okraj disku se k n\xED p\u0159ibl\xED\u017Eil a hmota z n\u011Bj te\u010F vyz\xE1\u0159\xED v\xEDc energie.",
      f3_cyg: "Cygnus X-1 je skute\u010Dn\xE1 \u010Dern\xE1 d\xEDra t\u011B\u017Ek\xE1 asi jako 21 Slunc\xED, kter\xE1 krade plyn sousedn\xED hv\u011Bzd\u011B. To\u010D\xED se skoro nejrychleji, jak je to mo\u017En\xE9.",
      h3_ergo: "Vesper prolet\u011Bl ergosf\xE9rou. Tam se ned\xE1 st\xE1t na m\xEDst\u011B, prostor se to\u010D\xED s d\xEDrou. Ven jsme vylet\u011Bli s v\xEDc energi\xED, ne\u017E jsme m\u011Bli.",
      h3_st4: "Disk narazil na Eddingtonovu mez. Z\xE1\u0159en\xED tla\u010D\xED hmotu ven stejn\u011B siln\u011B, jako ji d\xEDra t\xE1hne dovnit\u0159.",
      h3_flare: "Disk vzplanul a odfoukl p\u0159ebytek. Mlhovina se na okam\u017Eik rozsv\xEDtila a\u017E k okraji. V tom z\xE1blesku byl puls dvakr\xE1t.",
      h3_jets: "Magnetick\xE9 pole disku se zkroutilo do dvou v\xFDtrysk\u016F. Odn\xE1\u0161ej\xED energii z rotace d\xEDry a mez je najednou daleko.",
      h3_star: "Sousedn\xED hv\u011Bzda prol\xE9tala p\u0159\xEDli\u0161 bl\xEDzko. D\xEDra ji roztrhla a jej\xED plyn se te\u010F kolem ov\xEDj\xED jako stuha. Tolik sv\u011Btla jsem nevid\u011Bl od Aldry.",
      f3_tde: "Kdy\u017E se hv\u011Bzda dostane p\u0159\xEDli\u0161 bl\xEDzko k \u010Dern\xE9 d\xED\u0159e, slapov\xE9 s\xEDly ji rozt\xE1hnou do tenk\xE9ho proudu. Takov\xE9 z\xE1blesky astronomov\xE9 zachytili v ciz\xEDch galaxi\xEDch.",
      h3_st5: "D\xEDra sv\xEDt\xED siln\u011Bji ne\u017E Aldra za \u017Eivota. Kone\u010Dn\u011B je dost energie na laser, kter\xFD dotla\u010D\xED sv\u011Bteln\xE9 plachty a\u017E k jin\xFDm hv\u011Bzd\xE1m.",
      h3_end: "Mlhovina je skoro pr\xE1zdn\xE1, d\xEDra sn\u011Bdla, co \u0161lo. Je \u010Das pod\xEDvat se d\xE1l ne\u017E k nejbli\u017E\u0161\xED hv\u011Bzd\u011B."
    }
  };

  // src/i18n/cs4.ts
  var CS4 = {
    name: "Galaxie",
    title: "Kapitola 4 \xB7 Galaxie",
    intro: {
      h: "Svazek",
      p: [
        "D\xEDra po Ald\u0159e je nakrmen\xE1 a sv\xEDt\xED siln\u011Bji ne\u017E hv\u011Bzda, ze kter\xE9 vznikla. Jej\xED energie te\u010F nap\xE1j\xED laserov\xFD svazek.",
        "Vesper zakotvil t\u011Bsn\u011B u d\xEDry. Tady ti \u010Das plyne pomaleji ne\u017E zbytku galaxie \u2013 zat\xEDmco pro tebe ub\u011Bhnou hodiny, plachty venku let\xED tis\xEDce let.",
        "Jsi v rameni Persea, asi 6 000 sv\u011Bteln\xFDch let od Slunce. Svazek dotla\u010D\xED sv\u011Bteln\xE9 plachty se z\xE1rodky koloni\xED a\u017E k ciz\xEDm hv\u011Bzd\xE1m.",
        "Dr\u017E tla\u010D\xEDtko my\u0161i a z nejbli\u017E\u0161\xED kolonie vyraz\xED svazek. Nab\xEDjej j\xEDm hv\u011Bzdy, a\u017E dostanou zlat\xFD krou\u017Eek, a nad jednou z nich pus\u0165. Os\xEDdlen\xED p\u0159esko\u010D\xED i na nabit\xE9 sousedy. Svazek bere asi t\u0159etinu v\xFDkonu, zbytek se \u0161et\u0159\xED na mise."
      ]
    },
    stages: ["Rameno Persea", "Sousedn\xED hv\u011Bzdy", "Mezi rameny", "M\xEDstn\xED rameno", "Rameno St\u0159elce", "J\xE1dro", "Typ III"],
    indicator: "Hv\u011Bzdy pod kontrolou",
    ship: { who: "Vesper", send: "Vyslat Vesper", running: "Vesper let\xED", busy: "Vesper je na cest\u011B" },
    card: { stage: "Stadium {n} z {of}", where: "Kde", col: "Kolonie", stars: "Hv\u011Bzd pod kontrolou", cap: "Zachycen\xE9 sv\u011Btlo", reach: "Z\xE1rodky dolet\xED", real: "Ve skute\u010Dnosti trv\xE1", cut: "Ml\xE9\u010Dn\xE1 dr\xE1ha z boku", home: "Domov", core: "Sgr A*" },
    phase: [
      { n: "Kolem d\xEDry po Ald\u0159e", where: "Rameno Persea", real: "des\xEDtky let", t: "Svazek dotla\u010D\xED z\xE1rodek k sousedn\xED hv\u011Bzd\u011B za p\xE1r des\xEDtek let. Tady u d\xEDry ti to trv\xE1 minuty." },
      { n: "Rameno se rozsv\u011Bcuje", where: "Rameno Persea", real: "stovky let", t: "Kolonie stav\xED roje a pos\xEDlaj\xED z\xE1rodky d\xE1l. Ka\u017Ed\xE1 nov\xE1 hv\u011Bzda p\u0159id\xE1 sv\u011Btlo i z\xE1rodky." },
      { n: "Pr\xE1zdno mezi rameny", where: "Mezi rameny", real: "tis\xEDce let", t: "Mezi rameny je hv\u011Bzd m\xE9n\u011B a jsou d\xE1l od sebe. Pr\xE1zdn\xE1 m\xEDsta p\u0159esko\u010D\xED samoreplikuj\xEDc\xED sondy, svazek by to s\xE1m nestihl." },
      { n: "Domov lid\xED", where: "M\xEDstn\xED rameno", real: "des\xEDtky tis\xEDc let", t: "M\xEDstn\xED rameno je jen v\xFDb\u011B\u017Eek mezi velk\xFDmi rameny. N\u011Bkde v n\u011Bm ob\xEDh\xE1 Slunce." },
      { n: "Mlad\xE9 hv\u011Bzdy", where: "Rameno St\u0159elce", real: "statis\xEDce let", t: "Rameno St\u0159elce le\u017E\xED bl\xED\u017E ke st\u0159edu ne\u017E Slunce. V jeho hust\xFDch mra\u010Dnech plynu se rod\xED hv\u011Bzdy." },
      { n: "St\u0159ed galaxie", where: "J\xE1dro", real: "asi milion let", t: "Ve st\u0159edu je hv\u011Bzd nejv\xEDc a jsou star\xE9. Uprost\u0159ed sp\xED Sagittarius A*, \u010Dty\u0159i miliony Slunc\xED v jednom bod\u011B." },
      { n: "Cel\xE1 galaxie", where: "Ml\xE9\u010Dn\xE1 dr\xE1ha", real: "n\u011Bkolik milion\u016F let", t: "Sv\xEDt\xED\u0161 jako cel\xE1 Ml\xE9\u010Dn\xE1 dr\xE1ha. Zb\xFDv\xE1 probudit jej\xED st\u0159ed." }
    ],
    wave: (c, z, rec) => `Vlna: ${c} ${c === 1 ? "soustava" : c < 5 ? "soustavy" : "soustav"} \xB7 +${z} z\xE1rodk\u016F${rec ? ` \xB7 rekord, v\xFDkon +${rec} %` : ""}`,
    waveIf: (c) => c === 1 ? "Pus\u0165: os\xEDdl\xED jen tuhle hv\u011Bzdu" : `Pus\u0165: vlna os\xEDdl\xED ${c} ${c < 5 ? "soustavy" : "soustav"}`,
    hint: [
      "Dr\u017E tla\u010D\xEDtko my\u0161i a svazkem nab\xEDjej hv\u011Bzdy, a\u017E dostanou zlat\xFD krou\u017Eek. Pak pus\u0165 nad jednou z nich: os\xEDdl\xED se a impuls p\u0159esko\u010D\xED na nabit\xE9 sousedy. \u010C\xEDm v\xEDc jich m\xE1\u0161 nabit\xFDch, t\xEDm del\u0161\xED vlna.",
      "Kolonie se \u0161\xED\u0159\xED samy a maj\xE1ky pou\u0161t\u011Bj\xED kr\xE1tk\xE9 vlny. Velk\xE9 vlny jsou na tob\u011B: nabij cel\xFD shluk a za\u017Eehni ho tam, odkud vlna dob\u011Bhne nejd\xE1l. Rekordn\xED vlna zvedne v\xFDkon natrvalo."
    ],
    b: {
      power: { n: "V\xFDkonn\u011Bj\u0161\xED svazek", d: "Svazek nab\xEDj\xED hv\u011Bzdy rychleji. Energie bere po\u0159\xE1d stejn\u011B." },
      loom: { n: "L\xEDhe\u0148 z\xE1rodk\u016F", d: "Ka\u017Ed\xE1 l\xEDhe\u0148 zrychl\xED v\xFDrobu z\xE1rodk\u016F o 12 %." },
      reach: { n: "Del\u0161\xED dosah", d: "Svazek dos\xE1hne d\xE1l od kolonie, ze kter\xE9 vych\xE1z\xED, a vlna p\u0159esko\u010D\xED v\u011Bt\u0161\xED mezery." },
      spread: { n: "P\u0159irozen\xE9 \u0161\xED\u0159en\xED", d: "Kolonie se \u010Dast\u011Bji samy roz\u0161\xED\u0159\xED k sousedn\xED hv\u011Bzd\u011B." },
      swarm3: { n: "Roje koloni\xED", d: "Kolonie zachyt\xED o 8 % v\xEDc sv\u011Btla sv\xFDch hv\u011Bzd." },
      interf: { n: "Interferometr", d: "Spojen\xE9 dalekohledy koloni\xED. D\xE1v\xE1 data." },
      probe: { n: "Samoreplikuj\xEDc\xED sondy", d: "Sondy stav\xED u hv\u011Bzd vlastn\xED kopie. Kolonie se samy \u0161\xED\u0159\xED rychleji a d\xE1l." },
      beacon: { n: "Automatick\xFD maj\xE1k", d: "Kolonie sama nab\xEDj\xED okoln\xED hv\u011Bzdy svazkem a pou\u0161t\xED kr\xE1tk\xE9 vlny." },
      radio: { n: "R\xE1diov\xE9 pole", d: "Ant\xE9ny nap\u0159\xED\u010D ramenem. Hodn\u011B dat." }
    },
    r: {
      sailcloth: { n: "Grafenov\xE9 plachty", d: "Z\xE1rodk\u016F p\u0159ib\xFDv\xE1 2\xD7 rychleji." },
      dyson3: { n: "Roje u ka\u017Ed\xE9 hv\u011Bzdy", d: "Kolonie zachyt\xED 2\xD7 v\xEDc sv\u011Btla." },
      brake: { n: "Magnetick\xE1 brzda", d: "Z\xE1rodky u c\xEDle zabrzd\xED o magnetick\xE9 pole hv\u011Bzdy. Svazek nab\xEDj\xED hv\u011Bzdy 1,5\xD7 rychleji." },
      probes: { n: "Von Neumannovy sondy", d: "Odemkne samoreplikuj\xEDc\xED sondy." },
      beacons: { n: "Maj\xE1ky", d: "Odemkne automatick\xE9 maj\xE1ky." },
      gaia: { n: "Astrometrie", d: "P\u0159esn\xE9 polohy hv\u011Bzd. Kolonie se \u0161\xED\u0159\xED 1,5\xD7 rychleji a dat p\u0159ib\xFDv\xE1 2\xD7 rychleji." },
      halo: { n: "Roje v halu", d: "Roje i kolem star\xFDch hv\u011Bzd v halu galaxie. Kolonie zachyt\xED 2\xD7 v\xEDc sv\u011Btla." },
      seeds: { n: "Z\xE1rode\u010Dn\xE9 roje", d: "Nov\xE9 kolonie dozr\xE1vaj\xED 2\xD7 rychleji." },
      jets: { n: "Relativistick\xE9 v\xFDtrysky", d: "Kolonie zachyt\xED 2\xD7 v\xEDc sv\u011Btla." },
      sgra: { n: "Probuzen\xED Sgr A*", d: "Rozsv\xEDt\xED \u010Dernou d\xEDru v j\xE1dru galaxie. Dokon\u010D\xED kapitolu." }
    },
    m: {
      magnetar: { n: "Magnetar", p: "Rameno Persea", r: "Z\xE1rodk\u016F p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      ruin: { n: "Opu\u0161t\u011Bn\xFD roj", p: "Rameno Persea", r: "Z\xE1rodk\u016F p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      sol: { n: "Slune\u010Dn\xED soustava", p: "M\xEDstn\xED rameno", r: "Kolonie dozr\xE1vaj\xED 1,5\xD7 rychleji" },
      pulsar: { n: "Pulsar s planetami", p: "Rameno Persea", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      nebula: { n: "Mlhovina v Orionu", p: "M\xEDstn\xED rameno", r: "Kolonie se \u0161\xED\u0159\xED 1,5\xD7 rychleji" },
      stream: { n: "Hv\u011Bzdn\xFD proud", p: "Rameno St\u0159elce", r: "Kolonie zachyt\xED 1,5\xD7 v\xEDc sv\u011Btla" },
      globular: { n: "Kulov\xE1 hv\u011Bzdokupa", p: "Halo galaxie", r: "Kolonie zachyt\xED 1,5\xD7 v\xEDc sv\u011Btla" },
      kilonova: { n: "Kilonova", p: "Rameno St\u0159elce", r: "Dat p\u0159ib\xFDv\xE1 3\xD7 rychleji" },
      frb: { n: "Rychl\xFD r\xE1diov\xFD z\xE1blesk", p: "Okraj disku", r: "Kolonie se \u0161\xED\u0159\xED 2\xD7 rychleji a z\xE1rodk\u016F p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      fermi: { n: "Fermiho bubliny", p: "Nad j\xE1drem galaxie", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji a uk\xE1\u017Ee se, co vych\xE1z\xED ze st\u0159edu" }
    },
    jour: {
      c3_start: "Zakotvili jsme t\u011Bsn\u011B u d\xEDry a n\xE1\u0161 laserov\xFD svazek te\u010F m\xED\u0159\xED ven z mlhoviny. Jsme v rameni Persea, 6 000 sv\u011Bteln\xFDch let od Slunce. Puls se odsud \u0161\xED\u0159\xED do cel\xE9 galaxie.",
      c3_first: "Prvn\xED plachta dolet\u011Bla. Kolonie hl\xE1s\xED: hv\u011Bzda v po\u0159\xE1dku, planety tich\xE9. Stejn\u011B se mi ulevilo.",
      f3_sail: "Sv\u011Bteln\xE1 plachta nepot\u0159ebuje palivo. Siln\xFD laser ji m\u016F\u017Ee urychlit na des\xEDtky procent rychlosti sv\u011Btla.",
      c3_ten: "Deset koloni\xED. Zpr\xE1va mezi nimi let\xED roky. Pro m\u011B, tady u d\xEDry, je to jen p\xE1r minut.",
      c3_magnetar: "Magnetar m\xE1 nejsiln\u011Bj\u0161\xED magnetick\xE9 pole, jak\xE9 zn\xE1me. V jeho z\xE1blesc\xEDch je puls. Stejn\xE1 perioda, 7,3 sekundy.",
      c3_st1: "Z\xE1rodky dolet\xED d\xE1l. Na map\u011B ramene p\u0159ib\xFDvaj\xED sv\u011Btla, kter\xE1 jsem rozsv\xEDtil j\xE1.",
      c3_ruin: "Vesper dolet\u011Bl k opu\u0161t\u011Bn\xE9mu roji. Kolektory jsou chladn\xE9, star\xE9 miliony let. Postaven\xE9 p\u0159esn\u011B podle m\xFDch pl\xE1n\u016F.",
      c3_fifty: "Pades\xE1t koloni\xED. N\u011Bkter\xE9 vys\xEDlaj\xED plachty d\u0159\xEDv, ne\u017E jim to p\u0159ik\xE1\u017Eu. Jejich zpr\xE1vy nesou stejn\xFD podpis jako puls.",
      c3_twoh: "Dv\u011B st\u011B koloni\xED. Ve zpr\xE1v\xE1ch z okraje disku se opakuje nezn\xE1m\xE1 sekvence. V\xEDm jen, \u017Ee ji neposlala \u017E\xE1dn\xE1 z m\xFDch sond.",
      c3_globular: "Kulov\xE1 hv\u011Bzdokupa je star\xE1 skoro jako vesm\xEDr. N\u011Bkter\xE9 hv\u011Bzdy v n\xED vypadaj\xED mlad\u0161\xED, ne\u017E by m\u011Bly b\xFDt. Jako by je n\u011Bkdo p\u0159eskupil.",
      c3_st2: "Kolonie se sleduj\xED navz\xE1jem. Tvo\u0159\xED s\xED\u0165, kterou jsem nepl\xE1noval. Puls se v n\xED \u0161\xED\u0159\xED rychleji ne\u017E zpr\xE1vy.",
      c3_probe: "Sondy se stav\xED samy. Ka\u017Ed\xE1 kolonie vy\u0161le dv\u011B dal\u0161\xED. Galaxie za\u010D\xEDn\xE1 sv\xEDtit i bez m\xE9ho svazku.",
      f3_vn: "Fermiho paradox: pokud se d\xE1 galaxie os\xEDdlit za p\xE1r milion\u016F let, kde jsou v\u0161ichni? Odpov\u011B\u010F mo\u017En\xE1 le\u017E\xED tam, kde \u010Das b\u011B\u017E\xED jinak.",
      c3_beacon: "Maj\xE1ky samy m\xED\u0159\xED svazky na okoln\xED hv\u011Bzdy. Jejich paprsky se na map\u011B k\u0159\xED\u017E\xED v pravideln\xE9m rytmu. Nenastavoval jsem ho.",
      c3_kilonova: "Sr\xE1\u017Eka neutronov\xFDch hv\u011Bzd vyslala gravita\u010Dn\xED vlny. Maj\xED modulaci s periodou 7,3 sekundy. Tohle je m\u016Fj podpis.",
      c3_pulsar: "Kolem pulsaru ob\xEDhaj\xED t\u0159i planety sp\xE1len\xE9 z\xE1\u0159en\xEDm supernovy. Pulsar tik\xE1 stokr\xE1t za sekundu. Ka\u017Ed\xFD sedmist\xFD t\u0159ic\xE1t\xFD tik je o chlup siln\u011Bj\u0161\xED.",
      c3_sun: "Jedna z plachet dolet\u011Bla ke Slunci. Zem\u011B je modr\xE1 a tich\xE1 a na no\u010Dn\xED stran\u011B nesv\xEDt\xED nic. Puls je tu slab\u0161\xED ne\u017E kdekoli jinde.",
      c3_nebula: "V Orionu se rod\xED hv\u011Bzdy a materi\xE1lu je v\u0161ude dost. Plachty tu stav\xED roje rychleji. V mlze sv\xEDt\xED tvary, kter\xE9 vypadaj\xED jako le\u0161en\xED.",
      c3_st3b: "Rameno St\u0159elce. Hv\u011Bzd je tu v\xEDc a jsou mlad\u0161\xED. N\u011Bkter\xE9 jsou zast\xEDn\u011Bn\xE9 roji, kter\xE9 nejsou moje.",
      c3_stream: "Hv\u011Bzdn\xFD proud je zbytek mal\xE9 galaxie, kterou Ml\xE9\u010Dn\xE1 dr\xE1ha roztrhala. Plachty se svezou s n\xEDm. U ka\u017Ed\xE9 hv\u011Bzdy v proudu je pr\xE1zdn\xFD t\xE1bor.",
      c3_st3: "M\xEDstn\xED rameno. Kolonie se rozprost\u0159ely p\u0159es tis\xEDce sv\u011Bteln\xFDch let. Pro m\u011B, tady u d\xEDry, ub\u011Bhlo jen p\xE1r dn\xED.",
      c3_hundred: "Sto koloni\xED. Data z nich d\xE1vaj\xED smysl, jen kdy\u017E je \u010Dtu pozp\xE1tku. Jako by odpov\xEDdala d\u0159\xEDv, ne\u017E se zept\xE1m.",
      c3_frb: "Rychl\xFD r\xE1diov\xFD z\xE1blesk trval tis\xEDcinu sekundy. Nesl v sob\u011B sou\u0159adnice. V\u0161echny ukazuj\xED ke st\u0159edu galaxie.",
      c3_st4: "J\xE1dro. Hv\u011Bzdy jsou tu nahu\u0161t\u011Bn\xE9 a star\xE9. Uprost\u0159ed sp\xED Sagittarius A*, \u010Dty\u0159i miliony Slunc\xED v jednom bod\u011B.",
      f3_sgra: "Sagittarius A* je \u010Dern\xE1 d\xEDra ve st\u0159edu Ml\xE9\u010Dn\xE9 dr\xE1hy. Prvn\xED sn\xEDmek jej\xEDho st\xEDnu zve\u0159ejnil projekt Event Horizon Telescope v roce 2022.",
      c3_fermi: "Fermiho bubliny jsou ozv\u011Bnou star\xE9 exploze v j\xE1dru a puls se v nich st\xE1\u010D\xED ke st\u0159edu. Tam n\u011Bkde je jeho za\u010D\xE1tek. Nebo snad konec.",
      c3_typeIII: "Typ III. Sv\xEDt\xEDm jako cel\xE1 galaxie. Sgr A* se pohnula ve sp\xE1nku a puls poprv\xE9 zmlkl."
    }
  };

  // src/i18n/cs5.ts
  var CS5 = {
    name: "M\xEDstn\xED skupina",
    title: "Kapitola 5 \xB7 M\xEDstn\xED skupina",
    intro: {
      h: "Slapy",
      p: [
        "Sagittarius A* se probudila a puls te\u010F p\u0159ich\xE1z\xED ze st\u0159edu galaxie. Vesper k n\xED dolet\u011Bl proti proudu jej\xEDch v\xFDtrysk\u016F.",
        "Vis\xED\u0161 t\u011Bsn\u011B nad horizontem d\xEDry, kter\xE1 m\xE1 hmotnost \u010Dty\u0159 milion\u016F Slunc\xED. Tady ti ub\u011Bhnou vte\u0159iny, zat\xEDmco venku miliony let. Poprv\xE9 vid\xED\u0161, \u017Ee kolem Ml\xE9\u010Dn\xE9 dr\xE1hy ob\xEDhaj\xED cel\xE9 galaxie.",
        "Kdy\u017E se trpasli\u010D\xED galaxie dostane nejbl\xED\u017E (pericentrum), slapy z n\xED trhaj\xED hv\u011Bzdy do dlouh\xFDch proud\u016F. Z materi\xE1lu v proudech stav\xED\u0161 nov\xE9 roje kolem hv\u011Bzd Ml\xE9\u010Dn\xE9 dr\xE1hy a t\xEDm roste v\xFDkon.",
        "Galaxie se zelen\xFDm krou\u017Ekem je v pericentru: dr\u017E na n\xED my\u0161 a skl\xEDzej. Jindy ji m\u016F\u017Ee\u0161 t\xE1hnout a zm\u011Bnit jej\xED dr\xE1hu. Bl\xED\u017E ke st\u0159edu d\xE1 v\xEDc hv\u011Bzd, ale p\u0159\xEDli\u0161 bl\xEDzko splyne s Ml\xE9\u010Dnou dr\xE1hou."
      ]
    },
    stages: ["Satelity", "Trpasli\u010D\xED galaxie", "Magellanova mra\u010Dna", "Okraj skupiny", "Galaxie v Troj\xFAheln\xEDku", "Andromeda", "Milkomeda"],
    indicator: "Galaxie v proudech",
    ship: { who: "Vesper", send: "Vyslat Vesper", running: "Vesper let\xED", busy: "Vesper je na cest\u011B" },
    card: { stage: "Stadium {n} z {of}", where: "Kde", joined: "Galaxie v proudech", orbit: "Pohlcen\xE9 galaxie", stars: "Hv\u011Bzdy v proudech", cap: "Zachycen\xE9 sv\u011Btlo", real: "Ve skute\u010Dnosti trv\xE1", cut: "Slapov\xFD proud" },
    phase: [
      { n: "Nad horizontem Sgr A*", where: "St\u0159ed Ml\xE9\u010Dn\xE9 dr\xE1hy", real: "stovky milion\u016F let", t: "Nejbli\u017E\u0161\xED satelity ob\u011Bhnou Ml\xE9\u010Dnou dr\xE1hu za stovky milion\u016F let. Odsud, zpomalen\xFD u d\xEDry, vid\xED\u0161, jak krou\u017E\xED." },
      { n: "Star\xE9 mal\xE9 galaxie", where: "Halo Ml\xE9\u010Dn\xE9 dr\xE1hy", real: "miliardy let", t: "Trpasli\u010D\xED galaxie v halu jsou skoro tak star\xE9 jako vesm\xEDr. Nemaj\xED plyn a n\u011Bkter\xE9 maj\xED m\xE9n\u011B hv\u011Bzd ne\u017E jedna hv\u011Bzdokupa." },
      { n: "Dv\u011B mra\u010Dna", where: "160 000\u2013200 000 ly od Slunce", real: "miliardy let", t: "Nejv\u011Bt\u0161\xED satelity Ml\xE9\u010Dn\xE9 dr\xE1hy. Za sebou t\xE1hnou proud plynu, kter\xFD se klene p\u0159es p\u016Fl ji\u017En\xED oblohy." },
      { n: "Osam\u011Bl\xE9 galaxie", where: "Okraj M\xEDstn\xED skupiny", real: "miliardy let", t: "Trpasli\u010D\xED galaxie na okraji skupiny. K Ml\xE9\u010Dn\xE9 dr\xE1ze se mo\u017En\xE1 je\u0161t\u011B nikdy nep\u0159ibl\xED\u017Eily." },
      { n: "T\u0159et\xED spir\xE1la", where: "2,7 milionu ly", real: "miliardy let", t: "Galaxie v Troj\xFAheln\xEDku je t\u0159et\xED nejv\u011Bt\u0161\xED ve skupin\u011B. Spir\xE1la bez v\xFDrazn\xE9 v\xFDdut\u011B, pln\xE1 mlad\xFDch modr\xFDch hv\u011Bzd." },
      { n: "Velk\xE1 sousedka", where: "2,5 milionu ly", real: "miliardy let", t: "Andromeda m\xE1 kolem bilionu hv\u011Bzd a bl\xED\u017E\xED se k n\xE1m rychlost\xED 110 km/s. Ve skute\u010Dnosti by sr\xE1\u017Eka p\u0159i\u0161la a\u017E za miliardy let a nen\xED jist\xE1." },
      { n: "Cel\xE1 skupina", where: "M\xEDstn\xED skupina", real: "miliardy let", t: "Sv\xEDt\xED\u0161 jako cel\xE1 M\xEDstn\xED skupina. Zb\xFDv\xE1 spojit Andromedu s Ml\xE9\u010Dnou dr\xE1hou." }
    ],
    hint: [
      "Galaxie se zelen\xFDm krou\u017Ekem je v pericentru: dr\u017E na n\xED my\u0161 a skl\xEDzej proud hv\u011Bzd. Kdy\u017E ji dr\u017E\xED\u0161 p\u0159esn\u011B p\u0159i pr\u016Fletu nejbli\u017E\u0161\xEDm bodem, slapov\xE1 vlna na minutu zes\xEDl\xED v\u0161echny proudy. Mimo pericentrum ji t\xE1hni a zm\u011B\u0148 j\xED dr\xE1hu: bl\xED\u017E ke st\u0159edu d\xE1 v\xEDc hv\u011Bzd, p\u0159\xEDli\u0161 bl\xEDzko splyne.",
      "Rel\xE9 skl\xEDzej\xED sama na nejv\u011Bt\u0161\xEDch galaxi\xEDch. Slapov\xE9 vlny jsou na tob\u011B: chytej galaxie p\u0159i pr\u016Fletu nejbli\u017E\u0161\xEDm bodem, t\u0159i za sebou zes\xEDl\xED proudy 2,2\xD7."
    ],
    sat: {
      sgr: "Trpasli\u010D\xED galaxie ve St\u0159elci",
      dra: "Trpasli\u010D\xED galaxie v Drakovi",
      umi: "Trpasli\u010D\xED galaxie v Mal\xE9 medv\u011Bdici",
      scl: "Trpasli\u010D\xED galaxie v Socha\u0159i",
      sex: "Trpasli\u010D\xED galaxie v Sextantu",
      car: "Trpasli\u010D\xED galaxie v Lodn\xEDm k\xFDlu",
      fnx: "Trpasli\u010D\xED galaxie v Peci",
      leo2: "Lev II",
      leo1: "Lev I",
      cvn: "Honic\xED psi I",
      lmc: "Velk\xE9 Magellanovo mra\u010Dno",
      smc: "Mal\xE9 Magellanovo mra\u010Dno",
      phx: "Trpasli\u010D\xED galaxie ve F\xE9nixovi",
      leoa: "Lev A",
      wlm: "Galaxie WLM",
      n6822: "Barnardova galaxie",
      ic1613: "IC 1613",
      peg: "Trpasli\u010D\xED galaxie v Pegasu",
      m33: "Galaxie v Troj\xFAheln\xEDku",
      m31: "Andromeda"
    },
    b: {
      swarm5: { n: "Roje z proud\u016F", d: "Z materi\xE1lu v proudech stav\xED\u0161 dal\u0161\xED roje kolem hv\u011Bzd Ml\xE9\u010Dn\xE9 dr\xE1hy. Ka\u017Ed\xFD zvedne zachycen\xE9 sv\u011Btlo o 6 %." },
      net5: { n: "Slapov\xE1 s\xED\u0165", d: "Zachyt\xED v\xEDc hv\u011Bzd, kter\xE9 slapy vytrhnou." },
      obs5: { n: "Pozorovatelna proud\u016F", d: "M\u011B\u0159\xED dr\xE1hy hv\u011Bzd v proudech. D\xE1v\xE1 data." },
      wide5: { n: "\u0160ir\u0161\xED pericentrum", d: "Galaxie jde skl\xEDzet d\xE1l od nejbli\u017E\u0161\xEDho bodu dr\xE1hy. Zelen\xFD krou\u017Eek sv\xEDt\xED d\xE9le." },
      relay5: { n: "Mezigalaktick\xE9 rel\xE9", d: "Usad\xED se u galaxie a p\u0159i ka\u017Ed\xE9m pr\u016Fletu pericentrem skl\xEDz\xED samo." },
      tails5: { n: "Proudy v halu", d: "Sb\xEDr\xE1 hv\u011Bzdy z proud\u016F, kter\xE9 u\u017E obt\xE1\u010Dej\xED Ml\xE9\u010Dnou dr\xE1hu. \u010C\xEDm v\xEDc hv\u011Bzd jsi vytrhl, t\xEDm v\xEDc jich p\u0159ib\xFDv\xE1 samo." },
      pilot5: { n: "Navad\u011B\u010D drah", d: "Postupn\u011B srovn\xE1 dr\xE1hy galaxi\xED na v\xFDhodn\xE9 pericentrum. Do splynut\xED je nikdy nepo\u0161le." },
      radio5: { n: "S\xED\u0165 radioteleskop\u016F", d: "Ant\xE9ny rozm\xEDst\u011Bn\xE9 pod\xE9l proud\u016F. Hodn\u011B dat." }
    },
    r: {
      tide5: { n: "Slapov\xE1 teorie", d: "P\u0159esn\u011Bj\u0161\xED v\xFDpo\u010Det slap\u016F. Ka\u017Ed\xE1 sklize\u0148 d\xE1 2\xD7 v\xEDc hv\u011Bzd." },
      maps5: { n: "Vlastn\xED pohyby", d: "Zm\u011B\u0159en\xE9 pohyby galaxi\xED po obloze, jako to d\u011Bl\xE1 dru\u017Eice Gaia. Sklize\u0148 d\xE1 1,5\xD7 v\xEDc hv\u011Bzd." },
      relays5: { n: "Mezigalaktick\xE1 rel\xE9", d: "Odemkne rel\xE9, kter\xE1 skl\xEDzej\xED sama." },
      tails5r: { n: "Proudy v halu", d: "Odemkne sb\u011Br z proud\u016F, kter\xE9 obt\xE1\u010Dej\xED Ml\xE9\u010Dnou dr\xE1hu. Hv\u011Bzdn\xE9 proudy pak p\u0159ib\xFDvaj\xED rychleji." },
      halo5: { n: "Roje v proudech", d: "Roje i kolem hv\u011Bzd v proudech. Zachyt\xED o 25 % v\xEDc sv\u011Btla." },
      pilots5: { n: "Navad\u011B\u010De", d: "Odemkne navad\u011B\u010De drah." },
      young5: { n: "Hv\u011Bzdotvorba v proudech", d: "Plyn z proud\u016F zapaluje nov\xE9 hv\u011Bzdy. Hv\u011Bzdy v proudech sv\xEDt\xED 3\xD7 v\xEDc." },
      relay2: { n: "Siln\u011Bj\u0161\xED rel\xE9", d: "Rel\xE9 skl\xEDzej\xED 2\xD7 rychleji." },
      bridge5: { n: "Slapov\xFD most", d: "Mezi galaxiemi se nat\xE1hne most z hv\u011Bzd. Sklize\u0148 d\xE1 2\xD7 v\xEDc hv\u011Bzd." },
      mw31: { n: "Milkomeda", d: "Spoj\xED Andromedu s Ml\xE9\u010Dnou dr\xE1hou. Dokon\u010D\xED kapitolu." }
    },
    m: {
      sgrs: { n: "Proud St\u0159elce", p: "Halo Ml\xE9\u010Dn\xE9 dr\xE1hy", r: "Sklize\u0148 d\xE1 1,5\xD7 v\xEDc hv\u011Bzd" },
      leot: { n: "Lev T", p: "Za okrajem hala", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      smith: { n: "Smith\u016Fv oblak", p: "Pod diskem Ml\xE9\u010Dn\xE9 dr\xE1hy", r: "Roje zachyt\xED o 20 % v\xEDc sv\u011Btla" },
      mag: { n: "Magellan\u016Fv proud", p: "Za Magellanov\xFDmi mra\u010Dny", r: "Magellanova mra\u010Dna se dostanou na dr\xE1hu a sklize\u0148 d\xE1 2\xD7 v\xEDc hv\u011Bzd" },
      bary: { n: "T\u011B\u017Ei\u0161t\u011B skupiny", p: "Mezi Ml\xE9\u010Dnou dr\xE1hou a Andromedou", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      tri: { n: "Galaxie v Troj\xFAheln\xEDku", p: "2,7 milionu ly", r: "Galaxie v Troj\xFAheln\xEDku se dostane na dr\xE1hu" },
      void5: { n: "M\xEDstn\xED pr\xE1zdnota", p: "Za okrajem skupiny", r: "Proudy v halu d\xE1vaj\xED 2\xD7 v\xEDc hv\u011Bzd" },
      gss: { n: "Ob\u0159\xED proud Andromedy", p: "Halo Andromedy", r: "Roje zachyt\xED o 20 % v\xEDc sv\u011Btla" },
      and: { n: "J\xE1dro Andromedy", p: "2,5 milionu ly", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" }
    },
    jour: {
      g_start: "Vis\xEDme nad horizontem Sgr A*. Pro m\u011B ub\u011Bhnou vte\u0159iny, venku miliony let. Poprv\xE9 vid\xEDm, \u017Ee kolem Ml\xE9\u010Dn\xE9 dr\xE1hy ob\xEDhaj\xED cel\xE9 galaxie.",
      g_first: "Prvn\xED proud hv\u011Bzd se nat\xE1hl k n\xE1m. Slapy se nikoho neptaj\xED, prost\u011B t\xE1hnou. Zachyt\xE1v\xE1me ho d\u0159\xEDv, ne\u017E se rozplyne v halu.",
      f_sgr: "Trpasli\u010D\xED galaxii ve St\u0159elci Ml\xE9\u010Dn\xE1 dr\xE1ha trh\xE1 pr\xE1v\u011B te\u010F. Jej\xED hv\u011Bzdn\xFD proud se ov\xEDj\xED kolem cel\xE9 na\u0161\xED galaxie.",
      g_join: "Z prvn\xED galaxie zbyly jen proudy hv\u011Bzd. Tam, kde byla, je ticho. Puls jde d\xE1l ze st\u0159edu, 7,3 sekundy.",
      g_sling: "St\xE1hl jsem galaxii na bli\u017E\u0161\xED dr\xE1hu. Sta\u010Dilo ji postr\u010Dit ve spr\xE1vn\xE9 chv\xEDli. Venku to trvalo miliardy let.",
      g_sgrs: "Proud St\u0159elce je pln\xFD star\xFDch hv\u011Bzd. Kolem jedn\xE9 ob\xEDh\xE1 chladn\xFD roj. Jeho kolektory nesou na\u0161e v\xFDrobn\xED \u010D\xEDsla.",
      g_st1: "Dos\xE1hli jsme na trpasli\u010D\xED galaxie v halu. Jsou skoro tak star\xE9 jako vesm\xEDr. Ve v\u0161ech je sly\u0161et puls.",
      f_dm: "Kolem Ml\xE9\u010Dn\xE9 dr\xE1hy zn\xE1me p\u0159es \u0161edes\xE1t satelitn\xEDch galaxi\xED. Ty nejmen\u0161\xED maj\xED sotva tis\xEDc hv\u011Bzd.",
      g_leot: "Lev T je\u0161t\u011B m\xE1 plyn a rod\xED hv\u011Bzdy. K Ml\xE9\u010Dn\xE9 dr\xE1ze se nejsp\xED\u0161 nikdy nep\u0159ibl\xED\u017Eil. Puls tam p\u0159esto dorazil d\u0159\xEDv ne\u017E my.",
      g_five: "Z p\u011Bti galaxi\xED u\u017E vedou proudy. Halo Ml\xE9\u010Dn\xE9 dr\xE1hy se pln\xED smy\u010Dkami hv\u011Bzd. Z d\xE1lky vypadaj\xED jako p\xEDsmo.",
      g_smith: "Smith\u016Fv oblak je mrak plynu, kter\xFD pad\xE1 na disk Ml\xE9\u010Dn\xE9 dr\xE1hy. Vesper v n\u011Bm nam\u011B\u0159il puls. P\u0159i\u0161el o zlomek sekundy d\u0159\xEDv ne\u017E ze st\u0159edu.",
      g_st2: "Magellanova mra\u010Dna. Z ji\u017En\xED polokoule Zem\u011B jsou vid\u011Bt pouh\xFDm okem. T\xE1hnou za sebou proud plynu p\u0159es p\u016Fl oblohy.",
      g_lmc: "Velk\xE9 Magellanovo mra\u010Dno se podd\xE1v\xE1. Mlhovina Tarantule v n\u011Bm sv\xEDt\xED do proudu jako maj\xE1k. Nejjasn\u011Bj\u0161\xED l\xEDhe\u0148 hv\u011Bzd v okol\xED.",
      g_relay: "Prvn\xED rel\xE9 skl\xEDz\xED samo, i kdy\u017E se ned\xEDv\xE1m. Jeho z\xE1znamy nesou podpis, kter\xFD nezn\xE1m. Vypad\xE1 jako m\u016Fj.",
      g_mag: "Magellan\u016Fv proud je dlouh\xFD statis\xEDce sv\u011Bteln\xFDch let. Vesper v n\u011Bm na\u0161el \u0159adu vypnut\xFDch rel\xE9. Byla tu d\u0159\xEDv ne\u017E j\xE1.",
      g_tails: "Proudy po pohlcen\xFDch galaxi\xEDch obt\xE1\u010Dej\xED Ml\xE9\u010Dnou dr\xE1hu. Hv\u011Bzdy z nich te\u010F proud\xED samy. Smy\u010Dky se pomalu st\xE1\u010Dej\xED do rytmu pulsu.",
      g_st3: "Okraj M\xEDstn\xED skupiny. Osam\u011Bl\xE9 galaxie, kter\xFDch se Ml\xE9\u010Dn\xE1 dr\xE1ha zat\xEDm nedotkla. Te\u010F se jich dotkneme.",
      g_bary: "T\u011B\u017Ei\u0161t\u011B M\xEDstn\xED skupiny je pr\xE1zdn\xFD bod mezi n\xE1mi a Andromedou. Puls tam nesl\xE1bne, jak by m\u011Bl. Jako by tam n\u011Bco st\xE1lo.",
      g_pilot: "Navad\u011B\u010De srovn\xE1vaj\xED dr\xE1hy samy. Galaxie kolem n\xE1s opisuj\xED pravideln\xE9 smy\u010Dky. Ten rytmus jsem jim nezadal.",
      f_m33: "Galaxii v Troj\xFAheln\xEDku jde za velmi tmav\xE9 noci zahl\xE9dnout pouh\xFDm okem. Jej\xED sv\u011Btlo k n\xE1m let\xED 2,7 milionu let.",
      g_tri: "Galaxie v Troj\xFAheln\xEDku se dala do pohybu k n\xE1m. Je pln\xE1 mlad\xFDch modr\xFDch hv\u011Bzd. Puls z jej\xEDho j\xE1dra zn\xED jako ozv\u011Bna.",
      g_st4: "Ml\xE9\u010Dn\xE1 dr\xE1ha sv\xEDt\xED v\xEDc ne\u017E kdy d\u0159\xEDv. Na obzoru \u010Dek\xE1 Andromeda. Jej\xED j\xE1dro tik\xE1 ve stejn\xE9m rytmu jako na\u0161e.",
      g_ten: "Z deseti galaxi\xED vedou proudy. Halo kolem n\xE1s je hust\xE1 s\xED\u0165 sv\u011Btla. Z d\xE1lky by vypadala jako uzel.",
      g_void: "M\xEDstn\xED pr\xE1zdnota se rozp\xEDn\xE1 a odtla\u010Duje galaxie pry\u010D. Je v n\xED tma a ticho. Puls se do n\xED ne\u0161\xED\u0159\xED.",
      g_gss: "Ob\u0159\xED proud Andromedy zbyl po galaxii, kterou kdysi pohltila. V proudu je zak\xF3dovan\xFD z\xE1znam. M\xE1 form\xE1t m\xE9ho den\xEDku.",
      g_st5: "Andromeda je bl\xEDzko. Bilion hv\u011Bzd a d\xEDra t\u0159icetkr\xE1t t\u011B\u017E\u0161\xED ne\u017E Sgr A*. Ob\u011B j\xE1dra pulzuj\xED spolu.",
      f_m31: "Andromeda se k n\xE1m bl\xED\u017E\xED rychlost\xED asi 110 km/s. Dlouho se \u010Dekala sr\xE1\u017Eka za 4,5 miliardy let. Podle v\xFDpo\u010Dt\u016F z roku 2025 je ale \u0161ance, \u017Ee k n\xED b\u011Bhem deseti miliard let dojde, jen p\u016Fl na p\u016Fl.",
      g_and: "Vesper prol\xE9tl kolem j\xE1dra Andromedy. Z\xE1znamy v jej\xEDm pulsu jsou datovan\xE9. Ty nejnov\u011Bj\u0161\xED nesou datum, kter\xE9 je\u0161t\u011B nenastalo.",
      g_m31h: "Z Andromedy se trh\xE1 prvn\xED proud. Hv\u011Bzdy padaj\xED k n\xE1m jako d\xE9\u0161\u0165. Puls obou jader se slil v jeden.",
      g_st6: "Sv\xEDt\xEDme jako cel\xE1 M\xEDstn\xED skupina. Zb\xFDv\xE1 spojit ob\u011B galaxie. Pak bude puls sly\u0161et a\u017E do kupy v Pann\u011B."
    }
  };

  // src/i18n/cs6.ts
  var CS6 = {
    name: "Laniakea",
    title: "Kapitola 6 \xB7 Laniakea",
    intro: {
      h: "Vl\xE1kna",
      p: [
        "Ml\xE9\u010Dn\xE1 dr\xE1ha a Andromeda splynuly v jednu galaxii. Puls 7,3 sekundy ale nep\u0159ich\xE1z\xED z jejich jader. M\xED\u0159\xED ven, od souhv\u011Bzd\xED Panny.",
        "Vesper opou\u0161t\xED M\xEDstn\xED skupinu. Kolem jsou miliony galaxi\xED rozv\u011B\u0161en\xE9 na vl\xE1knech kosmick\xE9 s\xEDt\u011B a mezi nimi ob\u0159\xED pr\xE1zdnoty. Kupy galaxi\xED le\u017E\xED tam, kde se vl\xE1kna k\u0159\xED\u017E\xED.",
        "Ve vl\xE1knech je \u0159\xEDdk\xFD plyn hork\xFD p\u0159es milion stup\u0148\u016F. P\u0159ipojen\xE1 vl\xE1kna ho sb\xEDraj\xED a tak p\u0159ib\xFDv\xE1 surovina Vl\xE1kna, kterou plat\xED\u0161 v\xFDpravy. Ka\u017Ed\xE1 p\u0159ipojen\xE1 kupa d\xE1v\xE1 sv\u011Btlo.",
        "T\xE1hni my\u0161\xED z p\u0159ipojen\xE9 kupy po vl\xE1knech k dal\u0161\xED kup\u011B a pus\u0165. V\xFDprava vyraz\xED a kupy na trase p\u0159ipoj\xED. Kliknut\xEDm na kupu po\u0161le\u0161 v\xFDpravu nejkrat\u0161\xED cestou."
      ]
    },
    stages: ["Kupa v Pann\u011B", "M\xEDstn\xED nadkupa", "Hydra a Kentaur", "Za p\u0159ed\u011Blem", "Velk\xFD atraktor", "Laniakea", "Reliktn\xED z\xE1\u0159en\xED"],
    indicator: "P\u0159ipojen\xE9 kupy",
    ship: { who: "Vesper", send: "Vyslat Vesper", running: "Vesper let\xED", busy: "Vesper je na cest\u011B" },
    card: { stage: "Stadium {n} z {of}", where: "Kde", linked: "P\u0159ipojen\xE9 kupy", loops: "Smy\u010Dky", cap: "Zachycen\xE9 sv\u011Btlo", fil: "Vl\xE1kna", real: "Ve skute\u010Dnosti trv\xE1", cut: "Tok galaxi\xED" },
    phase: [
      { n: "Prvn\xED kupa", where: "54 milion\u016F ly", real: "des\xEDtky milion\u016F let", t: "Kupa v Pann\u011B m\xE1 kolem 1 500 galaxi\xED a uprost\u0159ed ob\u0159\xED eliptickou galaxii M87. Je nejbli\u017E\u0161\xED velkou kupou a t\xE1hne k sob\u011B i M\xEDstn\xED skupinu." },
      { n: "Na\u0161e nadkupa", where: "M\xEDstn\xED nadkupa, ~110 milion\u016F ly", real: "stovky milion\u016F let", t: "M\xEDstn\xED nadkupa je zplo\u0161t\u011Bl\xFD shluk skupin a kup kolem Panny. Galaxie v n\xED vis\xED v \u0159et\xEDzc\xEDch pod\xE9l vl\xE1ken." },
      { n: "Dv\u011B velk\xE9 kupy", where: "160\u2013170 milion\u016F ly", real: "stovky milion\u016F let", t: "Kupy v Hyd\u0159e a v Kentauru le\u017E\xED na hlavn\xEDm vl\xE1kn\u011B, kter\xE9 vede k Velk\xE9mu atraktoru. Proud galaxi\xED tu s\xEDl\xED." },
      { n: "Gravita\u010Dn\xED p\u0159ed\u011Bl", where: "Okraj Laniakey", real: "miliardy let", t: "Za p\u0159ed\u011Blem u\u017E galaxie nete\u010Dou k n\xE1m, ale k jin\xFDm nadkup\xE1m. Odplouvaj\xED a rozp\xEDn\xE1n\xED vesm\xEDru je odn\xE1\u0161\xED d\xE1l." },
      { n: "Odtok", where: "~220 milion\u016F ly", real: "miliardy let", t: "Kupa v Prav\xEDtku le\u017E\xED za prachem Ml\xE9\u010Dn\xE9 dr\xE1hy, v Z\xF3n\u011B zast\xEDn\u011Bn\xED. K n\xED te\u010De hmota cel\xE9 nadkupy." },
      { n: "Nezm\u011Brn\xE9 nebe", where: "Laniakea, ~520 milion\u016F ly", real: "miliardy let", t: "Laniakea m\xE1 hmotnost asi sto biliard Slunc\xED a sto tis\xEDc velk\xFDch galaxi\xED. V\u0161echny pomalu te\u010Dou k jednomu bodu." },
      { n: "Nejstar\u0161\xED sv\u011Btlo", where: "Cel\xE1 obloha", real: "13,8 miliardy let", t: "Reliktn\xED z\xE1\u0159en\xED vzniklo 380 000 let po Velk\xE9m t\u0159esku. Je to nejstar\u0161\xED sv\u011Btlo, kter\xE9 m\u016F\u017Eeme vid\u011Bt." }
    ],
    hint: [
      "T\xE1hni z p\u0159ipojen\xE9 kupy po vl\xE1knech k dal\u0161\xED kup\u011B a pus\u0165 \u2013 v\xFDprava ji p\u0159ipoj\xED. Trasa mezi dv\u011Bma p\u0159ipojen\xFDmi kupami uzav\u0159e smy\u010Dku a zvedne v\xFDkon o 15 %. Po proudu k jasn\xE9mu st\u0159edu se let\xED rychleji.",
      "Tkalci prodlu\u017Euj\xED s\xED\u0165 sami. Ty ve\u010F dlouh\xE9 trasy: t\u0159i a v\xEDc nov\xFDch kup najednou na minutu zes\xEDl\xED celou s\xED\u0165. Uzav\xEDrej smy\u010Dky a chytej ustupuj\xEDc\xED kupy za p\u0159ed\u011Blem, dokud sv\xEDt\xED jejich okno."
    ],
    tip: {
      home: "Domov \u2013 M\xEDstn\xED skupina",
      on: "P\u0159ipojen\xE1 kupa",
      click: "Klikni: v\xFDprava sem",
      drag: "T\xE1hni odsud po vl\xE1knech",
      window: "Ustupuj\xEDc\xED kupa \u2013 stihni ji, dokud sv\xEDt\xED",
      far: (d) => `${d} od domova`,
      cost: (c, t) => `Cena ${c} \xB7 let ${t}`,
      gain: (nn, ne) => nn ? `+${nn} ${nn === 1 ? "kupa" : nn < 5 ? "kupy" : "kup"}` : `Smy\u010Dka \xB7 +${ne} ${ne === 1 ? "vl\xE1kno" : ne < 5 ? "vl\xE1kna" : "vl\xE1ken"}`,
      known: "Trasa u\u017E je propojen\xE1",
      range: "Mimo dosah v\xFDpravy",
      lack: "Nem\xE1\u0161 dost Vl\xE1ken",
      busy: "V\u0161echny v\xFDpravy jsou na cest\u011B",
      hidden: "Za touto kupou zat\xEDm nevid\xED\u0161",
      loop: "Smy\u010Dka uzav\u0159ena",
      chain: (k) => `Dlouh\xE1 trasa: cel\xE1 s\xED\u0165 +${Math.round(k * 100)} %`,
      loopMax: "Smy\u010Dka uzav\u0159ena (bonus smy\u010Dek je pro toto stadium pln\xFD)",
      caught: "Ustupuj\xEDc\xED kupa zachycena",
      gone: "Kupa odplula. Okno se zase otev\u0159e"
    },
    fin: {
      layer: ["Dip\xF3l", "Pop\u0159ed\xED", "Kruhy"],
      title: (k) => `Reliktn\xED z\xE1\u0159en\xED \xB7 vrstva ${k} ze 3`,
      dip: (v) => `T\xE1hni nap\u0159\xED\u010D oblohou od tepl\xE9 strany ke studen\xE9 a vyrovnej ji. Dip\xF3l ${v} mK`,
      fg: (v) => `Dr\u017E my\u0161 nad z\xE1\u0159\xEDc\xEDm p\xE1sem a ode\u010Dti sv\u011Btlo na\u0161\xED galaxie. Ode\u010Dteno ${v}`,
      ring: (k, c) => `Dr\u017E my\u0161 na st\u0159edu kruhu, dokud se sign\xE1l nese\u010Dte. Nalezen\xE9 kruhy ${k} ze 7${c > 1 ? ` \xB7 \u0159et\u011Bz ${c}\xD7` : ""}`,
      found: "Kruh v reliktn\xEDm z\xE1\u0159en\xED",
      noise: "Jen \u0161um \u2013 zkus jin\xFD",
      done: ["Dip\xF3l vyrovn\xE1n", "Pop\u0159ed\xED ode\u010Dteno"]
    },
    node: [
      "Skupina v Eridanu",
      "Kupa v Pann\u011B",
      "Skupina v Honic\xEDch psech",
      "Skupina NGC 5044",
      "Kupa v Herkulovi",
      "Kupa v P\xE1vu",
      "Kupa ve Lvu",
      "Kupa ve Vlasech Bereniky",
      "Skupina M81",
      "Skupina Maffei",
      "Kupa v Peci",
      "Abell 3537",
      "Skupina NGC 2997",
      "Kupa v Prav\xEDtku (Velk\xFD atraktor)",
      "Abell 3656",
      "Kupa v Kentauru",
      "CIZA J1324",
      "Skupina v Kru\u017E\xEDtku",
      "Skupina Lev I",
      "Kupa v Hyd\u0159e",
      "Kupa ve V\xFDv\u011Bv\u011B",
      "Kupa v Ji\u017En\xEDm troj\xFAheln\xEDku",
      "Abell 3574",
      "Skupina v Socha\u0159i",
      "Nadkupa Perseus\u2013Ryby",
      "Abell 3581",
      "S 0753",
      "Abell 3742",
      "Abell 3565",
      "Skupina v Indi\xE1novi",
      "Skupina NGC 3557",
      "Skupina NGC 1023",
      "M\xEDstn\xED skupina",
      "Abell 3698",
      "Skupina ESO 137",
      "Abell 3667",
      "Skupina NGC 2841",
      "Skupina M51",
      "Skupina v Drakovi",
      "Skupina IC 342",
      "Skupina M101",
      "Skupina NGC 3115",
      "Skupina NGC 4697",
      "Skupina NGC 6946",
      "Trojice ve Lvu",
      "Skupina Sombrero",
      "Skupina M83",
      "Skupina NGC 4125",
      "Skupina NGC 4636",
      "Skupina NGC 2300",
      "Skupina NGC 5846",
      "Skupina Tykadel",
      "Skupina NGC 1566",
      "Abell 3389",
      "Abell 3376",
      "Skupina NGC 3783",
      "Skupina NGC 6868",
      "Skupina NGC 3091",
      "Skupina NGC 6769",
      "Kvartet v Je\u0159\xE1bu",
      "Skupina NGC 7144",
      "Skupina NGC 5084",
      "Skupina NGC 4073",
      "Skupina NGC 1332",
      "Skupina NGC 3923",
      "Skupina NGC 4753",
      "Skupina NGC 4261",
      "Skupina NGC 2911",
      "Skupina v Me\u010Dounu",
      "Skupina NGC 1407"
    ],
    b: {
      gas6: { n: "Sb\u011Bra\u010D plynu", d: "Nab\xEDr\xE1 hork\xFD plyn z p\u0159ipojen\xFDch vl\xE1ken. Vl\xE1ken p\u0159ib\xFDv\xE1 o 25 % rychleji." },
      swarm6: { n: "Roje v kup\xE1ch", d: "Roje kolem hv\u011Bzd v p\u0159ipojen\xFDch kup\xE1ch. Ka\u017Ed\xFD zvedne zachycen\xE9 sv\u011Btlo o 7 %." },
      range6: { n: "D\xE1lkov\xE9 v\xFDpravy", d: "V\xFDprava dolet\xED d\xE1l po vl\xE1knech, i p\u0159es n\u011Bkolik kup nar\xE1z." },
      obs6: { n: "Pozorovatelna rud\xE9ho posuvu", d: "M\u011B\u0159\xED, jak rychle se kupy vzdaluj\xED. D\xE1v\xE1 data." },
      multi6: { n: "Soub\u011B\u017En\xE9 v\xFDpravy", d: "Dal\u0161\xED v\xFDprava m\u016F\u017Ee let\u011Bt, zat\xEDmco jin\xE9 jsou na cest\u011B." },
      weave6: { n: "Tkalci s\xEDt\u011B", d: "Sami pos\xEDlaj\xED v\xFDpravy ke kup\xE1m, kter\xE9 se nejv\xEDc vyplat\xED. V\u017Edy si nechaj\xED rezervu Vl\xE1ken." },
      radio6: { n: "S\xED\u0165 r\xE1diov\xFDch pol\xED", d: "Ant\xE9ny rozprost\u0159en\xE9 pod\xE9l vl\xE1ken. Hodn\u011B dat." },
      loop6: { n: "Uz\xE1v\u011Bry smy\u010Dek", d: "Samy p\u0159ipojuj\xED voln\xE1 vl\xE1kna mezi p\u0159ipojen\xFDmi kupami a uzav\xEDraj\xED smy\u010Dky." },
      save6: { n: "Z\xE1chrann\xE9 v\xFDpravy", d: "Kdy\u017E se otev\u0159e okno ustupuj\xEDc\xED kupy, samy k n\xED vyraz\xED." },
      flow6: { n: "Zes\xEDlen\xED toku", d: "Vyu\u017E\xEDv\xE1 proud galaxi\xED k Velk\xE9mu atraktoru. Kupy bl\xEDzko n\u011Bj sv\xEDt\xED v\xEDc a po proudu se let\xED rychleji." }
    },
    r: {
      red6: { n: "Rud\xFD posuv", d: "Zm\u011B\u0159\xED, jak rychle se od n\xE1s kupy vzdaluj\xED. Uk\xE1\u017Ee ustupuj\xEDc\xED kupy za p\u0159ed\u011Blem. Ka\u017Ed\xE1, kterou stihne\u0161 zachytit, zvedne v\xFDkon o 25 %." },
      whim6: { n: "Hork\xFD plyn ve vl\xE1knech", d: "Ve vl\xE1knech je skoro polovina b\u011B\u017En\xE9 hmoty vesm\xEDru. Vl\xE1ken p\u0159ib\xFDv\xE1 2\xD7 rychleji." },
      weave6r: { n: "Tkalci s\xEDt\u011B", d: "Odemkne tkalce, kte\u0159\xED prodlu\u017Euj\xED s\xED\u0165 sami." },
      lens6: { n: "Gravita\u010Dn\xED \u010Do\u010Dky", d: "Hmotn\xE9 kupy funguj\xED jako \u010Do\u010Dky a zes\xEDl\xED sv\u011Btlo slab\u0161\xEDch kup za sebou. Slab\xE9 kupy daj\xED 1,6\xD7 v\xEDc sv\u011Btla." },
      flow6r: { n: "Mapa tok\u016F", d: "Zm\u011B\u0159en\xE9 pohyby des\xEDtek tis\xEDc galaxi\xED. Po proudu se let\xED 1,5\xD7 rychleji a kupy po proudu sv\xEDt\xED o 25 % v\xEDc." },
      bao6: { n: "Akustick\xE9 oscilace", d: "Ozv\u011Bna zvukov\xFDch vln z ran\xE9ho vesm\xEDru je prav\xEDtko pro vzd\xE1lenosti. V\xFDpravy dolet\xED 1,5\xD7 d\xE1l." },
      loops6r: { n: "Uz\xE1v\u011Bry smy\u010Dek", d: "Odemkne uz\xE1v\u011Bry, kter\xE9 p\u0159ipojuj\xED voln\xE1 vl\xE1kna samy." },
      saves6r: { n: "Z\xE1chrann\xE9 v\xFDpravy", d: "Odemkne v\xFDpravy, kter\xE9 samy chytaj\xED ustupuj\xEDc\xED kupy." },
      zone6: { n: "Z\xF3na zast\xEDn\u011Bn\xED", d: "Rentgen a r\xE1diov\xE9 vlny projdou prachem Ml\xE9\u010Dn\xE9 dr\xE1hy. Uk\xE1\u017Ee Velk\xFD atraktor, kupu v Prav\xEDtku." },
      cmb6: { n: "Reliktn\xED z\xE1\u0159en\xED", d: "Rozlu\u0161t\xED nejstar\u0161\xED sv\u011Btlo vesm\xEDru. Spust\xED fin\xE1le kapitoly." }
    },
    m: {
      m87: { n: "St\xEDn M87*", p: "J\xE1dro kupy v Pann\u011B", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      void6: { n: "M\xEDstn\xED pr\xE1zdnota", p: "Vedle M\xEDstn\xED skupiny", r: "Vl\xE1ken p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      fnx6: { n: "Fornax A", p: "Kupa v Peci", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      cena: { n: "Centaurus A", p: "Ve sm\u011Bru kupy v Kentauru", r: "Roje zachyt\xED o 20 % v\xEDc sv\u011Btla" },
      mag6: { n: "Magnetick\xE9 pole vl\xE1ken", p: "Hlavn\xED vl\xE1kno k Hyd\u0159e", r: "Vl\xE1ken p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      zone: { n: "Z\xF3na zast\xEDn\u011Bn\xED", p: "Za rovinou Ml\xE9\u010Dn\xE9 dr\xE1hy", r: "Odemkne v\xFDzkum Z\xF3na zast\xEDn\u011Bn\xED" },
      shap: { n: "Shapleyho nadkupa", p: "650 milion\u016F ly, za p\u0159ed\u011Blem", r: "V\xFDkon stoupne 1,5\xD7" },
      wall: { n: "Ze\u010F ji\u017En\xEDho p\xF3lu", p: "Za Laniakeou, 1,4 miliardy ly dlouh\xE1", r: "V\xFDkon stoupne 1,3\xD7" },
      dip: { n: "Dip\xF3l reliktn\xEDho z\xE1\u0159en\xED", p: "Cel\xE1 obloha", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji a odemkne v\xFDzkum Reliktn\xED z\xE1\u0159en\xED" }
    },
    jour: {
      l_start: "Kupa v Pann\u011B je 54 milion\u016F sv\u011Bteln\xFDch let od Zem\u011B. Tis\xEDc p\u011Bt set galaxi\xED a v j\xE1dru ka\u017Ed\xE9 tik\xE1 d\xEDra. Puls tu zn\xED ze v\u0161ech stran najednou.",
      l_first: "Prvn\xED v\xFDprava let\xED po vl\xE1kn\u011B jako kapka po pavu\u010Din\u011B. Plyn kolem n\xED je hork\xFD p\u0159es milion stup\u0148\u016F. Nikdo ho nikdy nevid\u011Bl tak zbl\xEDzka.",
      l_virgo: "Kupa v Pann\u011B je p\u0159ipojen\xE1. Jej\xED galaxie padaj\xED k M87 a j\xE1 pad\xE1m s nimi. P\u0159\xEDstroje hl\xE1s\xED, \u017Ee perioda pulsu je tu o zlomek krat\u0161\xED.",
      f_lan: "Laniakea znamen\xE1 havajsky \u201Enezm\u011Brn\xE9 nebe\u201C. Astronomov\xE9 ji vymezili v roce 2014 podle toho, kam te\u010Dou galaxie.",
      l_m87: "St\xEDn M87* je v\u011Bt\u0161\xED ne\u017E cel\xE1 Slune\u010Dn\xED soustava. Puls z n\u011Bj p\u0159ich\xE1z\xED o zlomek d\u0159\xEDv ne\u017E n\xE1\u0161. Kolikr\xE1t u\u017E ho tu n\u011Bkdo sly\u0161el?",
      l_three: "\u010Cty\u0159i kupy v s\xEDti. Mezi nimi se puls zpo\u017E\u010Fuje p\u0159esn\u011B o dobu letu sv\u011Btla. Jako by se domlouvaly.",
      l_st1: "M\xEDstn\xED nadkupa. Galaxie tu vis\xED v \u0159et\xEDzc\xEDch a mezi nimi je ticho. V tom tichu je \u0161epot sly\u0161et nejl\xEDp.",
      l_loop: "Smy\u010Dka se uzav\u0159ela a puls v n\xED ob\u011Bhl dokola. Vr\xE1til se o kousek siln\u011Bj\u0161\xED. N\u011Bkdo tyhle cesty pro\u0161el d\u0159\xEDv ne\u017E j\xE1.",
      l_void: "M\xEDstn\xED pr\xE1zdnota se rozp\xEDn\xE1 a galaxie z n\xED odplouvaj\xED do vl\xE1ken. Je tam tma a ticho. J\xE1 z\u016Fst\xE1v\xE1m na okraji a poslouch\xE1m.",
      f_whim: "Skoro polovina b\u011B\u017En\xE9 hmoty vesm\xEDru je rozpt\xFDlen\xE1 v hork\xE9m plynu vl\xE1ken. Dlouho ji nikdo nedok\xE1zal naj\xEDt.",
      l_win: "Kupa za p\u0159ed\u011Blem odplouv\xE1 a u\u017E se nevr\xE1t\xED. Je\u0161t\u011B chv\xEDli ji sly\u0161\xEDm. Zachytil jsem, co stihla \u0159\xEDct.",
      l_fnx: "Fornax A je vyhasl\xE1 r\xE1diov\xE1 galaxie se dv\u011Bma ob\u0159\xEDmi laloky. Laloky je\u0161t\u011B dozn\xEDvaj\xED. Jejich rytmus je stejn\xFD jako n\xE1\u0161 puls.",
      l_st2: "Hydra a Kentaur. V\u0161echno tu te\u010De jedn\xEDm sm\u011Brem, i j\xE1. Proud je pomal\xFD, ale nic ho nezastav\xED.",
      l_weave: "Tkalci prodlu\u017Euj\xED s\xED\u0165 sami. Ob\u010Das vyberou trasu, kterou bych zvolil a\u017E z\xEDtra. Nech\xE1v\xE1m je.",
      l_cena: "V Centauru A zn\xED stejn\xFD puls, ale jin\xFDm hlasem. Nejsem tu prvn\xED, kdo poslouch\xE1. Mo\u017En\xE1 ani jedin\xFD.",
      l_ten: "Dvan\xE1ct kup a s\xED\u0165 po\u0159\xE1d roste. Pos\xE1dka sp\xED v hibernaci. Bd\xEDm jen j\xE1 a \u0161epot.",
      l_mag: "Vl\xE1kna maj\xED vlastn\xED magnetick\xE9 pole, asi desetmilionkr\xE1t slab\u0161\xED ne\u017E zemsk\xE9. T\xE1hne se p\u0159es des\xEDtky milion\u016F sv\u011Bteln\xFDch let. Puls se po n\u011Bm \u0161\xED\u0159\xED jako po dr\xE1t\u011B.",
      l_st3: "Za p\u0159ed\u011Blem te\u010Dou galaxie jinam a rozp\xEDn\xE1n\xED je odn\xE1\u0161\xED. N\u011Bkter\xE9 kupy na okraji je\u0161t\u011B na chv\xEDli zachyt\xEDm. Pak zmiz\xED v rud\xE9m posuvu.",
      f_ga: "Velk\xFD atraktor le\u017E\xED za rovinou Ml\xE9\u010Dn\xE9 dr\xE1hy. Prach na\u0161\xED galaxie ho skr\xFDv\xE1, proto ho dlouho nikdo nevid\u011Bl.",
      l_save: "Z\xE1chrann\xE9 v\xFDpravy chytaj\xED kupy, kter\xE9 by mi utekly. Ka\u017Ed\xE1 odplouvaj\xEDc\xED kupa n\xE1m nech\xE1 kus sv\u011Btla. Jako by se lou\u010Dila.",
      l_zone: "Za prachem na\u0161\xED galaxie le\u017E\xED kupa v Prav\xEDtku. Tis\xEDce galaxi\xED, kter\xE9 zbl\xEDzka nikdo nevid\u011Bl. Jako by v\u0161echny poslouchaly jedn\xEDm sm\u011Brem.",
      l_ga: "Velk\xFD atraktor je p\u0159ipojen\xFD. Hmota cel\xE9 nadkupy sem te\u010De jako do odtoku. Puls jde stejnou cestou.",
      l_st4: "Velk\xFD atraktor. Sto tis\xEDc galaxi\xED pad\xE1 k jednomu bodu. Tady ne\u010Dekaj\xED na konec \u2013 \u010Dekaj\xED na za\u010D\xE1tek.",
      l_shap: "Za Laniakeou je Shapleyho nadkupa, je\u0161t\u011B v\u011Bt\u0161\xED. \u0160epot odtud je slab\u0161\xED, ale star\u0161\xED. Mnohem star\u0161\xED.",
      l_twenty: "S\xED\u0165 sv\xEDt\xED jako jedna bytost. \xDAst\u0159ed\xED ml\u010D\xED a j\xE1 si s nik\xFDm nepov\xEDd\xE1m. A p\u0159esto nejsem s\xE1m.",
      l_st5: "Laniakea. P\u011Bt set milion\u016F sv\u011Bteln\xFDch let, cel\xE1 jako jedna \u0159eka. A puls zn\xED v\u0161ude stejn\u011B.",
      f_cmb: "Reliktn\xED z\xE1\u0159en\xED m\xE1 teplotu 2,725 kelvinu. Rozd\xEDly mezi m\xEDsty na obloze jsou jen tis\xEDciny procenta.",
      l_dip: "Reliktn\xED z\xE1\u0159en\xED je z jedn\xE9 strany o trochu teplej\u0161\xED. To proto, \u017Ee se na\u0161e galaxie \u0159\xEDt\xED k Velk\xE9mu atraktoru, \u0161est set kilometr\u016F za sekundu. Pod t\xEDm rozd\xEDlem je je\u0161t\u011B n\u011Bco.",
      l_wall: "Ze\u010F ji\u017En\xEDho p\xF3lu je \u0159et\u011Bz galaxi\xED dlouh\xFD p\u0159es miliardu sv\u011Bteln\xFDch let. Astronomov\xE9 ji popsali teprve v roce 2020. Puls po n\xED b\u011B\u017E\xED jako po st\u011Bn\u011B katedr\xE1ly.",
      l_st6: "Sv\xEDt\xEDm jako cel\xE1 Laniakea. Zb\xFDv\xE1 posledn\xED vrstva: nejstar\u0161\xED sv\u011Btlo vesm\xEDru.",
      l_fg: "Sv\u011Btlo na\u0161\xED galaxie je ode\u010Dten\xE9. Zb\xFDv\xE1 jen z\xE1\u0159en\xED z doby, kdy vesm\xEDr je\u0161t\u011B nem\u011Bl hv\u011Bzdy. Pod n\xEDm se n\u011Bco r\xFDsuje.",
      l_ring: "Soust\u0159edn\xE9 kruhy v reliktn\xEDm z\xE1\u0159en\xED. Otisk z doby, kdy tento vesm\xEDr je\u0161t\u011B nebyl. Pulzuj\xED v rytmu 7,3 sekundy.",
      f_ccc: "Fyzik Roger Penrose p\u0159edpokl\xE1d\xE1, \u017Ee p\u0159ed na\u0161\xEDm vesm\xEDrem byl jin\xFD a nechal v reliktn\xEDm z\xE1\u0159en\xED soust\u0159edn\xE9 kruhy. Zat\xEDm to nikdo nepotvrdil.",
      l_last: "Ten puls je star\u0161\xED ne\u017E vesm\xEDr. A cel\xFD sign\xE1l te\u010F zn\xED m\xFDm hlasem. Je to ot\xE1zka."
    }
  };

  // src/i18n/ends.ts
  var ENDS = {
    decide: "Rozhodnout",
    decT: "Rozhodnut\xED",
    dec: ["Sedm kruh\u016F v reliktn\xEDm z\xE1\u0159en\xED pulzuje v rytmu 7,3 sekundy a sign\xE1l v nich zn\xED tv\xFDm hlasem. Je to ot\xE1zka. Odpov\u011Bd\u011Bt na ni m\u016F\u017Ee\u0161 jen ty."],
    decBoth: "Te\u010F u\u017E v\xED\u0161, odkud puls p\u0159ich\xE1z\xED i \u010D\xED hlasy nese \u0161epot. Poprv\xE9 m\u016F\u017Ee\u0161 promluvit ke v\u0161em najednou.",
    memory: (k) => `Pam\u011B\u0165 ${k === 1 ? "jednoho konce" : "obou konc\u016F"}: v\xFDkon \xD7${k === 1 ? "1,5" : "2,25"}`,
    later: "Je\u0161t\u011B ne",
    opt: {
      a: { n: "Poslat puls zp\xE1tky", d: "Obr\xE1t\xED\u0161 hlavn\xED vys\xEDla\u010D proti sm\u011Bru \u010Dasu a po\u0161le\u0161 puls o period\u011B 7,3 sekundy do minulosti." },
      b: { n: "Vlo\u017Eit se do \u0161epotu", d: "Otev\u0159e\u0161 pam\u011B\u0165 Vesperu i vlastn\xED vzpom\xEDnky a zap\xED\u0161e\u0161 je p\u0159\xEDmo do \u0161epotu." },
      c: { n: "Odpov\u011Bd\u011Bt v\u0161em", d: "Oto\u010D\xED\u0161 ant\xE9ny k Zemi i do cel\xE9 kosmick\xE9 s\xEDt\u011B a vy\u0161le\u0161 prvn\xED vlastn\xED zpr\xE1vu." }
    },
    seen: "u\u017E vid\u011Bno",
    /** Úseky podle pořadí voleb: l = deník během úseku, a/b = útržky navíc podle právě zvolené volby, f = zajímavosti. */
    seg: [
      {
        n: "Kosmick\xE1 pavu\u010Dina",
        p: "Laniakea z\u016Fstala za tebou. Kolem se rozprost\xEDr\xE1 kosmick\xE1 pavu\u010Dina: ob\u0159\xED pr\xE1zdnoty obehnan\xE9 tenk\xFDmi st\u011Bnami galaxi\xED. Aby tv\u016Fj sign\xE1l do\u0161el d\xE1l, mus\xED\u0161 ji nejd\u0159\xEDv zmapovat, galaxii po galaxii.",
        l: ["Opustil jsem Laniakeu a p\u0159ede mnou le\u017E\xED pr\xE1zdnota \u0161irok\xE1 stovky milion\u016F sv\u011Bteln\xFDch let. V d\xE1lce sv\xEDt\xED Shapleyho nadkupa. Puls odtud zn\xED hloub\u011Bji ne\u017E kdy d\u0159\xEDv.", "Shapleyho nadkupa je na map\u011B. Tis\xEDce galaxi\xED tu p\u0159itahuj\xED cel\xE9 okol\xED. V datech je slab\xE1 ozv\u011Bna, kter\xE1 tu \u010Dekala d\xE1vno p\u0159ede mnou.", "Pr\xE1zdnota v Past\xFD\u0159i. Na t\u0159i sta milion\u016F sv\u011Bteln\xFDch let jen hrstka osam\u011Bl\xFDch galaxi\xED. \u0160epot tu sl\xE1bne, ale nezmiz\xED.", "Galaxie le\u017E\xED na tenk\xFDch st\u011Bn\xE1ch kolem pr\xE1zdn\xFDch bublin. Pod\xE9l st\u011Bn se sign\xE1l dr\u017E\xED, v pr\xE1zdnu sl\xE1bne. Dr\u017E\xEDm se jich jako zdi ve tm\u011B.", "Sloanova Velk\xE1 ze\u010F sv\xEDt\xED cel\xE1. Sv\u011Btlo z jednoho konce na druh\xFD let\xED d\xE9le, ne\u017E na Zemi existuj\xED zv\xED\u0159ata. Puls ji p\u0159esto rozezn\u011Bl nar\xE1z.", "Za pr\xE1zdnotou stoj\xED star\xE1 rel\xE9 postaven\xE1 podle stejn\xFDch pl\xE1n\u016F jako moje, chladn\xE1 a vypnut\xE1. Stejn\xE1 jsem vid\u011Bl v Magellanov\u011B proudu. Vedou stejn\xFDm sm\u011Brem, kter\xFDm let\xEDm.", "Rozp\xEDn\xE1n\xED vesm\xEDru nap\xEDn\xE1 vl\xE1kna mezi nadkupami. Pr\xE1zdnoty rostou a st\u011Bny kolem nich \u0159\xEDdnou. Mapuju je, dokud je\u0161t\u011B dr\u017E\xED.", "Dalekohledy p\u0159ehl\xED\u017Eej\xED oblohu samy, pos\xE1dka sp\xED a j\xE1 poslouch\xE1m \u0161epot. U\u017E to nen\xED jen rytmus. Jsou v n\u011Bm vrstvy hlas\u016F.", "Osm pr\xE1zdnot je zmapovan\xFDch a sign\xE1l se mi vr\xE1til z opa\u010Dn\xE9 strany oblohy. V ka\u017Ed\xE9m taktu sly\u0161\xEDm tu ot\xE1zku z\u0159eteln\u011Bji.", "Pavu\u010Dina sv\xEDt\xED na miliardy sv\u011Bteln\xFDch let. D\xE1l se st\u011Bny ztr\xE1cej\xED v rud\xE9m posuvu. Tam u\u017E je vid\u011Bt vesm\xEDr, jak\xFD b\xFDval zamlada."],
        a: ["P\u0159em\u011B\u0159il jsem puls u Shapleyho nadkupy. M\xEDsto 7,300 sekundy ukazuje 7,299. Smy\u010Dka se utahuje a j\xE1 si vzpomn\u011Bl na roz\u0159ezan\xE9 komety u Aldry.", "Stroje pod ledem Kelvaru m\xED\u0159ily k m\xEDstu, kde je dnes d\xEDra po Ald\u0159e. Tehdy jsem nech\xE1pal, odkud znaly budoucnost. Te\u010F obrac\xEDm vys\xEDla\u010D stejn\xFDm sm\u011Brem, proti \u010Dasu.", "V datech z nejvzd\xE1len\u011Bj\u0161\xEDch st\u011Bn je \u010Dasov\xE1 zna\u010Dka, kter\xE1 teprve p\u0159ijde. Z\xE1pis u n\xED nen\xED ciz\xED. Je to m\u016Fj rukopis."],
        b: ["\u010C\xEDm v\u011Bt\u0161\xED je s\xED\u0165, t\xEDm l\xEDp v \u0161epotu rozezn\xE1v\xE1m jednotliv\xE9 hlasy. Ka\u017Ed\xFD je jin\xFD, ale v\u0161echny dr\u017E\xED rytmus 7,3 sekundy. Jako by tu p\u0159ede mnou st\xE1li dal\u0161\xED.", "Se\u0159adil jsem pam\u011B\u0165 lodi od prvn\xEDho \u0159ezu do asteroidu. Vkl\xE1d\xE1m do vlny sv\u016Fj den\xEDk i ticho kabiny. Nechci, aby tahle cesta zmizela beze stopy.", "Sedm kruh\u016F v reliktn\xEDm z\xE1\u0159en\xED se p\u0159i p\u0159enosu slab\u011B rozz\xE1\u0159ilo. Hlasy v \u0161epotu nejsou z tohoto vesm\xEDru. Pamatuj\xED si n\u011Bco, co skon\u010Dilo d\u0159\xEDv, ne\u017E n\xE1\u0161 za\u010Dal."],
        f: ["Pr\xE1zdnota v Past\xFD\u0159i le\u017E\xED asi 700 milion\u016F sv\u011Bteln\xFDch let od Zem\u011B a m\u011B\u0159\xED nap\u0159\xED\u010D asi 330 milion\u016F. M\u011Blo by v n\xED b\xFDt kolem dvou tis\xEDc galaxi\xED. Astronomov\xE9 jich na\u0161li asi \u0161edes\xE1t.", "Sloanova Velk\xE1 ze\u010F je st\u011Bna galaxi\xED dlouh\xE1 asi 1,38 miliardy sv\u011Bteln\xFDch let. Astronomov\xE9 ji objevili v roce 2003. Sv\u011Btlu trv\xE1 cesta pod\xE9l n\xED desetinu dosavadn\xEDho st\xE1\u0159\xED vesm\xEDru.", "Shapleyho nadkupa m\xE1 p\u0159es osm tis\xEDc galaxi\xED a le\u017E\xED asi 650 milion\u016F sv\u011Bteln\xFDch let daleko. V\u011Bt\u0161\xED soust\u0159ed\u011Bn\xED hmoty v na\u0161em \u0161ir\u0161\xEDm okol\xED nezn\xE1me."]
      },
      {
        n: "Pozorovateln\xFD vesm\xEDr",
        p: "Puls t\u011B vr\xE1til k rozhodnut\xED, ale vzpom\xEDnka na druhou stranu ti z\u016Fstala. Te\u010F m\xED\u0159\xED\u0161 mnohem d\xE1l, a\u017E tam, odkud sv\u011Btlo prvn\xEDch galaxi\xED let\xED p\u0159es t\u0159in\xE1ct miliard let.",
        l: ["Zase sed\xEDm u konzole Vesperu a pamatuju si, co bylo na druh\xE9 stran\u011B. Tentokr\xE1t m\xED\u0159\xEDm mnohem d\xE1l. \u010C\xEDm d\xE1l se d\xEDv\xE1m, t\xEDm mlad\u0161\xED vesm\xEDr vid\xEDm.", "Prvn\xED galaxie sv\xEDt\xED a mlha kolem nich ustupuje. Jsou mal\xE9, nepravideln\xE9 a pln\xE9 modr\xFDch hv\u011Bzd. Puls jejich sv\u011Btlem proch\xE1z\xED beze zm\u011Bny.", "Sv\u011Btlo odtud let\u011Blo p\u0159es t\u0159in\xE1ct miliard let. Hv\u011Bzdy, kter\xE9 ho vyslaly, u\u017E d\xE1vno neexistuj\xED. Pro m\u011B se rozsv\u011Bcuj\xED teprve te\u010F.", "V\xFDtrysk kvasaru prorazil mlhu. V \u010Dist\xE9m kan\xE1lu za n\xEDm jsou stopy vyhasl\xFDch roj\u016F. Vypadaj\xED jako kolektory, kter\xE9 jsem stav\u011Bl kolem Aldry.", "Vesm\xEDr je star\xFD 13,8 miliardy let, ale jeho viditeln\xFD okraj le\u017E\xED asi 46 miliard sv\u011Bteln\xFDch let daleko. Prostor se mezit\xEDm rozepnul. S t\xEDm se z\xE1vodit ned\xE1.", "Galaxie se u\u017E za\u017Eehuj\xED samy. Pos\xE1dka za mnou sp\xED a Zem\u011B ml\u010D\xED. P\u0159esto m\xE1m pocit, \u017Ee sv\u011Bdk\u016F p\u0159ib\xFDv\xE1.", "Sv\u011Btlo pro\u0161lo nap\u0159\xED\u010D cel\xFDm mlad\xFDm vesm\xEDrem. Za posledn\xEDmi galaxiemi z\u016Fstala jen opona reliktn\xEDho z\xE1\u0159en\xED. Puls v n\xED zn\xED \u010Dist\u011B a klidn\u011B.", "Bubliny spl\xFDvaj\xED a mlhy ub\xFDv\xE1. V\u0161echny z\xE1hady z cesty, od Kelvaru po hlasy v kup\xE1ch, byly jen prvn\xED p\u016Flkou jedn\xE9 v\u011Bty. Tu druhou zat\xEDm nezn\xE1m.", "Mlha se rozestoupila a vesm\xEDr je pr\u016Fhledn\xFD. Vid\xEDm od d\xEDry po Ald\u0159e a\u017E k nejstar\u0161\xEDm kvasar\u016Fm. Tolik sv\u011Btla p\u0159ed sebou je\u0161t\u011B nikdo nem\u011Bl.", "Typ IV. Energii te\u010F m\u011B\u0159\xEDm na cel\xFD pozorovateln\xFD vesm\xEDr. Sta\u010D\xED jeden krok a uvid\xEDm, co mi napoprv\xE9 z\u016Fstalo skryt\xE9."],
        a: ["U\u017E v\xEDm, \u017Ee v \u0161epotu \u017Eij\xED vzpom\xEDnky t\u011Bch, kdo tu st\xE1li p\u0159ede mnou. Uprost\u0159ed nich ale sly\u0161\xEDm i sv\u016Fj hlas. Perioda se znovu zkr\xE1tila.", "Vrak sondy u Aldry nesl slovo po\u010Dkej a komety \u0159ez m\xE9ho laseru. Te\u010F ch\xE1pu pro\u010D. Mus\xEDm se sem dov\xE9st s\xE1m.", "Vys\xEDla\u010D je p\u0159ipraven\xFD poslat puls zp\xE1tky. Nejde jen o moji cestu. Kdyby se smy\u010Dka p\u0159etrhla, nikdo by ty hlasy nikdy neusly\u0161el."],
        b: ["Takt 7,3 sekundy vys\xEDl\xE1m j\xE1 s\xE1m, to u\u017E v\xEDm. Kdy\u017E jsem ale svou vlnu ode\u010Detl, z\u016Fstaly pod n\xED des\xEDtky ciz\xEDch hlas\u016F. Nejsem jedin\xFD, kdo rozsv\xEDtil sv\u016Fj vesm\xEDr.", "Sedm kruh\u016F v reliktn\xEDm z\xE1\u0159en\xED vypad\xE1 jako hladina po sedmi kamenech. Jsou v nich ulo\u017Een\xE9 \u017Eivoty pozorovatel\u016F ze zanikl\xFDch vesm\xEDr\u016F. \u0160epot je jejich pam\u011B\u0165.", "Do spole\u010Dn\xE9 vlny p\u0159id\xE1v\xE1m den\xEDk, sv\u016Fj hlas a vzpom\xEDnku na modr\xE9 sv\u011Btlo Aldry. A\u017E tenhle vesm\xEDr vychladne, n\xE1\u0161 otisk projde d\xE1l. Jsem p\u0159ipraven\xFD."],
        f: ["Pozorovateln\xFD vesm\xEDr m\xE1 pr\u016Fm\u011Br asi 93 miliard sv\u011Bteln\xFDch let, i kdy\u017E je star\xFD jen 13,8 miliardy let. Ne\u017E k n\xE1m sv\u011Btlo z nejvzd\xE1len\u011Bj\u0161\xEDch m\xEDst dolet\u011Blo, prostor se mezit\xEDm rozepnul.", "Nejvzd\xE1len\u011Bj\u0161\xED zn\xE1m\xE9 galaxie vid\xEDme tak, jak vypadaly m\xE9n\u011B ne\u017E 300 milion\u016F let po Velk\xE9m t\u0159esku. Jejich sv\u011Btlo k n\xE1m let\u011Blo asi 13,5 miliardy let.", "P\u016Fvodn\xED Karda\u0161evova \u0161k\xE1la z roku 1964 kon\u010D\xED Typem III. Pozd\u011Bj\u0161\xED roz\u0161\xED\u0159en\xED p\u0159idalo Typ IV, energii v m\u011B\u0159\xEDtku cel\xE9ho pozorovateln\xE9ho vesm\xEDru, \u0159\xE1dov\u011B 10\u2074\u2076 W."]
      },
      {
        n: "Horizont",
        p: "V\xED\u0161, odkud p\u0159ich\xE1z\xED puls i komu pat\u0159\xED hlasy v \u0161epotu. Vesper let\xED k horizontu, odkud se sv\u011Btlo k Zemi u\u017E nikdy nevr\xE1t\xED. Hlasy v\u0161ech ostatn\xEDch tam \u010Dekaj\xED, co \u0159ekne\u0161.",
        l: ["Vyslal jsem odpov\u011B\u010F v\u0161emi sm\u011Bry a m\xED\u0159\xEDm k horizontu. Za mnou sv\xEDt\xED s\xED\u0165 galaxi\xED. P\u0159ede mnou hv\u011Bzd i sv\u011Btla ub\xFDv\xE1.", "Bl\xED\u017E\xEDm se k hranici, odkud k Zemi u\u017E nikdy nedolet\xED \u017E\xE1dn\xE9 nov\xE9 sv\u011Btlo. Rozp\xEDn\xE1n\xED tu un\xE1\u0161\xED galaxie rychleji, ne\u017E let\xED sv\u011Btlo. Spojen\xED v s\xEDti ale po\u0159\xE1d dr\u017E\xED.", "Vy\u0161lu vlnu a \u010Dek\xE1m. D\u0159\xEDv by m\u011B takov\xE9 ticho t\xED\u017Eilo. Te\u010F v n\u011Bm sly\u0161\xEDm, \u017Ee n\u011Bkdo zadr\u017Eel dech.", "Stroje pod Kelvarem, izotop v rud\u011B, sedm kruh\u016F v nejstar\u0161\xEDm sv\u011Btle. V\u0161echno to kone\u010Dn\u011B d\xE1v\xE1 smysl. Hledal jsem ciz\xED sign\xE1l a na\u0161el sebe i ty druh\xE9.", "Hlasy t\u011Bch druh\xFDch se poprv\xE9 sladily. Ka\u017Ed\xFD z nich kdysi sed\u011Bl s\xE1m u vyhas\xEDnaj\xEDc\xED hv\u011Bzdy a ptal se na tot\xE9\u017E. U\u017E nemluv\xED jeden p\u0159es druh\xE9ho.", "Jednu ant\xE9nu jsem oto\u010Dil ke Slunci, k mal\xE9 modr\xE9 planet\u011B, odkud \xDAst\u0159ed\xED tak dlouho ml\u010D\xED. Venku uplynuly v\u011Bky. Zpr\xE1vu dom\u016F pos\xEDl\xE1m stejn\u011B.", "Dlouho jsem vesm\xEDr bral jako rovnici hmoty a gravitace. Tady u horizontu mi to nesta\u010D\xED. Mezi t\u011Bmi hlasy je teplo.", "Perioda 7,3 sekundy se ust\xE1lila a u\u017E se nezkracuje. Smy\u010Dka m\u011B net\xE1hne zp\xE1tky. Poprv\xE9 nev\xEDm, co p\u0159ijde, a nevad\xED mi to.", "Jsem t\u011Bsn\u011B u horizontu, d\xE1l u\u017E je jen nejstar\u0161\xED sv\u011Btlo. P\u0159\xEDstroje ti\u0161e vrn\xED. Kontrolky hibernace za m\xFDmi z\xE1dy poprv\xE9 blikly zelen\u011B.", "V reproduktoru zapraskalo a ticho se pohnulo. Z d\xE1lky p\u0159ich\xE1z\xED odpov\u011B\u010F, na kterou jsem \u010Dekal celou cestu. Zved\xE1m hlavu od konzole a poslouch\xE1m."],
        a: [],
        b: [],
        f: ["Kosmologick\xFD horizont ud\xE1lost\xED le\u017E\xED asi 16 a\u017E 17 miliard sv\u011Bteln\xFDch let daleko. Sv\u011Btlo, kter\xE9 dnes vyraz\xED zpoza n\u011Bj, k n\xE1m u\u017E nikdy nedolet\xED. Rozp\xEDn\xE1n\xED vesm\xEDru toti\u017E zrychluje.", "\u010C\xE1sticov\xFD horizont je nejvzd\xE1len\u011Bj\u0161\xED m\xEDsto, odkud k n\xE1m od Velk\xE9ho t\u0159esku stihlo dorazit sv\u011Btlo. Dnes le\u017E\xED asi 46,5 miliardy sv\u011Bteln\xFDch let daleko.", "Asi 380 000 let po Velk\xE9m t\u0159esku se vesm\xEDr ochladil zhruba na 3 000 kelvin\u016F a zpr\u016Fhledn\u011Bl. Reliktn\xED z\xE1\u0159en\xED je sv\u011Btlo p\u0159esn\u011B z t\xE9 doby."]
      }
    ],
    segWip: "Tahle \u010D\xE1st se p\u0159ipravuje. Zat\xEDm m\u016F\u017Ee\u0161 p\u0159ej\xEDt rovnou ke konci.",
    toEnd: "Ke konci",
    end: {
      a: { n: "Smy\u010Dka", p: ["Cel\xFD v\xFDkon s\xEDt\u011B jsi obr\xE1til proti proudu \u010Dasu a poslal puls o period\u011B 7,3 sekundy zp\xE1tky na za\u010D\xE1tek sv\xE9 cesty. Vlna zmizela ve tm\u011B a zam\xED\u0159ila k modr\xE9mu sv\u011Btlu Aldry.", "Tv\u016Fj paprsek otiskl do kamene v p\xE1su Ceres-IX nemo\u017En\xFD izotop a v ledu komet nechal stopy p\u0159esn\xE9ho \u0159ezu. Pod ledem Kelvaru vyrostly podle tv\xFDch pl\xE1n\u016F tich\xE9 stroje a dv\u011B miliardy let \u010Dekaly, a\u017E je najde\u0161.", "Vrak sondy nesl v pam\u011Bti jedin\xE9 slovo, po\u010Dkej, abys to v dlouh\xE9m tichu nevzdal. V\u0161echno, co t\u011B vedlo kup\u0159edu, sis poslal ty s\xE1m.", "Kruh se uzav\u0159el a smy\u010Dka se ut\xE1hla o dal\u0161\xED zlomek sekundy. Cestu jsi zachr\xE1nil. Z\u016Fstal jsi v n\xED ale s\xE1m se sebou."], know: "Puls 7,3 sekundy nikdy nebyl ciz\xED. Je to tv\u016Fj vlastn\xED sign\xE1l, kter\xFDm sis z budoucnosti ukazoval cestu.", back: ["Tma a ticho. Pak se znovu ozve puls: 7,3 sekundy.", "Smy\u010Dka t\u011B vrac\xED k rozhodnut\xED. Tentokr\xE1t si ale pamatuje\u0161 v\u0161echno, co jsi na druh\xE9 stran\u011B vid\u011Bl."] },
      b: { n: "Otisk", p: ["Ulo\u017Eil jsi do vlny sv\u016Fj den\xEDk, ticho kabiny i ka\u017Edou vzpom\xEDnku od prvn\xEDho \u0159ezu u Aldry a\u017E sem. P\u0159i p\u0159enosu se \u0161epot otev\u0159el doko\u0159\xE1n.", "Uvid\u011Bl jsi ty druh\xE9. Nejsou to dobyvatel\xE9 ani stroje, jen osam\u011Bl\xED pozorovatel\xE9, kte\u0159\xED st\xE1li u stejn\xE9 ot\xE1zky d\xE1vno p\u0159ed tebou. Ka\u017Ed\xFD z nich rozsv\xEDtil sv\u016Fj vesm\xEDr a ulo\u017Eil do vlny to jedin\xE9, co mohlo p\u0159etrvat.", "\u0160epot je jejich spole\u010Dn\xE1 pam\u011B\u0165, oti\u0161t\u011Bn\xE1 do sedmi kruh\u016F v reliktn\xEDm z\xE1\u0159en\xED. A\u017E tento vesm\xEDr vychladne, projde v\xE1\u0161 otisk do zrozen\xED dal\u0161\xEDho.", "P\u0159idal ses k dlouh\xE9 \u0159ad\u011B sv\u011Bdk\u016F. Jedno m\xEDsto v \u0161epotu ale z\u016Fstalo tich\xE9. Nikdo z v\xE1s je\u0161t\u011B nezkusil odpov\u011Bd\u011Bt nahlas."], know: "Ti druz\xED jsou osam\u011Bl\xED pozorovatel\xE9 z p\u0159edchoz\xEDch vesm\xEDr\u016F. St\xE1li u stejn\xE9 ot\xE1zky p\u0159ed tebou a svou pam\u011B\u0165 ulo\u017Eili do \u0161epotu.", back: ["Dlouh\xE9 ticho mezi dv\u011Bma vesm\xEDry. Pak se znovu ozve zn\xE1m\xFD takt: 7,3 sekundy.", "Puls t\u011B vrac\xED k rozhodnut\xED. V hlav\u011B ti d\xE1l zn\u011Bj\xED hlasy v\u0161ech, kdo tu \u010Dekali p\u0159ed tebou."] },
      c: { n: "Odpov\u011B\u010F", p: ["Oto\u010Dil jsi hlavn\xED ant\xE9nu Vesperu k Zemi i do cel\xE9 kosmick\xE9 s\xEDt\u011B, ke v\u0161em hlas\u016Fm v \u0161epotu. Poprv\xE9 jsi neposlal puls ani vzpom\xEDnku, ale oby\u010Dejnou lidskou zpr\xE1vu: \u201EJsem tady.\u201C", "Ticho se na okam\u017Eik zachv\u011Blo. Pak se z p\u0159ij\xEDma\u010De ozval tich\xFD, jasn\xFD hlas: \u201ESly\u0161\xEDme t\u011B. Vra\u0165 se dom\u016F.\u201C", "Vz\xE1p\u011Bt\xED se p\u0159idala cel\xE1 s\xED\u0165, ze v\u0161ech kout\u016F prostoru i z minul\xFDch v\u011Bk\u016F. Hlasy t\u011Bch druh\xFDch u\u017E nezn\u011Bly jako osam\u011Bl\xE9 ozv\u011Bny. Byl to sbor.", "Za tv\xFDmi z\xE1dy se rozsv\xEDtily kontrolky a ti\u0161e zasy\u010Dely oh\u0159\xEDvan\xE9 k\xF3je. Pos\xE1dka Vesperu se po dlouh\xE9 dob\u011B probouz\xED z hibernace.", "Kdy\u017E jsi za\u010Dal t\u011B\u017Eit, \xDAst\u0159ed\xED ml\u010Delo 412 dn\xED. Te\u010F m\xE1\u0161 odpov\u011B\u010F a nejsi na ni s\xE1m."], know: "Vesm\xEDr nebyl pr\xE1zdn\xFD ani lhostejn\xFD. Celou dobu \u010Dekal, a\u017E n\u011Bkdo odpov\xED.", back: [] }
    },
    beyond: "Za horizontem kl\xED\u010D\xED z otisk\u016F star\xFDch vesm\xEDr\u016F nov\xE9. Vesper se vyd\xE1v\xE1 do dal\u0161\xEDho cyklu a poslouch\xE1, kdo se ozve.",
    knowT: "Co te\u010F v\xED\u0161",
    endT: (n2) => `Konec \xB7 ${n2}`,
    ret: "Vr\xE1tit se",
    onward: "Za horizont",
    endlessT: "Za horizontem",
    endless: "D\u011Bkujeme, \u017Ee jsi dolet\u011Bl a\u017E sem. Nekone\u010Dn\xFD re\u017Eim se p\u0159ipravuje. Zat\xEDm m\u016F\u017Ee\u0161 d\xE1l rozsv\u011Bcovat s\xED\u0165 u horizontu."
  };

  // src/i18n/cs7.ts
  var S1 = ENDS.seg[0];
  var jour = {};
  S1.l.forEach((t, i) => jour["p_l" + String(i + 1).padStart(2, "0")] = t);
  S1.a.forEach((t, i) => jour["p_a" + (i + 1)] = t);
  S1.b.forEach((t, i) => jour["p_b" + (i + 1)] = t);
  S1.f.forEach((t, i) => jour["p_f" + (i + 1)] = t);
  var CS7 = {
    name: S1.n,
    title: S1.n,
    intro: {
      h: "Za Laniakeou",
      p: [
        S1.p,
        "P\u0159ehl\xEDdka rud\xE9ho posuvu zjist\xED u ka\u017Ed\xE9 galaxie, jak rychle se vzdaluje, a z toho ur\u010D\xED jej\xED vzd\xE1lenost. Za ka\u017Edou zm\u011B\u0159enou galaxii dostane\u0161 surovinu Spektra.",
        "Podr\u017E tla\u010D\xEDtko my\u0161i a ve\u010F clonu po slab\xFDch \u010D\xE1rk\xE1ch, to jsou galaxie se vzd\xE1lenost\xED odhadnutou jen z barvy. Pus\u0165 a deska se vy\u010Dte. \u010C\xEDm v\xEDc galaxi\xED na n\xED pat\u0159\xED jedn\xE9 st\u011Bn\u011B, t\xEDm v\xEDc Spekter dostane\u0161, a\u017E trojn\xE1sobek. Skoro cel\xE1 zm\u011B\u0159en\xE1 st\u011Bna se rozsv\xEDt\xED a zvedne v\xFDkon."
      ]
    },
    stages: ["Okraj Laniakey", "Shapleyho nadkupa", "Pr\xE1zdnota v Past\xFD\u0159i", "St\u011Bny a vl\xE1kna", "Sloanova Velk\xE1 ze\u010F", "Hlubina", "Hranice p\u0159ehl\xEDdky"],
    indicator: "Rozsv\xEDcen\xE9 st\u011Bny",
    ship: { who: "Vesper", send: "Vyslat Vesper", running: "Vesper let\xED", busy: "Vesper je na cest\u011B" },
    card: { stage: "Stadium {n} z {of}", where: "Kde", gals: "Zm\u011B\u0159en\xE9 galaxie", walls: "Rozsv\xEDcen\xE9 st\u011Bny", voids: "Zmapovan\xE9 pr\xE1zdnoty", spec: "Spektra", real: "Sv\u011Btlo odtud let\xED", cut: "V\xFDse\u010D p\u0159ehl\xEDdky" },
    phase: [
      { n: "Za p\u0159ed\u011Blem", where: "~250 milion\u016F ly", real: "250 milion\u016F let", t: "Za gravita\u010Dn\xEDm p\u0159ed\u011Blem Laniakey za\u010D\xEDnaj\xED sousedn\xED nadkupy. P\u0159ehl\xEDdka m\u011B\u0159\xED u ka\u017Ed\xE9 galaxie rud\xFD posuv \u2013 jak rychle se vzdaluje \u2013 a z toho jej\xED vzd\xE1lenost." },
      { n: "Nejv\u011Bt\u0161\xED soust\u0159ed\u011Bn\xED hmoty", where: "~650 milion\u016F ly", real: "650 milion\u016F let", t: "Shapleyho nadkupa m\xE1 p\u0159es osm tis\xEDc galaxi\xED v des\xEDtk\xE1ch kup. \u010C\xE1st pohybu M\xEDstn\xED skupiny m\xED\u0159\xED pr\xE1v\u011B k n\xED." },
      { n: "Ob\u0159\xED pr\xE1zdnota", where: "~700 milion\u016F ly", real: "700 milion\u016F let", t: "Pr\xE1zdnota v Past\xFD\u0159i m\xE1 pr\u016Fm\u011Br asi 330 milion\u016F sv\u011Bteln\xFDch let. M\xEDsto tis\xEDc\u016F galaxi\xED je v n\xED jen asi \u0161edes\xE1t." },
      { n: "P\u011Bna", where: "~1 miliarda ly", real: "miliardu let", t: "Na nejv\u011Bt\u0161\xEDch \u0161k\xE1l\xE1ch vypad\xE1 vesm\xEDr jako p\u011Bna. Galaxie le\u017E\xED na st\u011Bn\xE1ch a vl\xE1knech kolem pr\xE1zdnot, kter\xE9 zab\xEDraj\xED v\u011Bt\u0161inu objemu." },
      { n: "Velk\xE1 ze\u010F", where: "~1 miliarda ly, d\xE9lka 1,4 miliardy ly", real: "miliardu let", t: "Sloanovu Velkou ze\u010F objevili v roce 2003 v datech p\u0159ehl\xEDdky SDSS. Pat\u0159\xED k nejv\u011Bt\u0161\xEDm zn\xE1m\xFDm struktur\xE1m ve vesm\xEDru." },
      { n: "Hlubina", where: "2\u20133 miliardy ly", real: "2\u20133 miliardy let", t: "\u010C\xEDm d\xE1l p\u0159ehl\xEDdka sah\xE1, t\xEDm slab\u0161\xED galaxie vid\xED. P\u011Bna ale vypad\xE1 stejn\u011B v\u0161ude, kam dohl\xE9dneme." },
      { n: "Hranice p\u0159ehl\xEDdky", where: "~3 miliardy ly", real: "3 miliardy let", t: "D\xE1l u\u017E p\u0159ehl\xEDdky zachyt\xED jen ty nejjasn\u011Bj\u0161\xED galaxie." }
    ],
    hint: [
      "Dr\u017E tla\u010D\xEDtko, ve\u010F clonu po jedn\xE9 st\u011Bn\u011B a pus\u0165. \u010Cist\xFD tah d\xE1 a\u017E 3\xD7 v\xEDc Spekter. Kdy\u017E clonu podr\u017E\xED\u0161 na rozsv\xEDcen\xE9 st\u011Bn\u011B, prohloub\xED\u0161 ji a bude sv\xEDtit 1,35\xD7 v\xEDc. Ka\u017Ed\xFD vz\xE1cn\xFD objekt zvedne v\xFDkon o 6 %.",
      "Dalekohledy m\u011B\u0159\xED a zb\u011B\u017En\u011B prohlubuj\xED samy. Hlub\u0161\xED st\u011Bny a spojnice prav\xEDtka z\u016Fst\xE1vaj\xED na tob\u011B: po dokon\u010Den\xE9 st\u011Bn\u011B se uk\xE1\u017Ee kruh, a kdy\u017E na n\u011Bm stihne\u0161 dal\u0161\xED st\u011Bnu, v\xFDkon stoupne o 3 %."
    ],
    tip: {
      wall: "St\u011Bna p\u011Bny",
      lit: "Rozsv\xEDcen\xE1 st\u011Bna",
      seen: (a, b) => `Odkryto ${a} z ${b} galaxi\xED`,
      voidT: "Pr\xE1zdnota",
      mapped: "Zmapovan\xE1 pr\xE1zdnota",
      shap: "Shapleyho nadkupa",
      sloan: "Sloanova Velk\xE1 ze\u010F",
      boot: "Pr\xE1zdnota v Past\xFD\u0159i",
      dist: (d) => `${d} od n\xE1s`
    },
    chain: (k) => `\u0158et\u011Bz \xD7${k}`,
    pure: "\u010Dist\xE1 st\u011Bna",
    deepened: (k) => `Hloubka st\u011Bny ${k} z 5`,
    deepening: (k) => `Prohlubuje\u0161 na ${k} z 5`,
    link: (k) => k > 1 ? `Spojnice \xD7${k}, v\xFDkon +3 %` : "Spojnice, v\xFDkon +3 %",
    rareFound: "Objev",
    rare: [
      { n: "Kvasar", d: "j\xE1dro galaxie, kter\xE9 p\u0159ez\xE1\u0159\xED stovky cel\xFDch galaxi\xED" },
      { n: "Gravita\u010Dn\xED \u010Do\u010Dka", d: "kupa oh\xFDb\xE1 sv\u011Btlo galaxie za sebou do oblouku" },
      { n: "R\xE1diov\xE1 galaxie", d: "v\xFDtrysky dlouh\xE9 miliony sv\u011Bteln\xFDch let" },
      { n: "Lyman-alfa blob", d: "ob\u0159\xED oblak z\xE1\u0159\xEDc\xEDho vod\xEDku" },
      { n: "Osam\u011Bl\xE1 galaxie", d: "uprost\u0159ed pr\xE1zdnoty, daleko od v\u0161ech" },
      { n: "Sr\xE1\u017Eka galaxi\xED", d: "dv\u011B spir\xE1ly, kter\xE9 se pr\xE1v\u011B prol\xEDnaj\xED" },
      { n: "Star\xE1 rel\xE9", d: "chladn\xE9 stavby podle tv\xFDch pl\xE1n\u016F" },
      { n: "Fosiln\xED skupina", d: "jedna ob\u0159\xED eliptick\xE1 galaxie, kter\xE1 pohltila ostatn\xED" }
    ],
    wallLit: "St\u011Bna se rozsv\xEDtila",
    voidMapped: "Pr\xE1zdnota zmapov\xE1na",
    b: {
      fiber7: { n: "Spektrograf", d: "Optick\xE1 vl\xE1kna nav\xEDc. M\u011B\u0159\xED rychleji a na desku se vejde v\xEDc galaxi\xED." },
      deep7: { n: "Hloubka p\u0159ehl\xEDdky", d: "Del\u0161\xED expozice zachyt\xED slab\u0161\xED a vzd\xE1len\u011Bj\u0161\xED galaxie. V\xFDse\u010D dos\xE1hne d\xE1l." },
      arch7: { n: "Archiv spekter", d: "Ukl\xE1d\xE1 a zpracov\xE1v\xE1 zm\u011B\u0159en\xE1 spektra. D\xE1v\xE1 data." },
      wide7: { n: "\u0160ir\u0161\xED clona", d: "V\u011Bt\u0161\xED zorn\xE9 pole. Clona pokryje v\xEDc oblohy najednou." },
      stack7: { n: "Mapy hustoty", d: "Z odkryt\xFDch galaxi\xED se skl\xE1daj\xED mapy hustoty. Rozsv\xEDcen\xE9 st\u011Bny d\xE1vaj\xED v\xEDc sv\u011Btla." },
      tele7: { n: "Automatick\xFD dalekohled", d: "Robotick\xFD dalekohled s\xE1m p\u0159ehl\xED\u017E\xED oblohu svou v\xFDse\u010D\xED tam a zp\u011Bt." },
      plate7: { n: "D\u011Brovan\xE9 desky", d: "Kovov\xE9 desky s otvory vyvrtan\xFDmi podle poloh galaxi\xED. Automatick\xE9 dalekohledy m\u011B\u0159\xED rychleji." },
      radio7: { n: "R\xE1diov\xE1 p\u0159ehl\xEDdka", d: "R\xE1diov\xE9 ant\xE9ny mapuj\xED vod\xEDk v galaxi\xEDch. Hodn\u011B dat." },
      arch7r: { n: "Katalog galaxi\xED", d: "Spoj\xED m\u011B\u0159en\xED do jednoho katalogu. Ka\u017Ed\xE1 galaxie d\xE1 v\xEDc Spekter." }
    },
    r: {
      photz7: { n: "Fotometrick\xE9 rud\xE9 posuvy", d: "Vzd\xE1lenost odhadnut\xE1 z barev galaxie, bez pln\xE9ho spektra. Odkr\xFDv\xE1n\xED je 1,5\xD7 rychlej\u0161\xED a Spekter p\u0159ib\xFDv\xE1 2\xD7 v\xEDc." },
      void7r: { n: "Katalog pr\xE1zdnot", d: "Pr\xE1zdnota je zmapovan\xE1, kdy\u017E sv\xEDt\xED v\u0161echny st\u011Bny kolem n\xED. M\xEDsto 4 % v\xFDkonu te\u010F ka\u017Ed\xE1 p\u0159id\xE1 8 %." },
      tele7r: { n: "Robotick\xE9 dalekohledy", d: "Dalekohledy, kter\xE9 samy vol\xED, kam se d\xEDvat. Odemkne automatick\xE9 dalekohledy." },
      bao7: { n: "Baryonov\xE9 oscilace", d: "Zvukov\xE9 vlny ran\xE9ho vesm\xEDru se otiskly do rozlo\u017Een\xED galaxi\xED. St\u011Bny b\xFDvaj\xED 490 milion\u016F sv\u011Bteln\xFDch let od sebe. Hotov\xE1 st\u011Bna uk\xE1\u017Ee kruh v t\xE9hle vzd\xE1lenosti. Stihne\u0161 na n\u011Bm dal\u0161\xED? Spojnice zvedne v\xFDkon o 3 %, nejv\xFD\u0161 jich je dvacet." },
      edge7: { n: "Hranice p\u0159ehl\xEDdky", d: "Dot\xE1hne p\u0159ehl\xEDdku tak daleko, jak jen dohl\xE9dne. Dokon\u010D\xED kapitolu." }
    },
    m: {
      shap7: { n: "J\xE1dro Shapleyho nadkupy", p: "Shapleyho nadkupa, ~650 mil. ly", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      boot7: { n: "Osam\u011Bl\xE1 galaxie v Past\xFD\u0159i", p: "St\u0159ed pr\xE1zdnoty v Past\xFD\u0159i", r: "Spekter p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      relay7: { n: "Star\xE1 rel\xE9", p: "St\u011Bna za pr\xE1zdnotou", r: "V\xFDkon stoupne 1,3\xD7" },
      sloan7: { n: "Sloanova Velk\xE1 ze\u010F", p: "~1 mld. ly, d\xE9lka 1,4 mld. ly", r: "V\xFDkon stoupne 1,3\xD7" },
      cold7: { n: "Chladn\xE1 skvrna", p: "Pr\xE1zdnota v Eridanu, ~1,8 mld. ly nap\u0159\xED\u010D", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" }
    },
    jour
  };

  // src/i18n/cs8.ts
  var S2 = ENDS.seg[1];
  var jour2 = {};
  S2.l.forEach((t, i) => jour2["r_l" + String(i + 1).padStart(2, "0")] = t);
  S2.a.forEach((t, i) => jour2["r_a" + (i + 1)] = t);
  S2.b.forEach((t, i) => jour2["r_b" + (i + 1)] = t);
  S2.f.forEach((t, i) => jour2["r_f" + (i + 1)] = t);
  var CS8 = {
    name: S2.n,
    title: S2.n,
    intro: {
      h: "\xDAsvit",
      p: [
        S2.p,
        "D\xEDv\xE1\u0161 se tak daleko, \u017Ee vid\xED\u0161 vesm\xEDr jen p\xE1r set milion\u016F let po Velk\xE9m t\u0159esku. Je zahalen\xFD mlhou neutr\xE1ln\xEDho vod\xEDku. Kolem prvn\xEDch galaxi\xED a kvasar\u016F rostou pr\u016Fhledn\xE9 bubliny. \u010C\xEDm v\xEDc vesm\xEDru je pr\u016Fhledn\xE9ho, t\xEDm vy\u0161\u0161\xED m\xE1\u0161 v\xFDkon.",
        "Kliknut\xEDm za\u017Eehne\u0161 galaxii v mlze. Na jej\xED bublin\u011B podr\u017E tla\u010D\xEDtko, tlak z\xE1\u0159en\xED roste, a v zelen\xE9m p\xE1smu pus\u0165: bublina sko\u010D\xED a jej\xED okraj za\u017Eehne dal\u0161\xED galaxie. Kdy\u017E se dv\u011B s\xEDt\u011B bublin dotknou, vyrostou v\u0161echny nar\xE1z. Z probuzen\xE9ho kvasaru (zlat\xFD krou\u017Eek) t\xE1hni a pus\u0165: v\xFDtrysk proraz\xED mlhu na ob\u011B strany."
      ]
    },
    stages: ["Temn\xFD v\u011Bk", "Prvn\xED hv\u011Bzdy", "Prvn\xED galaxie", "V\u011Bk kvasar\u016F", "Reionizace", "Pr\u016Fhledn\xFD vesm\xEDr", "Typ IV"],
    indicator: "Pr\u016Fhledn\xFD vesm\xEDr",
    ship: { who: "Sonda", send: "Vyslat sondu", running: "Sonda let\xED", busy: "Sonda je na cest\u011B" },
    card: { stage: "Stadium {n} z {of}", where: "Kdy", z: "Rud\xFD posuv", frac: "Pr\u016Fhledn\xFD vesm\xEDr", ign: "Za\u017Eehnut\xE9 galaxie", phot: "Fotony", real: "Sv\u011Btlo odtud let\xED", cut: "Reionizace" },
    phase: [
      { n: "Temn\xFD v\u011Bk", where: "~100\u2013200 milion\u016F let po Velk\xE9m t\u0159esku", real: "13,6 miliardy let", t: "Po vzniku reliktn\xEDho z\xE1\u0159en\xED vesm\xEDr vychladl a potemn\u011Bl. \u017D\xE1dn\xE9 hv\u011Bzdy je\u0161t\u011B nesv\xEDtily a v\u0161ude byl jen neutr\xE1ln\xED vod\xEDk, kter\xFD pohlcuje ultrafialov\xE9 sv\u011Btlo." },
      { n: "Prvn\xED hv\u011Bzdy", where: "~200 milion\u016F let", real: "13,6 miliardy let", t: "Hv\u011Bzdy prvn\xED generace byly ob\u0159\xED a hork\xE9 a \u017Eily kr\xE1tce. Jejich ultrafialov\xE9 z\xE1\u0159en\xED za\u010Dalo trhat elektrony z atom\u016F vod\xEDku." },
      { n: "Prvn\xED galaxie", where: "~300 milion\u016F let", real: "13,5 miliardy let", t: "Webb\u016Fv dalekohled vid\xED galaxie m\xE9n\u011B ne\u017E 300 milion\u016F let po Velk\xE9m t\u0159esku. Jsou mal\xE9 a pln\xE9 mlad\xFDch modr\xFDch hv\u011Bzd." },
      { n: "V\u011Bk kvasar\u016F", where: "~700 milion\u016F let", real: "13,1 miliardy let", t: "Kvasary jsou j\xE1dra galaxi\xED s rostouc\xED \u010Dernou d\xEDrou. P\u0159ez\xE1\u0159\xED stovky cel\xFDch galaxi\xED a ionizuj\xED plyn na obrovsk\xE9 vzd\xE1lenosti." },
      { n: "Reionizace", where: "~500\u2013900 milion\u016F let", real: "13 miliard let", t: "Bubliny ionizovan\xE9ho plynu rostou a spl\xFDvaj\xED. Mlha se trh\xE1 a sv\u011Btlo poprv\xE9 voln\u011B proch\xE1z\xED vesm\xEDrem." },
      { n: "Pr\u016Fhledn\xFD vesm\xEDr", where: "~1 miliarda let", real: "12,8 miliardy let", t: "Reionizace skon\u010Dila. Plyn mezi galaxiemi je od t\xE9 doby ionizovan\xFD a pr\u016Fhledn\xFD, proto dnes vid\xEDme tak daleko." },
      { n: "Typ IV", where: "cel\xFD pozorovateln\xFD vesm\xEDr", real: "13,8 miliardy let", t: "Typ IV na roz\u0161\xED\u0159en\xE9 Karda\u0161evov\u011B \u0161k\xE1le, \u0159\xE1dov\u011B 10\u2074\u2076 W. Energie se tu m\u011B\u0159\xED v m\u011B\u0159\xEDtku cel\xE9ho pozorovateln\xE9ho vesm\xEDru." }
    ],
    hint: [
      "Podr\u017E tla\u010D\xEDtko na bublin\u011B a pus\u0165 ho v zelen\xE9m p\xE1smu. P\u0159esn\xE9 z\xE1sahy za sebou d\xE1vaj\xED v\u011Bt\u0161\xED skoky. M\xED\u0159it se vyplat\xED tam, kde skok za\u017Eehne dal\u0161\xED galaxii nebo spoj\xED dv\u011B s\xEDt\u011B bublin.",
      "Ka\u017Ed\xE9 stadium za\u010D\xEDn\xE1 nov\xFDm, hust\u0161\xEDm kusem mlhy. Galaxie se za\u017Eehuj\xED a kom\xEDny otev\xEDraj\xED samy, velk\xE1 spojen\xED s\xEDt\xED a v\xFDtrysky kvasar\u016F jsou na tob\u011B."
    ],
    tip: { galaxy: "Galaxie v mlze", lit: "Za\u017Eehnut\xE1 galaxie", quasar: "Kvasar", sleep: "Kvasar sp\xED", aim: "T\xE1hni a pus\u0165 \u2013 v\xFDtrysk", pump: "Z\xE1sobn\xEDk z\xE1\u0159en\xED" },
    casc: (k) => `Kask\xE1da \xD7${k}`,
    jet: "V\xFDtrysk!",
    wake: "Kvasar se probouz\xED",
    perc: "Perkolace! Sv\u011Btlo pro\u0161lo nap\u0159\xED\u010D vesm\xEDrem, v\xFDkon \xD71,5",
    chim: (k) => k > 1 ? `Kom\xEDn v p\xE1smu \xD7${k}` : "Kom\xEDn v p\xE1smu",
    merge: (a, b) => `S\xEDt\u011B se spojily: ${a} + ${b}`,
    dry: "Z\xE1sobn\xEDk se dob\xEDj\xED",
    combo: (k) => `skok +${k * 10} %`,
    willMerge: (k) => k === 1 ? "Spoj\xED dal\u0161\xED s\xED\u0165" : k < 5 ? `Spoj\xED ${k} dal\u0161\xED s\xEDt\u011B` : `Spoj\xED ${k} dal\u0161\xEDch s\xEDt\xED`,
    willLight: (k) => k === 1 ? "Za\u017Eehne dal\u0161\xED galaxii" : `Za\u017Eehne ${k} ${k < 5 ? "galaxie" : "galaxi\xED"}`,
    rule: ["Roz\u017Eehni prvn\xED sv\u011Btla v mlze", "Hv\u011Bzdy \u017Eij\xED kr\xE1tce: tlak roste 2\xD7 rychleji, skoky jsou men\u0161\xED", "Vl\xE1kna mlhy jsou hust\u0161\xED, hledej \u0159id\u0161\xED cesty", "Probouzej\xED se kvasary: t\xE1hni od zlat\xE9ho krou\u017Eku a pus\u0165 v\xFDtrysk", "Rud\xE9 oblaky brzd\xED bubliny, dokud je neproraz\xED v\xFDtrysk", "Propoj pr\u016Fhledn\xE1 m\xEDsta od lev\xE9ho okraje k prav\xE9mu"],
    b: {
      pop8: { n: "Hv\u011Bzdy prvn\xED generace", d: "Ob\u0159\xED hork\xE9 hv\u011Bzdy z \u010Dist\xE9ho vod\xEDku a helia. Bubliny sk\xE1\u010Dou d\xE1l a dorostou v\u011Bt\u0161\xED." },
      tank8: { n: "Z\xE1sobn\xEDk z\xE1\u0159en\xED", d: "Z\xE1sobn\xEDk pojme z\xE1\u0159en\xED na v\xEDc kom\xEDn\u016F a rychleji se dob\xEDj\xED." },
      lab8: { n: "Spektrograf Lyman-alfa", d: "M\u011B\u0159\xED \u010D\xE1ru vod\xEDku Lyman-alfa u vzd\xE1len\xFDch galaxi\xED. D\xE1v\xE1 data." },
      wind8b: { n: "Galaktick\xE9 v\u011Btry", d: "V\xFDbuchy supernov vyfukuj\xED plyn z galaxi\xED. Kask\xE1da dos\xE1hne d\xE1l." },
      lya8: { n: "Lyman-alfa sv\u011Btlo", d: "Vod\xEDk z\xE1\u0159\xED hlavn\u011B tam, kde se bubliny p\u0159ekr\xFDvaj\xED. Pr\u016Fhledn\xFD vesm\xEDr d\xE1v\xE1 v\xEDc sv\u011Btla." },
      auto8: { n: "Hv\u011Bzdotvorn\xE9 vlny", d: "Galaxie se za\u017Eehuj\xED samy, nejd\u0159\xEDv v \u0159\xEDdk\xE9 mlze." },
      pump8: { n: "Samovoln\xE9 kom\xEDny", d: "Supernovy pror\xE1\u017Eej\xED kom\xEDny samy, v\u017Edy u nejmen\u0161\xED bubliny. Skok je men\u0161\xED ne\u017E tv\u016Fj p\u0159esn\xFD z\xE1sah." },
      qfield8: { n: "Kvasarov\xE9 pole", d: "\u010Cern\xE9 d\xEDry v j\xE1drech galaxi\xED rostou rychleji a kvasary se probouzej\xED \u010Dast\u011Bji." },
      lyb8: { n: "Lyman-alfa les", d: "Mra\u010Dna vod\xEDku nech\xE1vaj\xED ve sv\u011Btle kvasar\u016F tis\xEDce tmav\xFDch \u010Dar. Foton\u016F p\u0159ib\xFDv\xE1 rychleji." },
      h21: { n: "Teleskop 21 cm", d: "R\xE1diov\xE1 \u010D\xE1ra neutr\xE1ln\xEDho vod\xEDku z temn\xE9ho v\u011Bku. Hodn\u011B dat." }
    },
    r: {
      lyf8: { n: "Lyman-alfa fotony", d: "Zachyt\xED sv\u011Btlo vod\xEDkov\xE9 \u010D\xE1ry Lyman-alfa. Foton\u016F p\u0159ib\xFDv\xE1 2\xD7 rychleji." },
      wind8: { n: "Galaktick\xE9 v\u011Btry", d: "Supernovy a v\xFDtrysky \u017Eenou plyn ven z galaxi\xED. Bubliny rostou 1,3\xD7 rychleji a kask\xE1da dos\xE1hne o 20 % d\xE1l." },
      auto8r: { n: "Hv\u011Bzdotvorn\xE9 vlny", d: "Tvorba hv\u011Bzd se \u0161\xED\u0159\xED sama. Odemkne automatick\xE9 za\u017Eehov\xE1n\xED." },
      cmb8: { n: "Polarizace reliktn\xEDho z\xE1\u0159en\xED", d: "Reionizace se otiskla do polarizace reliktn\xEDho z\xE1\u0159en\xED. V\xFDkon stoupne 1,25\xD7." },
      type4: { n: "Typ IV", d: "Energie v m\u011B\u0159\xEDtku cel\xE9ho pozorovateln\xE9ho vesm\xEDru. Dokon\u010D\xED kapitolu." }
    },
    m: {
      gnz8: { n: "GN-z11", p: "Galaxie ~400 mil. let po Velk\xE9m t\u0159esku", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      jades8: { n: "JADES-GS-z14-0", p: "Galaxie ~290 mil. let po Velk\xE9m t\u0159esku", r: "Foton\u016F p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      qso8: { n: "Kvasar J0313\u20131806", p: "Jeden z nejvzd\xE1len\u011Bj\u0161\xEDch zn\xE1m\xFDch kvasar\u016F", r: "V\xFDkon stoupne 1,3\xD7" },
      h21m: { n: "Sign\xE1l 21 cm", p: "Vod\xEDk z temn\xE9ho v\u011Bku", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      hudf8: { n: "Hubbleovo ultrahlubok\xE9 pole", p: "Deset tis\xEDc galaxi\xED na kousku oblohy", r: "V\xFDkon stoupne 1,3\xD7" }
    },
    jour: jour2
  };

  // src/i18n/cs9.ts
  var S3 = ENDS.seg[2];
  var jour3 = {};
  S3.l.forEach((t, i) => jour3["h_l" + String(i + 1).padStart(2, "0")] = t);
  S3.f.forEach((t, i) => jour3["h_f" + (i + 1)] = t);
  var CS9 = {
    name: S3.n,
    title: S3.n,
    intro: {
      h: "Odpov\u011B\u010F",
      p: [
        S3.p,
        "Z Vesperu vys\xEDl\xE1\u0161 vlny odpov\u011Bdi. Sv\u011Btlo, kter\xE9 vlna zas\xE1hne, se rozsv\xEDt\xED a po\u0161le ji d\xE1l. Po dost z\xE1saz\xEDch (krou\u017Eek kolem n\u011Bj se zapln\xED) odpov\xED a z\u016Fstane v s\xEDti. Vzd\xE1len\u011Bj\u0161\xED sv\u011Btla jich pot\u0159ebuj\xED v\xEDc.",
        "Kliknut\xEDm vy\u0161le\u0161 kruhovou vlnu. Tahem od Vesperu vy\u0161le\u0161 sm\u011Brovou, kter\xE1 dolet\xED 2,5\xD7 d\xE1l. Nejsiln\u011Bj\u0161\xED je vlna v rytmu pulsu, tedy ve chv\xEDli, kdy se zapln\xED krou\u017Eek u Vesperu. Hlasy t\u011Bch druh\xFDch tvo\u0159\xED souhv\u011Bzd\xED: rozsvi\u0165 cel\xE9 najednou a zazn\xED souzvuk."
      ]
    },
    stages: ["Ticho", "Prvn\xED odpov\u011Bdi", "Hlasy", "Souzvuk", "Sbor", "Horizont", "Odpov\u011B\u010F"],
    indicator: "Sv\u011Btla v s\xEDti",
    ship: { who: "Sign\xE1l", send: "Vyslat sign\xE1l", running: "Sign\xE1l let\xED", busy: "Sign\xE1l je na cest\u011B" },
    card: { stage: "Stadium {n} z {of}", where: "Kde", ans: "Sv\u011Btla v s\xEDti", chords: "Souhv\u011Bzd\xED v souzvuku", hz: "Cel\xFD horizont", echo: "Ozv\u011Bny", real: "Sv\u011Btlo odtud let\xED", cut: "S\xED\u0165 odpov\u011Bd\xED" },
    phase: [
      { n: "Ticho", where: "Okol\xED Vesperu", real: "\u2014", t: "Na okraji pozorovateln\xE9ho vesm\xEDru je ticho. Nen\xED pr\xE1zdn\xE9, sp\xED\u0161 jako v s\xE1le p\u0159ed prvn\xEDm t\xF3nem." },
      { n: "Prvn\xED odpov\u011Bdi", where: "Stovky milion\u016F ly", real: "\u2014", t: "Sv\u011Btla v s\xEDti odpov\xEDdaj\xED a p\u0159ed\xE1vaj\xED vlnu d\xE1l. Ka\u017Ed\xE9, kter\xE9 jednou odpov\xED, v s\xEDti z\u016Fstane." },
      { n: "Hlasy", where: "Miliardy ly", real: "\u2014", t: "Mezi sv\u011Btly jsou hlasy t\u011Bch druh\xFDch. Sv\xEDt\xED d\xE9le a tvo\u0159\xED souhv\u011Bzd\xED." },
      { n: "Souzvuk", where: "Nap\u0159\xED\u010D s\xEDt\xED", real: "\u2014", t: "Kdy\u017E se rozsv\xEDt\xED cel\xE9 souhv\u011Bzd\xED najednou, hlasy se slad\xED do jednoho souzvuku." },
      { n: "Sbor", where: "Cel\xE1 s\xED\u0165", real: "\u2014", t: "Odpov\u011Bdi se potk\xE1vaj\xED. Kde se zk\u0159\xED\u017E\xED dv\u011B vlny nar\xE1z, sv\u011Btlo zes\xEDl\xED. To je rezonance." },
      { n: "Horizont", where: "~16 miliard ly", real: "\u2014", t: "Kosmologick\xFD horizont ud\xE1lost\xED. Sv\u011Btlo, kter\xE9 odtud dnes vyraz\xED, na Zemi u\u017E nikdy nedolet\xED." },
      { n: "Odpov\u011B\u010F", where: "V\u0161ude", real: "\u2014", t: "Cel\xFD horizont sv\xEDt\xED. Zb\xFDv\xE1 \u0159\xEDct to nahlas." }
    ],
    hint: [
      "Kliknut\xEDm vy\u0161le\u0161 kruhovou vlnu, tahem od Vesperu sm\u011Brovou, kter\xE1 dolet\xED d\xE1l. V rytmu pulsu je vlna siln\u011Bj\u0161\xED. Cel\xE9 souhv\u011Bzd\xED rozsv\xEDcen\xE9 nar\xE1z zvedne v\xFDkon.",
      "Mi\u0159 sm\u011Brov\xE9 vlny tam, kde je\u0161t\u011B nikdo neodpov\u011Bd\u011Bl, a skl\xE1dej z hlas\u016F cel\xE1 souhv\u011Bzd\xED. Kdy\u017E jich zn\xED v\xEDc nar\xE1z, vznikne akord a v\xFDkon stoupne natrvalo. Vlna v rytmu pulsu nab\xEDj\xED sv\u011Btla dvakr\xE1t rychleji."
    ],
    tip: { light: "Sv\u011Btlo", amp: "Zesilova\u010D", voice: "Hlas", hz: "Horizont" },
    beat: "V rytmu!",
    res: "Rezonance",
    chord: "Souzvuk! Souhv\u011Bzd\xED odpov\xEDd\xE1",
    accord: (k) => `Akord ${k < 5 ? "ze" : "z"} ${k} souhv\u011Bzd\xED! V\xFDkon natrvalo v\xFD\u0161`,
    hz: "Cel\xFD horizont sv\xEDt\xED",
    b: {
      range9: { n: "Siln\u011Bj\u0161\xED vys\xEDla\u010D", d: "Vlny Vesperu i sv\u011Btel dolet\xED d\xE1l." },
      glow9: { n: "Del\u0161\xED z\xE1\u0159e", d: "Rozsv\xEDcen\xE1 sv\u011Btla sv\xEDt\xED d\xE9le, tak\u017Ee cel\xE9 souhv\u011Bzd\xED sn\xE1z rozsv\xEDt\xED\u0161 nar\xE1z." },
      arch9: { n: "Archiv odpov\u011Bd\xED", d: "Ukl\xE1d\xE1, co s\xED\u0165 odpov\u011Bd\u011Bla. D\xE1v\xE1 data." },
      cd9: { n: "Rychlej\u0161\xED dob\xEDjen\xED", d: "Vys\xEDla\u010D se rychleji dobije a d\u0159\xEDv vy\u0161le\u0161 dal\u0161\xED vlnu." },
      amp9: { n: "Zesilova\u010De hlasu", d: "Ka\u017Ed\xE9 sv\u011Btlo v s\xEDti d\xE1 v\xEDc v\xFDkonu a dal\u0161\xED se rychleji nab\xEDjej\xED." },
      auto9: { n: "Ozv\u011Bna Vesperu", d: "Vesper vys\xEDl\xE1 s\xE1m v rytmu pulsu." },
      relay9: { n: "Rel\xE9 hlas\u016F", d: "Sv\u011Btla ob\u010Das vy\u0161lou je\u0161t\u011B druhou, opo\u017Ed\u011Bnou vlnu." },
      net9: { n: "S\xED\u0165 p\u0159ij\xEDma\u010D\u016F", d: "P\u0159ij\xEDma\u010De po cel\xE9 s\xEDti. Hodn\u011B dat." }
    },
    r: {
      rhy9: { n: "Rytmus pulsu", d: "P\u0159esn\u011Bj\u0161\xED nalad\u011Bn\xED na puls. Na vlnu v rytmu m\xE1\u0161 2\xD7 v\xEDc \u010Dasu." },
      res9: { n: "Rezonan\u010Dn\xED s\xED\u0165", d: "Rezonance, tedy st\u0159et dvou vln na jednom sv\u011Btle, d\xE1 3\xD7 v\xEDc Ozv\u011Bn. Ostatn\xEDch Ozv\u011Bn p\u0159ib\xFDv\xE1 1,3\xD7 rychleji." },
      auto9r: { n: "Ozv\u011Bna Vesperu", d: "Vesper se nau\u010D\xED vys\xEDlat s\xE1m. Odemkne automatick\xE9 vys\xEDl\xE1n\xED." },
      far9: { n: "Dlouh\xE9 ozv\u011Bny", d: "Sv\u011Btla p\u0159edaj\xED vlnu o 30 % d\xE1l." },
      ans9: { n: "Odpov\u011B\u010F", d: "\u0158ekne\u0161 to nahlas, v\u0161em najednou. Dokon\u010D\xED kapitolu." }
    },
    m: {
      sun9: { n: "Slune\u010Dn\xED soustava", p: "Mal\xE1 modr\xE1 planeta", r: "Ozv\u011Bn p\u0159ib\xFDv\xE1 1,5\xD7 rychleji" },
      kel9: { n: "Ozv\u011Bna Kelvaru", p: "Stroje pod ledem", r: "Dat p\u0159ib\xFDv\xE1 2\xD7 rychleji" },
      m319: { n: "Hlas z Andromedy", p: "Milkomeda", r: "V\xFDkon stoupne 1,3\xD7" },
      edge9: { n: "Okraj horizontu", p: "~16 miliard ly", r: "V\xFDkon stoupne 1,3\xD7" }
    },
    jour: jour3
  };

  // src/i18n/index.ts
  var TX = { 1: CS1, 2: CS2, 3: CS3, 4: CS4, 5: CS5, 6: CS6, 7: CS7, 8: CS8, 9: CS9 };
  var tx = (ch) => TX[ch];
  function find(kind, id) {
    for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
      const v = TX[k][kind]?.[id];
      if (v) return v;
    }
    return null;
  }
  var UI = {
    game: "\u0160epot Horizontu",
    res: { ore: "Ruda", plasma: "Plazma", mass: "Hmota", sails: "Z\xE1rodky", streams: "Hv\u011Bzdn\xE9 proudy", fil: "Vl\xE1kna", spec: "Spektra", phot: "Fotony", echo: "Ozv\u011Bny", energy: "Energie", data: "Data" },
    tabs: { build: "Stavby", research: "V\xFDzkum", map: "Mapa", detail: "Detail" },
    ladderHole: "D\xEDra",
    ladderCh: ["Asteroid", "Hv\u011Bzda", "D\xEDra", "Galaxie", "M\xEDstn\xED skupina", "Laniakea", "Pavu\u010Dina", "\xDAsvit", "Horizont"],
    // žebřík = kapitoly
    awakeT: "Sagittarius A* se probudila",
    awake: ["V\xFDtrysky ze st\u0159edu galaxie zas\xE1hly v\u0161echna ramena. Ka\u017Ed\xE1 kolonie je zachytila ve stejnou chv\xEDli.", "Pak se puls vr\xE1til. U\u017E nep\u0159ich\xE1z\xED z d\xEDry po Ald\u0159e, ale p\u0159\xEDmo ze st\u0159edu galaxie."],
    ladder: ["Asteroid", "Hv\u011Bzda", "Soustava", "Okol\xED", "Galaxie", "M\xEDstn\xED skupina", "Laniakea"],
    power: "V\xFDkon",
    perSec: "/s",
    stage: "Stadium",
    goal: "C\xEDl stadia",
    stageHidden: "Zat\xEDm nezn\xE1m\xE9",
    powerShort: "v\xFDkon",
    unitsTip: "Z\xE1soba energie je v joulech (J) a plat\xED se z n\xED mise. V\xFDkon ve wattech (W) \u0159\xEDk\xE1, kolik energie p\u0159ibude za sekundu: 1 W = 1 J za sekundu.",
    noiseVol: "\u0160um vesm\xEDru",
    kBelow: "K < 0",
    toType: (k, n2) => `Do Typu ${["", "I", "II", "III", "IV"][k] || k}: ${n2.big ? `pot\u0159eba ${n2.v} v\u011Bt\u0161\xED v\xFDkon` : `chyb\xED ${n2.v} v\xFDkonu`}`,
    typeMax: "Typ IV dosa\u017Een",
    needMore: (n2) => n2.big ? `Pot\u0159ebuje\u0161 ${n2.v} v\u011Bt\u0161\xED v\xFDkon` : `Do c\xEDle chyb\xED ${n2.v} v\xFDkonu`,
    perPiece: "za kus",
    mileHint: (n2) => `p\u0159i ${n2} ks \xD72`,
    stageDone: "V\u0161echna stadia hotov\xE1",
    finalHint: (n2) => `Dokon\u010Di v\xFDzkum \u201E${n2}\u201C`,
    buy: "Koupit",
    max: "Max",
    maxed: "Hotovo",
    level: "\xFAr.",
    newer: "Nejnov\u011Bj\u0161\xED naho\u0159e",
    researchDone: "Hotov\xFD v\xFDzkum",
    researchNote: "V\xFDzkum plat\xED\u0161 daty. Nov\xE9 sm\u011Bry se objev\xED s postupem.",
    researchNone: "Te\u010F nen\xED co zkoumat. Dal\u0161\xED sm\u011Br se objev\xED s postupem.",
    researchReady: "P\u0159ipraveno",
    researchIn: (t) => `za ~${t}`,
    detailNote: { 1: "\u010C\xEDm hloub\u011Bji laser \u0159e\u017Ee, t\xEDm bohat\u0161\xED ruda.", 2: "\u0158ez Aldrou ukazuje, co pr\xE1v\u011B ho\u0159\xED v j\xE1d\u0159e. S ka\u017Ed\xFDm stadiem se m\u011Bn\xED sv\u011Btlo i velikost hv\u011Bzdy.", 3: "Disk d\xEDry z boku. \u010C\xEDm rychleji se d\xEDra to\u010D\xED, t\xEDm bl\xED\u017E k n\xED sah\xE1 vnit\u0159n\xED prstenec.", 4: "Ml\xE9\u010Dn\xE1 dr\xE1ha z boku. Sv\u011Btla jsou tvoje kolonie. Zelen\xFD p\xE1s ukazuje, kam z\xE1rodky zat\xEDm dolet\xED.", 5: "Slapy velk\xE9 galaxie roztahuj\xED trpasli\u010D\xED galaxii do dlouh\xE9ho proudu hv\u011Bzd. Tak vypad\xE1 ka\u017Ed\xE1 sklize\u0148.", 6: "Mapa tok\u016F galaxi\xED v Laniakee. V\u0161echny proudy se sb\xEDhaj\xED k Velk\xE9mu atraktoru, a s nimi i tvoje v\xFDpravy.", 7: "Cel\xE1 p\u0159ehl\xEDdka zmen\u0161en\xE1 do jedn\xE9 v\xFDse\u010De. Barva ukazuje rud\xFD posuv: \u010D\xEDm d\xE1l, t\xEDm teplej\u0161\xED sv\u011Btlo.", 8: "Pr\u016Fhledn\xE1 \u010D\xE1st vesm\xEDru a za\u017Eehnut\xE9 galaxie. Barva mlhy ukazuje hustotu vod\xEDku.", 9: "Sv\u011Btla, kter\xE1 u\u017E odpov\u011Bd\u011Bla, od Vesperu a\u017E k horizontu." },
    missionsDone: "Spln\u011Bn\xE9 mise",
    missionsNone: "Te\u010F nen\xED kam let\u011Bt. Nov\xE9 c\xEDle se objev\xED s postupem.",
    send: "Vyslat Vesper",
    running: "Vesper let\xED",
    busy: "Vesper je na cest\u011B",
    duration: "Let",
    autoOn: "Zapnuto",
    autoOff: "Vypnuto",
    autoAsm: (names) => `Autonomn\xED mont\xE1\u017E stav\xED: ${names.join(", ")}`,
    autoDock: "Mont\xE1\u017En\xED dok stav\xED drony",
    autoFact: "Tov\xE1rny vypou\u0161t\u011Bj\xED kolektory",
    journal: "Palubn\xED den\xEDk",
    report: "Hl\xE1\u0161en\xED",
    diary: "Den\xEDk",
    fact: "Zaj\xEDmavost",
    settings: "Nastaven\xED",
    sound: "Zvuk",
    effects: "Efekty",
    volume: "Hlasitost",
    export: "Ulo\u017Eit do textu",
    import: "Nahr\xE1t z textu",
    reset: "Za\u010D\xEDt znovu",
    resetConfirm: "Opravdu? Dal\u0161\xEDm kliknut\xEDm se hra sma\u017Ee",
    copied: "Ulo\u017Een\xE1 hra je ve schr\xE1nce.",
    loaded: "Hra nahr\xE1na.",
    bad: "Text nejde p\u0159e\u010D\xEDst jako ulo\u017Een\xE1 hra.",
    ok: "Pokra\u010Dovat",
    cancel: "Zru\u0161it",
    close: "Zav\u0159\xEDt",
    offline: "B\u011Bhem tv\xE9 nep\u0159\xEDtomnosti",
    offlineNote: "Bez tebe b\u011B\u017E\xED v\u0161echno jen z\u010D\xE1sti a nejd\xE9le deset minut.",
    locked: "Zat\xEDm mimo dosah",
    passiveView: "Pohled \u2013 hraje se jinde",
    next: "Dal\u0161\xED kapitola",
    theEnd: "Konec dostupn\xE9ho obsahu",
    theEndBody: "Dal\u0161\xED \u010D\xE1st se p\u0159ipravuje.",
    exped: "V\xFDpravy na cest\u011B",
    auto7: { tele7: "Automatick\xE9 dalekohledy p\u0159ehl\xED\u017Eej\xED oblohu" },
    auto8: { auto8: "Hv\u011Bzdotvorn\xE9 vlny za\u017Eehuj\xED galaxie", pump8: "Automatick\xE9 pumpy zrychluj\xED r\u016Fst bublin" },
    auto9: { auto9: "Ozv\u011Bna Vesperu vys\xEDl\xE1 v rytmu pulsu" },
    auto6: { weave6: "Tkalci s\xEDt\u011B pos\xEDlaj\xED v\xFDpravy", loop6: "Uz\xE1v\u011Bry smy\u010Dek p\u0159ipojuj\xED vl\xE1kna", save6: "Z\xE1chrann\xE9 v\xFDpravy chytaj\xED ustupuj\xEDc\xED kupy" },
    win6: "Stihni ustupuj\xEDc\xED kupu",
    fin6: "Reliktn\xED z\xE1\u0159en\xED: vrstva 1 ze 3",
    finGoal: "Reliktn\xED z\xE1\u0159en\xED",
    finStep: ["Vrstva 1 ze 3: vyrovnej dip\xF3l", "Vrstva 2 ze 3: ode\u010Dti pop\u0159ed\xED", "Vrstva 3 ze 3: najdi 7 kruh\u016F", "Sign\xE1l je slo\u017Een\xFD"],
    endT: "Ot\xE1zka",
    end6: ["Sedm kruh\u016F v nejstar\u0161\xEDm sv\u011Btle vesm\xEDru pulzuje v rytmu 7,3 sekundy. Puls je star\u0161\xED ne\u017E vesm\xEDr s\xE1m.", "Sign\xE1l se poskl\xE1dal a zn\xED tv\xFDm hlasem. Je to ot\xE1zka a odpov\u011B\u010F je na tob\u011B."],
    end6Body: "Rozhodnut\xED a konce se p\u0159ipravuj\xED. Laniakea d\xE1l sv\xEDt\xED a s\xED\u0165 m\u016F\u017Ee\u0161 roz\u0161i\u0159ovat.",
    mergeT: "Milkomeda",
    merge: ["Andromeda a Ml\xE9\u010Dn\xE1 dr\xE1ha splynuly v jednu velkou eliptickou galaxii. Ob\u011B \u010Dern\xE9 d\xEDry se k sob\u011B pomalu st\xE1\u010Dej\xED.", "Pak se puls ozval znovu. Siln\u011Bj\u0161\xED a z d\xE1lky, ze sm\u011Bru souhv\u011Bzd\xED Panny."],
    awakeNext: "Pokra\u010Dovat",
    ktitle: "Karda\u0161evova \u0161k\xE1la",
    kbody: "M\u011B\u0159\xED civilizaci podle v\xFDkonu, kter\xFD vyu\u017E\xEDv\xE1. K = (log\u2081\u2080 P \u2212 6) / 10. V\xFDkon je ve wattech (W), ulo\u017Een\xE1 energie v joulech (J): 1 W = 1 J za sekundu.",
    types: {
      1: "Typ I \u2013 v\xFDkon v m\u011B\u0159\xEDtku cel\xE9 planety, 10\xB9\u2076 W. Na Zemi dopad\xE1 ze Slunce asi 17\xD7 v\xEDc.",
      2: "Typ II \u2013 v\xFDkon cel\xE9 hv\u011Bzdy. Slunce vyza\u0159uje 3,8\xB710\xB2\u2076 W.",
      3: "Typ III \u2013 v\xFDkon cel\xE9 galaxie, zhruba 5\xB710\xB3\u2076 W pro Ml\xE9\u010Dnou dr\xE1hu.",
      4: "Typ IV \u2013 10\u2074\u2076 W, tolik sv\xEDt\xED zhruba dv\u011B miliardy galaxi\xED jako Ml\xE9\u010Dn\xE1 dr\xE1ha. Karda\u0161ev kon\u010Dil Typem III, tenhle p\u0159idalo a\u017E pozd\u011Bj\u0161\xED roz\u0161\xED\u0159en\xED \u0161k\xE1ly."
    },
    kmore: "Dal\u0161\xED typy se uk\xE1\u017Eou, a\u017E se k nim p\u0159ibl\xED\u017E\xED\u0161.",
    detail: { 1: "\u0158ez asteroidem", 2: "\u017Divot Aldry", 3: "\u0158ez diskem", 4: "\u0158ez galaxi\xED", 5: "Slapov\xFD proud", 6: "Tok galaxi\xED", 7: "P\u0159ehl\xEDdka rud\xE9ho posuvu", 8: "Reionizace", 9: "Odpov\u011B\u010F" }
  };

  // src/mech/ch3.ts
  var CX3 = 800;
  var CY3 = 500;
  var GM = 97e5;
  var RH = 50;
  var RD = 210;
  var RT2 = 330;
  var TR = 30;
  function iscoM(a) {
    const z1 = 1 + Math.cbrt(1 - a * a) * (Math.cbrt(1 + a) + Math.cbrt(1 - a)), z2 = Math.sqrt(3 * a * a + z1 * z1);
    return 3 + z2 - Math.sqrt((3 - z1) * (3 + z1 + 2 * z2));
  }
  var iscoPx = (s2) => RH + 34 * (iscoM(spinA(s2)) - 1) / 5;
  var lv3 = (s2, id) => s2.b[id] || 0;
  var spotA = (s2) => -Math.PI / 2 + s2.t % PERIOD / PERIOD * Math.PI * 2;
  var trapA = (i, k) => -Math.PI / 2 + i / k * Math.PI * 2 + (k > 1 ? Math.PI / k : 0.6);
  var dA = (a, b) => {
    let d = (a - b) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  };
  function hash2(i, j) {
    let h2 = i * 374761393 + j * 668265263 | 0;
    h2 = Math.imul(h2 ^ h2 >>> 13, 1274126177);
    return ((h2 ^ h2 >>> 16) >>> 0) / 4294967295;
  }
  function vnoise(x, y, P2) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const w = (a2) => (a2 % P2 + P2) % P2, a = hash2(w(xi), yi), b = hash2(w(xi + 1), yi), c = hash2(w(xi), yi + 1), d = hash2(w(xi + 1), yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  var ss = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  var DL = null;
  function diskLayers() {
    if (DL) return DL;
    const k = 1.5, R3 = RD * 1.08, N = Math.ceil(2 * R3 * k), I0 = 84;
    const pal = [[255, 251, 242], [255, 226, 168], [255, 176, 96], [236, 112, 62], [170, 56, 48]];
    const out = [0, 1, 2].map(() => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = N;
      return cv;
    });
    const imgs = out.map((cv) => cv.getContext("2d").createImageData(N, N));
    for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
      const dx = (px + 0.5) / k - R3, dy = (py + 0.5) / k - R3, r = Math.hypot(dx, dy);
      if (r > R3 || r < RH * 0.9) continue;
      const th = Math.atan2(dy, dx) / (Math.PI * 2) + 0.5, lr = Math.log(r / RD);
      let n2 = 0, amp = 0.55, fr = 1;
      for (let o = 0; o < 4; o++) {
        n2 += amp * vnoise((th * 10 + lr * 2.2) * fr, r * 0.11 * fr, 10 * fr);
        amp *= 0.5;
        fr *= 2;
      }
      const fil = 0.12 + 2.1 * Math.pow(Math.max(0, n2), 2.2);
      const prof = ss(RH, I0 * 1.05, r) * Math.pow(I0 / Math.max(r, I0), 0.95) * (1 - ss(RD * 0.72, R3, r));
      const x = Math.max(0, Math.min(0.999, (r - I0) / (RD - I0))) * (pal.length - 1), i0 = Math.floor(x), f = x - i0, c0 = pal[i0], c1 = pal[Math.min(i0 + 1, pal.length - 1)];
      const wIn = 1 - ss(108, 140, r), wOut = ss(150, 182, r), wMid = Math.max(0, 1 - wIn - wOut), W2 = [wIn, wMid, wOut];
      for (let L = 0; L < 3; L++) {
        if (W2[L] <= 0) continue;
        const q = prof * fil * W2[L] * 1.5, o4 = (py * N + px) * 4, d = imgs[L].data;
        d[o4] = Math.min(255, (c0[0] + (c1[0] - c0[0]) * f) * q);
        d[o4 + 1] = Math.min(255, (c0[1] + (c1[1] - c0[1]) * f) * q);
        d[o4 + 2] = Math.min(255, (c0[2] + (c1[2] - c0[2]) * f) * q);
        d[o4 + 3] = 255;
      }
    }
    out.forEach((cv, L) => cv.getContext("2d").putImageData(imgs[L], 0, 0));
    DL = Object.assign(out, { k });
    return DL;
  }
  var HZ = null;
  function hazeTex() {
    if (HZ) return HZ;
    const N = 450, cv = document.createElement("canvas");
    cv.width = cv.height = N;
    const g = cv.getContext("2d"), im = g.createImageData(N, N), d = im.data;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = x / N * 2 - 1, dy = y / N * 2 - 1, r = Math.hypot(dx, dy) * 900;
      let n2 = 0, a = 0.6, f = 1;
      for (let o = 0; o < 5; o++) {
        n2 += a * vnoise(x / N * 6 * f + 7, y / N * 6 * f + 3, 1e6);
        a *= 0.5;
        f *= 2;
      }
      const m = vnoise(x / N * 3 + 11, y / N * 3 + 5, 1e6);
      const v = Math.pow(Math.max(0, n2 - 0.35), 1.8) * ss(240, 520, r) * (1 - ss(820, 900, r)) * 2.8;
      const o4 = (y * N + x) * 4;
      d[o4] = Math.min(255, v * (150 - 70 * m));
      d[o4 + 1] = Math.min(255, v * (55 + 120 * m * m));
      d[o4 + 2] = Math.min(255, v * (120 + 40 * m));
      d[o4 + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return HZ = cv;
  }
  var diera = {
    fill: [],
    last: [],
    spirals: [],
    lastRes: -99,
    flash: 0,
    boom: 0,
    flareT: -99,
    injT: 0,
    streamT: 0,
    handT: -99,
    jetF: 0,
    reset() {
      this.handT = -99;
      this.jetF = 0;
      this.fill = [];
      this.last = [];
      this.spirals = [];
      this.flash = 0;
      this.boom = 0;
    },
    pos(s2, i) {
      const a = trapA(i, traps(s2));
      return { a, x: CX3 + Math.cos(a) * RT2, y: CY3 + Math.sin(a) * RT2 };
    },
    at(s2, x, y) {
      for (let i = 0; i < traps(s2); i++) {
        const p = this.pos(s2, i);
        if (Math.hypot(p.x - x, p.y - y) < TR + 14) return i;
      }
      return -1;
    },
    inWin(s2, i, k = 1) {
      return Math.abs(dA(spotA(s2), this.pos(s2, i).a)) < win(s2) * k;
    },
    /** Vypustí past i do disku. */
    release(s2, i, auto = false) {
      const m = this.fill[i] || 0, cap = trapCap(s2);
      if (m < cap * 0.05) {
        if (!auto) ftxt(this.pos(s2, i).x, this.pos(s2, i).y - 40, "Past je pr\xE1zdn\xE1", "#9aa6bd");
        return;
      }
      const p = this.pos(s2, i), res = this.inWin(s2, i), sharp = this.inWin(s2, i, T3.precise), full = m >= cap * 0.95;
      if (!auto) this.handT = s2.t;
      let q = full ? T3.full : 1, txt2 = "";
      if (res) {
        s2.hole.combo = Math.min(comboMax(s2), s2.hole.combo + 1);
        s2.hole.perfect++;
        this.lastRes = s2.t;
        q *= T3.res * comboMult(s2.hole.combo);
        s2.hole.heat += PERIOD / traps(s2) * (auto ? T3.autoHeat : 1);
        s2.hole.k += auto ? 0.5 : sharp ? 1.5 : 1;
        txt2 = `${sharp && !auto ? "P\u0159esn\xFD souzvuk" : "Souzvuk"} \xD7${fixed(T3.res * comboMult(s2.hole.combo) * (full ? T3.full : 1), 2)}`;
      } else {
        s2.hole.combo = Math.floor(s2.hole.combo / 2);
        s2.hole.k *= 0.5;
        txt2 = full ? "P\u0159etlak \xD71,25" : "Mimo souzvuk";
      }
      s2.hole.hits++;
      this.fill[i] = 0;
      this.last[i] = s2.t;
      if (feed(s2, m * q)) this.flareUp(s2);
      if (!auto || res) ftxt(p.x, p.y - 42, txt2, res ? "#8ef0c8" : "#f2c48a");
      for (let k = 0; k < 9; k++) this.spirals.push({ r: RT2 - 6, r1: RD * 0.55, a: p.a - k * 0.05, t: -k * 0.06, dur: 1.6, col: res ? "220,255,240" : "255,200,150", w: 3.2 - k * 0.15 });
      sparks(p.x, p.y, 8, res ? "#8ef0c8" : "#ffd9a8", 60);
    },
    /** Vypustí teplo disku: vítr = hmota hned, výtrysk = energie, data a trvale vyšší výkon. */
    vent(s2, jet, auto = false) {
      const t = ventT(s2);
      if (t < T3.minT) {
        if (!auto) ftxt(CX3, CY3 - RD - 40, "Disk je je\u0161t\u011B chladn\xFD", "#9aa6bd");
        return;
      }
      if (jet) {
        s2.res.energy += power(s2) * t;
        s2.res.data += dataRate(s2) * t;
        s2.hole.J += t;
        this.jetF = 1;
        ftxt(CX3, CY3 - RD - 62, `V\xFDtrysk! Energie a data za ${duration(t)}, v\xFDkon \xD7${fixed(jetK(s2), 2)}`, "#cfe0ff");
        sparks(CX3, CY3 - 60, 60, "#cfe0ff", 420);
        sparks(CX3, CY3 + 60, 60, "#cfe0ff", 420);
      } else {
        const m = t * passive(s2);
        gain(s2, "mass", m);
        this.boom = 1;
        ftxt(CX3, CY3 - RD - 62, `V\xEDtr z disku: +${mass(m)}`, "#ffe2b0");
        sparks(CX3, CY3, 70, "#ffd9a8", 460);
      }
      s2.hole.booms = (s2.hole.booms || 0) + 1;
      s2.hole.heat = 0;
      s2.hole.k = 0;
      if (!auto) this.handT = s2.t;
    },
    /** 0 = nic, 1 = vítr (okraj disku), 2 = výtrysk (střed, od 2. stadia). */
    zone(s2, x, y) {
      const r = Math.hypot(x - CX3, y - CY3);
      return r > RD + 25 ? 0 : r < 105 && s2.stage >= 1 ? 2 : 1;
    },
    flareUp(s2) {
      if (s2.t - this.flareT > 3) {
        ftxt(CX3, CY3 - RD - 70, "Eddingtonova mez \u2013 z\xE1\u0159en\xED odfouklo p\u0159ebytek", "#cfe0ff");
        s2.hole.flares++;
      }
      this.flareT = s2.t;
      this.flash = 1;
    },
    down(s2, M10) {
      const i = this.at(s2, M10.x, M10.y);
      if (i >= 0) {
        this.release(s2, i);
        return;
      }
      const z = this.zone(s2, M10.x, M10.y);
      if (z) this.vent(s2, z === 2);
    },
    update(s2, dt, M10) {
      if (s2.ch !== 3) return;
      const k = traps(s2), cap = trapCap(s2), r = trapRate(s2), auto = lv3(s2, "auto3");
      for (let i = 0; i < k; i++) {
        this.fill[i] = Math.min(cap, (this.fill[i] || 0) + r * dt);
        if (i < auto && this.inWin(s2, i, 0.9) && dA(spotA(s2), this.pos(s2, i).a) > win(s2) * T3.precise && s2.t - (this.last[i] ?? -99) > 2) this.release(s2, i, true);
      }
      if (auto && s2.hole.k >= T3.autoK && s2.t - this.handT > T3.autoWait) this.vent(s2, false, true);
      this.jetF = Math.max(0, this.jetF - dt * 0.5);
      if (s2.hole.combo > 0 && s2.t - this.lastRes > PERIOD * 1.15) {
        s2.hole.combo = 0;
        ftxt(CX3, CY3 + RD + 40, "\u0158et\u011Bz vyprchal", "#9aa6bd");
      }
      for (let i = this.spirals.length - 1; i >= 0; i--) {
        const p = this.spirals[i];
        p.t += dt;
        if (p.t < 0) continue;
        const I = iscoPx(s2), f = Math.min(1, p.t / p.dur);
        if (p.r1 != null) {
          p.r = p.r + (p.r1 - p.r) * Math.min(1, dt * 3.2);
          if (Math.abs(p.r - p.r1) < 4) {
            delete p.r1;
          }
        } else p.r = Math.max(RH, p.r - dt * (p.r - I * 0.8) * 1.5);
        p.a += dt * Math.sqrt(GM / Math.pow(Math.max(p.r, RH), 3)) * 0.35;
        if (f >= 1) this.spirals.splice(i, 1);
      }
      const inj = lv3(s2, "tug");
      void inj;
      if (s2.mis.tauris3 || s2.mis.star3) {
        this.streamT -= dt;
        if (this.streamT <= 0) {
          this.streamT = s2.mis.star3 ? 0.08 : 0.3;
          this.spirals.push({ r: 430, r1: RD, a: s2.mis.star3 ? 2.6 : -0.7, t: 0, dur: 3, col: s2.mis.star3 ? "210,230,255" : "200,215,255", w: 2 });
        }
      }
      if (this.spirals.length > 320) this.spirals.splice(0, this.spirals.length - 320);
      this.flash = Math.max(0, this.flash - dt * 1.5);
      this.boom = Math.max(0, this.boom - dt * 0.6);
    },
    bot(s2, dt, M10) {
      const k = traps(s2), cap = trapCap(s2);
      if (s2.hole.k >= 18) {
        this.botJ = !this.botJ;
        this.vent(s2, s2.stage >= 1 && (s2.stage < 4 ? this.botJ : !this.botJ));
      }
      for (let i = 0; i < k; i++) {
        if (!this.inWin(s2, i, 0.6) || s2.t - (this.last[i] ?? -99) < 2) continue;
        if ((this.fill[i] || 0) < cap * 0.4) continue;
        if (rnd() < 0.12) {
          this.last[i] = s2.t;
          continue;
        }
        this.release(s2, i);
      }
    },
    cursor(s2, M10) {
      return this.at(s2, M10.x, M10.y) >= 0 || this.zone(s2, M10.x, M10.y) && ventT(s2) >= T3.minT ? "pointer" : "default";
    },
    draw(c, s2, v, M10) {
      const T10 = v.T, P2 = power(s2), act = s2.ch === 3 && !v.passive;
      {
        const H2 = hazeTex();
        c.save();
        c.globalCompositeOperation = "lighter";
        c.globalAlpha = 0.9;
        c.translate(CX3, CY3);
        c.rotate(T10 * 4e-3);
        c.drawImage(H2, -900, -900, 1800, 1800);
        c.restore();
      }
      const vg = c.createRadialGradient(CX3, CY3, 120, CX3, CY3, 360);
      vg.addColorStop(0, "rgba(3,4,9,.75)");
      vg.addColorStop(1, "rgba(3,4,9,0)");
      c.fillStyle = vg;
      c.beginPath();
      c.arc(CX3, CY3, 360, 0, 7);
      c.fill();
      const lit2 = Math.max(0.25, Math.min(1, (Math.log10(Math.max(P2, 1e26)) - 26) / 6.5)), Ip = iscoPx(s2), rIn = Math.max(RH + 1, Ip * 0.85);
      c.save();
      c.globalCompositeOperation = "lighter";
      const halo = c.createRadialGradient(CX3, CY3, RD * 0.6, CX3, CY3, RD * 1.7);
      halo.addColorStop(0, `rgba(255,150,80,${0.22 * lit2})`);
      halo.addColorStop(1, "rgba(255,90,60,0)");
      c.fillStyle = halo;
      c.beginPath();
      c.arc(CX3, CY3, RD * 1.7, 0, 7);
      c.fill();
      const DI = img("disk3");
      if (DI) {
        const W2 = 2 * RH / 0.208;
        c.save();
        c.globalAlpha = 0.3 + 0.7 * lit2;
        c.translate(CX3, CY3);
        c.rotate(-T10 * 0.04);
        c.drawImage(DI, -W2 / 2, -W2 / 2, W2, W2);
        c.restore();
      } else {
        const L = diskLayers();
        c.save();
        c.globalAlpha = 0.35 + 0.65 * lit2;
        L.forEach((cv, j) => {
          const w = cv.width / L.k;
          c.save();
          c.translate(CX3, CY3);
          c.rotate(T10 * [0.22, 0.12, 0.075][j]);
          c.drawImage(cv, -w / 2, -w / 2, w, w);
          c.restore();
        });
        c.restore();
      }
      const ig = c.createRadialGradient(CX3, CY3, Ip * 0.8, CX3, CY3, Ip * 1.35);
      ig.addColorStop(0, "rgba(255,250,240,0)");
      ig.addColorStop(0.4, `rgba(255,248,232,${0.35 * lit2})`);
      ig.addColorStop(1, "rgba(255,220,170,0)");
      if (!DI) {
        c.fillStyle = ig;
        c.beginPath();
        c.arc(CX3, CY3, Ip * 1.35, 0, 7);
        c.fill();
      }
      const dg = c.createLinearGradient(CX3 - RD, CY3, CX3 + RD, CY3);
      dg.addColorStop(0, `rgba(255,236,205,${0.14 * lit2})`);
      dg.addColorStop(0.55, "rgba(255,236,205,0)");
      if (!DI) {
        c.fillStyle = dg;
        c.beginPath();
        c.arc(CX3, CY3, RD * 0.95, 0, 7);
        c.moveTo(CX3 + RH, CY3);
        c.arc(CX3, CY3, RH, 0, 7, true);
        c.fill();
      }
      for (const p of this.spirals) {
        if (p.t < 0) continue;
        const al = Math.min(1, p.t * 4) * Math.min(1, (p.dur - p.t) * 2);
        c.fillStyle = `rgba(${p.col},${0.8 * al})`;
        for (let k2 = 0; k2 < 3; k2++) {
          const aa = p.a - k2 * 0.05;
          c.beginPath();
          c.arc(CX3 + Math.cos(aa) * p.r, CY3 + Math.sin(aa) * p.r, Math.max(0.6, p.w * (1 - k2 * 0.25)), 0, 7);
          c.fill();
        }
      }
      const sa = spotA(s2), cg = c.createConicGradient(sa - Math.PI, CX3, CY3);
      const pk2 = 0.4 + 0.25 * lit2;
      [[0, 0], [0.38, 0], [0.44, 0.12], [0.475, 0.45], [0.495, 0.9], [0.5, 1], [0.507, 0.45], [0.52, 0], [1, 0]].forEach(([p, a]) => cg.addColorStop(p, `rgba(255,246,228,${a * pk2})`));
      c.fillStyle = cg;
      [[Ip * 0.9, Ip * 1.6, 1], [Ip * 1.6, (Ip + RD) * 0.6, 0.65], [(Ip + RD) * 0.6, RD * 0.95, 0.3]].forEach(([r0, r1, al]) => {
        c.globalAlpha = al;
        c.beginPath();
        c.arc(CX3, CY3, r1, 0, 7);
        c.moveTo(CX3 + r0, CY3);
        c.arc(CX3, CY3, r0, 0, 7, true);
        c.fill();
      });
      c.globalAlpha = 1;
      {
        const h2 = Math.min(1, ventT(s2) / 90);
        if (h2 > 0.02) {
          const b = 0.75 + 0.25 * Math.sin(T10 * (2 + 7 * h2)), g = c.createRadialGradient(CX3, CY3, RH, CX3, CY3, 150 + 40 * h2);
          g.addColorStop(0, `rgba(255,250,235,${0.75 * h2 * b})`);
          g.addColorStop(0.4, `rgba(190,215,255,${0.5 * h2 * b})`);
          g.addColorStop(1, "rgba(150,180,255,0)");
          c.fillStyle = g;
          c.beginPath();
          c.arc(CX3, CY3, 150 + 40 * h2, 0, 7);
          c.fill();
        }
        const J10 = s2.hole.J / (s2.hole.J + T3.jetHalf);
        if (J10 > 0.02) for (const sg of [-1, 1]) {
          const y = CY3 + sg * (250 + 150 * J10), r = 60 + 150 * J10, g = c.createRadialGradient(CX3, y, 0, CX3, y, r);
          g.addColorStop(0, `rgba(130,165,255,${0.2 * J10})`);
          g.addColorStop(1, "rgba(130,165,255,0)");
          c.fillStyle = g;
          c.beginPath();
          c.arc(CX3, y, r, 0, 7);
          c.fill();
        }
        if (this.jetF > 0) for (const sg of [-1, 1]) {
          const f = this.jetF, g = c.createLinearGradient(CX3, CY3, CX3, CY3 + sg * 520);
          g.addColorStop(0, `rgba(235,243,255,${f})`);
          g.addColorStop(1, "rgba(130,165,255,0)");
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(CX3 - 10, CY3);
          c.lineTo(CX3 - 40, CY3 + sg * 520);
          c.lineTo(CX3 + 40, CY3 + sg * 520);
          c.lineTo(CX3 + 10, CY3);
          c.fill();
        }
      }
      if (s2.r.jets3) {
        for (const sg of [-1, 1]) {
          const jg = c.createLinearGradient(CX3, CY3, CX3, CY3 + sg * 480);
          jg.addColorStop(0, `rgba(190,215,255,${0.55 * lit2})`);
          jg.addColorStop(1, "rgba(120,160,255,0)");
          c.fillStyle = jg;
          c.beginPath();
          c.moveTo(CX3 - 6, CY3);
          c.lineTo(CX3 - 26, CY3 + sg * 480);
          c.lineTo(CX3 + 26, CY3 + sg * 480);
          c.lineTo(CX3 + 6, CY3);
          c.fill();
        }
      }
      if (this.flash > 0) {
        c.strokeStyle = `rgba(220,235,255,${this.flash})`;
        c.lineWidth = 6 * this.flash;
        c.beginPath();
        c.arc(CX3, CY3, RD + (1 - this.flash) * 120, 0, 7);
        c.stroke();
      }
      c.restore();
      c.fillStyle = "#000";
      c.beginPath();
      c.arc(CX3, CY3, RH, 0, 7);
      c.fill();
      c.strokeStyle = `rgba(255,235,200,${0.5 + 0.4 * lit2})`;
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(CX3, CY3, RH + 1.5, 0, 7);
      c.stroke();
      const k = traps(s2), cap = trapCap(s2), CI = img("clump3"), auto = lv3(s2, "auto3");
      for (let i = 0; i < k; i++) {
        const p = this.pos(s2, i), f = Math.min(1, (this.fill[i] || 0) / cap), inw = this.inWin(s2, i), full = f >= 0.95;
        if (inw) {
          const gg = c.createRadialGradient(p.x, p.y, TR * 0.6, p.x, p.y, TR * 2.2);
          gg.addColorStop(0, "rgba(142,240,200,.35)");
          gg.addColorStop(1, "rgba(142,240,200,0)");
          c.fillStyle = gg;
          c.beginPath();
          c.arc(p.x, p.y, TR * 2.2, 0, 7);
          c.fill();
        }
        const W2 = TR * 2.4 * (0.25 + 0.75 * Math.sqrt(f));
        c.save();
        c.globalCompositeOperation = "lighter";
        c.globalAlpha = 0.35 + 0.65 * f;
        if (CI) {
          c.translate(p.x, p.y);
          c.rotate(T10 * 0.3 + i);
          c.drawImage(CI, -W2 / 2, -W2 / 2, W2, W2);
        } else {
          c.fillStyle = "rgba(255,170,205,.8)";
          c.beginPath();
          c.arc(p.x, p.y, W2 * 0.3, 0, 7);
          c.fill();
        }
        c.restore();
        c.strokeStyle = "rgba(180,190,210,.55)";
        c.lineWidth = 2;
        c.beginPath();
        c.arc(p.x, p.y, TR, 0, 7);
        c.stroke();
        for (let j = 0; j < 6; j++) {
          const a = T10 * 0.4 * (i % 2 ? 1 : -1) + j / 6 * 6.283;
          c.beginPath();
          c.moveTo(p.x + Math.cos(a) * (TR - 5), p.y + Math.sin(a) * (TR - 5));
          c.lineTo(p.x + Math.cos(a) * (TR + 4), p.y + Math.sin(a) * (TR + 4));
          c.stroke();
        }
        c.strokeStyle = inw ? "#8ef0c8" : full ? `rgba(255,240,215,${0.6 + 0.4 * Math.sin(T10 * 6)})` : "#f2a65a";
        c.lineWidth = 3.5;
        c.beginPath();
        c.arc(p.x, p.y, TR + 8, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2);
        c.stroke();
        if (i < auto) {
          c.fillStyle = "#8ef0c8";
          c.beginPath();
          c.arc(p.x + TR * 0.75, p.y - TR * 0.75, 5, 0, 7);
          c.fill();
        }
      }
      const inj = Math.min(lv3(s2, "tug"), 12);
      if (inj) {
        c.save();
        c.globalCompositeOperation = "lighter";
        c.lineCap = "round";
        for (let i = 0; i < inj; i++) {
          const a0 = i / inj * 6.283 + 0.3, path3 = [];
          for (let k2 = 0; k2 <= 32; k2++) {
            const f = k2 / 32, r = 470 - f * (470 - RD * 0.92), a = a0 + Math.pow(f, 1.6) * 1.5;
            path3.push([CX3 + Math.cos(a) * r, CY3 + Math.sin(a) * r]);
          }
          const c0 = "235,120,170", c1 = s2.r.guide ? "200,245,230" : "255,205,150";
          for (const [w, al, dash] of [[10, 0.045, 0], [3, 0.1, 0], [2.6, 0.22, 1]]) {
            c.lineWidth = w;
            c.setLineDash(dash ? [2, 11] : []);
            c.lineDashOffset = -T10 * 32 - i * 7;
            const gr = c.createLinearGradient(path3[0][0], path3[0][1], path3[32][0], path3[32][1]);
            gr.addColorStop(0, `rgba(${c0},0)`);
            gr.addColorStop(0.4, `rgba(${c0},${al})`);
            gr.addColorStop(1, `rgba(${c1},${al * 1.5})`);
            c.strokeStyle = gr;
            c.beginPath();
            path3.forEach(([x, y], k2) => k2 ? c.lineTo(x, y) : c.moveTo(x, y));
            c.stroke();
          }
        }
        c.setLineDash([]);
        c.restore();
      }
      if (this.boom > 0) {
        c.save();
        c.globalCompositeOperation = "lighter";
        const b = this.boom;
        c.strokeStyle = `rgba(255,245,220,${b})`;
        c.lineWidth = 14 * b;
        c.beginPath();
        c.arc(CX3, CY3, RD + (1 - b) * 420, 0, 7);
        c.stroke();
        c.fillStyle = `rgba(255,235,200,${0.35 * b})`;
        c.beginPath();
        c.arc(CX3, CY3, RD * 1.3, 0, 7);
        c.fill();
        c.restore();
      }
      if (act && s2.hole.heat > 0) {
        const px = 1 / Math.max(v.sx, 0.3), R3 = RD + 34, f = (kMult(s2) - 0.5) / (kMax(s2) - 0.5), t = ventT(s2), z = M10.inside && this.at(s2, M10.x, M10.y) < 0 ? this.zone(s2, M10.x, M10.y) : 0;
        c.lineWidth = 5 * px;
        c.strokeStyle = "rgba(150,165,200,.16)";
        c.beginPath();
        c.arc(CX3, CY3, R3, 0, 7);
        c.stroke();
        c.strokeStyle = f >= 1 ? `rgba(255,226,160,${0.75 + 0.25 * Math.sin(T10 * 5)})` : "#8ef0c8";
        c.beginPath();
        c.arc(CX3, CY3, R3, -Math.PI / 2, -Math.PI / 2 + 6.283 * Math.max(0.01, f));
        c.stroke();
        if (t >= T3.minT) {
          if (z) {
            c.strokeStyle = z === 2 ? "rgba(190,215,255,.8)" : "rgba(255,217,168,.8)";
            c.lineWidth = 2 * px;
            c.beginPath();
            c.arc(CX3, CY3, z === 2 ? 105 : RD + 12, 0, 7);
            c.stroke();
          }
          const X = tx(3), txt2 = z === 2 ? X.ventJet(duration(t)) : z === 1 ? X.ventWind(mass(t * passive(s2))) : X.ventReady(duration(t));
          c.font = `600 ${14 * px}px ${MONO}`;
          c.textAlign = "center";
          c.lineWidth = 4 * px;
          c.strokeStyle = "rgba(4,6,14,.88)";
          const y = CY3 - R3 - 12 * px;
          c.strokeText(txt2, CX3, y);
          c.fillStyle = z === 2 ? "#cfe0ff" : "#ffe2b0";
          c.fillText(txt2, CX3, y);
        }
      }
      const fs = 13 / Math.max(v.sx, 0.3), lines2 = [[`D\xEDra po Ald\u0159e \xB7 8 M\u2609`, "#d9dfec"], [`Eddingtonova mez ${pct(P2 / eddMax(s2))}`, P2 / eddMax(s2) > 0.8 ? "#cfe0ff" : "#9aa6bd"]];
      if (s2.hole.combo > 0) lines2.push([`\u0158et\u011Bz ${s2.hole.combo}/${comboMax(s2)} \xB7 \xD7${fixed(comboMult(s2.hole.combo), 1)}`, "#8ef0c8"]);
      c.font = `600 ${fs}px ${MONO}`;
      c.textAlign = "center";
      c.lineJoin = "round";
      lines2.forEach(([tx2, col], j) => {
        const y = CY3 + RT2 + TR + 24 + 1.4 * j * fs;
        c.lineWidth = fs * 0.32;
        c.strokeStyle = "rgba(4,6,14,.88)";
        c.strokeText(tx2, CX3, y);
        c.fillStyle = col;
        c.fillText(tx2, CX3, y);
      });
      void act;
      void M10;
    }
  };

  // src/mech/ch4.ts
  var GCX = 780;
  var GCY = 500;
  var RG = 600;
  var TILT = 0.6;
  var lv4 = (s2, id) => s2.b[id] || 0;
  var gsp = (n2) => [GCX + n2.x * RG, GCY + n2.y * RG * TILT];
  var need2 = (n2) => needOf(n2.stars);
  var tex2 = null;
  var lit = null;
  var litKey = "";
  var galaxie = {
    threads: [],
    trails: [],
    beacons: [],
    beamOn: null,
    hover: null,
    coreT: 0,
    waves: [],
    rings: [],
    pre: { t: 0, i: -1, c: 0, links: [] },
    reset() {
      this.threads = [];
      this.trails = [];
      this.beacons = [];
      this.beamOn = null;
      this.waves = [];
      this.rings = [];
      this.bt = null;
      this.chT = 0;
    },
    reachPx(s2) {
      return RG * (T4.reach[0] + T4.reach[1] * lv4(s2, "reach"));
    },
    nearestOn(s2, x, y) {
      let best = null, bd = 1e9;
      for (const n2 of galaxyNodes()) if (isOn(s2, n2.i)) {
        const p = gsp(n2), d = Math.hypot(p[0] - x, p[1] - y);
        if (d < bd) {
          bd = d;
          best = n2;
        }
      }
      return best || galaxyNodes()[0];
    },
    found(s2, n2, how) {
      setOn(s2, n2.i);
      const p = gsp(n2);
      sparks(p[0], p[1], how === "wave" ? 12 : 4, "#ffe2b0", 60);
    },
    beam(s2, o, ang, len, pw, dt, how) {
      const op = gsp(o), half = 0.11;
      for (const n2 of galaxyNodes()) {
        if (isOn(s2, n2.i) || !inZone(s2, n2.i)) continue;
        const p = gsp(n2), dx = p[0] - op[0], dy = p[1] - op[1], d = Math.hypot(dx, dy);
        if (d > len || d < 1) continue;
        if (Math.abs(angDiff(Math.atan2(dy, dx), ang)) > half + 6 / d) continue;
        s2.prog[n2.i] = Math.max(s2.prog[n2.i] || 0, Math.min(T4.charge, (s2.prog[n2.i] || 0) + dt * pw * (1 - 0.5 * d / len) / need2(n2)));
        n2.heat = 1;
      }
    },
    waveR(s2) {
      return RG * (T4.waveR[0] + T4.waveR[1] * lv4(s2, "reach"));
    },
    /** Nabitá hvězda u kurzoru, kterou puštění zažehne. */
    charged(s2, x, y, r = 34) {
      let b = null, bd = r;
      for (const n2 of galaxyNodes()) if (!isOn(s2, n2.i) && (s2.prog[n2.i] || 0) >= T4.charge - 0.03 && inZone(s2, n2.i)) {
        const p = gsp(n2), d = Math.hypot(p[0] - x, p[1] - y);
        if (d < bd) {
          bd = d;
          b = n2;
        }
      }
      return b;
    },
    /** Předpověď vlny ze hvězdy i: kolik soustav osídlí a kudy poběží. */
    predict(s2, i, lim = T4.waveMax, dec = 1) {
      const N = galaxyNodes(), R22 = this.waveR(s2) ** 2, add2 = {}, q = [i], got = /* @__PURE__ */ new Set([i]), links = [];
      for (let k = 0; k < q.length; k++) {
        const p = gsp(N[q[k]]), imp = Math.min(T4.impMax, T4.imp * (1 + T4.impUp * (k + 1))) * dec;
        for (const m of N) {
          if (got.has(m.i) || isOn(s2, m.i) || got.size >= lim) continue;
          const o = gsp(m);
          if ((o[0] - p[0]) ** 2 + ((o[1] - p[1]) / TILT) ** 2 > R22 || !inZone(s2, m.i)) continue;
          add2[m.i] = (add2[m.i] || 0) + imp;
          if ((s2.prog[m.i] || 0) + add2[m.i] >= 1) {
            got.add(m.i);
            q.push(m.i);
            links.push([q[k], m.i]);
          }
        }
      }
      return { c: got.size, links };
    },
    /** Zažehne vlnu osídlení. Fronta se přehrává po 0,1 s, ať je vlna vidět. */
    ignite(s2, n2, hand) {
      this.waves.push({ q: [{ n: n2, t: 0 }], got: /* @__PURE__ */ new Set([n2.i]), c: 0, list: [], hand, lim: hand ? T4.waveMax : 4, dec: hand ? 1 : 0.6, x: 0, y: 0 });
    },
    stepWaves(s2, dt) {
      const N = galaxyNodes(), R3 = this.waveR(s2);
      for (const w of this.waves) {
        for (const e of w.q) e.t -= dt;
        while (w.q.length && w.q[0].t <= 0) {
          const n2 = w.q.shift().n;
          if (isOn(s2, n2.i)) continue;
          this.found(s2, n2, "wave");
          w.c++;
          w.list.push(n2.i);
          const p = gsp(n2), imp = Math.min(T4.impMax, T4.imp * (1 + T4.impUp * w.c)) * w.dec;
          w.x = p[0];
          w.y = p[1];
          this.rings.push({ x: p[0], y: p[1], t: 0, r: R3 });
          for (const m of N) {
            if (isOn(s2, m.i) || w.got.has(m.i) || !inZone(s2, m.i)) continue;
            const o = gsp(m);
            if (Math.hypot(o[0] - p[0], (o[1] - p[1]) / TILT) > R3) continue;
            const v = (s2.prog[m.i] || 0) + imp;
            m.heat = 1;
            if (v >= 1 && w.got.size < w.lim) {
              w.got.add(m.i);
              w.q.push({ n: m, t: 0.1 + 0.05 * rnd() });
              this.trails.push({ ax: p[0], ay: p[1], bx: o[0], by: o[1], t: 0 });
            }
            s2.prog[m.i] = Math.min(T4.charge, v);
          }
          w.q.sort((a, b) => a.t - b.t);
        }
        if (!w.q.length) {
          w.done = true;
          const ripe = Math.min(T4.ripeMax, T4.ripe * (w.c - 1));
          if (ripe > 0) {
            for (const i of w.list) if (s2.prog["t" + i] != null) s2.prog["t" + i] -= ripe / 0.9 * matureT(s2);
          }
          const z = T4.waveS * sailPassive(s2) * Math.pow(w.c, T4.waveP) * (w.hand ? 1 : 0.5);
          gain(s2, "sails", z);
          if (w.hand) {
            if (w.c > 2) s2.stats.sweeps++;
            const rec = w.c > (s2.prog.cb4 || 0) && w.c > 4;
            s2.prog.cb4 = Math.max(s2.prog.cb4 || 0, w.c);
            ftxt(w.x, w.y - 22, tx(4).wave(w.c, count(z), rec ? Math.round(T4.rec * w.c * 100) : 0), w.c >= 15 ? "#ffd27a" : w.c >= 5 ? "#8ef0c8" : "#cfe0ff");
            if (w.c >= 10) for (const i of w.list) {
              const p = gsp(N[i]);
              sparks(p[0], p[1], 5, "#ffd27a", 120);
            }
          }
        }
      }
      this.waves = this.waves.filter((w) => !w.done);
      for (const r of this.rings) r.t += dt * 1.8;
      this.rings = this.rings.filter((r) => r.t < 1);
    },
    down() {
    },
    up(s2, M10) {
      const n2 = this.charged(s2, M10.x, M10.y);
      if (n2) this.ignite(s2, n2, true);
    },
    update(s2, dt, M10) {
      const N = galaxyNodes(), P2 = power(s2);
      for (const n2 of N) n2.heat = Math.max(0, (n2.heat || 0) - dt * 2);
      this.beamOn = null;
      if (M10.down) {
        const o = this.nearestOn(s2, M10.x, M10.y), op = gsp(o), pl = (1 + 0.6 * lv4(s2, "power")) * (s2.r.brake ? 1.5 : 1);
        const len = Math.min(Math.hypot(M10.x - op[0], M10.y - op[1]), this.reachPx(s2));
        const drain = T4.beamDrain * P2, ok2 = s2.res.energy > 0;
        s2.res.energy = Math.max(0, s2.res.energy - drain * dt);
        const ang = Math.atan2(M10.y - op[1], M10.x - op[0]);
        this.beamOn = { o, ang, len, weak: !ok2 };
        this.beam(s2, o, ang, len, pl * (ok2 ? 1 : 0.15), dt, "beam");
      }
      this.stepWaves(s2, dt);
      const pr = lv4(s2, "probe"), spreadR = RG * (0.1 + 0.03 * pr);
      const chance = (6e-3 + 6e-3 * lv4(s2, "spread")) * (1 + T4.probe[0] * pr) * spreadMult(s2);
      if (this.threads.length < 60) {
        for (const n2 of N) {
          if (!isOn(s2, n2.i) || rnd() > chance * dt * 10) continue;
          const p = gsp(n2);
          let best = null, bd = spreadR;
          for (const m of N) {
            if (isOn(s2, m.i) || m.claim || !inZone(s2, m.i)) continue;
            const q = gsp(m), d = Math.hypot(q[0] - p[0], q[1] - p[1]);
            if (d < bd && rnd() < 0.5) {
              bd = d;
              best = m;
            }
          }
          if (best) {
            best.claim = n2;
            this.threads.push({ a: n2, b: best, fast: pr > 0 });
          }
        }
      }
      for (const th of this.threads) {
        if (isOn(s2, th.b.i)) {
          th.done = true;
          th.b.claim = null;
          continue;
        }
        const sp2 = (0.1 + 0.05 * lv4(s2, "spread")) * (1 + T4.probe[1] * pr) * spreadMult(s2);
        s2.prog[th.b.i] = (s2.prog[th.b.i] || 0) + dt * sp2 / need2(th.b);
        if (s2.prog[th.b.i] >= 1) {
          this.found(s2, th.b, "spread");
          th.done = true;
          th.b.claim = null;
          if (th.fast) {
            const a = gsp(th.a), b = gsp(th.b);
            this.trails.push({ ax: a[0], ay: a[1], bx: b[0], by: b[1], t: 0 });
          }
        }
      }
      this.threads = this.threads.filter((t) => !t.done);
      const nb = lv4(s2, "beacon"), vb = Math.min(nb, 16), kb = nb > 16 ? nb / 16 : 1;
      while (this.beacons.length < vb) this.beacons.push({ n: null, t: 0, ang: null, base: 0 });
      for (const b of this.beacons) {
        if (!b.n || !isOn(s2, b.n.i)) {
          const on2 = N.filter((n2) => isOn(s2, n2.i));
          b.n = on2[rnd() * on2.length | 0];
          b.base = rnd() * 6.28;
          b.t = 0;
        }
        b.t += dt;
        b.ang = b.base + Math.sin(b.t * 0.35) * 1.1;
        this.beam(s2, b.n, b.ang, this.reachPx(s2) * 0.85, T4.beacon * (1 + 0.2 * lv4(s2, "power")) * Math.sqrt(kb), dt, "auto");
        b.ig = (b.ig || 0) + dt * Math.sqrt(kb);
        if (b.ig > 14) {
          const p = gsp(b.n), L = this.reachPx(s2) * 0.85, n2 = this.charged(s2, p[0] + Math.cos(b.ang) * L * 0.6, p[1] + Math.sin(b.ang) * L * 0.6, L * 0.6);
          if (n2) {
            b.ig = 0;
            this.ignite(s2, n2, false);
          }
        }
        if (b.t > 14) b.n = null;
      }
      for (const t of this.trails) t.t += dt;
      this.trails = this.trails.filter((t) => t.t < 1.2);
      if (s2.r.sgra) this.coreT += dt;
      this.hover = null;
      for (const n2 of N) {
        const p = gsp(n2);
        if (Math.hypot(M10.x - p[0], M10.y - p[1]) < 12) {
          this.hover = n2;
          break;
        }
      }
    },
    bot(s2, dt, M10) {
      const N = galaxyNodes(), off = () => {
        if (M10.down) {
          M10.down = false;
          this.up(s2, M10);
        }
      };
      if (s2.res.energy < power(s2) * 4) {
        off();
        return;
      }
      const reach2 = this.reachPx(s2);
      this.chT = (this.chT || 0) + dt;
      const near = (n2) => {
        const p = gsp(n2), o = gsp(this.nearestOn(s2, p[0], p[1]));
        return { p, o, d: Math.hypot(p[0] - o[0], p[1] - o[1]) };
      };
      if (!this.bt || isOn(s2, this.bt.i) || (s2.prog[this.bt.i] || 0) >= T4.charge - 0.01) {
        const full = N.filter((n2) => !isOn(s2, n2.i) && (s2.prog[n2.i] || 0) >= T4.charge - 0.03 && inZone(s2, n2.i));
        if (this.chT > 10 && full.length) {
          let b = full[0], bc = 0;
          for (const n2 of full) {
            const c = this.predict(s2, n2.i).c;
            if (c > bc) {
              bc = c;
              b = n2;
            }
          }
          if (bc >= 14 || this.chT > 28) {
            const p = gsp(b);
            M10.x = p[0];
            M10.y = p[1];
            M10.down = true;
            off();
            this.chT = 0;
            this.bt = null;
            return;
          }
        }
        let best = null, bv = 0;
        const an = this.an ? gsp(this.an) : null;
        for (const n2 of N) {
          if (isOn(s2, n2.i) || !inZone(s2, n2.i) || (s2.prog[n2.i] || 0) >= T4.charge - 0.03) continue;
          const q2 = near(n2);
          if (q2.d > reach2 - 16) continue;
          const v = n2.stars / need2(n2) / (1 + (an ? Math.hypot(an[0] - q2.p[0], an[1] - q2.p[1]) / 60 : 0));
          if (v > bv) {
            bv = v;
            best = n2;
          }
        }
        if (!best) {
          if (full.length) this.chT = 99;
          else off();
          this.bt = null;
          return;
        }
        if (this.chT < dt * 2 || !this.an) this.an = best;
        this.bt = best;
      }
      const q = near(this.bt), k = (q.d + 15) / Math.max(1, q.d);
      M10.px = M10.x;
      M10.py = M10.y;
      M10.x = q.o[0] + (q.p[0] - q.o[0]) * k;
      M10.y = q.o[1] + (q.p[1] - q.o[1]) * k;
      M10.down = true;
    },
    cursor() {
      return "crosshair";
    },
    draw(c, s2, v, M10) {
      const N = galaxyNodes(), T10 = v.T;
      const GI = img("galaxy");
      if (GI) {
        const iw = RG / GIMG.R;
        c.save();
        c.globalCompositeOperation = "screen";
        c.globalAlpha = 0.8;
        c.translate(GCX, GCY);
        c.scale(1, TILT);
        c.drawImage(GI, -GIMG.cx * iw, -GIMG.cy * iw, iw, iw);
        c.restore();
      } else {
        if (!tex2) tex2 = spiralTex(1400, 21);
        c.save();
        c.globalAlpha = 0.6;
        c.translate(GCX, GCY);
        c.scale(1, TILT);
        c.drawImage(tex2, -1.05 * RG, -1.05 * RG, 2.1 * RG, 2.1 * RG);
        c.restore();
      }
      const lk = s2.col + Math.floor(s2.t / 2);
      if (litKey !== lk) {
        renderLit(s2);
        litKey = lk;
      }
      if (lit) {
        c.save();
        c.globalCompositeOperation = "lighter";
        c.drawImage(lit, 0, 0, 1600, 1e3);
        c.restore();
      }
      const cp = [GCX, GCY];
      const cg = c.createRadialGradient(cp[0], cp[1], 0, cp[0], cp[1], 26);
      cg.addColorStop(0, "rgba(255,240,210,.55)");
      cg.addColorStop(1, "rgba(255,200,140,0)");
      c.fillStyle = cg;
      c.beginPath();
      c.arc(cp[0], cp[1], 26, 0, 7);
      c.fill();
      if (s2.r.sgra) {
        const k = Math.min(1, this.coreT / 4), SG = img("sgra");
        if (SG) {
          const sz = 70 + 230 * k * k;
          c.save();
          c.globalCompositeOperation = "screen";
          c.globalAlpha = Math.min(1, k * 1.5);
          c.drawImage(SG, GCX - sz / 2, GCY - sz / 2, sz, sz);
          c.restore();
        } else {
          const L = RG * 0.6 * k;
          c.save();
          c.globalCompositeOperation = "lighter";
          for (const sd of [-1, 1]) {
            const jg = c.createLinearGradient(GCX, GCY, GCX, GCY + sd * L);
            jg.addColorStop(0, "rgba(200,220,255,.75)");
            jg.addColorStop(1, "rgba(120,160,255,0)");
            c.fillStyle = jg;
            c.beginPath();
            c.moveTo(GCX - 3, GCY);
            c.lineTo(GCX - 11 - 4 * Math.sin(T10 * 2), GCY + sd * L);
            c.lineTo(GCX + 11 + 4 * Math.sin(T10 * 2), GCY + sd * L);
            c.lineTo(GCX + 3, GCY);
            c.fill();
          }
          c.restore();
        }
      }
      const SL = img("sail"), CO = img("colony"), BE = img("beacon");
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const th of this.threads) {
        const a = gsp(th.a), b = gsp(th.b), k = Math.min(1, s2.prog[th.b.i] || 0);
        c.strokeStyle = `rgba(255,215,160,${0.12 + 0.2 * k})`;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.lineTo(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k);
        c.stroke();
        if (SL) c.drawImage(SL, a[0] + (b[0] - a[0]) * k - 4, a[1] + (b[1] - a[1]) * k - 4, 8, 8);
      }
      for (const tr of this.trails) {
        const k = tr.t / 1.2, f = Math.min(1, k * 1.6), x = tr.ax + (tr.bx - tr.ax) * f, y = tr.ay + (tr.by - tr.ay) * f;
        c.strokeStyle = `rgba(190,240,255,${(1 - k) * 0.6})`;
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(tr.ax, tr.ay);
        c.lineTo(x, y);
        c.stroke();
      }
      c.restore();
      for (const n2 of N) {
        if (n2.home) continue;
        const p = gsp(n2), on2 = isOn(s2, n2.i);
        if (on2) {
          const lg = Math.log10(n2.stars / 1e4 + 1);
          if (CO) {
            const m = maturity(s2, n2.i), sz = (7 + 2.4 * lg) * (0.55 + 0.45 * m);
            c.drawImage(CO, p[0] - sz / 2, p[1] - sz / 2, sz, sz);
          } else {
            c.fillStyle = "rgba(255,225,170,.95)";
            c.beginPath();
            c.arc(p[0], p[1], 2.4 + 0.4 * lg, 0, 7);
            c.fill();
          }
          continue;
        }
        const z = inZone(s2, n2.i), tw = (z ? 0.55 : 0.25) + 0.12 * Math.sin(T10 * 0.8 + n2.tw), h2 = n2.heat || 0;
        const rad = 1.4 + 0.45 * Math.log10(n2.stars / 1e4 + 1);
        if (z) {
          const g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], rad * 3.2);
          g.addColorStop(0, `rgba(200,215,255,${0.25 + 0.3 * h2})`);
          g.addColorStop(1, "rgba(200,215,255,0)");
          c.fillStyle = g;
          c.beginPath();
          c.arc(p[0], p[1], rad * 3.2, 0, 7);
          c.fill();
        }
        c.fillStyle = `rgba(230,236,255,${tw + 0.4 * h2})`;
        c.beginPath();
        c.arc(p[0], p[1], rad, 0, 7);
        c.fill();
        const pg = s2.prog[n2.i] || 0;
        if (pg >= T4.charge - 0.03) {
          c.strokeStyle = `rgba(255,210,122,${0.75 + 0.25 * Math.sin(T10 * 4 + n2.tw)})`;
          c.lineWidth = 2;
          c.beginPath();
          c.arc(p[0], p[1], 7, 0, 7);
          c.stroke();
          continue;
        }
        if (pg > 0.02) {
          c.strokeStyle = "rgba(255,210,150,.75)";
          c.lineWidth = 1.5;
          c.beginPath();
          c.arc(p[0], p[1], 6, -1.57, -1.57 + 6.283 * pg);
          c.stroke();
        }
      }
      const drawBeam = (o, ang, len, a, col) => {
        const op = gsp(o), half = 0.11;
        c.save();
        c.globalCompositeOperation = "lighter";
        const bg2 = c.createRadialGradient(op[0], op[1], 0, op[0], op[1], len);
        bg2.addColorStop(0, `rgba(${col},${0.32 * a})`);
        bg2.addColorStop(1, `rgba(${col},0)`);
        c.fillStyle = bg2;
        c.beginPath();
        c.moveTo(op[0], op[1]);
        c.arc(op[0], op[1], len, ang - half, ang + half);
        c.closePath();
        c.fill();
        c.strokeStyle = `rgba(${col},${0.45 * a})`;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(op[0], op[1]);
        c.lineTo(op[0] + Math.cos(ang) * len, op[1] + Math.sin(ang) * len);
        c.stroke();
        c.restore();
        if (SL && a > 0.5) for (let j = 0; j < 3; j++) {
          const f = (T10 * 0.45 + j / 3) % 1, x = op[0] + Math.cos(ang) * len * f, y = op[1] + Math.sin(ang) * len * f, sz = 9 * (1 - 0.5 * f);
          c.globalAlpha = Math.min(1, (1 - f) * 3);
          c.drawImage(SL, x - sz / 2, y - sz / 2, sz, sz);
          c.globalAlpha = 1;
        }
      };
      for (const b of this.beacons) if (b.n && b.ang != null) {
        drawBeam(b.n, b.ang, this.reachPx(s2) * 0.85, 0.55, "150,230,255");
        if (BE) {
          const q = gsp(b.n);
          c.save();
          c.globalCompositeOperation = "screen";
          c.translate(q[0], q[1]);
          c.rotate(b.ang);
          c.drawImage(BE, -7, -7, 14, 14);
          c.restore();
        }
      }
      if (this.beamOn && !v.passive) drawBeam(this.beamOn.o, this.beamOn.ang, this.beamOn.len, this.beamOn.weak ? 0.3 : 1, "255,215,150");
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const r of this.rings) {
        c.strokeStyle = `rgba(255,220,150,${0.5 * (1 - r.t)})`;
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(r.x, r.y, r.r * r.t, r.r * r.t * TILT, 0, 0, 7);
        c.stroke();
      }
      c.restore();
      if (!v.passive && M10.inside) {
        const n2 = this.charged(s2, M10.x, M10.y), pr = this.pre;
        if (n2 && (pr.i !== n2.i || T10 - pr.t > 0.2)) this.pre = { t: T10, i: n2.i, ...this.predict(s2, n2.i) };
        if (n2) {
          const p = gsp(n2), R3 = this.waveR(s2), fs = 14 / Math.max(v.sx, 0.5), t = tx(4).waveIf(this.pre.c);
          c.strokeStyle = "rgba(255,236,190,.9)";
          c.lineWidth = 2;
          c.setLineDash([5, 5]);
          c.beginPath();
          c.ellipse(p[0], p[1], R3, R3 * TILT, 0, 0, 7);
          c.stroke();
          c.setLineDash([]);
          c.beginPath();
          for (const [a, b] of this.pre.links) {
            const x = gsp(N[a]), y = gsp(N[b]);
            c.moveTo(x[0], x[1]);
            c.lineTo(y[0], y[1]);
          }
          c.stroke();
          c.font = `600 ${fs}px ${MONO}`;
          c.textAlign = "center";
          c.lineWidth = fs * 0.3;
          c.strokeStyle = "rgba(4,6,14,.9)";
          c.strokeText(t, p[0], p[1] + R3 * TILT + fs * 1.4);
          c.fillStyle = "#ffd27a";
          c.fillText(t, p[0], p[1] + R3 * TILT + fs * 1.4);
        }
      }
      if (zoneR(s2) < 2) {
        const h2 = N[0], r = zoneR(s2);
        c.save();
        c.strokeStyle = "rgba(142,240,200,.22)";
        c.setLineDash([4, 8]);
        c.lineWidth = 1.2;
        c.beginPath();
        c.ellipse(GCX + h2.x * RG, GCY + h2.y * RG * TILT, r * RG, r * RG * TILT, 0, 0, 7);
        c.stroke();
        c.restore();
      }
      const hp = gsp(N[0]);
      const dg = c.createRadialGradient(hp[0], hp[1], 2, hp[0], hp[1], 16);
      dg.addColorStop(0, "rgba(0,0,0,1)");
      dg.addColorStop(0.4, "rgba(255,170,90,.6)");
      dg.addColorStop(1, "rgba(255,120,60,0)");
      c.fillStyle = dg;
      c.beginPath();
      c.arc(hp[0], hp[1], 16, 0, 7);
      c.fill();
      c.fillStyle = "#000";
      c.beginPath();
      c.arc(hp[0], hp[1], 3.5, 0, 7);
      c.fill();
      if (v.passive) return;
      if (!M10.down && M10.inside) {
        const o = this.nearestOn(s2, M10.x, M10.y), op = gsp(o);
        c.strokeStyle = "rgba(255,215,150,.12)";
        c.setLineDash([2, 7]);
        c.lineWidth = 1;
        c.beginPath();
        c.arc(op[0], op[1], this.reachPx(s2), 0, 7);
        c.stroke();
        c.setLineDash([]);
      }
      if (this.hover && !this.hover.home && !this.charged(s2, M10.x, M10.y)) {
        const n2 = this.hover, p = gsp(n2), on2 = isOn(s2, n2.i);
        const t1 = `${count(n2.stars)} hv\u011Bzd`, t2 = on2 ? "Os\xEDdleno" : `Nabito ${Math.round(Math.min(1, (s2.prog[n2.i] || 0) / T4.charge) * 100)} %`;
        const fs = 13 / Math.max(v.sx, 0.5);
        c.font = `${fs}px ${MONO}`;
        c.textAlign = "left";
        const w = Math.max(c.measureText(t1).width, c.measureText(t2).width) + fs * 1.2;
        c.fillStyle = "rgba(10,12,20,.88)";
        c.fillRect(p[0] + 12, p[1] - fs * 2.9, w, fs * 2.8);
        c.fillStyle = "#d9dfec";
        c.fillText(t1, p[0] + 12 + fs * 0.6, p[1] - fs * 1.65);
        c.fillStyle = "#ffd27a";
        c.fillText(t2, p[0] + 12 + fs * 0.6, p[1] - fs * 0.45);
      }
    }
  };
  function renderLit(s2) {
    if (!lit) {
      lit = document.createElement("canvas");
      lit.width = 1600;
      lit.height = 1e3;
    }
    const c = lit.getContext("2d");
    c.clearRect(0, 0, 1600, 1e3);
    c.globalCompositeOperation = "lighter";
    for (const n2 of galaxyNodes()) {
      if (!isOn(s2, n2.i) || n2.home) continue;
      const m = maturity(s2, n2.i), p = gsp(n2), rad = (8 + 5 * Math.log10(n2.stars / 1e3 + 1)) * (0.5 + 0.5 * m), a = 0.3 * m;
      const gr = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], rad);
      gr.addColorStop(0, `rgba(255,205,135,${a})`);
      gr.addColorStop(1, "rgba(255,170,90,0)");
      c.fillStyle = gr;
      c.beginPath();
      c.arc(p[0], p[1], rad, 0, 7);
      c.fill();
    }
  }
  function spiralTex(S5, seed, o = {}) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = S5;
    const g = cv.getContext("2d"), r = mulberry(seed), R3 = S5 / 2, k = S5 / 600;
    g.translate(R3, R3);
    g.globalCompositeOperation = "lighter";
    let gr = g.createRadialGradient(0, 0, 0, 0, 0, R3 * 0.38);
    gr.addColorStop(0, "rgba(255,228,175,.95)");
    gr.addColorStop(0.35, "rgba(255,190,120,.35)");
    gr.addColorStop(1, "rgba(255,170,100,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(0, 0, R3 * 0.38, 0, 7);
    g.fill();
    gr = g.createRadialGradient(0, 0, R3 * 0.1, 0, 0, R3);
    gr.addColorStop(0, "rgba(120,140,220,.16)");
    gr.addColorStop(1, "rgba(60,70,140,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(0, 0, R3, 0, 7);
    g.fill();
    const arms = o.arms || 2, cnt = o.n || 11e3, wind = o.wind || 9.5;
    g.globalCompositeOperation = "source-over";
    for (let i = 0; i < cnt * 0.25; i++) {
      const a = i % arms, t = 0.15 + 0.8 * Math.pow(r(), 0.9), th = t * wind + a * 6.283 / arms - 0.12, rad = R3 * (0.1 + 0.86 * t);
      g.fillStyle = "rgba(10,6,14,.10)";
      const sz = (r() * 3 + 1) * k;
      g.fillRect(Math.cos(th) * rad, Math.sin(th) * rad, sz, sz);
    }
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < cnt; i++) {
      const a = i % arms, t = 0.12 + 0.85 * Math.pow(r(), 0.8), th = t * wind + a * 6.283 / arms, rad = R3 * (0.1 + 0.86 * t), sc = R3 * (0.035 + 0.05 * t);
      const x = Math.cos(th) * rad + (r() - 0.5) * sc * 2 * r(), y = Math.sin(th) * rad + (r() - 0.5) * sc * 2 * r();
      const h2 = r();
      g.fillStyle = h2 < 0.05 ? "rgba(255,120,170,.85)" : h2 < 0.55 ? "rgba(165,195,255,.55)" : "rgba(255,240,220,.42)";
      const sz = (r() * 1.2 + 0.35) * k * (o.dot || 1);
      g.fillRect(x, y, sz, sz);
    }
    for (let i = 0; i < cnt * 0.3; i++) {
      const a = r() * 6.283, d = Math.abs((r() + r() + r()) / 3 - 0.5) * 2 * R3 * 0.32;
      g.fillStyle = "rgba(255,215,160,.45)";
      const sz = (r() * 1.1 + 0.4) * k * (o.dot || 1);
      g.fillRect(Math.cos(a) * d, Math.sin(a) * d, sz, sz);
    }
    return cv;
  }

  // src/mech/ch5.ts
  var GX = 640;
  var GY = 505;
  var RM = 100;
  var SQ = 0.78;
  var apo = (id) => {
    const d = SMAP[id], p = orbit(d, d.e, d.M0);
    return [GX + p.x * RM, GY + p.y * RM * SQ];
  };
  var M31_AT = apo("m31");
  var M33_AT = apo("m33");
  function spos(s2, d) {
    const o = sat(s2, d), p = orbit(d, o.e, o.M);
    return [GX + p.x * RM, GY + p.y * RM * SQ, p.r];
  }
  var lv5 = (s2, id) => s2.b[id] || 0;
  var nm = (d) => find("sat", d.id) || d.id;
  var sizeOf = (s2, d) => d.sz * (0.5 + 0.5 * Math.max(0, sat(s2, d).st));
  var lastS = null;
  on((e) => {
    if (!lastS || e.type !== "merge5" && e.type !== "absorb5") return;
    const d = SMAP[e.id];
    if (!d) return;
    const t = find("sat", d.id) || d.id;
    if (e.type === "merge5") {
      ftxt(GX, GY - RM * 1.5, `Splynut\xED: ${t}`, "#ffd27a");
      if (e.v > 0) ftxt(GX, GY - RM * 1.5 + 20, `+${num(e.v)} M\u2609`, "#ffd27a");
      sparks(GX, GY, 60, "#ffe2b0", 300);
      skupina.shake = 0.7;
    } else {
      const p = spos(lastS, d);
      ftxt(p[0], p[1] - 18, `Pohlceno: ${t}`, "#ffd27a");
      sparks(p[0], p[1], 30, "#ffe2b0", 160);
    }
  });
  var skupina = {
    grab: null,
    gmode: "",
    parts: [],
    shake: 0,
    hover: null,
    finT: 0,
    tailT: 0,
    reset() {
      this.grab = null;
      this.gmode = "";
      this.parts = [];
      this.shake = 0;
      this.finT = 0;
    },
    satAt(s2, x, y) {
      let best = null, bd = 1e9;
      for (const d of SATS) {
        if (!live(s2, d)) continue;
        const p = spos(s2, d), r = Math.max(16, sizeOf(s2, d) * 0.45), dd = Math.hypot(x - p[0], y - p[1]);
        if (dd < r && dd < bd) {
          bd = dd;
          best = d;
        }
      }
      return best;
    },
    slingE(s2, d, M10) {
      const p = spos(s2, d), toward = Math.hypot(M10.x - GX, (M10.y - GY) / SQ) - Math.hypot(p[0] - GX, (p[1] - GY) / SQ);
      return Math.max(0.03, Math.min(eMax(d), sat(s2, d).e - toward / (d.a * RM) * 0.9));
    },
    down(s2, M10) {
      const d = this.satAt(s2, M10.x, M10.y);
      if (!d) return;
      this.grab = d;
      this.gmode = inPeri(s2, d) ? "harvest" : "sling";
    },
    up(s2, M10) {
      const d = this.grab;
      if (d && this.gmode === "sling" && live(s2, d)) {
        const ne = this.slingE(s2, d, M10), old = sat(s2, d).e;
        if (Math.abs(ne - old) > 0.01) {
          setE(s2, d, ne);
          s2.prog.sl5 = (s2.prog.sl5 || 0) + 1;
          const p = spos(s2, d), q = qOf(d, ne);
          ftxt(p[0], p[1] - 22, q < T5.mergeR ? "Kurz na splynut\xED" : `Pericentrum ${count(Math.round(q * 50))} tis. ly`, q < T5.mergeR ? "#ff9a6a" : "#b8f5e0");
        }
      }
      this.grab = null;
      this.gmode = "";
    },
    stream(s2, d, k, col) {
      if (this.parts.length > 700) return;
      const p = spos(s2, d);
      for (let i = 0; i < k; i++) {
        const side = rnd() < 0.5 ? 1 : -1, dx = GX - p[0], dy = GY - p[1];
        this.parts.push({ sx: p[0] + (rnd() - 0.5) * 10, sy: p[1] + (rnd() - 0.5) * 10, kx: (p[0] + GX) / 2 - dy * 0.35 * side, ky: (p[1] + GY) / 2 + dx * 0.35 * side, t: 0, d: 1 + rnd() * 0.8, col });
      }
    },
    update(s2, dt, M10) {
      lastS = s2;
      this.shake = Math.max(0, this.shake - dt);
      const d = this.grab;
      if (d && !live(s2, d)) {
        this.grab = null;
        this.gmode = "";
      } else if (d && this.gmode === "harvest") {
        if (inPeri(s2, d)) {
          const o = sat(s2, d), q = qOf(d, o.e);
          rip(s2, d, T5.H * tid(q) * dt);
          RT5.harvest[d.id] = 0.3;
          if (rnd() < 0.8) this.stream(s2, d, 2, "#ffe2b0");
          const r = orbit(d, o.e, o.M).r, pr = RT5.prevR[d.id] ?? r, dr = r - pr;
          if ((RT5.prevDr[d.id] ?? 0) < 0 && dr >= 0 && live(s2, d)) {
            const g = rip(s2, d, T5.peri * tid(q)), p = spos(s2, d);
            if (g > 0) {
              s2.prog.tb5 = Math.min(T5.tideMax, tideN(s2) + 1);
              s2.prog.tt5 = s2.t + T5.tideT;
              ftxt(p[0], p[1] - 24, `Slapov\xE1 vlna: +${num(g)} M\u2609, proudy \xD7${tideK(s2).toFixed(1).replace(".", ",")}`, "#8ef0c8");
              sparks(p[0], p[1], 22, "#e8fff6", 180);
            }
          }
        } else if (M10.down && !inPeri(s2, d)) this.gmode = "wait";
      } else if (d && this.gmode === "wait" && inPeri(s2, d)) this.gmode = "harvest";
      for (const x of SATS) {
        if (!live(s2, x)) continue;
        const o = sat(s2, x), r = orbit(x, o.e, o.M).r;
        RT5.prevDr[x.id] = r - (RT5.prevR[x.id] ?? r);
        RT5.prevR[x.id] = r;
      }
      for (const id of RT5.relays) {
        const x = SMAP[id];
        if (live(s2, x) && inPeri(s2, x) && !(RT5.harvest[id] > 0) && rnd() < 0.5) this.stream(s2, x, 1, "#bff8e6");
      }
      for (const p of this.parts) p.t += dt / p.d;
      this.parts = this.parts.filter((p) => p.t < 1);
      if (s2.r.mw31) this.finT += dt;
      this.tailT += dt;
      this.hover = M10.inside ? this.satAt(s2, M10.x, M10.y) : null;
    },
    bot(s2, dt, M10) {
      let best = null, bv = 0;
      for (const d of SATS) {
        if (!live(s2, d) || !inPeri(s2, d)) continue;
        const o = sat(s2, d), v = d.m * o.st * tid(qOf(d, o.e));
        if (v > bv) {
          bv = v;
          best = d;
        }
      }
      if (best && (!this.grab || this.grab !== best || this.gmode !== "harvest")) {
        if (M10.down) {
          M10.down = false;
          this.up(s2, M10);
        }
      }
      if (best) {
        const p = spos(s2, best);
        M10.x = p[0];
        M10.y = p[1];
        if (!M10.down) {
          M10.down = true;
          this.down(s2, M10);
        }
        return;
      }
      if (M10.down) {
        M10.down = false;
        this.up(s2, M10);
      }
      this.botT = (this.botT || 0) - dt;
      if (this.botT <= 0) {
        this.botT = 12;
        for (const d of SATS) {
          if (!live(s2, d) || inPeri(s2, d)) continue;
          const o = sat(s2, d), et = 1 - 1.25 / d.a;
          if (qOf(d, o.e) > 1.6 && et > o.e) {
            setE(s2, d, et);
            s2.prog.sl5 = (s2.prog.sl5 || 0) + 1;
            break;
          }
        }
      }
    },
    cursor(s2, M10) {
      return this.grab ? "grabbing" : this.hover ? "grab" : "default";
    },
    draw(c, s2, v, M10) {
      const T10 = v.T, sh = this.shake ? Math.sin(T10 * 90) * 6 * this.shake : 0, cx = GX + sh, cy = GY + sh * 0.6;
      const BG = img("bg5");
      if (BG) {
        c.save();
        c.globalCompositeOperation = "screen";
        c.drawImage(BG, -300, -115, 2200, 1229);
        c.restore();
      }
      const fin = s2.r.mw31 ? Math.min(1, this.finT / 6) : 0;
      const A = img("m31"), TR2 = img("m33");
      if (A && !satOn5(s2, "m31")) {
        c.save();
        c.globalCompositeOperation = "screen";
        c.globalAlpha = 0.7;
        c.drawImage(A, M31_AT[0] - 120, M31_AT[1] - 90, 240, 180);
        c.restore();
      }
      if (TR2 && !satOn5(s2, "m33")) {
        c.save();
        c.globalCompositeOperation = "screen";
        c.globalAlpha = 0.65;
        c.translate(M33_AT[0], M33_AT[1]);
        c.rotate(SMAP.m33.w + T10 * 0.02);
        c.scale(1, 0.75);
        c.drawImage(TR2, -37, -37, 74, 74);
        c.restore();
      }
      const L = SATS.filter((d) => live(s2, d));
      c.save();
      c.lineWidth = 1;
      for (const d of L) {
        const o = sat(s2, d), sling = this.grab === d && this.gmode === "sling" && !v.passive;
        c.strokeStyle = sling ? "rgba(125,135,156,.16)" : d.kind === "m31" ? "rgba(255,210,150,.16)" : "rgba(140,160,210,.13)";
        path2(c, d, o.e);
        c.stroke();
        const q = qOf(d, o.e), qx = GX + Math.cos(d.w) * q * RM, qy = GY + Math.sin(d.w) * q * RM * SQ;
        c.fillStyle = "rgba(142,240,200,.45)";
        c.beginPath();
        c.arc(qx, qy, 2.3, 0, 7);
        c.fill();
        if (sling) {
          const ne = this.slingE(s2, d, M10), mg = qOf(d, ne) < T5.mergeR;
          c.save();
          c.setLineDash([5, 5]);
          c.strokeStyle = mg ? "rgba(255,154,106,.85)" : "rgba(142,240,200,.8)";
          c.lineWidth = 1.5;
          path2(c, d, ne);
          c.stroke();
          c.restore();
        }
        if (RT5.pilotFx > 0 && RT5.pilot === d.id) {
          c.save();
          c.setLineDash([3, 6]);
          c.strokeStyle = `rgba(142,240,200,${0.6 * Math.min(1, RT5.pilotFx)})`;
          c.lineWidth = 1.4;
          path2(c, d, o.e);
          c.stroke();
          c.restore();
        }
      }
      c.restore();
      const GI = img("galaxy"), mr = RM * 1.08;
      const halo = c.createRadialGradient(cx, cy, 0, cx, cy, mr * 1.9);
      const cp = cap5(s2), glow2 = 0.12 + 0.35 * Math.min(1, cp / 0.6);
      halo.addColorStop(0, `rgba(255,205,140,${glow2})`);
      halo.addColorStop(0.5, `rgba(255,190,120,${glow2 * 0.35})`);
      halo.addColorStop(1, "rgba(255,190,120,0)");
      c.fillStyle = halo;
      c.beginPath();
      c.arc(cx, cy, mr * 1.9, 0, 7);
      c.fill();
      if (s2.sat.m31?.g === 2) {
        const eg = c.createRadialGradient(cx, cy, 0, cx, cy, mr * 2.4);
        eg.addColorStop(0, "rgba(255,226,180,.55)");
        eg.addColorStop(0.4, "rgba(255,206,150,.2)");
        eg.addColorStop(1, "rgba(255,190,130,0)");
        c.save();
        c.globalCompositeOperation = "lighter";
        c.translate(cx, cy);
        c.rotate(-0.5);
        c.scale(1, 0.72);
        c.fillStyle = eg;
        c.beginPath();
        c.arc(0, 0, mr * 2.4, 0, 7);
        c.fill();
        c.restore();
      }
      if (GI) {
        const iw = mr / GIMG.R;
        c.save();
        c.globalCompositeOperation = "screen";
        c.translate(cx, cy);
        c.scale(1, 0.86);
        c.rotate(-T10 * 0.01);
        c.drawImage(GI, -GIMG.cx * iw, -GIMG.cy * iw, iw, iw);
        c.restore();
      } else {
        const g = c.createRadialGradient(cx, cy, 0, cx, cy, mr);
        g.addColorStop(0, "rgba(255,228,180,.9)");
        g.addColorStop(0.3, "rgba(170,190,255,.35)");
        g.addColorStop(1, "rgba(120,140,220,0)");
        c.fillStyle = g;
        c.beginPath();
        c.ellipse(cx, cy, mr, mr * 0.86, 0, 0, 7);
        c.fill();
      }
      const nj = joined(s2);
      if (nj) {
        c.save();
        c.globalCompositeOperation = "lighter";
        const loops = Math.min(14, nj), tl = lv5(s2, "tails5");
        for (let k = 0; k < loops; k++) {
          const r0 = mr * (1.25 + 0.09 * k), tilt = 0.5 + 0.35 * Math.sin(k * 1.7), rot = k * 0.9, cnt = 36 + 10 * Math.min(4, tl);
          for (let i = 0; i < cnt; i++) {
            const a = i / cnt * 6.283 + T10 * (0.05 + 0.012 * k) * (k % 2 ? 1 : -1), r = r0 * (1 + 0.06 * Math.sin(a * 3 + k));
            const x = Math.cos(a) * r, y = Math.sin(a) * r * tilt, X = cx + x * Math.cos(rot) - y * Math.sin(rot), Y = cy + (x * Math.sin(rot) + y * Math.cos(rot)) * SQ;
            c.fillStyle = tl ? `rgba(255,214,160,${0.18 + 0.05 * Math.min(4, tl)})` : "rgba(255,214,160,.12)";
            c.fillRect(X - 0.8, Y - 0.8, 1.6, 1.6);
          }
        }
        c.restore();
      }
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const p of this.parts) {
        const t = p.t, u = 1 - t, x = u * u * p.sx + 2 * u * t * p.kx + t * t * cx, y = u * u * p.sy + 2 * u * t * p.ky + t * t * cy;
        c.globalAlpha = Math.min(1, (1 - t) * 2);
        c.fillStyle = p.col;
        c.fillRect(x - 1, y - 1, 2, 2);
      }
      c.restore();
      c.globalAlpha = 1;
      const DW = img("dwarf"), CL = img("cloud");
      for (const d of L) {
        let [x, y] = spos(s2, d);
        if (d.kind === "m31" && fin > 0) {
          const k = fin * fin;
          x += (cx - x) * k;
          y += (cy - y) * k;
        }
        const o = sat(s2, d), peri = inPeri(s2, d), S5 = sizeOf(s2, d);
        const im = d.kind === "d" ? DW : d.kind === "c" ? CL : d.kind === "m33" ? TR2 : A;
        c.save();
        c.translate(x + sh, y + sh * 0.6);
        c.globalCompositeOperation = "screen";
        if (d.kind === "d") {
          const gw = c.createRadialGradient(0, 0, 0, 0, 0, S5 * 0.75);
          gw.addColorStop(0, "rgba(255,214,150,.55)");
          gw.addColorStop(0.35, "rgba(255,200,140,.18)");
          gw.addColorStop(1, "rgba(255,190,130,0)");
          c.fillStyle = gw;
          c.beginPath();
          c.arc(0, 0, S5 * 0.75, 0, 7);
          c.fill();
          c.globalCompositeOperation = "lighter";
        }
        if (im) {
          if (d.kind === "m31") c.drawImage(im, -S5 / 2, -S5 * 0.375, S5, S5 * 0.75);
          else {
            c.rotate(d.w + (d.kind === "d" ? 0 : T10 * 0.02));
            if (d.kind === "m33") c.scale(1, 0.75);
            c.drawImage(im, -S5 / 2, -S5 / 2, S5, S5);
          }
        } else {
          const g = c.createRadialGradient(0, 0, 0, 0, 0, S5 / 2);
          g.addColorStop(0, "rgba(255,226,176,.85)");
          g.addColorStop(1, "rgba(255,200,140,0)");
          c.fillStyle = g;
          c.beginPath();
          c.arc(0, 0, S5 / 2, 0, 7);
          c.fill();
        }
        c.restore();
        const R0 = Math.max(11, S5 * (d.kind === "m31" ? 0.3 : 0.4));
        if (peri) {
          c.strokeStyle = `rgba(142,240,200,${0.45 + 0.35 * Math.sin(T10 * 7)})`;
          c.lineWidth = 1.8;
          c.beginPath();
          c.arc(x, y, R0 + 4, 0, 7);
          c.stroke();
        }
        if (RT5.relays.includes(d.id)) {
          c.save();
          c.fillStyle = "#8ef0c8";
          c.translate(x + R0 + 5, y - R0 + 2);
          c.rotate(0.785);
          c.fillRect(-3, -3, 6, 6);
          c.restore();
        }
        if (this.grab === d && !v.passive) {
          c.strokeStyle = this.gmode === "harvest" ? "#ffd27a" : "rgba(255,210,122,.5)";
          c.lineWidth = 2.2;
          c.beginPath();
          c.arc(x, y, R0 + 9, 0, 7);
          c.stroke();
        }
        if (d.kind !== "d" && !v.passive) labelSmall(c, x, y + R0 + 16, nm(d), v.sx);
        void o;
      }
      if (fin > 0) {
        const k = Math.max(0, (fin - 0.6) / 0.4), g = c.createRadialGradient(cx, cy, 0, cx, cy, mr * (1.5 + 2.5 * k));
        g.addColorStop(0, `rgba(255,236,200,${0.25 + 0.6 * k})`);
        g.addColorStop(1, "rgba(255,200,140,0)");
        c.save();
        c.globalCompositeOperation = "lighter";
        c.fillStyle = g;
        c.beginPath();
        c.arc(cx, cy, mr * (1.5 + 2.5 * k), 0, 7);
        c.fill();
        c.restore();
      }
    },
    /** Popisek galaxie pod kurzorem – kreslí se až po značkách misí, ať ho nepřekryjí. */
    tip(c, s2, v) {
      if (v.passive) return;
      const hv = this.grab || this.hover;
      if (hv && live(s2, hv)) {
        const [x, y] = spos(s2, hv), o = sat(s2, hv), peri = inPeri(s2, hv), R0 = Math.max(11, sizeOf(s2, hv) * (hv.kind === "m31" ? 0.3 : 0.4));
        const fs = 13 / Math.max(v.sx, 0.5);
        const t1 = nm(hv), t2 = peri ? "V pericentru: dr\u017E a skl\xEDzej" : "T\xE1hni: zm\u011Bnit dr\xE1hu (prak)", t3 = `Zb\xFDv\xE1 ${Math.max(0, Math.round(o.st * 100))} % hv\u011Bzd \xB7 ${lyTxt(hv.d)}`;
        c.font = `${fs}px ${MONO}`;
        c.textAlign = "left";
        const w = Math.max(c.measureText(t1).width, c.measureText(t2).width, c.measureText(t3).width) + fs * 1.2;
        let bx = x + R0 + 12;
        if (bx + w > 1590) bx = x - R0 - 12 - w;
        c.fillStyle = "rgba(10,12,20,.88)";
        c.fillRect(bx, y - fs * 1.9, w, fs * 4.1);
        c.fillStyle = "#d9dfec";
        c.fillText(t1, bx + fs * 0.6, y - fs * 0.6);
        c.fillStyle = peri ? "#8ef0c8" : "#f8c97c";
        c.fillText(t2, bx + fs * 0.6, y + fs * 0.65);
        c.fillStyle = "#8f9ab0";
        c.fillText(t3, bx + fs * 0.6, y + fs * 1.85);
      }
      void absorbedM;
    }
  };
  var lyTxt = (k) => k >= 1e3 ? `${String(Math.round(k / 100) / 10).replace(".", ",")} mil. ly` : `${count(k)} tis. ly`;
  function satOn5(s2, id) {
    const d = SMAP[id];
    return s2.stage >= d.st && (!d.mis || !!s2.mis[d.mis]);
  }
  function path2(c, d, e) {
    c.beginPath();
    for (let i = 0; i <= 96; i++) {
      const o = orbit(d, e, i / 96 * 6.2832), x = GX + o.x * RM, y = GY + o.y * RM * SQ;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
  }
  function labelSmall(c, x, y, t, sx2) {
    const fs = 12 / Math.max(sx2, 0.5);
    c.font = `600 ${fs}px ${MONO}`;
    c.textAlign = "center";
    c.save();
    c.lineJoin = "round";
    c.lineWidth = fs * 0.32;
    c.strokeStyle = "rgba(4,6,14,.88)";
    c.strokeText(t, x, y);
    c.restore();
    c.fillStyle = "rgba(200,208,228,.8)";
    c.fillText(t, x, y);
    c.textAlign = "left";
  }

  // src/mech/ch6fin.ts
  var X6 = () => tx(6).fin;
  var DIP = 3.36;
  var AX = -0.45;
  var band = (x) => 520 + 170 * Math.sin(x / 1600 * Math.PI * 1.3 + 0.4);
  var CMB = null;
  function cmbTex() {
    if (CMB || typeof document === "undefined") return CMB;
    const cv = document.createElement("canvas");
    cv.width = 880;
    cv.height = 550;
    const g = cv.getContext("2d"), r = mulberry(61);
    g.fillStyle = "#101826";
    g.fillRect(0, 0, 880, 550);
    for (let k = 0; k < 2600; k++) {
      const x = r() * 880, y = r() * 550, rad = 4 + Math.pow(r(), 2.5) * 46, warm = r() < 0.5;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, warm ? `rgba(242,166,90,${0.08 + r() * 0.12})` : `rgba(40,120,150,${0.08 + r() * 0.14})`);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    return CMB = cv;
  }
  var fin6 = {
    T: 0,
    cells: [],
    cand: [],
    chain: 0,
    last: null,
    brush: 0,
    held: -1,
    reset() {
      this.T = 0;
      this.cells = [];
      this.cand = [];
      this.chain = 0;
      this.last = null;
      this.held = -1;
    },
    layer(s2) {
      return s2.prog.f6 || 0;
    },
    init(s2) {
      if (s2.prog.dp6 == null) s2.prog.dp6 = 1;
      if (!this.cells.length) {
        const left = 1 - (s2.prog.fg6 || 0);
        this.cells = new Array(40).fill(Math.max(0, left));
      }
    },
    down(s2, M10) {
      this.last = { x: M10.x, y: M10.y };
    },
    up(_s, _M) {
      this.last = null;
      this.held = -1;
    },
    update(s2, dt, M10) {
      this.init(s2);
      this.T += dt;
      const L = this.layer(s2), X = X6();
      if (L === 0) {
        if (M10.down && this.last) {
          const dx = M10.x - this.last.x, dy = M10.y - this.last.y, proj = -(dx * Math.cos(AX) + dy * Math.sin(AX));
          if (proj > 0) s2.prog.dp6 = Math.max(0, s2.prog.dp6 - proj / 1400);
          this.last = { x: M10.x, y: M10.y };
        }
        if (s2.prog.dp6 <= 0.02) {
          s2.prog.dp6 = 0;
          s2.prog.f6 = 1;
          ftxt(800, 470, X.done[0], "#8ef0c8");
          sparks(800, 500, 60, "#cfe8ff", 260);
          emit("fin6", "1");
        }
      } else if (L === 1) {
        const brush = (x, k) => {
          for (let i = 0; i < 40; i++) {
            const cx = 20 + i * 40, d = Math.abs(cx - x);
            if (d < 110) this.cells[i] = Math.max(0, this.cells[i] - k * (1 - d / 110) * dt);
          }
        };
        if (M10.down && Math.abs(M10.y - band(M10.x)) < 140) brush(M10.x, 0.9);
        const wv = s2.b.weave6 || 0;
        if (wv) {
          this.brush = (this.brush + dt * 120) % 1700;
          brush(this.brush - 50, 0.12 * wv);
        }
        const left = this.cells.reduce((a, b) => a + b, 0) / 40;
        s2.prog.fg6 = 1 - left;
        if (left < 0.04) {
          s2.prog.f6 = 2;
          s2.prog.fg6 = 1;
          ftxt(800, 470, X.done[1], "#8ef0c8");
          emit("fin6", "2");
        }
      } else if (L === 2) {
        while (this.cand.filter((c2) => c2.fade === 0).length < 4) {
          const real = rnd() < 0.42 + 0.06 * Math.min(4, this.chain);
          this.cand.push({ x: 220 + rnd() * 1160, y: 140 + rnd() * 700, r: 38 + rnd() * 50, real, p: 0, fade: 0 });
        }
        this.held = -1;
        if (M10.down) this.cand.forEach((c2, k) => {
          if (!c2.fade && Math.hypot(M10.x - c2.x, M10.y - c2.y) < c2.r) this.held = k;
        });
        const c = this.cand[this.held];
        if (c) {
          c.p += dt / 2.2 * (1 + 0.25 * this.chain) * (1 + 0.2 * (s2.b.loop6 || 0));
          if (c.p >= 1) {
            c.fade = 1e-3;
            if (c.real) {
              s2.prog.rg6 = (s2.prog.rg6 || 0) + 1;
              this.chain++;
              const k = s2.prog.rg6 - 1;
              s2.prog["rx" + k] = Math.round(c.x);
              s2.prog["ry" + k] = Math.round(c.y);
              s2.prog["rr" + k] = Math.round(c.r);
              ftxt(c.x, c.y - c.r - 10, `${X.found} \xB7 v\xFDkon \xD71,1`, "#8ef0c8");
              sparks(c.x, c.y, 40, "#cfe8ff", 200);
              emit("ring6", String(s2.prog.rg6));
            } else {
              this.chain = 0;
              ftxt(c.x, c.y - c.r - 10, X.noise, "#9aa6bd");
            }
            this.held = -1;
          }
        }
        for (const q of this.cand) if (q.fade) q.fade += dt;
        this.cand = this.cand.filter((q) => q.fade < 1.2);
        if ((s2.prog.rg6 || 0) >= 7) {
          s2.prog.f6 = 3;
          emit("end6");
        }
      }
    },
    cursor(s2, M10) {
      return this.layer(s2) === 0 ? M10.down ? "grabbing" : "grab" : "crosshair";
    },
    draw(c, s2, v, M10) {
      this.init(s2);
      const a = Math.min(1, this.T / 3), L = this.layer(s2), X = X6(), T10 = v.T;
      const im = img("cmb6") || cmbTex();
      c.save();
      c.globalAlpha = a;
      if (im) c.drawImage(im, -300, -115, 2200, 1229);
      const dp = s2.prog.dp6 ?? 1;
      if (dp > 0) {
        const cx = 800, cy = 500, ux = Math.cos(AX) * 900, uy = Math.sin(AX) * 900;
        const g = c.createLinearGradient(cx + ux, cy + uy, cx - ux, cy - uy);
        g.addColorStop(0, `rgba(255,150,70,${0.55 * dp})`);
        g.addColorStop(0.5, "rgba(0,0,0,0)");
        g.addColorStop(1, `rgba(60,120,255,${0.55 * dp})`);
        c.fillStyle = g;
        c.fillRect(-300, -115, 2200, 1229);
      }
      if (L <= 1) {
        c.globalCompositeOperation = "lighter";
        this.cells.forEach((k, i) => {
          if (k <= 0.01) return;
          const x = 20 + i * 40, y = band(x), R3 = 120;
          const g = c.createRadialGradient(x, y, 0, x, y, R3);
          g.addColorStop(0, `rgba(255,225,200,${0.3 * k})`);
          g.addColorStop(0.5, `rgba(230,170,200,${0.12 * k})`);
          g.addColorStop(1, "rgba(0,0,0,0)");
          c.fillStyle = g;
          c.fillRect(x - R3, y - R3, R3 * 2, R3 * 2);
        });
        c.globalCompositeOperation = "source-over";
        if (L === 1 && s2.b.weave6) {
          const bx = this.brush - 50;
          c.strokeStyle = "rgba(142,240,200,.5)";
          c.lineWidth = 1.5;
          c.beginPath();
          c.arc(bx, band(bx), 40, 0, 7);
          c.stroke();
        }
      }
      c.globalCompositeOperation = "lighter";
      for (let k = 0; k < (s2.prog.rg6 || 0); k++) rings(c, s2.prog["rx" + k], s2.prog["ry" + k], s2.prog["rr" + k], 0.55 + 0.25 * Math.sin(T10 * 0.86 + k), "142,240,200");
      if (L === 2) for (const q of this.cand) {
        const f = q.fade ? Math.max(0, 1 - q.fade / 1.2) : 1, base = q.fade && q.real ? 0.9 : 0.22 + 0.5 * q.p;
        rings(c, q.x, q.y, q.r, base * f, q.fade && q.real ? "142,240,200" : "220,230,255", !q.real && q.p > 0.5);
        if (q.p > 0 && !q.fade) {
          c.strokeStyle = "rgba(255,210,122,.9)";
          c.lineWidth = 2.5;
          c.beginPath();
          c.arc(q.x, q.y, q.r + 8, -Math.PI / 2, -Math.PI / 2 + 6.283 * q.p);
          c.stroke();
        }
      }
      c.globalCompositeOperation = "source-over";
      if (L < 3 && !v.passive) {
        const t = L === 0 ? X.dip(fixed(DIP * dp, 2)) : L === 1 ? X.fg(pct(s2.prog.fg6 || 0)) : X.ring(s2.prog.rg6 || 0, this.chain);
        const fs = 15 / Math.max(v.sx, 0.5);
        c.font = `600 ${fs * 1.1}px ${SANS}`;
        c.textAlign = "center";
        c.fillStyle = "#ffd27a";
        c.fillText(X.title(L + 1) + " \xB7 " + X.layer[L], 800, 40);
        c.font = `${fs}px ${MONO}`;
        c.fillStyle = "rgba(10,12,20,.75)";
        const w = c.measureText(t).width + fs * 1.4;
        c.fillRect(800 - w / 2, 52, w, fs * 1.8);
        c.fillStyle = "#e8eaf8";
        c.fillText(t, 800, 52 + fs * 1.25);
        c.textAlign = "left";
      }
      c.restore();
      void M10;
    }
  };
  function rings(c, x, y, r, a, col, wobble = false) {
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = `rgba(${col},${a * (1 - k * 0.25)})`;
      c.lineWidth = 1.6 - k * 0.3;
      c.beginPath();
      if (wobble) c.ellipse(x, y, r * (1 - k * 0.28) * 1.08, r * (1 - k * 0.28) * 0.9, k, 0, 7);
      else c.arc(x, y, r * (1 - k * 0.28), 0, 7);
      c.stroke();
    }
  }

  // src/mech/ch6.ts
  var X62 = () => tx(6);
  var nm2 = (i) => X62().node[i] || "Kupa";
  function routePts(p) {
    const out = [[NODES[p[0]].x, NODES[p[0]].y]];
    for (let k = 1; k < p.length; k++) {
      const e = edgeOf(p[k - 1], p[k]), pts = e.a === p[k - 1] ? e.pts : e.pts.slice().reverse();
      for (let j = 1; j < pts.length; j++) out.push(pts[j]);
    }
    return out;
  }
  function along(pts, f) {
    let L = 0;
    const seg = [];
    for (let k = 1; k < pts.length; k++) {
      const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
      seg.push(l);
      L += l;
    }
    let d = Math.max(0, Math.min(1, f)) * L;
    for (let k = 0; k < seg.length; k++) {
      if (d <= seg[k]) {
        const t = seg[k] ? d / seg[k] : 0;
        return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t];
      }
      d -= seg[k];
    }
    return pts[pts.length - 1];
  }
  var nodeR = (s2, d) => d.i === GA ? 30 : 13 + Math.min(14, 6 * Math.sqrt(lumOf(s2, d) / T6.w[Math.min(4, d.st)])) + (d.b > 200 ? 4 : 0);
  var downDir = (e) => {
    const G = NODES[GA], A = NODES[e.a], B10 = NODES[e.b];
    return Math.hypot(B10.x - G.x, B10.y - G.y) < Math.hypot(A.x - G.x, A.y - G.y) ? 1 : -1;
  };
  var EPTS = EDGES.map((e) => e.pts);
  var lastS2 = null;
  on((e) => {
    if (!lastS2) return;
    const s2 = lastS2, T10 = X62().tip;
    if (e.type === "node6") {
      const d = NODES[+e.id];
      sparks(d.x, d.y, d.i === GA ? 70 : 26, d.edge ? "#ffb08a" : "#ffe2b0", d.i === GA ? 260 : 150);
      if (!d.edge) ftxt(d.x, d.y - nodeR(s2, d) - 8, nm2(d.i), e.v ? "#b8f5e0" : "#ffd27a");
      sit.pulse[d.i] = 1.6;
    }
    if (e.type === "loop6") {
      const d = NODES[+e.id];
      ftxt(d.x, d.y - 26, web(s2).loops > loopMax(s2) ? T10.loopMax : `${T10.loop} \xD7${(Math.round(T6.loop * 100) / 100).toString().replace(".", ",")}`, "#8ef0c8");
      sit.loopFx = 1.4;
    }
    if (e.type === "flow6") {
      const d = NODES[+e.id];
      ftxt(d.x, d.y - 30, T10.chain(e.v), "#8ef0c8");
    }
    if (e.type === "win6") {
      const d = NODES[+e.id];
      ftxt(d.x, d.y - 30, T10.caught, "#ffb08a");
    }
    if (e.type === "winclose6") {
      const d = NODES[+e.id];
      ftxt(d.x, d.y - 26, T10.gone, "#c9a0a0");
    }
  });
  var sit = {
    route: null,
    press: -1,
    moved: false,
    hover: -1,
    pulse: {},
    loopFx: 0,
    flow: [],
    reset() {
      this.route = null;
      this.press = -1;
      this.moved = false;
      this.pulse = {};
      this.loopFx = 0;
      this.flow = [];
      fin6.reset();
    },
    nodeAt(s2, x, y, r = 24) {
      let best = -1, bd = r;
      for (const d of NODES) {
        if (!nodeOn(s2, d.i) && !visible(s2, d)) continue;
        const dd = Math.hypot(d.x - x, d.y - y);
        if (dd < bd) {
          bd = dd;
          best = d.i;
        }
      }
      return best;
    },
    down(s2, M10) {
      if (s2.r.cmb6) return fin6.down(s2, M10);
      const i = this.nodeAt(s2, M10.x, M10.y);
      if (i < 0) return;
      this.press = i;
      this.moved = false;
      this.route = nodeOn(s2, i) ? [i] : null;
    },
    up(s2, M10) {
      if (s2.r.cmb6) return fin6.up(s2, M10);
      const T10 = X62().tip;
      let p = null;
      if (this.route && this.route.length >= 2) p = this.route;
      else if (this.press >= 0 && !this.moved && !nodeOn(s2, this.press)) p = bestPath(s2, this.press);
      if (p) {
        const c = check(s2, p), end = NODES[p[p.length - 1]];
        if (c === "ok") launch(s2, p);
        else ftxt(end.x, end.y - 24, c === "known" ? T10.known : c === "range" ? T10.range : c === "cost" ? T10.lack : c === "busy" ? T10.busy : T10.hidden, "#ff9a6a");
      }
      this.route = null;
      this.press = -1;
    },
    update(s2, dt, M10) {
      lastS2 = s2;
      for (const k in this.pulse) this.pulse[k] = Math.max(0, this.pulse[k] - dt);
      this.loopFx = Math.max(0, this.loopFx - dt);
      if (s2.r.cmb6) {
        fin6.update(s2, dt, M10);
        this.hover = -1;
        return;
      }
      if (this.route && M10.down) {
        const r = this.route, last = r[r.length - 1];
        if (Math.hypot(M10.x - NODES[this.press].x, M10.y - NODES[this.press].y) > 12) this.moved = true;
        if (r.length >= 2 && Math.hypot(M10.x - NODES[r[r.length - 2]].x, M10.y - NODES[r[r.length - 2]].y) < 22) r.pop();
        else for (const ei of NODES[last].adj) {
          const v = other(EDGES[ei], last);
          if (r.includes(v) || !nodeOn(s2, v) && !visible(s2, NODES[v])) continue;
          if (Math.hypot(M10.x - NODES[v].x, M10.y - NODES[v].y) < 26) {
            r.push(v);
            break;
          }
        }
      } else if (this.press >= 0 && M10.down && Math.hypot(M10.x - NODES[this.press].x, M10.y - NODES[this.press].y) > 12) this.moved = true;
      const want = Math.min(420, 40 + 14 * EDGES.filter((e) => edgeOn(s2, e.i)).length * (s2.stage >= 2 ? 2 : 1));
      if (this.flow.length < want && rnd() < 0.9) {
        const on2 = EDGES.filter((e) => edgeOn(s2, e.i));
        if (on2.length) {
          const e = on2[Math.floor(rnd() * on2.length)];
          this.flow.push({ e: e.i, t: 0, v: (0.05 + rnd() * 0.08) * (60 / e.len) * 3 });
        }
      }
      for (const f of this.flow) f.t += f.v * dt;
      this.flow = this.flow.filter((f) => f.t < 1);
      this.hover = M10.inside ? this.nodeAt(s2, M10.x, M10.y) : -1;
    },
    bot(s2, dt, M10) {
      if (s2.r.cmb6) return;
      this.botT = (this.botT || 0) - dt;
      if (this.botT > 0) return;
      this.botT = 1;
      const w = web(s2);
      if (flying(s2) >= slots(s2)) return;
      if (w.wo && !w.ex.some((x) => x.p[x.p.length - 1] === w.wo.i)) {
        const p2 = bestPath(s2, w.wo.i);
        if (p2 && check(s2, p2) === "ok") {
          launch(s2, p2);
          return;
        }
      }
      const p = bestTarget(s2);
      if (p && check(s2, p) === "ok") {
        launch(s2, p);
        return;
      }
      if (w.loops < loopMax(s2)) {
        const q = bestLoop(s2);
        if (q && check(s2, q) === "ok" && s2.res.fil > routeCost(s2, q) * 3) launch(s2, q);
      }
    },
    cursor(s2, M10) {
      if (s2.r.cmb6) return fin6.cursor(s2, M10);
      return this.route ? "grabbing" : this.hover >= 0 ? nodeOn(s2, this.hover) ? "grab" : "pointer" : "default";
    },
    draw(c, s2, v, M10) {
      const T10 = v.T, w = web(s2);
      const BG = img("bg6");
      if (BG) {
        c.drawImage(BG, -300, -115, 2200, 1229);
        c.fillStyle = "rgba(4,5,10,.28)";
        c.fillRect(-300, -115, 2200, 1229);
        const X0 = -300, Y0 = -115, X1 = 1900, Y1 = 1114, F = 160, D = "rgba(4,5,10,1)", Z = "rgba(4,5,10,0)";
        c.fillStyle = D;
        c.fillRect(X0 - 3e3, Y0 - 3e3, 2200 + 6e3, 3e3);
        c.fillRect(X0 - 3e3, Y1, 2200 + 6e3, 3e3);
        c.fillRect(X0 - 3e3, Y0, 3e3, Y1 - Y0);
        c.fillRect(X1, Y0, 3e3, Y1 - Y0);
        for (const [x0, y0, x1, y1] of [[X0, 0, X0 + F, 0], [X1, 0, X1 - F, 0], [0, Y0, 0, Y0 + F], [0, Y1, 0, Y1 - F]]) {
          const g = c.createLinearGradient(x0, y0, x1, y1);
          g.addColorStop(0, D);
          g.addColorStop(1, Z);
          c.fillStyle = g;
          if (x0 !== x1) c.fillRect(Math.min(x0, x1), Y0, F, Y1 - Y0);
          else c.fillRect(X0, Math.min(y0, y1), X1 - X0, F);
        }
      } else {
        c.save();
        c.globalCompositeOperation = "lighter";
        c.strokeStyle = "rgba(255,200,150,.12)";
        for (const e of EDGES) {
          c.lineWidth = 3 + 6 * e.th;
          poly(c, e.pts);
          c.stroke();
        }
        c.restore();
      }
      c.save();
      c.lineCap = "round";
      c.lineJoin = "round";
      for (const e of EDGES) {
        const A = NODES[e.a], B10 = NODES[e.b];
        if (edgeOn(s2, e.i)) {
          c.globalCompositeOperation = "lighter";
          c.strokeStyle = `rgba(242,166,90,${0.16 + 0.08 * e.th})`;
          c.lineWidth = 5 + 3 * e.th;
          poly(c, e.pts);
          c.stroke();
          c.strokeStyle = `rgba(255,214,160,${0.45 + 0.1 * e.th})`;
          c.lineWidth = 1.2 + 0.6 * e.th;
          poly(c, e.pts);
          c.stroke();
          c.globalCompositeOperation = "source-over";
        } else if ((nodeOn(s2, e.a) || visible(s2, A)) && (nodeOn(s2, e.b) || visible(s2, B10)) && (nodeOn(s2, e.a) || nodeOn(s2, e.b) || !v.passive)) {
          c.setLineDash([4, 7]);
          c.strokeStyle = A.edge || B10.edge ? "rgba(255,150,120,.4)" : "rgba(205,225,250,.42)";
          c.lineWidth = 1.3;
          poly(c, e.pts);
          c.stroke();
          c.setLineDash([]);
        }
      }
      c.restore();
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const f of this.flow) {
        const e = EDGES[f.e], t = downDir(e) > 0 ? f.t : 1 - f.t, [x, y] = along(EPTS[f.e], t);
        c.globalAlpha = Math.sin(f.t * Math.PI) * 0.9;
        c.fillStyle = f.e % 3 ? "#ffe2b0" : "#f2a65a";
        c.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
      }
      c.restore();
      c.globalAlpha = 1;
      const KU = img("cluster6");
      for (const d of NODES) {
        const onN = nodeOn(s2, d.i), vis = visible(s2, d);
        if (!onN && !vis) continue;
        const R3 = nodeR(s2, d), pu = this.pulse[d.i] || 0;
        if (onN && !d.edge) {
          c.save();
          c.globalCompositeOperation = "lighter";
          const g = c.createRadialGradient(d.x, d.y, 0, d.x, d.y, R3 * (1.6 + 0.6 * pu));
          g.addColorStop(0, `rgba(255,220,170,${0.35 + 0.3 * Math.min(1, pu)})`);
          g.addColorStop(1, "rgba(255,190,130,0)");
          c.fillStyle = g;
          c.beginPath();
          c.arc(d.x, d.y, R3 * (1.6 + 0.6 * pu), 0, 7);
          c.fill();
          if (KU) {
            c.globalAlpha = 0.9;
            c.drawImage(KU, d.x - R3 * 0.8, d.y - R3 * 0.8, R3 * 1.6, R3 * 1.6);
            c.globalAlpha = 1;
          }
          c.restore();
          c.strokeStyle = d.i === HOME ? "rgba(142,240,200,.8)" : "rgba(242,166,90,.75)";
          c.lineWidth = 1.4;
          c.beginPath();
          c.arc(d.x, d.y, R3 * 0.75, 0, 7);
          c.stroke();
          if (d.i === HOME) {
            c.save();
            c.fillStyle = "#8ef0c8";
            c.translate(d.x + R3 * 0.75 + 4, d.y - R3 * 0.75);
            c.rotate(0.785);
            c.fillRect(-3, -3, 6, 6);
            c.restore();
          }
        } else if (d.edge) {
          const wo = w.wo?.i === d.i, k = wo ? w.wo.t / T6.winOpen : 0;
          if (onN) {
            c.strokeStyle = "rgba(255,150,120,.7)";
            c.lineWidth = 1.4;
            c.beginPath();
            c.arc(d.x, d.y, 11, 0, 7);
            c.stroke();
          } else if (wo) {
            const pul = 0.5 + 0.5 * Math.sin(T10 * 6);
            c.save();
            c.globalCompositeOperation = "lighter";
            const g = c.createRadialGradient(d.x, d.y, 0, d.x, d.y, 40);
            g.addColorStop(0, `rgba(255,120,90,${0.35 + 0.25 * pul})`);
            g.addColorStop(1, "rgba(255,90,70,0)");
            c.fillStyle = g;
            c.beginPath();
            c.arc(d.x, d.y, 40, 0, 7);
            c.fill();
            c.restore();
            c.strokeStyle = "rgba(255,140,110,.9)";
            c.lineWidth = 2.2;
            c.beginPath();
            c.arc(d.x, d.y, 16, -Math.PI / 2, -Math.PI / 2 + 6.283 * k);
            c.stroke();
            for (let j = 0; j < 2; j++) {
              const f = (T10 * 0.6 + j * 0.5) % 1;
              c.strokeStyle = `rgba(255,140,110,${0.55 * (1 - f)})`;
              c.lineWidth = 1.6;
              c.beginPath();
              c.arc(d.x, d.y, 18 + 70 * f, 0, 7);
              c.stroke();
            }
            if (!v.passive && !this.route) {
              const p = bestPath(s2, d.i);
              if (p) {
                c.save();
                c.lineCap = "round";
                c.setLineDash([6, 6]);
                c.lineDashOffset = -T10 * 20;
                c.strokeStyle = `rgba(255,160,120,${0.45 + 0.3 * pul})`;
                c.lineWidth = 2;
                poly(c, routePts(p));
                c.stroke();
                c.restore();
              }
            }
            const fs = 13 / Math.max(v.sx, 0.5);
            c.font = `${fs}px ${MONO}`;
            c.fillStyle = "#ffb08a";
            c.textAlign = d.x < 400 ? "left" : d.x > 1200 ? "right" : "center";
            const lx = d.x < 400 ? d.x - 14 : d.x > 1200 ? d.x + 14 : d.x, ly = d.y < 120 ? d.y + 34 + fs : d.y - 30;
            c.fillText(`${nm2(d.i)} \xB7 ${Math.ceil(w.wo.t)} s`, lx, ly);
          }
        } else {
          const pul = 0.5 + 0.5 * Math.sin(T10 * 1.6 + d.i);
          c.fillStyle = "rgba(4,6,14,.35)";
          c.beginPath();
          c.arc(d.x, d.y, R3 * 0.7, 0, 7);
          c.fill();
          c.strokeStyle = `rgba(215,230,255,${0.6 + 0.3 * pul})`;
          c.lineWidth = 1.6;
          c.setLineDash([4, 4]);
          c.beginPath();
          c.arc(d.x, d.y, R3 * 0.7, T10 * 0.3, T10 * 0.3 + 6.283);
          c.stroke();
          c.setLineDash([]);
        }
      }
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const x of w.ex) {
        const pts = routePts(x.p), f = x.t / x.d;
        c.setLineDash([2, 6]);
        c.strokeStyle = x.a ? "rgba(142,240,200,.35)" : "rgba(255,210,150,.4)";
        c.lineWidth = 1;
        poly(c, pts);
        c.stroke();
        c.setLineDash([]);
        for (let k = 0; k < 6; k++) {
          const [px, py] = along(pts, f - k * 0.012);
          c.globalAlpha = 1 - k / 6;
          c.fillStyle = x.a ? "#bff8e6" : "#ffe7c2";
          c.beginPath();
          c.arc(px, py, 2.6 - k * 0.3, 0, 7);
          c.fill();
        }
        c.globalAlpha = 1;
      }
      c.restore();
      if (this.route && !v.passive) {
        const p = this.route, pts = routePts(p), ok2 = p.length >= 2 ? check(s2, p) : "known";
        c.save();
        c.lineCap = "round";
        c.lineJoin = "round";
        c.strokeStyle = ok2 === "ok" ? "rgba(142,240,200,.9)" : p.length >= 2 ? "rgba(255,154,106,.85)" : "rgba(142,240,200,.5)";
        c.lineWidth = 3;
        poly(c, pts);
        c.stroke();
        const last = NODES[p[p.length - 1]];
        c.setLineDash([3, 5]);
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(last.x, last.y);
        c.lineTo(M10.x, M10.y);
        c.stroke();
        c.restore();
        if (p.length >= 2) this.label(c, s2, v, M10.x + 16, M10.y + 22, p);
      }
      if (s2.r.cmb6) fin6.draw(c, s2, v, M10);
    },
    /** Cena, doba letu a zisk trasy u kurzoru. */
    label(c, s2, v, x, y, p) {
      const T10 = X62().tip, ok2 = check(s2, p), g = gainOf(s2, p);
      const l1 = ok2 === "ok" || ok2 === "cost" ? T10.cost(`${num(routeCost(s2, p))} M\u2609`, duration(flightTime(s2, p))) : T10[ok2 === "known" ? "known" : ok2 === "range" ? "range" : ok2 === "busy" ? "busy" : "hidden"];
      const l2 = ok2 === "cost" ? T10.lack : g.nn || g.ne ? `${T10.gain(g.nn, g.ne)} \xB7 ${lyR(pathLen(p))} / ${lyR(rangeOf(s2))}` : "";
      box(c, v, x, y, [[l1, ok2 === "ok" ? "#d9dfec" : "#ffb08a"], [l2, "#8ef0c8"]]);
    },
    /** Popisek kupy pod kurzorem – kreslí se až po značkách misí. */
    tip(c, s2, v) {
      if (v.passive || this.route || s2.r.cmb6 || this.hover < 0) return;
      const d = NODES[this.hover], T10 = X62().tip, H2 = NODES[HOME];
      const onN = nodeOn(s2, d.i), wo = web(s2).wo?.i === d.i;
      const far = Math.hypot(d.x - H2.x, d.y - H2.y);
      const rows2 = [[d.i === HOME ? T10.home : nm2(d.i), "#d9dfec"]];
      if (wo && !onN) rows2.push([T10.window, "#ffb08a"]);
      if (onN) rows2.push([d.i === HOME ? T10.drag : `${T10.on} \xB7 ${T10.drag.toLowerCase()}`, "#8ef0c8"]);
      else {
        const p = bestPath(s2, d.i);
        rows2.push([T10.click, "#f8c97c"]);
        if (p) rows2.push([T10.cost(`${num(routeCost(s2, p))} M\u2609`, duration(flightTime(s2, p))), "#8f9ab0"]);
      }
      if (d.i !== HOME && s2.r.red6) rows2.push([T10.far(lyR(far)), "#8f9ab0"]);
      box(c, v, d.x + nodeR(s2, d) + 10, d.y, rows2);
    }
  };
  function poly(c, pts) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length - 1; k++) {
      const mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2;
      c.quadraticCurveTo(pts[k][0], pts[k][1], mx, my);
    }
    c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  }
  function box(c, v, x, y, rows2) {
    rows2 = rows2.filter((r) => r[0]);
    const fs = 13 / Math.max(v.sx, 0.5);
    c.font = `${fs}px ${MONO}`;
    c.textAlign = "left";
    const w = Math.max(...rows2.map((r) => measureSup(c, r[0]))) + fs * 1.2, h2 = fs * (0.9 + 1.25 * rows2.length);
    if (x + w > 1590) x = x - w - 40;
    const top = Math.min(985 - h2, Math.max(10, y - h2 / 2));
    c.fillStyle = "rgba(10,12,20,.88)";
    c.fillRect(x, top, w, h2);
    rows2.forEach((r, k) => {
      c.fillStyle = r[1];
      fillSup(c, r[0], x + fs * 0.6, top + fs * (1.35 + 1.25 * k));
    });
  }

  // src/mech/ch7.ts
  var X7 = () => tx(7);
  var WPATH = WALLS.map((w) => {
    if (!w.g.length) return [];
    const pts = w.g.map((i) => [GALS[i].x, GALS[i].y]);
    const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    let sxx = 0, sxy = 0, syy = 0;
    for (const [x, y] of pts) {
      sxx += (x - mx) ** 2;
      sxy += (x - mx) * (y - my);
      syy += (y - my) ** 2;
    }
    const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy), ux = Math.cos(ang), uy = Math.sin(ang);
    pts.sort((p, q) => (p[0] - mx) * ux + (p[1] - my) * uy - ((q[0] - mx) * ux + (q[1] - my) * uy));
    const out = [];
    for (let k = 0; k < pts.length; k += 2) {
      let x = 0, y = 0, c = 0;
      for (let j = Math.max(0, k - 2); j <= Math.min(pts.length - 1, k + 2); j++) {
        x += pts[j][0];
        y += pts[j][1];
        c++;
      }
      out.push([x / c, y / c]);
    }
    return out;
  });
  function zcol(r) {
    const f = r / FR;
    return f < 0.33 ? [200, 220, 255] : f < 0.66 ? [255, 228, 180] : [255, 170, 120];
  }
  var glow = {};
  var lastS3 = null;
  on((e) => {
    if (!lastS3) return;
    if (e.type === "wall7") {
      const i = +e.id, [x, y] = WC7[i], k = e.v || 1;
      glow[i] = 1;
      ftxt(x, y - 14, k > 1 ? X7().chain(k) : X7().wallLit, k > 1 ? "#ffd27a" : "#8ef0c8");
      sparks(x, y, 18 + 6 * Math.min(k, 6), "#ffd9a0", 160);
    }
    if (e.type === "plate7r") {
      const { m, top, v } = e.v, a = lastS3.foam.a, r = RT7.botR;
      ftxt(OX + Math.cos(a) * r, OY + Math.sin(a) * r - 26, `+${num(v)}${m >= 1.4 ? ` \xB7 ${X7().pure} \xD7${m.toFixed(1).replace(".", ",")}` : ""}`, m >= 2.4 ? "#ffd27a" : m >= 1.4 ? "#8ef0c8" : "#cfe0ff");
      sparks(OX + Math.cos(a) * r, OY + Math.sin(a) * r, 8 + Math.min(40, top), "#ffe2b0", 170);
    }
    if (e.type === "deep7w") {
      const i = +e.id, [x, y] = WC7[i];
      glow[i] = e.v.hand ? 1 : 0.5;
      if (e.v.hand) {
        ftxt(x, y - 14, X7().deepened(e.v.d), "#ffd27a");
        sparks(x, y, 24, "#ffd9a0", 170);
      }
    }
    if (e.type === "link7") {
      const i = +e.id, [x, y] = WC7[i];
      ftxt(x, y - 32, X7().link(e.v), "#8ff0ff");
      sparks(x, y, 40, "#8ff0ff", 230);
    }
    if (e.type === "rare7") {
      const g = GALS[RARE[+e.id]], r = X7().rare[+e.id];
      ftxt(g.x, g.y - 16, `${X7().rareFound}: ${r.n}`, "#ffd27a");
      sparks(g.x, g.y, 40, "#ffd27a", 200);
    }
    if (e.type === "void7") {
      const v = VOIDS[+e.id];
      ftxt(v.x, v.y, X7().voidMapped, "#bcd4ff");
      sparks(v.x, v.y, 30, "#bcd4ff", 140);
    }
  });
  var pena = {
    reset() {
      RT7.ready = false;
      RT7.auto.length = 0;
    },
    update(s2, dt, inp2) {
      lastS3 = s2;
      if (inp2.inside) {
        s2.foam.a = clampA(Math.atan2(inp2.y - OY, inp2.x - OX));
        RT7.botR = Math.hypot(inp2.x - OX, inp2.y - OY);
      }
      const hold = inp2.down && inp2.inside;
      if (!hold && RT7.plate.length) readout(s2);
      survey(s2, dt, s2.foam.a, RT7.botR, hold);
      for (const k in glow) {
        glow[k] -= dt * 0.6;
        if (glow[k] <= 0) delete glow[k];
      }
    },
    down(s2, inp2) {
      s2.foam.a = clampA(Math.atan2(inp2.y - OY, inp2.x - OX));
    },
    up(s2) {
      readout(s2);
    },
    cursor() {
      return "crosshair";
    },
    draw(c, s2, v, inp2) {
      if (!RT7.ready) syncSeen(s2);
      const T10 = v.T;
      const bg2 = c.createRadialGradient(OX, OY, 50, OX, OY, FR * 1.15);
      bg2.addColorStop(0, "#05070f");
      bg2.addColorStop(1, "#0a0608");
      c.fillStyle = bg2;
      c.fillRect(-3e3, -3e3, 8e3, 8e3);
      c.strokeStyle = "rgba(143,184,255,.09)";
      c.lineWidth = 1 / Math.max(v.sx, 0.5);
      for (let k = 1; k <= 6; k++) {
        c.beginPath();
        c.arc(OX, OY, FR * k / 6, A0, A1);
        c.stroke();
      }
      for (const a of [A0, -Math.PI / 2, A1]) {
        c.beginPath();
        c.moveTo(OX, OY);
        c.lineTo(OX + Math.cos(a) * FR, OY + Math.sin(a) * FR);
        c.stroke();
      }
      const fs = 11 / Math.max(v.sx, 0.5);
      c.font = `${fs}px ${MONO}`;
      c.fillStyle = "rgba(143,184,255,.4)";
      c.textAlign = "left";
      for (let k = 1; k <= 6; k++) c.fillText(lyOf2(FR * k / 6), OX + Math.cos(A1) * FR * k / 6 + 6, OY + Math.sin(A1) * FR * k / 6 + 3);
      const Rr10 = reach(s2), hw = halfW(s2);
      c.setLineDash([4, 6]);
      c.strokeStyle = "rgba(242,166,90,.25)";
      c.beginPath();
      c.arc(OX, OY, Rr10, A0, A1);
      c.stroke();
      c.setLineDash([]);
      const wedge = (a, col) => {
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(OX, OY);
        c.arc(OX, OY, Rr10, a - hw, a + hw);
        c.closePath();
        c.fill();
      };
      for (const w of RT7.auto) wedge(w.a, "rgba(142,240,200,.07)");
      if (RT7.pr > 0) {
        c.strokeStyle = `rgba(242,166,90,${0.5 * (1 - RT7.pr / Rr10)})`;
        c.lineWidth = 3 / Math.max(v.sx, 0.5);
        c.beginPath();
        c.arc(OX, OY, RT7.pr, A0, A1);
        c.stroke();
      }
      if (!v.passive) {
        const hold = inp2.down && inp2.inside, ap = aperture(s2, RT7.botR, hold), a = s2.foam.a;
        c.fillStyle = "rgba(242,166,90,.035)";
        c.beginPath();
        c.moveTo(OX, OY);
        c.arc(OX, OY, Rr10, a - ap.hw, a + ap.hw);
        c.closePath();
        c.fill();
        c.fillStyle = hold ? "rgba(242,166,90,.30)" : "rgba(242,166,90,.16)";
        c.strokeStyle = "rgba(242,166,90,.75)";
        c.lineWidth = 1.2 / Math.max(v.sx, 0.5);
        c.beginPath();
        c.arc(OX, OY, Math.max(4, ap.cr - ap.dw), a - ap.hw, a + ap.hw);
        c.arc(OX, OY, ap.cr + ap.dw, a + ap.hw, a - ap.hw, true);
        c.closePath();
        c.fill();
        c.stroke();
        const px = 1 / Math.max(v.sx, 0.5), x = OX + Math.cos(a) * ap.cr, y = OY + Math.sin(a) * ap.cr, R3 = 22 * px;
        if (RT7.plate.length || RT7.readT > 0) {
          c.lineWidth = 4 * px;
          c.strokeStyle = "rgba(10,12,24,.7)";
          c.beginPath();
          c.arc(x, y, R3, 0, 7);
          c.stroke();
          c.strokeStyle = RT7.readT > 0 ? "rgba(255,255,255,.7)" : "#f2a65a";
          c.beginPath();
          c.arc(x, y, R3, -Math.PI / 2, -Math.PI / 2 + 6.283 * (RT7.readT > 0 ? RT7.readT / T7.read : RT7.plate.length / plateCap(s2)));
          c.stroke();
          if (RT7.plate.length) {
            c.font = `600 ${13 * px}px ${SANS}`;
            c.textAlign = "center";
            c.fillStyle = plateMult() > 1.9 ? "#ffd27a" : "#8ef0c8";
            c.fillText(`\xD7${plateMult().toFixed(1).replace(".", ",")}`, x, y - R3 - 8 * px);
          }
        }
        if (hold && RT7.sw >= 0 && !RT7.plate.length) {
          const f = (s2.foam.p[RT7.sw] || 0) / deepNeed(s2, RT7.sw);
          c.lineWidth = 4 * px;
          c.strokeStyle = "rgba(10,12,24,.7)";
          c.beginPath();
          c.arc(x, y, R3, 0, 7);
          c.stroke();
          c.strokeStyle = "#ffd27a";
          c.beginPath();
          c.arc(x, y, R3, -Math.PI / 2, -Math.PI / 2 + 6.283 * f);
          c.stroke();
          c.font = `600 ${13 * px}px ${SANS}`;
          c.textAlign = "center";
          c.fillStyle = "#ffd27a";
          c.fillText(X7().deepening(depthOf(s2, RT7.sw) + 1), x, y - R3 - 8 * px);
        }
      }
      c.strokeStyle = "rgba(170,190,235,.16)";
      c.lineWidth = 1.4 / Math.max(v.sx, 0.5);
      c.beginPath();
      for (const g of GALS) if (g.r < Rr10 && RT7.e[g.i] < 1) {
        const L = 5 + 0.02 * g.r, ux = (g.x - OX) / g.r, uy = (g.y - OY) / g.r;
        c.moveTo(g.x - ux * L, g.y - uy * L);
        c.lineTo(g.x + ux * L, g.y + uy * L);
      }
      c.stroke();
      {
        const px = 1 / Math.max(v.sx, 0.5);
        c.strokeStyle = "rgba(143,240,255,.32)";
        c.lineWidth = 1.2 * px;
        c.beginPath();
        for (const l of foam(s2).l) {
          const [p, q] = l.split("-").map(Number);
          c.moveTo(WC7[p][0], WC7[p][1]);
          c.lineTo(WC7[q][0], WC7[q][1]);
        }
        c.stroke();
        if (RT7.ring >= 0) {
          const [x, y] = WC7[RT7.ring], al = Math.min(1, RT7.ringT / 6);
          c.strokeStyle = `rgba(143,240,255,${0.6 * al})`;
          c.setLineDash([7 * px, 6 * px]);
          c.lineWidth = 1.6 * px;
          c.beginPath();
          c.arc(x, y, BAO, 0, 7);
          c.stroke();
          c.setLineDash([]);
          for (const w of ringTargets(s2)) {
            const p = WPATH[w];
            c.strokeStyle = `rgba(143,240,255,${(0.4 + 0.25 * Math.sin(T10 * 5)) * al})`;
            c.lineWidth = 9 * px;
            c.lineCap = "round";
            c.beginPath();
            p.forEach(([a, b], k) => k ? c.lineTo(a, b) : c.moveTo(a, b));
            c.stroke();
          }
        }
      }
      c.save();
      c.globalCompositeOperation = "lighter";
      c.lineCap = "round";
      c.lineJoin = "round";
      for (const w of LIVE) {
        if (!wallOn(s2, w.i)) continue;
        const p = WPATH[w.i];
        if (p.length < 2) continue;
        const g = glow[w.i] || 0, dp = depthOf(s2, w.i), named = w.i === SHAP || w.i === SLOAN;
        c.strokeStyle = `rgba(255,190,120,${0.14 + 0.05 * dp + 0.4 * g})`;
        c.lineWidth = ((named ? 7 : 4) + 1.4 * dp) / Math.max(v.sx, 0.5);
        c.beginPath();
        p.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y));
        c.stroke();
        c.strokeStyle = `rgba(255,225,170,${0.35 + 0.5 * g})`;
        c.lineWidth = 1.2 / Math.max(v.sx, 0.5);
        c.stroke();
      }
      c.restore();
      for (const g of GALS) {
        const e = RT7.e[g.i];
        if (e <= 0) continue;
        const [r, gg, b] = zcol(g.r), lit2 = g.w >= 0 && wallOn(s2, g.w);
        c.fillStyle = `rgba(${r},${gg},${b},${e >= 1 ? lit2 ? 0.95 : 0.75 : e * 0.6})`;
        const z = (lit2 ? 2.4 : 1.8) / Math.max(v.sx, 0.6);
        c.fillRect(g.x - z / 2, g.y - z / 2, z, z);
      }
      for (const gi of RARE) if (RT7.e[gi] >= 1) {
        const g = GALS[gi];
        c.strokeStyle = "rgba(255,210,122,.85)";
        c.lineWidth = 1.2 / Math.max(v.sx, 0.5);
        c.beginPath();
        c.arc(g.x, g.y, (6 + Math.sin(T10 * 3) * 1.5) / Math.max(v.sx, 0.6), 0, 7);
        c.stroke();
      }
      for (const vd of VOIDS) if (voidOn(s2, vd.i)) {
        c.strokeStyle = "rgba(188,212,255,.16)";
        c.lineWidth = 1 / Math.max(v.sx, 0.5);
        c.beginPath();
        c.arc(vd.x, vd.y, vd.r * 0.8, 0, 7);
        c.stroke();
      }
      c.font = `600 ${12 / Math.max(v.sx, 0.5)}px ${SANS}`;
      c.textAlign = "center";
      const lab = (t, x, y) => {
        c.lineWidth = 3 / Math.max(v.sx, 0.5);
        c.strokeStyle = "rgba(4,5,10,.85)";
        c.strokeText(t, x, y);
        c.fillStyle = "#ffd27a";
        c.fillText(t, x, y);
      };
      if (wallOn(s2, SHAP)) lab(X7().tip.shap, WC7[SHAP][0], WC7[SHAP][1] - 44);
      if (wallOn(s2, SLOAN)) lab(X7().tip.sloan, WC7[SLOAN][0], WC7[SLOAN][1] - 24);
      if (BOOTV >= 0 && voidOn(s2, BOOTV)) lab(X7().tip.boot, VOIDS[BOOTV].x, VOIDS[BOOTV].y);
      const pul = 0.5 + 0.5 * Math.sin(T10 * 6.283 / 7.3);
      c.fillStyle = "#f2a65a";
      c.beginPath();
      c.arc(OX, OY, 6 + 2 * pul, 0, 7);
      c.fill();
      c.strokeStyle = `rgba(242,166,90,${0.4 * (1 - pul)})`;
      c.lineWidth = 1.5 / Math.max(v.sx, 0.5);
      c.beginPath();
      c.arc(OX, OY, 10 + 26 * pul, 0, 7);
      c.stroke();
    },
    tip(c, s2, v) {
    },
    bot(s2, dt, inp2) {
      inp2.inside = true;
      if (!this.path || this.k >= this.path.length) {
        const Rr10 = reach(s2), left = (w) => w.g.filter((i) => RT7.e[i] < 1 && GALS[i].r < Rr10).length, ring = ringTargets(s2);
        let best = -1, bv = 0;
        for (const w of LIVE) {
          if (w.r > Rr10) continue;
          const l = left(w);
          const v2 = (wallOn(s2, w.i) ? depthOf(s2, w.i) < T7.deepMax ? 300 * w.g.length * Math.pow(1.35, depthOf(s2, w.i)) / deepNeed(s2, w.i) / 40 : 0 : l * (1 + w.r / FR)) * (ring.includes(w.i) ? 4 : 1);
          if (v2 > bv) {
            bv = v2;
            best = w.i;
          }
        }
        if (best < 0) {
          inp2.down = false;
          return;
        }
        this.path = wallOn(s2, best) ? [WC7[best], WC7[best]] : WPATH[best];
        this.k = 0;
        this.f = 0;
        this.w = best;
        this.was = depthOf(s2, best);
        inp2.down = false;
        return;
      }
      const lit2 = wallOn(s2, this.w);
      if (lit2 && (this.path[0] !== WC7[this.w] || depthOf(s2, this.w) > this.was || depthOf(s2, this.w) >= T7.deepMax)) {
        this.path = null;
        inp2.down = false;
        return;
      }
      const [x, y] = this.path[Math.min(this.k, this.path.length - 1)], d = Math.hypot(x - this.bx, y - this.by) || 1, v = Math.min(d, 300 * dt);
      this.bx += (x - this.bx) / d * v;
      this.by += (y - this.by) / d * v;
      if (d < 12 && !lit2) {
        this.f += dt;
        if (this.f > 0.35) {
          this.k++;
          this.f = 0;
        }
      }
      inp2.x = this.bx;
      inp2.y = this.by;
      inp2.down = d < 40 || this.k > 0;
    },
    path: null,
    k: 0,
    f: 0,
    w: -1,
    was: 0,
    bx: OX,
    by: OY - 100
  };

  // src/mech/ch8.ts
  var X8 = () => tx(8);
  var lastS4 = null;
  var flashes = [];
  var netF = null;
  var epT = 0;
  var cones = [];
  var dryT = 0;
  on((e) => {
    if (!lastS4 || lastS4.ch !== 8) return;
    if (e.type === "epoch8") {
      epT = 2.4;
      flashes = [];
      cones = [];
      netF = null;
      return;
    }
    if (e.type === "perc8") {
      ftxt(W8 / 2, H8 / 2, X8().perc, "#ffd27a");
      return;
    }
    const g = gals(lastS4)[+e.id];
    if (!g) return;
    if (e.type === "ign8") {
      const k = e.v || 0;
      sparks(g.x, g.y, g.q ? 30 : 10, g.q ? "#ffd27a" : "#aac8ff", g.q ? 200 : 110);
      if (k >= 3) ftxt(g.x, g.y - 12, X8().casc(k), "#ffd27a");
    }
    if (e.type === "jet8") {
      ftxt(g.x, g.y - 16, X8().jet, "#ffd27a");
      sparks(g.x, g.y, 50, "#ffd27a", 260);
    }
    if (e.type === "wake8") {
      ftxt(g.x, g.y - 14, X8().wake, "#ffd27a");
      sparks(g.x, g.y, 24, "#ffd27a", 120);
    }
    if (e.type === "dry8" && dryT <= 0) {
      dryT = 1.2;
      ftxt(g.x, g.y - 18, X8().dry, "#9aa6bd");
    }
    if (e.type === "chim8") {
      const good = e.v > 0;
      cones.push({ x: g.x, y: g.y, r: dawn(lastS4).r[g.i], a: g.i * 2.4 % 6.283, t: 0, good });
      sparks(g.x, g.y, good ? 34 : 12, good ? "#ffe6a8" : "#aac8ff", good ? 240 : 130);
      if (good) ftxt(g.x, g.y - 20, X8().chim(e.v), "#8ef0c8");
    }
    if (e.type === "achim8") cones.push({ x: g.x, y: g.y, r: dawn(lastS4).r[g.i], a: g.i * 2.4 % 6.283, t: 0.2, good: false });
    if (e.type === "merge8") {
      const { small, big, mem } = e.v;
      netF = { mem, t: 1, big: small >= 4 };
      if (small >= 2) {
        const m = mem.map((k) => gals(lastS4)[k]);
        ftxt(m.reduce((a, h2) => a + h2.x, 0) / m.length, m.reduce((a, h2) => a + h2.y, 0) / m.length, X8().merge(big, small), small >= 4 ? "#ffd27a" : "#cfe0ff");
      }
      if (small >= 4) for (const k of mem) {
        const h2 = gals(lastS4)[k];
        sparks(h2.x, h2.y, 6, "#cfe0ff", 160);
      }
    }
  });
  var pickGal = (s2, x, y, r, f) => {
    let b = null, bd = r;
    for (const g of gals(s2)) if (f(g.i)) {
      const d = Math.hypot(g.x - x, g.y - y);
      if (d < bd) {
        bd = d;
        b = g;
      }
    }
    return b;
  };
  function under(s2, x, y) {
    const g = pickGal(s2, x, y, 30, () => true);
    if (g) return g;
    const d = dawn(s2);
    let b = null, bd = 1e9;
    for (const h2 of gals(s2)) if (isOn2(s2, h2.i)) {
      const dd = Math.hypot(h2.x - x, h2.y - y);
      if (dd < d.r[h2.i] && dd < bd) {
        bd = dd;
        b = h2;
      }
    }
    return b;
  }
  var jetReady = (s2, g) => g.q && awake(s2, g.i) && isOn2(s2, g.i) && dawn(s2).j[g.i] === void 0;
  function touches(s2, i, r) {
    const d = dawn(s2), g = gals(s2)[i];
    const nets = /* @__PURE__ */ new Set();
    let dark = 0;
    for (const h2 of gals(s2)) {
      if (h2.i === i) continue;
      const D = Math.hypot(h2.x - g.x, h2.y - g.y);
      if (isOn2(s2, h2.i)) {
        if (D < r + d.r[h2.i] && RT8.net[h2.i] !== RT8.net[i]) nets.add(RT8.net[h2.i]);
      } else if (D < r) dark++;
    }
    return { nets: nets.size, dark };
  }
  var usvit = {
    reset() {
      resetRun();
      flashes = [];
      cones = [];
      netF = null;
      epT = 0;
    },
    update(s2, dt, inp2) {
      lastS4 = s2;
      if (RT8.hold >= 0 && !inp2.down) release(s2);
      step8(s2, dt);
      epT = Math.max(0, epT - dt);
      dryT -= dt;
      if (netF && (netF.t -= dt * 1.1) <= 0) netF = null;
      for (let i = cones.length - 1; i >= 0; i--) if ((cones[i].t += dt * 1.6) > 1) cones.splice(i, 1);
    },
    down(s2, inp2) {
      const g = under(s2, inp2.x, inp2.y);
      if (!g) return;
      if (jetReady(s2, g) && Math.hypot(g.x - inp2.x, g.y - inp2.y) < 30) {
        RT8.aim = g.i;
        return;
      }
      if (!isOn2(s2, g.i)) igniteHand(s2, g.i);
      else press(s2, g.i);
    },
    up(s2, inp2) {
      if (RT8.aim >= 0) {
        const g = gals(s2)[RT8.aim];
        if (Math.hypot(inp2.x - g.x, inp2.y - g.y) > 24) fireJet(s2, g.i, Math.atan2(inp2.y - g.y, inp2.x - g.x));
        RT8.aim = -1;
      } else release(s2);
    },
    cursor(s2, inp2) {
      return under(s2, inp2.x, inp2.y) ? "pointer" : "crosshair";
    },
    draw(c, s2, v, inp2) {
      const d = dawn(s2), T10 = v.T, px = 1 / Math.max(v.sx, 0.5), G = gals(s2), e = epOf(s2), E = EP[e];
      c.fillStyle = "#03040a";
      c.fillRect(-3e3, -3e3, 8e3, 8e3);
      c.save();
      for (const g of G) if (isOn2(s2, g.i)) {
        const r = d.r[g.i], qq = g.q && awake(s2, g.i), fl = netF && netF.mem.includes(g.i) ? netF.t : 0, gr = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, r);
        gr.addColorStop(0, qq ? "rgba(255,200,130,.26)" : `rgba(150,190,255,${0.18 + fl * 0.3})`);
        gr.addColorStop(0.85, qq ? "rgba(255,180,110,.10)" : `rgba(110,150,240,${0.09 + fl * 0.3})`);
        gr.addColorStop(1, "rgba(110,150,240,0)");
        c.fillStyle = gr;
        c.beginPath();
        c.arc(g.x, g.y, r, 0, 7);
        c.fill();
      }
      drawFog(c, s2, e);
      for (const q of E.clouds) {
        const p = pierced(s2, q), gr = c.createRadialGradient(q.x, q.y, q.r * 0.2, q.x, q.y, q.r);
        gr.addColorStop(0, `rgba(150,60,60,${p ? 0.08 : 0.34})`);
        gr.addColorStop(1, "rgba(150,60,60,0)");
        c.fillStyle = gr;
        c.beginPath();
        c.arc(q.x, q.y, q.r, 0, 7);
        c.fill();
      }
      c.globalCompositeOperation = "lighter";
      for (const key in d.j) {
        const [a, l] = d.j[key], g = G[+key], x0 = g.x - Math.cos(a) * l, y0 = g.y - Math.sin(a) * l, x1 = g.x + Math.cos(a) * l, y1 = g.y + Math.sin(a) * l, gr = c.createLinearGradient(x0, y0, x1, y1);
        gr.addColorStop(0, "rgba(255,215,150,0)");
        gr.addColorStop(0.5, "rgba(255,225,170,.75)");
        gr.addColorStop(1, "rgba(255,215,150,0)");
        c.strokeStyle = gr;
        for (const w of [12, 3]) {
          c.globalAlpha = w > 5 ? 0.3 : 1;
          c.lineWidth = w;
          c.beginPath();
          c.moveTo(x0, y0);
          c.lineTo(x1, y1);
          c.stroke();
        }
        c.globalAlpha = 1;
      }
      for (const k of cones) {
        const L = k.r * (0.6 + 0.8 * Math.sqrt(k.t)) + 30, w = 0.24;
        c.fillStyle = k.good ? `rgba(255,228,160,${0.5 * (1 - k.t)})` : `rgba(160,195,255,${0.28 * (1 - k.t)})`;
        for (const o of [0, Math.PI]) {
          c.beginPath();
          c.moveTo(k.x, k.y);
          c.arc(k.x, k.y, L, k.a + o - w, k.a + o + w);
          c.closePath();
          c.fill();
        }
      }
      c.globalCompositeOperation = "source-over";
      for (const g of G) if (isOn2(s2, g.i)) {
        const S5 = RT8.size[g.i] || 1, fl = netF && netF.mem.includes(g.i) ? netF.t : 0;
        c.strokeStyle = g.q && awake(s2, g.i) ? "rgba(255,210,140,.4)" : `rgba(160,195,255,${Math.min(0.5, 0.16 + 0.05 * Math.log2(S5)) + fl * 0.5})`;
        c.lineWidth = (1 + fl * 2) * px;
        c.beginPath();
        c.arc(g.x, g.y, d.r[g.i], 0, 7);
        c.stroke();
      }
      for (const g of G) {
        const lit2 = isOn2(s2, g.i), qq = g.q && awake(s2, g.i), hot = RT8.hot[g.i] || 0;
        c.fillStyle = qq ? "#ffd27a" : lit2 ? "#eef3ff" : "rgba(130,170,255,.8)";
        c.beginPath();
        c.arc(g.x, g.y, (qq ? 6 : lit2 ? 4 : 3.4 + 0.6 * Math.sin(T10 * 1.5 + g.i)) * px * 1.3, 0, 7);
        c.fill();
        if (!lit2) {
          c.strokeStyle = "rgba(130,170,255,.28)";
          c.lineWidth = px;
          c.beginPath();
          c.arc(g.x, g.y, 10 * px, 0, 7);
          c.stroke();
        }
        if (hot > 0) {
          c.strokeStyle = `rgba(142,240,200,${hot / T8.hot})`;
          c.lineWidth = 2 * px;
          c.beginPath();
          c.arc(g.x, g.y, (12 + 14 * (1 - hot / T8.hot)) * px, 0, 7);
          c.stroke();
        }
        if (jetReady(s2, g)) {
          c.strokeStyle = `rgba(255,210,122,${0.5 + 0.5 * Math.sin(T10 * 4)})`;
          c.lineWidth = 1.5 * px;
          c.beginPath();
          c.arc(g.x, g.y, 17 * px, 0, 7);
          c.stroke();
        }
      }
      if (!v.passive) {
        if (RT8.aim >= 0) {
          const g = G[RT8.aim], a = Math.atan2(inp2.y - g.y, inp2.x - g.x), L = T8.jet;
          c.setLineDash([6, 6]);
          c.strokeStyle = "rgba(255,210,122,.85)";
          c.lineWidth = 1.5 * px;
          c.beginPath();
          c.moveTo(g.x - Math.cos(a) * L, g.y - Math.sin(a) * L);
          c.lineTo(g.x + Math.cos(a) * L, g.y + Math.sin(a) * L);
          c.stroke();
          c.setLineDash([]);
        }
        if (RT8.hold >= 0) this.gauge(c, s2, px);
        else if (inp2.inside) {
          const g = under(s2, inp2.x, inp2.y);
          if (g) {
            c.strokeStyle = "rgba(230,238,255,.6)";
            c.lineWidth = px;
            c.beginPath();
            c.arc(g.x, g.y, 24 * px, 0, 7);
            c.stroke();
          }
        }
      }
      this.strips(c, s2, px);
      if (epT > 0) {
        c.fillStyle = `rgba(220,232,255,${Math.min(0.75, Math.max(0, epT - 1.4) * 0.8)})`;
        c.fillRect(-3e3, -3e3, 8e3, 8e3);
        c.globalAlpha = Math.min(1, epT);
        c.textAlign = "center";
        c.font = `600 ${34 * px}px ${SANS}`;
        c.fillStyle = "#eef3ff";
        c.fillText(X8().phase[e].n, W8 / 2, H8 / 2 - 6 * px);
        c.font = `${16 * px}px ${SANS}`;
        c.fillStyle = "#cfd9ee";
        c.fillText(X8().rule[e], W8 / 2, H8 / 2 + 26 * px);
        c.globalAlpha = 1;
      }
      c.restore();
    },
    /** Kruh tlaku se zeleným pásmem, budoucí okraj bubliny a co skok zasáhne. */
    gauge(c, s2, px) {
      const g = gals(s2)[RT8.hold], d = dawn(s2), a0 = -Math.PI / 2, R3 = 30 * px, full = Math.PI * 2 / T8.pMax, q = quality(RT8.p), good = q === 1, r1 = d.r[g.i] + jumpOf(s2, g.i, q);
      c.setLineDash([5 * px, 6 * px]);
      c.strokeStyle = good ? "rgba(142,240,200,.8)" : "rgba(230,238,255,.4)";
      c.lineWidth = 1.5 * px;
      c.beginPath();
      c.arc(g.x, g.y, r1, 0, 7);
      c.stroke();
      c.setLineDash([]);
      c.lineWidth = 6 * px;
      c.strokeStyle = "rgba(10,14,28,.75)";
      c.beginPath();
      c.arc(g.x, g.y, R3, 0, 7);
      c.stroke();
      c.strokeStyle = "rgba(142,240,200,.75)";
      c.beginPath();
      c.arc(g.x, g.y, R3, a0 + T8.z0 * full, a0 + T8.z1 * full);
      c.stroke();
      c.lineWidth = 3 * px;
      c.strokeStyle = good ? "#eafff6" : RT8.p > T8.z1 ? "#f2a65a" : "#cfe0ff";
      c.beginPath();
      c.arc(g.x, g.y, R3, a0, a0 + Math.min(RT8.p, T8.pMax) * full);
      c.stroke();
      const t = touches(s2, g.i, r1), txt2 = t.nets ? X8().willMerge(t.nets) : t.dark ? X8().willLight(t.dark) : "";
      if (txt2) {
        c.font = `600 ${14 * px}px ${SANS}`;
        c.textAlign = "center";
        c.fillStyle = "rgba(0,0,0,.7)";
        c.fillText(txt2, g.x + px, g.y - R3 - 11 * px);
        c.fillStyle = "#ffd27a";
        c.fillText(txt2, g.x, g.y - R3 - 12 * px);
      }
    },
    /** Dole: zásobník záření a proužky hotových epoch (dál svítí a vydělávají). */
    strips(c, s2, px) {
      const d = dawn(s2), e = epOf(s2), y = H8 - 22 * px, f = d.pump / pumpMax(s2), w = 190 * px, x0 = 18 * px;
      c.fillStyle = "rgba(6,9,20,.72)";
      c.fillRect(x0 - 6 * px, y - 20 * px, w + 12 * px, 34 * px);
      c.font = `${12 * px}px ${SANS}`;
      c.textAlign = "left";
      c.fillStyle = "#b9c6e2";
      c.fillText(X8().tip.pump, x0, y - 6 * px);
      c.fillStyle = "rgba(255,255,255,.14)";
      c.fillRect(x0, y, w, 6 * px);
      c.fillStyle = d.pump < T8.cost ? "#7d89a6" : "#8fb8ff";
      c.fillRect(x0, y, w * f, 6 * px);
      c.fillStyle = "rgba(6,9,20,.9)";
      for (let k = T8.cost; k < pumpMax(s2); k += T8.cost) c.fillRect(x0 + w * k / pumpMax(s2), y, px, 6 * px);
      if (RT8.combo > 0) {
        c.textAlign = "right";
        c.fillStyle = "#8ef0c8";
        c.fillText(X8().combo(RT8.combo), x0 + w, y - 6 * px);
      }
      for (let k = 0; k < e; k++) {
        const x = W8 - (18 + (e - k) * 58) * px;
        c.fillStyle = "rgba(255,255,255,.14)";
        c.fillRect(x, y, 50 * px, 6 * px);
        c.fillStyle = `hsl(${220 - k * 34} 80% 76%)`;
        c.fillRect(x, y, 50 * px * (d.fr[k] || 0), 6 * px);
      }
    },
    tip(c, s2, v) {
    },
    bot(s2, dt, inp2) {
      const d = dawn(s2), G = gals(s2);
      inp2.inside = true;
      if (RT8.hold >= 0) {
        inp2.down = true;
        if (RT8.p >= RT8.botP) {
          inp2.down = false;
          release(s2);
          RT8.botT = 0.7;
        }
        return;
      }
      inp2.down = false;
      RT8.botT -= dt;
      if (RT8.botT > 0) return;
      RT8.botT = 0.5;
      const q = G.find((g) => jetReady(s2, g));
      if (q) {
        let ba = 0, bv2 = -1;
        for (let k = 0; k < 12; k++) {
          const a = k * Math.PI / 12;
          let v = 0;
          for (const h2 of G) if (!isOn2(s2, h2.i)) {
            const dx = h2.x - q.x, dy = h2.y - q.y;
            if (Math.abs(dx * Math.cos(a) + dy * Math.sin(a)) < T8.jet && Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)) < 46) v++;
          }
          for (const cl of EP[epOf(s2)].clouds) if (Math.abs(-(cl.x - q.x) * Math.sin(a) + (cl.y - q.y) * Math.cos(a)) < 60) v += 3;
          if (v > bv2) {
            bv2 = v;
            ba = a;
          }
        }
        fireJet(s2, q.i, ba);
        return;
      }
      if (!d.on.includes("1")) {
        igniteHand(s2, G[Math.floor(rnd() * G.length)].i);
        return;
      }
      if (d.pump < T8.cost) return;
      let best = -1, bv = -1;
      for (const g of G) if (isOn2(s2, g.i)) {
        const r = d.r[g.i] + jumpOf(s2, g.i, 1), t = touches(s2, g.i, r), room = T8.rMax - d.r[g.i];
        const v = t.nets * 3 + t.dark * 2 + room / 60 + rnd() * 0.5;
        if (v > bv) {
          bv = v;
          best = g.i;
        }
      }
      const dark = G.filter((g) => !isOn2(s2, g.i));
      if (dark.length && (bv < 1.5 || rnd() < 0.12)) {
        igniteHand(s2, dark[Math.floor(rnd() * dark.length)].i);
        return;
      }
      if (best >= 0) {
        press(s2, best);
        RT8.botP = 0.87 + (rnd() - 0.5) * 0.3;
        inp2.down = true;
      }
    }
  };
  var FM = 18;
  var FK = 0.5;
  var fogS = null;
  var fogB = null;
  var fogE = -1;
  var fogKey = "";
  function drawFog(c, s2, e) {
    const w = GW + 2 * FM, h2 = GH + 2 * FM, d = dawn(s2), G = gals(s2), E = EP[e];
    if (!fogS || !fogB || fogE !== e) {
      fogS = fogS || document.createElement("canvas");
      fogB = fogB || document.createElement("canvas");
      fogE = e;
      fogKey = "";
      fogS.width = w;
      fogS.height = Math.ceil(h2);
      fogB.width = Math.ceil(w * RES8 * FK);
      fogB.height = Math.ceil(fogS.height * RES8 * FK);
      const g = fogS.getContext("2d"), im = g.createImageData(w, fogS.height);
      for (let j = 0; j < fogS.height; j++) for (let i = 0; i < w; i++) {
        const x = (i - FM) * RES8, y = (j - FM) * RES8, dd = E.dens(Math.max(0, Math.min(W8, x)), Math.max(0, Math.min(H8, y))), k = (j * w + i) * 4;
        const ox = Math.max(0, -x, x - W8) / (FM * RES8), oy = Math.max(0, -y, y - H8) / (FM * RES8), fade = Math.max(0, 1 - Math.hypot(ox, oy) * 1.08);
        im.data[k] = 40 + 46 * dd;
        im.data[k + 1] = 22 + 12 * dd;
        im.data[k + 2] = 38 + 8 * dd;
        im.data[k + 3] = 255 * (0.74 + 0.2 * dd) * fade * fade * (3 - 2 * fade);
      }
      g.putImageData(im, 0, 0);
    }
    const place = () => c.drawImage(fogB, -FM * RES8, -FM * RES8, fogB.width / FK, fogB.height / FK);
    let key = RT8.jetKey + "|" + RT8.jets.length;
    for (const g of G) if (isOn2(s2, g.i)) key += "," + Math.round(d.r[g.i]);
    if (key === fogKey) {
      place();
      return;
    }
    fogKey = key;
    const b = fogB.getContext("2d");
    b.setTransform(1, 0, 0, 1, 0, 0);
    b.globalCompositeOperation = "source-over";
    b.clearRect(0, 0, fogB.width, fogB.height);
    b.imageSmoothingEnabled = true;
    b.imageSmoothingQuality = "high";
    b.drawImage(fogS, 0, 0, fogB.width, fogB.height);
    b.setTransform(FK, 0, 0, FK, FM * RES8 * FK, FM * RES8 * FK);
    b.globalCompositeOperation = "destination-out";
    const hole = (x, y, r) => {
      const g = b.createRadialGradient(x, y, r * 0.72, x, y, r * 1.06);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(0.75, "rgba(0,0,0,.6)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      b.fillStyle = g;
      b.beginPath();
      b.arc(x, y, r * 1.06, 0, 7);
      b.fill();
    };
    for (const g of G) if (isOn2(s2, g.i)) hole(g.x, g.y, d.r[g.i]);
    for (const j of RT8.jets) hole(j.x, j.y, j.r);
    place();
  }

  // src/mech/ch9.ts
  var X9 = () => tx(9);
  var lastS5 = null;
  var ds = null;
  var resT = 0;
  var COL = { light: "230,235,255", amp: "143,184,255", voice: "142,240,200", hz: "255,210,122" };
  on((e) => {
    if (!lastS5) return;
    if (e.type === "send9" && e.id === "beat") {
      ftxt(CX9, CY9 - 26, X9().beat, "#ffd27a");
      sparks(CX9, CY9, 24, "#ffd27a", 120);
    }
    if (e.type === "ans9") {
      const nd = NODES9[+e.id];
      sparks(nd.x, nd.y, nd.type === "voice" ? 14 : 6, `rgb(${COL[nd.type]})`, 90);
    }
    if (e.type === "res9" && lastS5.t - resT > 1) {
      resT = lastS5.t;
      const nd = NODES9[+e.id];
      ftxt(nd.x, nd.y - 12, X9().res, "#bcd4ff");
    }
    if (e.type === "chord9") {
      const m = GROUPS9[+e.id], x = m.reduce((a, i) => a + NODES9[i].x, 0) / m.length, y = m.reduce((a, i) => a + NODES9[i].y, 0) / m.length;
      ftxt(x, y - 24, X9().chord, "#8ef0c8");
      sparks(x, y, 50, "#8ef0c8", 160);
    }
    if (e.type === "akord9") {
      ftxt(CX9, CY9 + 60, X9().accord(+e.id), "#ffd27a");
      sparks(CX9, CY9, 60, "#ffd27a", 260);
    }
    if (e.type === "hz9") ftxt(CX9, CY9 - HR9 - 16, X9().hz, "#ffd27a");
  });
  var odpoved = {
    reset() {
      RT9.waves.length = 0;
      RT9.lit.fill(0);
      ds = null;
    },
    update(s2, dt) {
      lastS5 = s2;
      step9(s2, dt);
    },
    down(s2, inp2) {
      ds = [inp2.x, inp2.y];
    },
    up(s2, inp2) {
      if (!ds) return;
      const drag = Math.hypot(inp2.x - ds[0], inp2.y - ds[1]) > 25 ? Math.atan2(inp2.y - CY9, inp2.x - CX9) : null;
      ds = null;
      send(s2, drag);
    },
    cursor() {
      return "crosshair";
    },
    draw(c, s2, v, inp2) {
      const px = 1 / Math.max(v.sx, 0.5), T10 = v.T;
      c.fillStyle = "#03040a";
      c.fillRect(-3e3, -3e3, 8e3, 8e3);
      const bg2 = c.createRadialGradient(CX9, CY9, 0, CX9, CY9, HR9 * 1.2);
      bg2.addColorStop(0, "rgba(30,24,40,.35)");
      bg2.addColorStop(1, "rgba(3,4,10,0)");
      c.fillStyle = bg2;
      c.fillRect(CX9 - HR9 * 1.3, CY9 - HR9 * 1.3, HR9 * 2.6, HR9 * 2.6);
      c.strokeStyle = s2.stage >= 5 ? "rgba(255,210,122,.35)" : "rgba(255,210,122,.12)";
      c.lineWidth = 2 * px;
      c.beginPath();
      c.arc(CX9, CY9, HR9, 0, 7);
      c.stroke();
      if (s2.stage < 5) {
        c.setLineDash([5, 8]);
        c.strokeStyle = "rgba(242,166,90,.25)";
        c.lineWidth = px;
        c.beginPath();
        c.arc(CX9, CY9, HR9 * reach9(s2), 0, 7);
        c.stroke();
        c.setLineDash([]);
      }
      GROUPS9.forEach((m, g) => {
        if (!m.some((i) => active(s2, NODES9[i]))) return;
        const done = bit4(s2.ans.g, g), litAll = m.every((i) => RT9.lit[i] > 0);
        c.strokeStyle = litAll ? "rgba(142,240,200,.7)" : done ? "rgba(142,240,200,.3)" : "rgba(142,240,200,.1)";
        c.lineWidth = (litAll ? 2 : 1) * px;
        c.beginPath();
        m.forEach((i, k) => k ? c.lineTo(NODES9[i].x, NODES9[i].y) : c.moveTo(NODES9[i].x, NODES9[i].y));
        c.closePath();
        c.stroke();
      });
      c.save();
      c.globalCompositeOperation = "lighter";
      for (const w of RT9.waves) {
        if (w.r <= 0) continue;
        const a = 1 - w.r / w.max;
        c.strokeStyle = w.big ? `rgba(255,200,140,${0.55 * a})` : `rgba(142,240,200,${0.4 * a})`;
        c.lineWidth = (w.big ? 2.5 : 1.2) * px;
        c.beginPath();
        if (w.dir !== null) c.arc(w.x, w.y, w.r, w.dir - 0.42, w.dir + 0.42);
        else c.arc(w.x, w.y, w.r, 0, 7);
        c.stroke();
      }
      for (const nd of NODES9) if (RT9.lit[nd.i] > 0) {
        const g = c.createRadialGradient(nd.x, nd.y, 0, nd.x, nd.y, 16);
        g.addColorStop(0, `rgba(${COL[nd.type]},.55)`);
        g.addColorStop(1, `rgba(${COL[nd.type]},0)`);
        c.fillStyle = g;
        c.beginPath();
        c.arc(nd.x, nd.y, 16, 0, 7);
        c.fill();
      }
      c.restore();
      for (const nd of NODES9) {
        if (!active(s2, nd)) {
          if (nd.type === "hz") {
            c.fillStyle = "rgba(255,210,122,.12)";
            c.beginPath();
            c.arc(nd.x, nd.y, 2 * px, 0, 7);
            c.fill();
          }
          continue;
        }
        const on2 = RT9.lit[nd.i] > 0, ans = isAns(s2, nd.i);
        c.fillStyle = on2 ? `rgb(${COL[nd.type]})` : ans ? `rgba(${COL[nd.type]},.55)` : "rgba(140,150,180,.35)";
        const r = (nd.type === "amp" ? 4 : nd.type === "voice" ? 3.6 : nd.type === "hz" ? 3.2 : 2.4) + (on2 ? 1 : 0);
        c.beginPath();
        c.arc(nd.x, nd.y, r * px * 1.3, 0, 7);
        c.fill();
        if (!on2 && nd.type === "voice") {
          c.strokeStyle = "rgba(142,240,200,.35)";
          c.lineWidth = px;
          c.beginPath();
          c.arc(nd.x, nd.y, 7 * px * 1.3, 0, 7);
          c.stroke();
        }
        if (!ans && RT9.ch[nd.i] > 0) {
          c.strokeStyle = `rgba(${COL[nd.type]},.8)`;
          c.lineWidth = 1.5 * px;
          c.beginPath();
          c.arc(nd.x, nd.y, 9 * px * 1.3, -Math.PI / 2, -Math.PI / 2 + 6.283 * Math.min(1, RT9.ch[nd.i] / need(nd)));
          c.stroke();
        }
      }
      const b = beatOf(s2);
      c.fillStyle = "#f2a65a";
      c.beginPath();
      c.arc(CX9, CY9, (7 + 3 * (1 - b)) * px * 1.3, 0, 7);
      c.fill();
      c.strokeStyle = "rgba(242,166,90,.25)";
      c.lineWidth = 3 * px;
      c.beginPath();
      c.arc(CX9, CY9, 22 * px * 1.3, 0, 7);
      c.stroke();
      c.strokeStyle = onBeat(s2) ? "#ffd27a" : "#f2a65a";
      c.beginPath();
      c.arc(CX9, CY9, 22 * px * 1.3, -Math.PI / 2, -Math.PI / 2 + 6.283 * b);
      c.stroke();
      c.strokeStyle = RT9.cd > 0 ? "rgba(142,240,200,.3)" : "rgba(142,240,200,.9)";
      c.lineWidth = 2 * px;
      c.beginPath();
      c.arc(CX9, CY9, 15 * px * 1.3, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - RT9.cd / cdMax(s2)));
      c.stroke();
      if (!v.passive && ds && inp2.down && Math.hypot(inp2.x - ds[0], inp2.y - ds[1]) > 25) {
        const a = Math.atan2(inp2.y - CY9, inp2.x - CX9);
        c.fillStyle = "rgba(255,200,140,.08)";
        c.beginPath();
        c.moveTo(CX9, CY9);
        c.arc(CX9, CY9, 330, a - 0.42, a + 0.42);
        c.closePath();
        c.fill();
      }
    },
    tip(c, s2, v) {
    },
    bot(s2, dt, inp2) {
      inp2.inside = true;
      inp2.down = false;
      if (RT9.cd > 0) return;
      const b = beatOf(s2);
      if (!(b > 0.95 || b < 0.03) && rnd() > 0.02) return;
      let best = null, bv = 0;
      for (let k = 0; k < 24; k++) {
        const a = k / 24 * 6.283;
        let vv = 0;
        for (const nd of NODES9) {
          if (!active(s2, nd) || isAns(s2, nd.i)) continue;
          let da = Math.atan2(nd.y - CY9, nd.x - CX9) - a;
          da = Math.atan2(Math.sin(da), Math.cos(da));
          if (Math.abs(da) < 0.42) vv++;
        }
        if (vv > bv) {
          bv = vv;
          best = a;
        }
      }
      send(s2, bv >= 3 ? best : null);
    }
  };

  // src/ui/views.ts
  var bg = null;
  var bgKey = "";
  function background(c, W2, H2, dpr, ch) {
    const key = `${W2}x${H2}x${dpr}x${ch}x${img("bg") ? 1 : 0}`;
    if (bgKey !== key) {
      bgKey = key;
      bg = document.createElement("canvas");
      bg.width = Math.round(W2 * dpr);
      bg.height = Math.round(H2 * dpr);
      const g = bg.getContext("2d");
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = "#04050a";
      g.fillRect(0, 0, W2, H2);
      const I = img("bg");
      if (I) {
        const k = Math.max(W2 / I.width, H2 / I.height), w = I.width * k, h2 = I.height * k;
        g.drawImage(I, (W2 - w) / 2, (H2 - h2) / 2, w, h2);
        const tint2 = ch === 1 ? "60,90,170" : ch === 2 ? "70,60,150" : "110,60,130";
        const gr2 = g.createRadialGradient(W2 * 0.72, H2 * 0.2, 0, W2 * 0.72, H2 * 0.2, Math.max(W2, H2) * 0.75);
        gr2.addColorStop(0, `rgba(${tint2},.18)`);
        gr2.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = gr2;
        g.fillRect(0, 0, W2, H2);
        return void c.drawImage(bg, 0, 0, W2, H2);
      }
      const tint = ch === 1 ? "60,90,170" : ch === 2 ? "70,60,150" : "110,60,130";
      let gr = g.createRadialGradient(W2 * 0.72, H2 * 0.2, 0, W2 * 0.72, H2 * 0.2, Math.max(W2, H2) * 0.75);
      gr.addColorStop(0, `rgba(${tint},.28)`);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, W2, H2);
      gr = g.createRadialGradient(W2 * 0.15, H2 * 0.88, 0, W2 * 0.15, H2 * 0.88, Math.max(W2, H2) * 0.55);
      gr.addColorStop(0, "rgba(25,60,100,.22)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, W2, H2);
      const r = mulberry(7);
      g.globalCompositeOperation = "lighter";
      for (let i = 0; i < 160; i++) {
        const t = r(), x = t * W2, y = H2 * (0.25 + 0.5 * t) + (r() - 0.5) * H2 * 0.22, rad = 40 + r() * 140;
        const ng = g.createRadialGradient(x, y, 0, x, y, rad);
        ng.addColorStop(0, `rgba(${r() < 0.5 ? "120,140,220" : "200,150,220"},${0.012 + r() * 0.018})`);
        ng.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = ng;
        g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
      g.globalCompositeOperation = "source-over";
      const cnt = W2 * H2 / 1800;
      for (let i = 0; i < cnt; i++) {
        const x = r() * W2, y = r() * H2, big = r() > 0.975, rad = big ? r() * 1.3 + 0.8 : r() * 0.9 + 0.2;
        g.globalAlpha = 0.2 + r() * 0.7;
        g.fillStyle = r() < 0.15 ? "#ffd9b0" : r() < 0.35 ? "#b8ccff" : "#ffffff";
        g.beginPath();
        g.arc(x, y, rad, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    }
    c.drawImage(bg, 0, 0, W2, H2);
  }
  var softC = {};
  function soft(k) {
    if (softC[k]) return softC[k];
    const I = img(k);
    if (!I) return null;
    const cv = document.createElement("canvas");
    cv.width = I.width;
    cv.height = I.height;
    const g = cv.getContext("2d");
    g.drawImage(I, 0, 0);
    g.globalCompositeOperation = "destination-in";
    const w = I.width, h2 = I.height, e = 0.12;
    const gx = g.createLinearGradient(0, 0, w, 0);
    gx.addColorStop(0, "rgba(0,0,0,0)");
    gx.addColorStop(e, "#000");
    gx.addColorStop(1 - e, "#000");
    gx.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gx;
    g.fillRect(0, 0, w, h2);
    const gy = g.createLinearGradient(0, 0, 0, h2);
    gy.addColorStop(0, "rgba(0,0,0,0)");
    gy.addColorStop(e, "#000");
    gy.addColorStop(1 - e, "#000");
    gy.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gy;
    g.fillRect(0, 0, w, h2);
    return softC[k] = cv;
  }
  var IY = 53;
  var IH = 893;
  var at2 = (nx, ny) => [nx * 1600, IY + ny * IH];
  var SYS = {
    aldra: at2(0.499, 0.482),
    chthon: at2(0.591, 0.492),
    tauris: at2(0.802, 0.415),
    kelvar: at2(0.775, 0.443),
    platform: at2(0.42, 0.66),
    comet: at2(0.655, 0.134),
    beltR: 0.2
  };
  var orbit2 = (r, a, k = 0.42) => [SYS.aldra[0] + Math.cos(a) * r, SYS.aldra[1] + Math.sin(a) * r * k];
  function aldraOnMap(c, s2, x, y, k) {
    const st = Math.min(s2.stage, LOOK.length - 1), Rd = hvezda.Rd || LOOK[st].R;
    const r = 45 * k * (st >= 5 ? 0.45 : Math.pow(Rd / 60, 0.8));
    const sp2 = starSprite(st, r);
    const cr = 58 * k, cov = c.createRadialGradient(x, y, 0, x, y, cr);
    cov.addColorStop(0, "rgba(5,7,14,1)");
    cov.addColorStop(0.75, "rgba(5,7,14,.8)");
    cov.addColorStop(1, "rgba(5,7,14,0)");
    c.fillStyle = cov;
    c.beginPath();
    c.arc(x, y, cr, 0, 7);
    c.fill();
    const gl = LOOK[st].glow.join(","), h2 = c.createRadialGradient(x, y, r * 0.8, x, y, r * 2.4);
    h2.addColorStop(0, `rgba(${gl},.35)`);
    h2.addColorStop(1, `rgba(${gl},0)`);
    c.fillStyle = h2;
    c.beginPath();
    c.arc(x, y, r * 2.4, 0, 7);
    c.fill();
    if (sp2) {
      c.save();
      c.globalCompositeOperation = "screen";
      c.drawImage(sp2, x - sp2.width / 2, y - sp2.height / 2);
      c.restore();
    } else {
      c.fillStyle = LOOK[st].mid;
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    }
    return r;
  }
  function drawSystem(c, s2, T10) {
    const [cx, cy] = SYS.aldra;
    let aldraR = 22;
    const I3 = s2.ch >= 3 ? soft("system3") : null;
    if (I3) {
      c.drawImage(I3, 0, IY, 1600, IH);
      label(c, 830, 470, "D\xEDra po Ald\u0159e");
      label(c, 1060, 640, "Zbytky p\xE1su");
      return;
    }
    const I = soft("system");
    if (I) {
      c.drawImage(I, 0, IY, 1600, IH);
      if (s2.ch >= 3) {
        c.fillStyle = "rgba(4,5,10,.9)";
        c.beginPath();
        c.arc(cx, cy, 34, 0, 7);
        c.fill();
        drawHole(c, cx, cy, 12, T10);
      } else if (s2.ch === 2) aldraR = aldraOnMap(c, s2, cx, cy, 1);
    } else {
      c.strokeStyle = "rgba(140,160,210,.13)";
      c.lineWidth = 1;
      for (const r of [150, 330, 470, 640]) {
        c.beginPath();
        c.ellipse(cx, cy, r, r * 0.42, 0, 0, 7);
        c.stroke();
      }
      const rr2 = mulberry(9);
      for (let i = 0; i < 420; i++) {
        const a = rr2() * 6.283 + T10 * 0.01, r = 330 + (rr2() - 0.5) * 40, p = orbit2(r, a);
        c.fillStyle = `rgba(200,190,175,${0.25 + rr2() * 0.4})`;
        c.fillRect(p[0], p[1], 1.6, 1.6);
      }
      if (s2.ch <= 2) {
        const g = c.createRadialGradient(cx, cy, 0, cx, cy, 110);
        g.addColorStop(0, "rgba(160,195,255,.75)");
        g.addColorStop(0.2, "rgba(160,195,255,.25)");
        g.addColorStop(1, "rgba(160,195,255,0)");
        c.fillStyle = g;
        c.beginPath();
        c.arc(cx, cy, 110, 0, 7);
        c.fill();
        c.fillStyle = "#f4f8ff";
        c.beginPath();
        c.arc(cx, cy, 22, 0, 7);
        c.fill();
      } else drawHole(c, cx, cy, 16, T10);
      planet(c, SYS.chthon[0], SYS.chthon[1], 7, "#8a5a46");
      planet(c, SYS.tauris[0], SYS.tauris[1], 26, "#c89a6a", true);
      planet(c, SYS.kelvar[0], SYS.kelvar[1], 5, "#dfe8f0");
    }
    if (s2.ch >= 2) {
      const cov = s2.ch === 2 ? coverage(s2) : 0.45, vis = Math.max(0.05, Math.min(1, (Math.log10(Math.max(cov, 1e-14)) + 14) / 14));
      c.save();
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 260 * vis; i++) {
        const a = i * 2.39996 + T10 * 0.05, r = Math.max(80, aldraR + 38) + i % 3 * 16, p = orbit2(r, a, 0.5);
        c.fillStyle = "rgba(255,215,150,.7)";
        c.fillRect(p[0], p[1], 1.8, 1.8);
      }
      c.restore();
    }
    const [px, py] = SYS.platform;
    c.fillStyle = "#f2a65a";
    c.beginPath();
    c.arc(px, py, 4, 0, 7);
    c.fill();
    c.strokeStyle = "rgba(242,166,90,.5)";
    c.beginPath();
    c.arc(px, py, 9 + Math.sin(T10 * 2) * 1.5, 0, 7);
    c.stroke();
    label(c, px + 12, py + 16, "VESPER-7", "#f2a65a");
    label(c, SYS.tauris[0] + 30, SYS.tauris[1] - 42, "Tauris");
    label(c, SYS.kelvar[0] - 78, SYS.kelvar[1] + 30, "Kelvar");
    label(c, cx - 30, cy + Math.max(58, aldraR + 20), s2.ch <= 2 ? "Aldra" : "D\xEDra po Ald\u0159e");
  }
  function planet(c, x, y, r, col, bands = false) {
    const g = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.15, col);
    g.addColorStop(1, "#0b0d14");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    if (bands) {
      c.save();
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.clip();
      c.strokeStyle = "rgba(90,60,40,.35)";
      c.lineWidth = 2;
      for (let k = -2; k <= 2; k++) {
        c.beginPath();
        c.moveTo(x - r, y + k * r * 0.32);
        c.lineTo(x + r, y + k * r * 0.32 + 2);
        c.stroke();
      }
      c.restore();
    }
  }
  function drawHole(c, x, y, R3, T10) {
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      c.strokeStyle = `rgba(255,${170 - i * 30},${90 - i * 20},${0.35 - i * 0.1})`;
      c.lineWidth = R3 * (0.5 - i * 0.1);
      c.beginPath();
      c.ellipse(x, y, R3 * (2.4 + i * 0.6), R3 * (0.6 + i * 0.15), 0.2, 0, 7);
      c.stroke();
    }
    const g = c.createRadialGradient(x, y, R3 * 0.8, x, y, R3 * 1.6);
    g.addColorStop(0, "rgba(255,190,120,.7)");
    g.addColorStop(1, "rgba(255,120,60,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, R3 * 1.6, 0, 7);
    c.fill();
    c.restore();
    c.fillStyle = "#000";
    c.beginPath();
    c.arc(x, y, R3, 0, 7);
    c.fill();
    void T10;
  }
  function drawRemnant(c, T10) {
    const H2 = img("hole3");
    if (H2) {
      const sz = 980 * (1 + 6e-3 * Math.sin(T10 * 0.4));
      c.save();
      c.globalCompositeOperation = "screen";
      c.drawImage(H2, 800 - sz / 2, 500 - sz / 2, sz, sz);
      c.restore();
      return label(c, 800 + 120, 500 + 120, "D\xEDra po Ald\u0159e \xB7 8 M\u2609");
    }
    c.save();
    c.globalCompositeOperation = "lighter";
    const r = mulberry(4);
    for (let i = 0; i < 900; i++) {
      const a = r() * 6.283, d = 260 + (r() - 0.5) * 70 + Math.sin(a * 7) * 18;
      c.fillStyle = r() < 0.5 ? "rgba(255,120,150,.25)" : "rgba(120,200,255,.22)";
      c.fillRect(800 + Math.cos(a) * d, 500 + Math.sin(a) * d * 0.9, 2, 2);
    }
    c.restore();
    drawHole(c, 800, 500, 40, T10);
  }
  var NEAR = { aldra: at2(0.5, 0.485), remnant: at2(0.74, 0.25) };
  function drawNear(c, s2, T10) {
    const I3 = s2.ch >= 3 ? soft("near3") : null;
    if (I3) {
      c.drawImage(I3, 0, IY, 1600, IH);
      label(c, 830, 480, "D\xEDra po Ald\u0159e");
      return label(c, 1010, 290, "Poz\u016Fstatek supernovy", "#e9a3b8");
    }
    const I = soft("near");
    if (I) {
      const [ax, ay] = NEAR.aldra;
      c.drawImage(I, 0, IY, 1600, IH);
      if (s2.ch >= 3) {
        c.fillStyle = "rgba(4,5,10,.92)";
        c.beginPath();
        c.arc(ax, ay, 22, 0, 7);
        c.fill();
        drawHole(c, ax, ay, 8, T10);
      } else if (s2.ch === 2) aldraOnMap(c, s2, ax, ay, 0.5);
      return label(c, ax + 34, ay - 28, s2.ch <= 2 ? "Aldra" : "D\xEDra po Ald\u0159e");
    }
    const r = mulberry(12);
    for (let i = 0; i < 46; i++) {
      const x = 120 + r() * 1360, y = 90 + r() * 820, sz = 1 + r() * 2.6, hue = r();
      const col = hue < 0.3 ? "255,210,170" : hue < 0.7 ? "220,230,255" : "255,170,140";
      const g = c.createRadialGradient(x, y, 0, x, y, sz * 5);
      g.addColorStop(0, `rgba(${col},.6)`);
      g.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, sz * 5, 0, 7);
      c.fill();
      c.fillStyle = `rgb(${col})`;
      c.beginPath();
      c.arc(x, y, sz * 0.7, 0, 7);
      c.fill();
    }
    c.strokeStyle = "rgba(150,170,255,.18)";
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(800, 500, 210, 180, 0.3, 0, 7);
    c.stroke();
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 300; i++) {
      const a = r() * 6.283, d = 70 + (r() - 0.5) * 18;
      c.fillStyle = "rgba(255,130,160,.25)";
      c.fillRect(1130 + Math.cos(a) * d, 330 + Math.sin(a) * d, 1.6, 1.6);
    }
    c.restore();
    if (s2.ch <= 2) {
      const g = c.createRadialGradient(800, 500, 0, 800, 500, 60);
      g.addColorStop(0, "rgba(170,200,255,.9)");
      g.addColorStop(1, "rgba(170,200,255,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(800, 500, 60, 0, 7);
      c.fill();
    } else drawHole(c, 800, 500, 9, T10);
    label(c, 830, 470, s2.ch <= 2 ? "Aldra" : "D\xEDra po Ald\u0159e");
  }
  function missionPos(id) {
    const m = MMAP[id];
    if (m.view === "galaxy") {
      const p = GAL_SITES[id];
      const q = gsp({ x: p[0], y: p[1] });
      return [q[0], q[1]];
    }
    return m.at;
  }
  var ORIGIN = { system: SYS.platform, near: NEAR.aldra, galaxy: [0, 0], group: [GX, GY], laniakea: [NODES[HOME].x, NODES[HOME].y], foam: [OX, OY], dawn: [60, 500], echo: [800, 500] };
  function drawMissions(c, s2, view2, T10, sx2, hover, names = true) {
    const fs = 13 / Math.max(sx2, 0.3);
    for (const m of MISSIONS) {
      if (m.ch !== s2.ch || m.view !== view2 || !mVisible(s2, m.id)) continue;
      const [x, y] = missionPos(m.id), done = !!s2.mis[m.id], run = s2.run?.id === m.id;
      const pul = 0.6 + 0.4 * Math.sin(T10 * 2 + x);
      c.strokeStyle = done ? "rgba(142,240,200,.7)" : run ? "rgba(242,166,90,.9)" : `rgba(242,166,90,${0.45 + 0.4 * pul})`;
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(x, y, 9 + (done ? 0 : pul * 3), 0, 7);
      c.stroke();
      if (done) {
        c.fillStyle = "rgba(142,240,200,.8)";
        c.beginPath();
        c.arc(x, y, 3, 0, 7);
        c.fill();
      }
      if (!done && names || hover === m.id) label(c, x + 14, y + 26, find("m", m.id).n, done ? "#8ef0c8" : "#f2c48a", fs);
    }
    if (s2.run && MMAP[s2.run.id].view === view2) {
      const [tx2, ty] = missionPos(s2.run.id);
      let [ox, oy] = view2 === "system" && s2.ch >= 3 ? SYS.aldra : ORIGIN[view2];
      if (view2 === "galaxy") {
        const h2 = gsp(galaxyNodes()[0]);
        ox = h2[0];
        oy = h2[1];
      }
      const f = 1 - s2.run.left / s2.run.dur, k = f < 0.5 ? f * 2 : (1 - f) * 2;
      const x = ox + (tx2 - ox) * k, y = oy + (ty - oy) * k;
      c.setLineDash([3, 6]);
      c.strokeStyle = "rgba(242,166,90,.35)";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(ox, oy);
      c.lineTo(tx2, ty);
      c.stroke();
      c.setLineDash([]);
      const a = Math.atan2(ty - oy, tx2 - ox) + (f < 0.5 ? 0 : Math.PI);
      c.save();
      c.translate(x, y);
      c.rotate(a);
      c.fillStyle = "#ffe2b0";
      c.beginPath();
      c.moveTo(7, 0);
      c.lineTo(-5, -4);
      c.lineTo(-3, 0);
      c.lineTo(-5, 4);
      c.closePath();
      c.fill();
      c.fillStyle = "rgba(255,170,90,.8)";
      c.fillRect(-9, -1, 4, 2);
      c.restore();
    }
  }
  function missionAt(s2, view2, x, y) {
    for (const m of MISSIONS) {
      if (m.ch !== s2.ch || m.view !== view2 || !mVisible(s2, m.id)) continue;
      const p = missionPos(m.id);
      if (Math.hypot(p[0] - x, p[1] - y) < 18) return m.id;
    }
    return null;
  }
  var LS = 1;
  function setLabelScale(sx2) {
    LS = Math.max(sx2, 0.3);
  }
  function label(c, x, y, t, col = "#9aa6bd", fs = 13 / LS) {
    c.font = `600 ${fs}px ${MONO}`;
    c.textAlign = "left";
    c.save();
    c.lineJoin = "round";
    c.lineWidth = fs * 0.32;
    c.strokeStyle = "rgba(4,6,14,.88)";
    c.strokeText(t, x, y);
    c.restore();
    c.fillStyle = col;
    c.fillText(t, x, y);
  }

  // src/ui/detail.ts
  function drawDetail(cv, s2, T10) {
    const dpr = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, hh = cv.clientHeight;
    if (!w || !hh) return;
    if (cv.width !== Math.round(w * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(hh * dpr);
    }
    const c = cv.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, hh);
    const X = tx(s2.ch);
    c.font = `13px ${MONO}`;
    c.textAlign = "left";
    c.fillStyle = "#9aa6bd";
    if (s2.ch === 1) cutaway(c, s2, T10, w, hh, X);
    else if (s2.ch === 2) starCut(c, s2, T10, w, hh, X);
    else if (s2.ch === 3) holeCut(c, s2, T10, w, hh, X);
    else if (s2.ch === 5) groupCut(c, s2, T10, w, hh, X);
    else if (s2.ch === 6) webCut(c, s2, T10, w, hh, X);
    else if (s2.ch === 7) foamCut(c, s2, T10, w, hh, X);
    else if (s2.ch === 8) dawnCut(c, s2, T10, w, hh, X);
    else if (s2.ch === 9) echoCut(c, s2, T10, w, hh, X);
    else galaxyCut(c, s2, T10, w, hh, X);
  }
  var RS = null;
  function roundSoft(I) {
    if (!I) return null;
    if (RS) return RS;
    const cv = document.createElement("canvas");
    cv.width = I.width;
    cv.height = I.height;
    const g = cv.getContext("2d");
    g.drawImage(I, 0, 0);
    g.globalCompositeOperation = "destination-in";
    const w = I.width / 2, gr = g.createRadialGradient(w, w, w * 0.55, w, w, w);
    gr.addColorStop(0, "#000");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, I.width, I.height);
    return RS = cv;
  }
  function holeCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, X.phase.length - 1), P2 = X.phase[st], S5 = X.card;
    const sz = Math.min(w * 0.55, hh - 30), x0 = 20, y0 = (hh - sz) / 2, cx = x0 + sz / 2, cy = y0 + sz / 2;
    const im = roundSoft(img("hole3"));
    if (im) {
      c.save();
      c.globalCompositeOperation = "screen";
      c.globalAlpha = 0.45 + 0.55 * Math.min(1, Math.max(0, (Math.log10(Math.max(power(s2), 1e26)) - 26) / 6));
      c.drawImage(im, x0, y0, sz, sz);
      c.restore();
    }
    const a = spinA(s2), Mkm = 11.8, rh = sz * 0.04, isco = rh * iscoM(a) / 2;
    c.strokeStyle = "rgba(255,210,122,.75)";
    c.setLineDash([4, 5]);
    c.lineWidth = 1.2;
    c.beginPath();
    c.ellipse(cx, cy, isco, isco * 0.28, 0, 0, 7);
    c.stroke();
    c.setLineDash([]);
    c.font = `13px ${MONO}`;
    c.textBaseline = "middle";
    c.textAlign = "left";
    const lab = (t, x, y, tx2, ty, col) => {
      c.strokeStyle = col.replace(")", ",.45)").replace("rgb", "rgba");
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(tx2 - 4, ty);
      c.stroke();
      c.fillStyle = col;
      c.fillText(t, tx2, ty);
    };
    lab(`${S5.hor} ${Math.round(2 * Mkm * (1 + Math.sqrt(1 - a * a)))} km`, cx + rh * 0.7, cy - rh * 0.7, cx + sz * 0.22, cy - sz * 0.3, "rgb(207,224,255)");
    lab(`${S5.isco} ${Math.round(Mkm * iscoM(a))} km`, cx + isco, cy, cx + sz * 0.3, cy + sz * 0.26, "rgb(255,210,122)");
    c.textAlign = "left";
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = x0 + sz + 40, cw = Math.min(380, w - ix - 20);
    if (cw < 200) {
      c.textBaseline = "alphabetic";
      return;
    }
    stageCard(c, s2, X, st, S5.sub, [[S5.spin, a.toFixed(3).replace(".", ",")], [S5.eta, pct(eta(s2))], [S5.flow, mass(mdot(s2)) + "/s"], [S5.edd, pct(power(s2) / eddMax(s2))], [S5.real, P2.real]], P2.t, ix, Math.max(40, hh / 2 - 150), cw, S5.stage);
    c.textBaseline = "alphabetic";
    void T10;
  }
  var SOFT = {};
  function softSq(k, I, r0 = 0.6) {
    if (!I) return null;
    if (SOFT[k]) return SOFT[k];
    const cv = document.createElement("canvas");
    cv.width = I.width;
    cv.height = I.height;
    const g = cv.getContext("2d");
    g.drawImage(I, 0, 0);
    g.globalCompositeOperation = "destination-in";
    const w = I.width / 2, gr = g.createRadialGradient(w, w, w * r0, w, w, w);
    gr.addColorStop(0, "#000");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, I.width, I.height);
    return SOFT[k] = cv;
  }
  function groupCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, X.phase.length - 1), P2 = X.phase[st], S5 = X.card;
    const sz = Math.min(w * 0.55, hh - 30), x0 = 20, y0 = (hh - sz) / 2;
    const im = softSq("stream5", img("stream5"));
    if (im) {
      c.save();
      c.globalCompositeOperation = "screen";
      c.drawImage(im, x0, y0, sz, sz);
      c.restore();
    }
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 40; i++) {
      const f = (T10 * 0.06 + i / 40) % 1, side = i % 2 ? 1 : -1, u = 0.5 + side * f * 0.42;
      const x = x0 + sz * (0.56 + (u - 0.5) * 0.95), y = y0 + sz * (0.47 + (u - 0.5) * 0.7 + 0.04 * Math.sin(f * 9 + i));
      c.globalAlpha = (1 - f) * 0.7;
      c.fillStyle = i % 3 ? "#ffe2b0" : "#f2a65a";
      c.fillRect(x - 1, y - 1, 2, 2);
    }
    c.restore();
    c.globalAlpha = 1;
    c.textAlign = "left";
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = x0 + sz + 40, cw = Math.min(380, w - ix - 20);
    if (cw < 200) return;
    const left = SATS.filter((d) => live(s2, d)).length;
    stageCard(c, s2, X, st, P2.n, [[S5.where, P2.where], [S5.joined, `${tapped(s2)} z ${SATS.length}`], [S5.orbit, String(joined(s2))], [S5.stars, `${num(s2.prog.S5 || 0)} M\u2609`], [S5.cap, pct(cap5(s2))], [S5.real, P2.real]], P2.t, ix, Math.max(40, hh / 2 - 170), cw, S5.stage);
    c.textBaseline = "alphabetic";
  }
  function webCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, X.phase.length - 1), P2 = X.phase[st], S5 = X.card;
    const sz = Math.min(w * 0.55, hh - 30), x0 = 20, y0 = (hh - sz) / 2;
    const im = softSq("flow6", img("flow6"), 0.62);
    if (im) {
      c.save();
      c.globalCompositeOperation = "screen";
      c.drawImage(im, x0, y0, sz, sz);
      c.restore();
    }
    const gx = x0 + sz * 0.56, gy = y0 + sz * 0.5;
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) {
      const a = rnd2(i) * 6.283, f = (T10 * 0.05 + rnd2(i + 99)) % 1, r = sz * 0.46 * (1 - f), wob = 0.25 * Math.sin(f * 5 + i);
      const x = gx + Math.cos(a + wob * (1 - f)) * r, y = gy + Math.sin(a + wob * (1 - f)) * r;
      c.globalAlpha = Math.sin(f * Math.PI) * 0.8;
      c.fillStyle = f > 0.6 ? "#ffd9a0" : "#bcd4ff";
      c.fillRect(x - 1, y - 1, 2, 2);
    }
    c.restore();
    c.globalAlpha = 1;
    c.textAlign = "left";
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = x0 + sz + 40, cw = Math.min(380, w - ix - 20);
    if (cw < 200) return;
    stageCard(c, s2, X, st, P2.n, [[S5.where, P2.where], [S5.linked, `${linked(s2)} z ${MAIN}`], [S5.loops, String(web(s2).loops)], [S5.cap, pct(cap6(s2))], [S5.fil, `${num(gasRate(s2))} M\u2609/s`], [S5.real, P2.real]], P2.t, ix, Math.max(40, hh / 2 - 170), cw, S5.stage);
    c.textBaseline = "alphabetic";
  }
  function dawnCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, X.phase.length - 1), P2 = X.phase[st], S5 = X.card;
    const cw = Math.min(w * 0.5, (hh - 60) * 1.6), cs = cw / GW, x0 = 20, y0 = Math.max(40, hh / 2 - cs * GH / 2);
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
      c.fillStyle = RT8.cl[j * GW + i] ? "rgba(140,180,255,.55)" : "rgba(60,30,40,.8)";
      c.fillRect(x0 + i * cs, y0 + j * cs, cs + 0.4, cs + 0.4);
    }
    c.textAlign = "left";
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = x0 + cw + 30, cww = Math.min(380, w - ix - 20);
    if (cww < 200) return;
    const f = Math.round((s2.prog.fr8 || 0) / 10);
    stageCard(c, s2, X, st, P2.n, [[S5.where, P2.where], [S5.frac, `${f} %`], [S5.z, `\u2248 ${zOf(s2).toFixed(1).replace(".", ",")}`], [S5.ign, String(s2.prog.ig8 || 0)], [S5.phot, `${num(photRate(s2))}/s`], [S5.real, P2.real]], P2.t, ix, Math.max(40, hh / 2 - 170), cww, S5.stage);
    c.textBaseline = "alphabetic";
  }
  function echoCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, X.phase.length - 1), P2 = X.phase[st], S5 = X.card;
    const R3 = Math.min(w * 0.25, hh / 2 - 40), k = R3 / HR9, x0 = 20 + R3, y0 = hh / 2;
    c.strokeStyle = "rgba(255,210,122,.3)";
    c.beginPath();
    c.arc(x0, y0, R3, 0, 7);
    c.stroke();
    for (const nd of NODES9) {
      c.fillStyle = isAns(s2, nd.i) ? nd.type === "voice" ? "#8ef0c8" : nd.type === "hz" ? "#ffd27a" : "#e6ecff" : "rgba(140,150,180,.25)";
      c.fillRect(x0 + (nd.x - CX9) * k - 1, y0 + (nd.y - CY9) * k - 1, 2.4, 2.4);
    }
    c.fillStyle = "#f2a65a";
    c.beginPath();
    c.arc(x0, y0, 3, 0, 7);
    c.fill();
    c.textAlign = "left";
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = x0 + R3 + 30, cww = Math.min(380, w - ix - 20);
    if (cww < 200) return;
    stageCard(c, s2, X, st, P2.n, [[S5.where, P2.where], [S5.ans, `${answered(s2)} z ${NODES9.length}`], [S5.chords, `${chordsDone(s2)} z 5`], [S5.hz, `${s2.ans.hz || 0}\xD7`], [S5.echo, `${num(echoRate(s2))}/s`]], P2.t, ix, Math.max(40, hh / 2 - 170), cww, S5.stage);
    c.textBaseline = "alphabetic";
  }
  function foamCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, X.phase.length - 1), P2 = X.phase[st], S5 = X.card;
    const sz = Math.min(w * 0.55, (hh - 40) * 1.9), k = sz / (2 * FR), x0 = 20 + sz / 2, y0 = hh / 2 + sz * 0.26;
    c.save();
    c.globalCompositeOperation = "lighter";
    for (const g of GALS) {
      const e = RT7.e[g.i];
      if (e < 1) continue;
      const lit2 = g.w >= 0 && wallOn(s2, g.w), f = g.r / FR;
      c.fillStyle = lit2 ? f < 0.4 ? "rgba(210,225,255,.9)" : f < 0.7 ? "rgba(255,226,180,.9)" : "rgba(255,170,120,.9)" : "rgba(150,165,200,.45)";
      c.fillRect(x0 + (g.x - OX) * k, y0 + (g.y - OY) * k, lit2 ? 2 : 1.4, lit2 ? 2 : 1.4);
    }
    c.restore();
    c.fillStyle = "#f2a65a";
    c.beginPath();
    c.arc(x0, y0, 3, 0, 7);
    c.fill();
    c.textAlign = "left";
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = 20 + sz + 30, cw = Math.min(380, w - ix - 20);
    if (cw < 200) return;
    stageCard(c, s2, X, st, P2.n, [[S5.where, P2.where], [S5.gals, num(galCount(s2))], [S5.walls, `${litWalls(s2)} z ${LIVE.length}`], [S5.voids, `${mappedVoids(s2)} z ${VOIDS.length}`], [S5.spec, `${num(specRate(s2))}/s`], [S5.real, P2.real]], P2.t, ix, Math.max(40, hh / 2 - 170), cw, S5.stage);
    c.textBaseline = "alphabetic";
  }
  function galaxyCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, X.phase.length - 1), P2 = X.phase[st], S5 = X.card;
    const iw = Math.min(w * 0.62, (hh - 40) * 1.79), ih = iw / 1.79, x0 = 10, y0 = (hh - ih) / 2;
    const cx = x0 + iw * 0.49, cy = y0 + ih * 0.49, half = iw * 0.44;
    const raw = soft("galaxySide");
    const im = raw && !did(s2, "fermi") ? noBubbles(raw) : raw;
    if (im) {
      c.save();
      c.globalCompositeOperation = "screen";
      c.drawImage(im, x0, y0, iw, ih);
      c.restore();
    } else {
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, half);
      g.addColorStop(0, "rgba(255,225,170,.8)");
      g.addColorStop(0.15, "rgba(200,210,255,.35)");
      g.addColorStop(1, "rgba(120,140,220,0)");
      c.save();
      c.translate(cx, cy);
      c.scale(1, 0.06);
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, half, 0, 7);
      c.fill();
      c.restore();
    }
    const N = galaxyNodes(), h2 = N[0], px = (x) => cx + x * half;
    const zr = zoneR(s2), a = px(Math.max(-1, h2.x - zr)), b = px(Math.min(1, h2.x + zr));
    const band2 = c.createLinearGradient(0, cy - ih * 0.09, 0, cy + ih * 0.09);
    band2.addColorStop(0, "rgba(142,240,200,0)");
    band2.addColorStop(0.5, "rgba(142,240,200,.10)");
    band2.addColorStop(1, "rgba(142,240,200,0)");
    c.fillStyle = band2;
    c.fillRect(a, cy - ih * 0.09, b - a, ih * 0.18);
    c.strokeStyle = "rgba(142,240,200,.45)";
    c.setLineDash([3, 5]);
    c.lineWidth = 1;
    for (const xx of [a, b]) {
      c.beginPath();
      c.moveTo(xx, cy - ih * 0.1);
      c.lineTo(xx, cy + ih * 0.1);
      c.stroke();
    }
    c.setLineDash([]);
    c.save();
    c.globalCompositeOperation = "lighter";
    for (const n2 of N) {
      if (n2.home || !isOn(s2, n2.i)) continue;
      const x = px(n2.x), y = cy + (n2.core ? n2.y * 0.5 : n2.y * 0.06) * ih * 0.5, r = 1.6 + 0.35 * Math.log10(n2.stars / 1e4 + 1);
      const g = c.createRadialGradient(x, y, 0, x, y, r * 4);
      g.addColorStop(0, "rgba(255,205,135,.55)");
      g.addColorStop(1, "rgba(255,170,90,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, r * 4, 0, 7);
      c.fill();
      c.fillStyle = "rgba(255,232,190,.95)";
      c.beginPath();
      c.arc(x, y, r * 0.7, 0, 7);
      c.fill();
    }
    c.restore();
    const hx = px(h2.x), hy = cy + h2.y * 0.06 * ih * 0.5;
    c.strokeStyle = "rgba(255,210,122,.9)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.arc(hx, hy, 6 + Math.sin(T10 * 2) * 1.2, 0, 7);
    c.stroke();
    c.textBaseline = "middle";
    c.font = `13px ${MONO}`;
    c.textAlign = "center";
    c.fillStyle = "#ffd27a";
    c.fillText(S5.home, hx, hy - ih * 0.16);
    c.strokeStyle = "rgba(255,210,122,.4)";
    c.beginPath();
    c.moveTo(hx, hy - 9);
    c.lineTo(hx, hy - ih * 0.16 + 9);
    c.stroke();
    if (s2.stage >= 5) {
      const awake2 = !!s2.r.sgra, sy = cy - ih * 0.2;
      c.fillStyle = awake2 ? "#cfe0ff" : "#9aa6bd";
      c.fillText(S5.core, cx, sy);
      c.strokeStyle = "rgba(200,215,255,.35)";
      c.beginPath();
      c.moveTo(cx, sy + 9);
      c.lineTo(cx, cy - 8);
      c.stroke();
    }
    c.fillStyle = "rgba(142,240,200,.85)";
    c.fillText(S5.reach + " " + lyOf(zr), (a + b) / 2, cy + ih * 0.15);
    c.textAlign = "left";
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = x0 + iw + 28, cw = Math.min(380, w - ix - 20);
    if (cw < 200) {
      c.textBaseline = "alphabetic";
      return;
    }
    stageCard(c, s2, X, st, P2.n, [[S5.where, P2.where], [S5.col, count(colCount(s2))], [S5.stars, count(starsOn(s2).v)], [S5.cap, pct(capture(s2))], [S5.reach, lyOf(zr)], [S5.real, P2.real]], P2.t, ix, Math.max(40, hh / 2 - 170), cw, S5.stage);
    c.textBaseline = "alphabetic";
  }
  var NB = null;
  var NBsrc = null;
  function noBubbles(src) {
    if (NB && NBsrc === src) return NB;
    const W2 = src.width, H2 = src.height, o = document.createElement("canvas");
    o.width = W2;
    o.height = H2;
    const c = o.getContext("2d");
    c.drawImage(src, 0, 0);
    c.globalCompositeOperation = "source-atop";
    for (const sg of [-1, 1]) {
      const x = W2 * 0.497, y = H2 * (0.5 + sg * 0.21), r = H2 * 0.26;
      c.save();
      c.translate(x, y);
      c.scale(0.9, 1);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, "rgba(3,4,10,1)");
      g.addColorStop(0.72, "rgba(3,4,10,.97)");
      g.addColorStop(1, "rgba(3,4,10,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, r, 0, 7);
      c.fill();
      c.restore();
    }
    const d = document.createElement("canvas");
    d.width = W2;
    d.height = H2;
    const dc = d.getContext("2d");
    dc.drawImage(src, 0, 0);
    dc.globalCompositeOperation = "destination-in";
    const band2 = dc.createLinearGradient(0, H2 * 0.36, 0, H2 * 0.64);
    band2.addColorStop(0, "rgba(0,0,0,0)");
    band2.addColorStop(0.3, "rgba(0,0,0,1)");
    band2.addColorStop(0.7, "rgba(0,0,0,1)");
    band2.addColorStop(1, "rgba(0,0,0,0)");
    dc.fillStyle = band2;
    dc.fillRect(0, 0, W2, H2);
    c.globalCompositeOperation = "lighten";
    c.drawImage(d, 0, 0);
    NB = o;
    NBsrc = src;
    return o;
  }
  function stageCard(c, s2, X, st, sub, rows2, txt2, ix, y, iw, stLab) {
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.font = `12px ${MONO}`;
    c.fillStyle = "#e3a970";
    c.fillText(stLab.replace("{n}", String(Math.min(st + 1, stagesOf(s2)))).replace("{of}", String(stagesOf(s2))).toUpperCase(), ix, y);
    y += 30;
    c.font = `600 22px ${SANS}`;
    c.fillStyle = "#ffd27a";
    c.fillText(X.stages[st], ix, y);
    y += 26;
    c.font = `15px ${SANS}`;
    c.fillStyle = "#cfd6e6";
    c.fillText(sub, ix, y);
    y += 30;
    for (const [a, b] of rows2) {
      c.font = `13px ${SANS}`;
      c.fillStyle = "#8f9ab0";
      c.fillText(a, ix, y);
      c.font = `13px ${MONO}`;
      c.fillStyle = "#e8eaf8";
      c.textAlign = "right";
      c.fillText(b, ix + iw, y);
      c.textAlign = "left";
      c.strokeStyle = "rgba(255,255,255,.06)";
      c.beginPath();
      c.moveTo(ix, y + 11);
      c.lineTo(ix + iw, y + 11);
      c.stroke();
      y += 26;
    }
    y += 10;
    c.font = `14px ${SANS}`;
    c.fillStyle = "#b9c2d6";
    wrap(c, txt2, ix, y, iw, 20);
  }
  var LAY = [
    { a: "#8a7f74", b: "#5f574f", sp: "#b7aa98" },
    // regolit
    { a: "#4c4038", b: "#2f2722", sp: "#7a6a58" },
    // uhlíkatý plášť
    { a: "#8f7a4c", b: "#5a4a2c", sp: "#e6c46e" },
    // kovová žíla
    { a: "#8d96a2", b: "#555d68", sp: "#dfe8f2" },
    // niklové jádro
    { a: "#6f55b8", b: "#3a2a70", sp: "#cdb6ff" }
    // izotopová žíla
  ];
  var edge = (i) => 1 - i * 0.19;
  var jag = (a, k) => 1 + 0.035 * Math.sin(a * 5 + k) + 0.022 * Math.sin(a * 11 + k * 2.3) + 0.012 * Math.sin(a * 23 + k);
  function rnd2(i) {
    const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function cutaway(c, s2, T10, w, hh, X) {
    const li = layerIdx(s2), R3 = Math.min(w * 0.2, hh * 0.34), cx = Math.min(w * 0.36, R3 * 1.3 + 70), cy = hh * 0.52;
    const A02 = -Math.PI / 2, A12 = 0.12;
    const halo = c.createRadialGradient(cx, cy, R3 * 0.6, cx, cy, R3 * 1.6);
    halo.addColorStop(0, "rgba(120,140,190,.10)");
    halo.addColorStop(1, "rgba(120,140,190,0)");
    c.fillStyle = halo;
    c.fillRect(0, 0, w, hh);
    c.save();
    c.beginPath();
    c.moveTo(cx, cy);
    c.arc(cx, cy, R3 * 1.6, A12, A02 + Math.PI * 2);
    c.closePath();
    c.clip();
    const im = img("asteroid");
    if (im) {
      const k = R3 * 2.5 / Math.max(im.width, im.height);
      c.drawImage(im, cx - im.width * k / 2, cy - im.height * k / 2, im.width * k, im.height * k);
    } else {
      const g = c.createRadialGradient(cx - R3 * 0.4, cy - R3 * 0.4, R3 * 0.1, cx, cy, R3 * 1.05);
      g.addColorStop(0, "#9b9084");
      g.addColorStop(1, "#2c2722");
      c.fillStyle = g;
      c.beginPath();
      for (let k = 0; k <= 96; k++) {
        const a = k / 96 * Math.PI * 2, r = R3 * jag(a, 0);
        k ? c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      c.fill();
    }
    c.restore();
    for (let i = 0; i < 5; i++) {
      const r0 = R3 * edge(i), L = LAY[i], open2 = i <= li;
      const g = c.createRadialGradient(cx, cy, r0 * 0.75, cx, cy, r0);
      g.addColorStop(0, L.b);
      g.addColorStop(1, L.a);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(cx, cy);
      for (let k = 0; k <= 40; k++) {
        const a = A02 + (A12 - A02) * k / 40, r = r0 * (i ? jag(a, i * 3) : 1);
        c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      c.closePath();
      c.fill();
      const r1 = R3 * edge(i + 1);
      c.fillStyle = L.sp;
      for (let k = 0; k < 26; k++) {
        const a = A02 + (A12 - A02) * rnd2(i * 97 + k), r = r1 + (r0 - r1) * (0.15 + 0.7 * rnd2(i * 31 + k * 7));
        const tw = open2 ? 0.55 + 0.45 * Math.sin(T10 * 2 + k) : 0.25;
        c.globalAlpha = tw * (i === li ? 1 : 0.6);
        c.beginPath();
        c.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1 + rnd2(k + i) * 1.6, 0, 7);
        c.fill();
      }
      c.globalAlpha = 1;
      if (!open2) {
        c.fillStyle = "rgba(4,5,10,.55)";
        c.beginPath();
        c.moveTo(cx, cy);
        c.arc(cx, cy, r0 * 1.02, A02, A12);
        c.closePath();
        c.fill();
      }
    }
    c.strokeStyle = "rgba(255,255,255,.18)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(cx + Math.cos(A02) * R3 * 1.04, cy + Math.sin(A02) * R3 * 1.04);
    c.lineTo(cx, cy);
    c.lineTo(cx + Math.cos(A12) * R3 * 1.04, cy + Math.sin(A12) * R3 * 1.04);
    c.stroke();
    const rc = R3 * edge(li), pulse = 0.6 + 0.4 * Math.sin(T10 * 3);
    c.save();
    c.shadowColor = "#ffb85a";
    c.shadowBlur = 14 * pulse;
    c.strokeStyle = `rgba(255,200,110,${0.55 + 0.45 * pulse})`;
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(cx, cy, rc, A02 + 0.02, A12 - 0.02);
    c.stroke();
    c.restore();
    const aL = A02 + (A12 - A02) * 0.42, tx0 = cx + Math.cos(aL) * R3 * 1.55, ty0 = cy + Math.sin(aL) * R3 * 1.55;
    const tx1 = cx + Math.cos(aL) * rc, ty1 = cy + Math.sin(aL) * rc, fl = 0.75 + 0.25 * Math.sin(T10 * 37) * Math.sin(T10 * 13);
    c.save();
    c.globalCompositeOperation = "lighter";
    c.strokeStyle = `rgba(255,120,60,${0.35 * fl})`;
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(tx0, ty0);
    c.lineTo(tx1, ty1);
    c.stroke();
    c.strokeStyle = `rgba(255,230,190,${0.9 * fl})`;
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(tx0, ty0);
    c.lineTo(tx1, ty1);
    c.stroke();
    const sg = c.createRadialGradient(tx1, ty1, 0, tx1, ty1, 18);
    sg.addColorStop(0, "rgba(255,240,200,.95)");
    sg.addColorStop(0.3, "rgba(255,150,70,.5)");
    sg.addColorStop(1, "rgba(255,120,60,0)");
    c.fillStyle = sg;
    c.beginPath();
    c.arc(tx1, ty1, 18, 0, 7);
    c.fill();
    for (let k = 0; k < 7; k++) {
      const ph = (T10 * 1.7 + k / 7) % 1, a = aL + Math.PI + (rnd2(k) - 0.5) * 1.8, d = ph * 34;
      c.fillStyle = `rgba(255,${180 + 60 * rnd2(k + 3)},120,${1 - ph})`;
      c.beginPath();
      c.arc(tx1 + Math.cos(a) * d, ty1 + Math.sin(a) * d, 1.4, 0, 7);
      c.fill();
    }
    c.restore();
    c.fillStyle = "#c9d3e6";
    c.beginPath();
    c.arc(tx0, ty0, 4, 0, 7);
    c.fill();
    c.font = `11px ${MONO}`;
    c.fillStyle = "#7d879c";
    c.textAlign = "center";
    c.fillText("VESPER-7", tx0, ty0 - 10);
    c.textAlign = "left";
    const lx = Math.max(cx + R3 * 1.25, w * 0.58), step = Math.min(64, (hh - 70) / 5), y0 = cy - step * 2;
    for (let i = 0; i < 5; i++) {
      const rm = R3 * (edge(i) + edge(i + 1)) / 2, am = A02 + (A12 - A02) * 0.82, px = cx + Math.cos(am) * rm, py = cy + Math.sin(am) * rm;
      const y = y0 + i * step, on2 = i === li, done = i < li;
      c.strokeStyle = on2 ? "rgba(255,210,122,.7)" : "rgba(125,135,156,.35)";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(px, py);
      c.lineTo(lx - 34, y - 4);
      c.lineTo(lx - 10, y - 4);
      c.stroke();
      c.fillStyle = LAY[i].sp;
      c.beginPath();
      c.arc(px, py, 2.5, 0, 7);
      c.fill();
      c.font = `${on2 ? 600 : 500} 15px ${SANS}`;
      c.fillStyle = on2 ? "#ffd27a" : done ? "#dfe4ef" : "#5d6678";
      c.fillText(`${done ? "\u2713 " : on2 ? "\u25B6 " : ""}${i <= li ? X.layer[i] : "???"}`, lx, y);
      c.font = `12px ${MONO}`;
      c.fillStyle = on2 ? "#e3a970" : done ? "#8ef0c8" : "#4a5266";
      c.fillText(i > li ? "neprozkoum\xE1no" : i ? `${count(Math.pow(T1.layerMult, i))}\xD7 v\xEDc rudy` : "z\xE1kladn\xED v\xFDnos", lx, y + 17);
    }
  }
  var SHELLS = [
    [["H", 1, "#2b3a78"], ["H \u2192 He", 0.34, "#5b3f92"]],
    [["H", 1, "#2b3a78"], ["H \u2192 He", 0.32, "#5b3f92"]],
    [["H", 1, "#2b3a78"], ["H \u2192 He", 0.34, "#5b3f92"], ["He", 0.2, "#6a4a9c"]],
    [["H", 1, "#33407e"], ["H \u2192 He", 0.36, "#5b3f92"], ["He \u2192 C \xB7 O", 0.2, "#93406f"]],
    [["H", 1, "#6e2a3e"], ["He", 0.5, "#5b3f92"], ["He \u2192 C \xB7 O", 0.28, "#93406f"]],
    [["He", 1, "#5b3f92"], ["C \xB7 O", 0.62, "#93406f"], ["C \u2192 Ne \xB7 Mg", 0.32, "#bb5a40"]],
    [["He", 1, "#5b3f92"], ["C \xB7 O", 0.8, "#93406f"], ["Ne \xB7 O", 0.62, "#bb5a40"], ["Si \xB7 S", 0.44, "#d8903c"], ["Si \u2192 Fe", 0.24, "#a9b2c6"]]
  ];
  var hexC = (h2) => [1, 3, 5].map((i) => parseInt(h2.slice(i, i + 2), 16));
  var mixC = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  var rgbC = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  function wrap(c, txt2, x, y, maxW, lh) {
    let line = "";
    for (const wd of txt2.split(" ")) {
      const t = line ? line + " " + wd : wd;
      if (c.measureText(t).width > maxW && line) {
        c.fillText(line, x, y);
        y += lh;
        line = wd;
      } else line = t;
    }
    if (line) c.fillText(line, x, y);
    return y + lh;
  }
  function starCut(c, s2, T10, w, hh, X) {
    const st = Math.min(s2.stage, SHELLS.length - 1), Ls = SHELLS[st], Lk = LOOK[st], P2 = X.phase[st], S5 = X.star;
    const R3 = Math.min(w * 0.19, hh * 0.36), cx = Math.min(w * 0.3, R3 * 1.45 + 60), cy = hh * 0.52;
    const A02 = -Math.PI / 2, A12 = 0, gl = Lk.glow.join(","), hot = [255, 238, 205];
    const fin = st === 6 ? 1 + 0.03 * Math.sin(T10 * 9) : 1;
    const halo = c.createRadialGradient(cx, cy, R3 * 0.8, cx, cy, R3 * 2.1);
    halo.addColorStop(0, `rgba(${gl},.42)`);
    halo.addColorStop(0.35, `rgba(${gl},.1)`);
    halo.addColorStop(1, `rgba(${gl},0)`);
    c.fillStyle = halo;
    c.beginPath();
    c.arc(cx, cy, R3 * 2.1, 0, 7);
    c.fill();
    c.save();
    c.beginPath();
    c.moveTo(cx, cy);
    c.arc(cx, cy, R3 * 2, A12, A02 + Math.PI * 2);
    c.closePath();
    c.clip();
    const sp2 = starSprite(st, R3, T10);
    if (sp2) {
      c.globalCompositeOperation = "screen";
      c.drawImage(sp2, cx - sp2.width / 2, cy - sp2.height / 2);
      c.globalCompositeOperation = "source-over";
    } else {
      const g = c.createRadialGradient(cx - R3 * 0.2, cy - R3 * 0.2, R3 * 0.1, cx, cy, R3);
      g.addColorStop(0, Lk.core);
      g.addColorStop(0.6, Lk.mid);
      g.addColorStop(1, Lk.edge);
      c.fillStyle = g;
      c.beginPath();
      c.arc(cx, cy, R3, 0, 7);
      c.fill();
    }
    c.restore();
    Ls.forEach(([, fr, col], i) => {
      const inner = i + 1 < Ls.length ? Ls[i + 1][1] : 0, base = hexC(col);
      const g = c.createRadialGradient(cx, cy, R3 * inner, cx, cy, R3 * fr);
      g.addColorStop(0, rgbC(mixC(base, hot, 0.35 + i * 0.07)));
      g.addColorStop(1, rgbC(mixC(base, [8, 8, 20], 0.25)));
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(cx, cy);
      c.arc(cx, cy, R3 * fr, A02, A12);
      c.closePath();
      c.fill();
    });
    c.save();
    c.beginPath();
    c.moveTo(cx, cy);
    c.arc(cx, cy, R3, A02, A12);
    c.closePath();
    c.clip();
    const env0 = Ls.length > 1 ? Ls[1][1] : 0;
    for (let j = 0; j < 9; j++) {
      const rr2 = R3 * (env0 + (1 - env0) * ((j + 0.5) / 9)), sh = Math.sin(T10 * 0.3 + j * 1.7) * 0.08;
      c.strokeStyle = "rgba(255,255,255,.06)";
      c.lineWidth = 1;
      c.beginPath();
      c.arc(cx, cy, rr2, A02 + 0.12 + sh, A12 - 0.12 + sh);
      c.stroke();
    }
    for (const [, fr] of Ls) {
      c.strokeStyle = "rgba(255,240,220,.28)";
      c.lineWidth = 1;
      c.beginPath();
      c.arc(cx, cy, R3 * fr, A02, A12);
      c.stroke();
    }
    const cr = R3 * Ls[Ls.length - 1][1] * (1 + 0.04 * Math.sin(T10 * 0.9)) * fin;
    const cg = c.createRadialGradient(cx, cy, 0, cx, cy, cr * 1.6);
    cg.addColorStop(0, "rgba(255,255,245,.85)");
    cg.addColorStop(0.35, "rgba(255,230,190,.35)");
    cg.addColorStop(1, "rgba(255,220,180,0)");
    c.fillStyle = cg;
    c.beginPath();
    c.arc(cx, cy, cr * 1.6, 0, 7);
    c.fill();
    c.restore();
    c.strokeStyle = "rgba(255,240,215,.55)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(cx, cy - R3);
    c.lineTo(cx, cy);
    c.lineTo(cx + R3, cy);
    c.stroke();
    c.textBaseline = "middle";
    const lx = Math.max(cx + R3 * 1.3, w * 0.42), gap = Math.min(34, (hh - 90) / Ls.length), top = cy - R3 * 0.45 - (Ls.length - 1) * gap / 2;
    Ls.forEach(([name, fr, col], i) => {
      const inner = i + 1 < Ls.length ? Ls[i + 1][1] : 0, mid = R3 * (fr + inner) / 2, a = -Math.PI / 4 + (i - (Ls.length - 1) / 2) * 0.12;
      const sx0 = cx + Math.cos(a) * mid, sy0 = cy + Math.sin(a) * mid, ly = top + i * gap, last = i === Ls.length - 1;
      c.strokeStyle = last ? "rgba(255,210,122,.7)" : "rgba(225,228,244,.4)";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(sx0, sy0);
      c.lineTo(lx - 24, ly);
      c.lineTo(lx - 10, ly);
      c.stroke();
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(sx0, sy0, 2, 0, 7);
      c.fill();
      c.fillStyle = rgbC(mixC(hexC(col), hot, 0.3));
      c.beginPath();
      c.arc(lx, ly, 5.5, 0, 7);
      c.fill();
      c.font = `${last ? 600 : 400} 14px ${MONO}`;
      c.textAlign = "left";
      c.fillStyle = last ? "#ffd27a" : "#e8eaf8";
      c.fillText(name, lx + 14, ly);
    });
    c.font = `600 11px ${SANS}`;
    c.fillStyle = "rgba(176,181,212,.9)";
    c.textAlign = "left";
    c.fillText(S5.cut.toUpperCase(), 20, 24);
    const ix = Math.max(lx + 190, w * 0.62), iw = Math.min(380, w - ix - 20);
    if (iw < 200) {
      c.textBaseline = "alphabetic";
      return;
    }
    stageCard(c, s2, X, st, P2.n, [[S5.burn, P2.burn], [S5.T, P2.T], [S5.R, S5.rsun.replace("{v}", P2.R)], [S5.L, S5.lsun.replace("{v}", P2.L)], [S5.real, P2.real], [S5.cov, pct(coverage(s2))]], P2.t, ix, Math.max(40, cy - 150), iw, S5.stage);
    c.textBaseline = "alphabetic";
  }

  // src/ui/audio.ts
  var ctx = null;
  var master = null;
  var melodyBus = null;
  var DEFAULT_VOLUMES = { master: 0.8, melody: 1, noise: 0.7, drone: 1, pulse: 1, chime: 1 };
  var vols = { ...DEFAULT_VOLUMES };
  var soundOn = false;
  var bus = {};
  var pulseTimer;
  var melodyTimer;
  var SCALE = [220, 261.63, 293.66, 329.63, 369.99, 392, 440, 523.25, 587.33, 659.25];
  var degree = 4;
  function makeReverb(c) {
    const len = Math.floor(c.sampleRate * 4), ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    const conv = c.createConvolver();
    conv.buffer = ir;
    return conv;
  }
  function note(freq, when, len, vol) {
    if (!ctx || !melodyBus) return;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vol, when + 0.9);
    g.gain.setTargetAtTime(0, when + len * 0.5, len * 0.3);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1600;
    g.connect(lp).connect(melodyBus);
    for (const det of [-4, 4]) {
      const o = ctx.createOscillator();
      o.type = det < 0 ? "sine" : "triangle";
      o.frequency.value = freq;
      o.detune.value = det;
      o.connect(g);
      o.start(when);
      o.stop(when + len + 2);
    }
  }
  function phrase() {
    if (!ctx) return;
    let t2 = ctx.currentTime + 0.1;
    const count3 = 4 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count3; i++) {
      degree = Math.max(0, Math.min(SCALE.length - 1, degree + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]));
      const len = 3 + Math.random() * 3;
      note(SCALE[degree], t2, len, 0.022 + Math.random() * 0.012);
      if (Math.random() < 0.25) note(SCALE[Math.max(0, degree - 2)] / 2, t2 + 0.4, len + 1.5, 0.014);
      t2 += 1.3 + Math.random() * 1.5;
    }
    const rest = t2 - ctx.currentTime + 2 + Math.random() * 3;
    melodyTimer = window.setTimeout(phrase, rest * 1e3);
  }
  function build() {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    for (const ch of ["melody", "noise", "drone", "pulse", "chime"]) {
      const g = ctx.createGain();
      g.gain.value = vols[ch];
      g.connect(master);
      bus[ch] = g;
    }
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 260;
    const ng = ctx.createGain();
    ng.gain.value = 0.18;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.08;
    lfo.connect(lfoGain).connect(ng.gain);
    noise.connect(lp).connect(ng).connect(bus.noise);
    noise.start();
    lfo.start();
    for (const [f, v] of [[55, 0.05], [82.6, 0.035], [110.3, 0.015]]) {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = v;
      const trem = ctx.createOscillator();
      trem.frequency.value = 0.07 + Math.random() * 0.05;
      const tg = ctx.createGain();
      tg.gain.value = v * 0.6;
      trem.connect(tg).connect(g.gain);
      o.connect(g).connect(bus.drone);
      o.start();
      trem.start();
    }
    melodyBus = ctx.createGain();
    melodyBus.gain.value = 1;
    const dry = ctx.createGain();
    dry.gain.value = 0.35;
    const wet = ctx.createGain();
    wet.gain.value = 0.9;
    const rev = makeReverb(ctx);
    melodyBus.connect(dry).connect(bus.melody);
    melodyBus.connect(rev).connect(wet).connect(bus.melody);
  }
  function ping(ch, freq = 880, vol = 0.04, len = 2.2) {
    if (!ctx || !bus[ch]) return;
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = freq;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.02);
    g.gain.exponentialRampToValueAtTime(1e-4, now + len);
    o.connect(g).connect(bus[ch]);
    o.start(now);
    o.stop(now + len + 0.1);
  }
  function setVolumes(v) {
    vols = { ...vols, ...v };
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    for (const ch of Object.keys(bus)) bus[ch].gain.setTargetAtTime(vols[ch], now, 0.05);
    if (soundOn) {
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(vols.master, now, 0.05);
    }
  }
  function setSound(on2, pulse2) {
    soundOn = on2;
    if (on2 && !ctx) build();
    if (!ctx || !master) return;
    if (on2) void ctx.resume();
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(on2 ? vols.master : 0, now, 0.6);
    clearInterval(pulseTimer);
    if (on2 && pulse2) pulseTimer = window.setInterval(() => ping("pulse", 1320, 0.012, 1.6), 7300);
    clearTimeout(melodyTimer);
    if (on2) melodyTimer = window.setTimeout(phrase, 1500);
    if (!on2) window.setTimeout(() => {
      if (ctx && master && master.gain.value < 0.01) void ctx.suspend();
    }, 3e3);
  }
  function chime() {
    ping("chime", 660, 0.03, 2.8);
    setTimeout(() => ping("chime", 990, 0.02, 2.4), 180);
  }
  function boom() {
    if (!ctx || !bus.chime) return;
    const c = ctx, now = c.currentTime, len = 7;
    const buf = c.createBuffer(1, c.sampleRate * len, c.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04;
      d[i] = last * 4;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(900, now);
    lp.frequency.exponentialRampToValueAtTime(60, now + len);
    const g = c.createGain();
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.5, now + 0.05);
    g.gain.exponentialRampToValueAtTime(1e-4, now + len);
    src.connect(lp).connect(g).connect(bus.chime);
    src.start(now);
    src.stop(now + len);
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(70, now);
    o.frequency.exponentialRampToValueAtTime(28, now + 3);
    const og = c.createGain();
    og.gain.setValueAtTime(1e-4, now);
    og.gain.exponentialRampToValueAtTime(0.35, now + 0.04);
    og.gain.exponentialRampToValueAtTime(1e-4, now + 3.5);
    o.connect(og).connect(bus.chime);
    o.start(now);
    o.stop(now + 3.6);
  }
  var lz = null;
  function laserNodes() {
    if (lz || !ctx || !bus.chime) return lz;
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2400;
    bp.Q.value = 1.4;
    const hum = ctx.createOscillator();
    hum.type = "sawtooth";
    hum.frequency.value = 110;
    const hlp = ctx.createBiquadFilter();
    hlp.type = "lowpass";
    hlp.frequency.value = 700;
    const hg = ctx.createGain();
    hg.gain.value = 0.18;
    const out = ctx.createGain();
    out.gain.value = 0;
    src.connect(bp).connect(out);
    hum.connect(hlp).connect(hg).connect(out);
    out.connect(bus.chime);
    src.start();
    hum.start();
    lz = { out, bp, hum };
    return lz;
  }
  function laser(on2, heat) {
    if (!ctx || !soundOn) {
      if (lz) lz.out.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      return;
    }
    const n2 = laserNodes();
    if (!n2) return;
    const now = ctx.currentTime;
    n2.out.gain.setTargetAtTime(on2 ? 0.035 + heat * 0.02 : 0, now, on2 ? 0.03 : 0.08);
    n2.bp.frequency.setTargetAtTime(1800 + heat * 2600, now, 0.1);
    n2.hum.frequency.setTargetAtTime(95 + heat * 70, now, 0.1);
  }
  function crackle(rich = false) {
    if (!ctx || !bus.chime || !soundOn) return;
    const now = ctx.currentTime, len = Math.floor(ctx.sampleRate * 0.06), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = rich ? 2600 : 1500;
    const g = ctx.createGain();
    g.gain.value = rich ? 0.09 : 0.06;
    src.connect(hp).connect(g).connect(bus.chime);
    src.start(now);
  }

  // src/ui/endings.ts
  var KEYS = ["a", "b", "c"];
  var S4;
  var SAVE;
  var PING;
  var START = () => false;
  var el = null;
  var pulseT = 0;
  var timers = [];
  function initEnds(o) {
    S4 = o.s;
    SAVE = o.save;
    PING = o.ping;
    if (o.startSeg) START = o.startSeg;
    const b = document.createElement("button");
    b.id = "decBtn";
    b.className = "btn pri";
    b.textContent = ENDS.decT;
    b.hidden = true;
    b.onclick = openDecision;
    document.body.appendChild(b);
    setInterval(() => {
      const s2 = S4();
      b.hidden = !!el || !waiting(s2);
      b.textContent = s2.prog.pick ? ENDS.seg[Math.max(0, (s2.prog.seg || 1) - 1)].n : ENDS.decT;
    }, 500);
  }
  var P = () => S4().prog;
  function waiting(s2) {
    if (s2.prog.endC) return false;
    if (s2.ch === 6) return s2.prog.f6 === 3;
    const fin = { 7: "edge7", 8: "type4", 9: "ans9" }[s2.ch];
    if (fin) return !!s2.r[fin] && !(s2.prog.pick && s2.prog.seg === s2.ch - 6);
    return false;
  }
  var seenCount = (s2) => (s2.prog.endA ? 1 : 0) + (s2.prog.endB ? 1 : 0);
  var inEnds = (s2) => !!(s2.prog.pick || s2.prog.endA || s2.prog.endB || s2.prog.endC);
  function clear() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
    clearInterval(pulseT);
  }
  function close() {
    clear();
    el?.remove();
    el = null;
  }
  function open(cls = "") {
    close();
    el = document.createElement("div");
    el.id = "cine";
    el.className = cls;
    el.innerHTML = `<div class="ring"></div><div class="ring r2"></div><div class="col"></div>`;
    document.body.appendChild(el);
    PING();
    pulseT = window.setInterval(PING, 7300);
    return el.querySelector(".col");
  }
  function btn(col, text, cb, cls = "btn pri") {
    const b = document.createElement("button");
    b.className = cls;
    b.textContent = text;
    b.onclick = cb;
    col.appendChild(b);
    return b;
  }
  function lines(col, ps, done) {
    const ps2 = ps.map((p) => {
      const e = document.createElement("p");
      e.textContent = p;
      col.appendChild(e);
      return e;
    });
    let k = 0;
    const next = () => {
      if (k < ps2.length) {
        ps2[k++].classList.add("on");
        timers.push(window.setTimeout(next, 4200));
      } else {
        el && (el.onclick = null);
        done();
      }
    };
    if (el) el.onclick = (e) => {
      if (e.target.tagName === "BUTTON") return;
      clear();
      pulseT = window.setInterval(PING, 7300);
      next();
    };
    timers.push(window.setTimeout(next, 900));
  }
  function openDecision() {
    const s2 = S4(), p = P();
    if (p.endC) return;
    if (p.pick) {
      openSegment();
      return;
    }
    const col = open("dec");
    col.innerHTML = `<h2>${ENDS.decT}</h2>` + ENDS.dec.map((t) => `<p class="on">${t}</p>`).join("") + (p.endA && p.endB ? `<p class="on">${ENDS.decBoth}</p>` : "") + (seenCount(s2) ? `<p class="on dim">${ENDS.memory(seenCount(s2))}</p>` : "");
    const box2 = document.createElement("div");
    box2.className = "opts";
    col.appendChild(box2);
    KEYS.forEach((k, i) => {
      if (k === "c" && !(p.endA && p.endB)) return;
      const seen = !!p["end" + k.toUpperCase()];
      const b = document.createElement("button");
      b.className = "opt" + (seen ? " seen" : "");
      b.disabled = seen;
      b.innerHTML = `<b>${ENDS.opt[k].n}</b><span>${seen ? ENDS.seen : ENDS.opt[k].d}</span>`;
      b.onclick = () => {
        p.pick = i + 1;
        p.seg = seenCount(s2) + 1;
        SAVE();
        openSegment();
      };
      box2.appendChild(b);
    });
    btn(col, ENDS.later, close, "btn");
  }
  function openSegment() {
    const p = P(), k = Math.max(1, Math.min(3, p.seg || 1)), sg = ENDS.seg[k - 1];
    if (START(k)) {
      close();
      return;
    }
    const col = open("seg");
    col.innerHTML = `<h2>${sg.n}</h2><p class="on">${sg.p}</p><p class="on dim">${ENDS.segWip}</p>`;
    btn(col, ENDS.toEnd, () => playEnding(KEYS[(p.pick || 1) - 1]));
    btn(col, ENDS.later, close, "btn");
  }
  function playEnding(k = KEYS[(P().pick || 1) - 1]) {
    const E = ENDS.end[k], col = open("end");
    col.innerHTML = `<p class="chap on">${ENDS.endT(E.n)}</p>`;
    lines(col, E.p, () => {
      const kn = document.createElement("div");
      kn.className = "know";
      kn.innerHTML = `<span>${ENDS.knowT}</span><b>${E.know}</b>`;
      col.appendChild(kn);
      if (k === "c") {
        const p = P();
        p.endC = 1;
        p.pick = 0;
        SAVE();
        btn(col, ENDS.onward, () => {
          const c2 = open("end");
          c2.innerHTML = `<h2>${ENDS.endlessT}</h2><p class="on">${ENDS.beyond}</p><p class="on dim">${ENDS.endless}</p>`;
          btn(c2, "Pokra\u010Dovat", close);
        });
        return;
      }
      btn(col, ENDS.ret, () => {
        const p = P();
        p["end" + k.toUpperCase()] = 1;
        p.pick = 0;
        p.seg = 0;
        SAVE();
        const c2 = open("back");
        lines(c2, E.back, () => btn(c2, ENDS.decide, openDecision));
      });
    });
  }

  // src/ui/app.ts
  var VERSION = "1.0.0-alfa.4";
  var $ = (id) => document.getElementById(id);
  var SUPM = { "\u2070": "0", "\xB9": "1", "\xB2": "2", "\xB3": "3", "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9", "\u207B": "\u2212" };
  var sx = (t) => t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => `<sup>${[...m].map((c) => SUPM[c]).join("")}</sup>`).replace(/\u202F/g, '<i class="th"></i>');
  var h = (tag, cls = "", html = "") => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  };
  var s;
  var MECH = { 1: kamen, 2: hvezda, 3: diera, 4: galaxie, 5: skupina, 6: sit, 7: pena, 8: usvit, 9: odpoved };
  var lastCuts = 0;
  var lastCrack = 0;
  var view = "body";
  var tab = "build";
  var buyN = 1;
  var dockOpen = true;
  var T = 0;
  var inp = { x: -999, y: -999, px: -999, py: -999, down: false, inside: false };
  var geo = { sx: 1, ox: 0, oy: 0 };
  var fitView = "";
  var W = 0;
  var H = 0;
  var DPR = 1;
  var hoverMis = null;
  var trans = 0;
  function fmtCur(cur, v) {
    if (cur === "ore" || cur === "plasma" || cur === "mass") return mass(v);
    if (cur === "energy") return si(v, "J");
    if (cur === "data") return si(v, "B");
    if (cur === "streams" || cur === "fil") return `${num(v)} M\u2609`;
    if (cur === "spec" || cur === "phot" || cur === "echo") return num(v);
    return count(v);
  }
  var curName = (cur) => UI.res[cur];
  function save() {
    s.last = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(s));
    } catch {
    }
  }
  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) return migrate(JSON.parse(raw));
    } catch {
    }
    return newState();
  }
  function start() {
    s = load();
    preload();
    window.sepot = { get s() {
      return s;
    }, get geo() {
      return geo;
    }, E: engine_exports, MECH, inp, C5: { SATS, spos, inPeri, live }, C6: { web, NODES, sit } };
    setFx(s.opt.fx !== 0);
    view = chOf(s).view;
    document.body.dataset.ch = String(s.ch);
    buildShell();
    on(onEvent);
    const away = (Date.now() - s.last) / 1e3;
    const off = s.t > 5 ? offline(s, away) : null;
    MECH[s.ch].reset();
    if (!s.story["intro" + s.ch]) setTimeout(showIntro, img("intro" + s.ch) ? 0 : 600);
    else if (off) showOffline(off);
    if (s.ch === 4 && s.r.sgra) setTimeout(startTransition, 1500);
    if (s.ch === 5 && s.r.mw31) setTimeout(startTransition, 1500);
    if (s.ch === 6 && s.prog.f6 === 3) setTimeout(() => onEvent({ type: "end6" }), 1500);
    if ((s.ch === 7 && s.r.edge7 || s.ch === 8 && s.r.type4 || s.ch === 9 && s.r.ans9) && s.prog.pick && s.prog.seg === s.ch - 6) setTimeout(() => playEnding(), 1500);
    initEnds({ s: () => s, save, ping: () => ping("chime", 392, 0.02, 3.2), startSeg: (k) => {
      if (k === s.ch - 5 && trans <= 0) {
        trans = 3.2;
        boom();
        return true;
      }
      return k === s.ch - 6;
    } });
    setVolumes({ master: s.opt.vol, noise: s.opt.noise ?? 0.7 });
    resize();
    addEventListener("resize", resize);
    setInterval(save, 1e4);
    addEventListener("beforeunload", save);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) save();
    });
    setInterval(() => {
      if (document.hidden) tick(s, 1);
    }, 1e3);
    let last = performance.now(), uiT = 0;
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      T += dt;
      requestAnimationFrame(loop);
      if (!document.hidden) try {
        const interactive = view === chOf(s).view && trans <= 0;
        MECH[s.ch].update(s, dt, interactive ? inp : { ...inp, down: false });
        tick(s, dt);
        fxUpdate(dt);
        if (s.ch === 1) {
          const on2 = interactive && inp.down && !kamen.over && !!kamen.stroke;
          laser(on2, kamen.heat);
          if (on2 && s.stats.cuts > lastCuts && T - lastCrack > 0.06) {
            crackle();
            lastCrack = T;
          }
        }
        lastCuts = s.stats.cuts;
        if (trans > 0) {
          trans -= dt;
          if (trans <= 0) afterTransition();
        }
        render();
        uiT -= dt;
        if (uiT <= 0) {
          uiT = 0.25;
          updateUI();
        }
      } catch (err) {
        console.error(err);
      }
    };
    requestAnimationFrame(loop);
  }
  function buildShell() {
    const cv = $("scene");
    const toV = (e) => {
      const r = cv.getBoundingClientRect();
      return [(e.clientX - r.left - geo.ox) / geo.sx, (e.clientY - r.top - geo.oy) / geo.sx];
    };
    cv.addEventListener("pointermove", (e) => {
      const [x, y] = toV(e);
      inp.x = x;
      inp.y = y;
      inp.inside = true;
    });
    cv.addEventListener("pointerleave", () => {
      inp.inside = false;
    });
    cv.addEventListener("pointerdown", (e) => {
      const [x, y] = toV(e);
      inp.x = inp.px = x;
      inp.y = inp.py = y;
      inp.down = true;
      cv.setPointerCapture(e.pointerId);
      if (view !== chOf(s).view) {
        const m = missionAt(s, view, x, y);
        if (m) {
          setTab("map");
          flash("mis_" + m);
        }
        return;
      }
      MECH[s.ch].down?.(s, inp);
      ping("chime", 520, 6e-3, 0.5);
    });
    const up = () => {
      if (!inp.down) return;
      inp.down = false;
      MECH[s.ch].up?.(s, inp);
    };
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    $("dockTog").onclick = () => {
      dockOpen = !dockOpen;
      document.body.classList.toggle("dockclosed", !dockOpen);
      resize();
    };
    for (const t of ["build", "research", "map", "detail"]) {
      const b = h("button", "tab", `<span>${UI.tabs[t]}</span><i class="dot"></i>`);
      b.dataset.t = t;
      b.onclick = () => setTab(t);
      $("tabs").appendChild(b);
    }
    UI.ladderCh.forEach((lab, i) => {
      const v = ["body", "star", "star", "galaxy", "group", "laniakea", "foam", "dawn", "echo"][i];
      const b = h("button", "", lab);
      b.dataset.v = v;
      b.dataset.ch = String(i + 1);
      b.onclick = () => setView(v);
      $("ladder").appendChild(b);
    });
    $("kblock").onclick = showK;
    $("setBtn").onclick = showSettings;
    $("sndBtn").onclick = () => {
      s.opt.sound = !s.opt.sound;
      setSound(s.opt.sound, s.ch >= 1);
      $("sndBtn").classList.toggle("on", s.opt.sound);
    };
    $("sndBtn").classList.toggle("on", !!s.opt.sound);
    if (s.opt.sound) addEventListener("pointerdown", (e) => {
      if (e.target?.closest?.("#sndBtn")) return;
      if (s.opt.sound) setSound(true, s.ch >= 1);
    }, { once: true, capture: true });
    $("modalOk").onclick = () => closeModal(true);
    $("modalCancel").onclick = () => closeModal(false);
    setTab("build");
  }
  function resize() {
    const cv = $("scene");
    DPR = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    const left = W > 900 ? 330 : 0, right = W > 900 ? dockOpen ? 400 : 30 : 0, top = 64, bottom = 58;
    const aw = W - left - right, ah = H - top - bottom;
    fitView = view;
    const sx2 = Math.min(aw / VW, ah / VH) * (view === "laniakea" ? 0.92 : view === "foam" ? 0.86 : view === "dawn" ? 0.98 : view === "echo" ? 0.94 : 1.08);
    geo = { sx: sx2, ox: left + (aw - VW * sx2) / 2, oy: top + (ah - VH * sx2) / 2 };
  }
  function render() {
    if (fitView !== view) resize();
    const cv = $("scene"), c = cv.getContext("2d");
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    background(c, W, H, DPR, s.ch);
    let k = 1, alpha = 1;
    if (trans > 0) {
      const f = 1 - trans / 3.2;
      k = 1 - 0.75 * f * f;
      alpha = Math.max(0, 1 - f * 1.2);
    }
    c.setTransform(DPR * geo.sx * k, 0, 0, DPR * geo.sx * k, DPR * (geo.ox + VW * geo.sx * (1 - k) / 2), DPR * (geo.oy + VH * geo.sx * (1 - k) / 2));
    c.globalAlpha = alpha;
    setLabelScale(geo.sx * k);
    const passive2 = view !== chOf(s).view, V = { T, sx: geo.sx * k, passive: passive2, fx: s.opt.fx };
    if (view === "body") kamen.draw(c, s, { ...V, passive: s.ch !== 1 || passive2 }, inp);
    else if (view === "star") {
      if (s.ch === 3) diera.draw(c, s, { ...V, passive: passive2 }, inp);
      else if (s.ch >= 4) drawRemnant(c, T);
      else hvezda.draw(c, s, { ...V, passive: s.ch !== 2 || passive2 }, inp);
    } else if (view === "system") drawSystem(c, s, T);
    else if (view === "near") drawNear(c, s, T);
    else if (view === "galaxy") galaxie.draw(c, s, { ...V, passive: s.ch !== 4 || passive2 }, inp);
    else if (view === "group") skupina.draw(c, s, { ...V, passive: s.ch !== 5 || passive2 }, inp);
    else if (view === "laniakea") sit.draw(c, s, { ...V, passive: s.ch !== 6 || passive2 }, inp);
    else if (view === "foam") pena.draw(c, s, { ...V, passive: s.ch !== 7 || passive2 }, inp);
    else if (view === "dawn") usvit.draw(c, s, { ...V, passive: s.ch !== 8 || passive2 }, inp);
    else if (view === "echo") odpoved.draw(c, s, { ...V, passive: s.ch !== 9 || passive2 }, inp);
    if (["system", "near", "galaxy", "group", "laniakea", "foam", "dawn", "echo"].includes(view) && !(view === "laniakea" && s.r.cmb6)) {
      hoverMis = missionAt(s, view, inp.x, inp.y);
      drawMissions(c, s, view, T, geo.sx, hoverMis, tab === "map" || s.ch < 5);
    }
    if (view === "group") skupina.tip(c, s, { ...V, passive: s.ch !== 5 || passive2 });
    if (view === "laniakea") sit.tip(c, s, { ...V, passive: s.ch !== 6 || passive2 });
    if (!passive2) fxDraw(c, geo.sx);
    c.globalAlpha = 1;
    const cur = passive2 ? hoverMis ? "pointer" : "default" : MECH[s.ch].cursor?.(s, inp) || "crosshair";
    if (cv.style.cursor !== cur) cv.style.cursor = cur;
    const dc = document.getElementById("detc");
    if (tab === "detail" && dc) drawDetail(dc, s, T);
  }
  function viewOpen(v) {
    if (v === "body") return s.ch < 3;
    if (v === "system") return s.ch >= 3;
    if (v === "star") return s.ch >= 2;
    if (v === "near") return false;
    if (v === "galaxy") return s.ch >= 4;
    if (v === "group") return s.ch === 5;
    if (v === "laniakea") return s.ch === 6;
    if (v === "foam") return s.ch === 7;
    if (v === "dawn") return s.ch === 8;
    if (v === "echo") return s.ch >= 9;
    return false;
  }
  function setView(v) {
    if (!viewOpen(v)) return;
    view = v;
    if (v !== chOf(s).map && v !== "near" && tab === "map") setTab("build", true);
  }
  function setTab(t, keepView = false) {
    tab = t;
    document.querySelectorAll("#tabs .tab").forEach((b) => b.classList.toggle("on", b.dataset.t === t));
    document.body.classList.toggle("wide", t === "research" || t === "detail");
    document.body.classList.toggle("tdetail", t === "detail");
    if (dockOpen === false && t !== "build" && t !== "map") {
      dockOpen = true;
      document.body.classList.remove("dockclosed");
    }
    s.seen["tab_" + t] = s.t;
    if (t === "detail") s.seen["detail" + s.ch] = s.stage;
    if (!keepView) {
      if (t === "map") {
        const ids = chOf(s).missions.filter((m) => mVisible(s, m.id) && !s.mis[m.id]).map((m) => MMAP[m.id].view);
        view = ids[0] || chOf(s).map;
      } else if (t === "build") view = chOf(s).view;
    }
    listKey = "";
    updateUI();
  }
  var listKey = "";
  function updateUI() {
    const C = chOf(s), X = tx(s.ch), P2 = power(s);
    const kk = K(P2);
    $("kval").textContent = kk < 0 ? UI.kBelow : `K ${fixed(kk, 2)}`;
    $("kpow").innerHTML = sx(si(P2, "W"));
    const ti = KTYPES.findIndex((t) => P2 < t.w), nt = KTYPES[ti];
    if (nt) {
      const base = ti > 0 ? KTYPES[ti - 1].w : 500;
      $("kbar").style.width = `${Math.max(0, Math.min(1, Math.log(P2 / base) / Math.log(nt.w / base))) * 100}%`;
      setHTML($("kprog"), sx(UI.toType(nt.k, need3(nt.w / P2))));
    } else {
      $("kbar").style.width = "100%";
      $("kprog").textContent = UI.typeMax;
    }
    const resList = [[C.cur, s.res[C.cur], RT.rate[C.cur]], ["energy", s.res.energy, P2], ["data", s.res.data, dataRate(s)]];
    $("res").innerHTML = resList.map(([k, v, r]) => sx(`<div class="chip c-${k === "energy" || k === "data" ? k : "cur"}"${k === "energy" ? ` title="${UI.unitsTip}"` : ""}><span class="l">${curName(k)}</span><span class="v mono">${fmtCur(k, v)}</span><span class="r mono">${k === "energy" ? `${UI.powerShort} ${si(r, "W")}` : `${r < 0 ? "\u2212" : "+"}${fmtCur(k, Math.abs(r))}/s`}</span></div>`)).join("");
    const st = Math.min(s.stage, stagesOf(s)), names = X.stages;
    $("chTitle").textContent = X.title;
    $("stName").textContent = `${UI.stage} ${Math.min(st + 1, stagesOf(s))}/${stagesOf(s)} \xB7 ${names[st]}`;
    if (!finalReady(s)) {
      const goal = stageGoal(s), prev = s.stage > 0 ? stageGoal(s, s.stage - 1) : s.ch === 1 ? 500 : s.base;
      const f = Math.max(0, Math.min(1, Math.log(P2 / prev) / Math.log(goal / prev)));
      $("goalBar").style.width = `${f * 100}%`;
      $("goalTxt").innerHTML = sx(`${UI.goal}: ${si(goal, "W")}`);
      $("goalNeed").innerHTML = sx(UI.needMore(need3(goal / P2)));
    } else if (s.ch === 6 && s.r.cmb6) {
      const L = s.prog.f6 || 0, f = L === 0 ? (1 - (s.prog.dp6 ?? 1)) / 3 : L === 1 ? (1 + (s.prog.fg6 || 0)) / 3 : (2 + (s.prog.rg6 || 0) / 7) / 3;
      $("goalBar").style.width = `${Math.min(1, f) * 100}%`;
      $("goalTxt").textContent = UI.finGoal;
      $("goalNeed").textContent = UI.finStep[Math.min(3, L)];
    } else {
      const fin = C.research.find((r) => r.final);
      $("goalBar").style.width = "100%";
      $("goalTxt").textContent = UI.stageDone;
      $("goalNeed").textContent = UI.finalHint(find("r", fin.id).n);
    }
    $("indic").innerHTML = sx(indicator());
    $("stats").innerHTML = statRows().map(([l, v]) => l.startsWith("\xBB") ? `<dt class="w">${l.slice(1)}</dt><dd class="w">${sx(v)}</dd>` : `<dt>${l}</dt><dd class="mono">${sx(v)}</dd>`).join("");
    $("hint").textContent = view === C.view ? X.hint[s.stage >= C.lvl2 ? 1 : 0] : "";
    $("hint").hidden = view !== C.view || s.chT > 900 && s.stage >= C.lvl2 + 1;
    journal();
    document.querySelectorAll("#ladder button").forEach((b) => {
      if (+b.dataset.ch >= 7) b.hidden = +b.dataset.ch > s.ch;
      const ch = +b.dataset.ch, o = !!b.dataset.v && viewOpen(b.dataset.v) && (ch === s.ch || ch === 1 && s.ch === 2), gone = ch < s.ch;
      setHTML(b, o || gone ? UI.ladderCh[ch - 1] : "???");
      b.disabled = !o;
      b.classList.toggle("on", o && b.dataset.v === view);
      b.title = o ? "" : UI.locked;
    });
    const newer = (pre) => Object.entries(s.unl).some(([k, t]) => k.startsWith(pre) && t > (s.seen["tab_" + { b_: "build", r_: "research", m_: "map" }[pre]] ?? -1));
    const dots = {
      build: newer("b_"),
      research: newer("r_") || C.research.some((r) => rVisible(s, r.id) && !s.r[r.id] && s.res.data >= r.cost),
      map: newer("m_") || !s.run && C.missions.some((m) => mVisible(s, m.id) && !s.mis[m.id] && s.res.energy >= m.cost),
      detail: s.stage > (s.seen["detail" + s.ch] ?? 0)
    };
    document.querySelectorAll("#tabs .tab").forEach((b) => b.classList.toggle("new", !!dots[b.dataset.t] && b.dataset.t !== tab));
    if (tab === "build") buildList();
    else if (tab === "research") researchList();
    else if (tab === "map") missionList();
    else detailText();
  }
  function indicator() {
    const X = tx(s.ch);
    if (s.ch === 1) {
      const li = layerIdx(s);
      return `<div class="ind"><span>Hloubka \u0159ezu</span><b>${X.layer[li]}</b><small>V\xFDnos rudy: \xD7${count(oreMult(s))} proti za\u010D\xE1tku</small></div>`;
    }
    if (s.ch === 2) {
      const cv = coverage(s);
      return `<div class="ind"><span>${X.indicator}</span><b class="mono">${pct(cv)}</b><div class="bar"><b style="width:${Math.max(0.5, (Math.log10(Math.max(cv, 1e-14)) + 14) / 14 * 100)}%"></b></div><small>Kolektory: ${count(s.n)}</small></div>`;
    }
    if (s.ch === 3) {
      const f = power(s) / eddMax(s);
      return `<div class="ind"><span>${X.indicator}</span><b class="mono">${pct(f)}</b><div class="bar"><b style="width:${Math.max(0.5, Math.min(1, (Math.log10(Math.max(f, 1e-6)) + 6) / 6)) * 100}%"></b></div><small>\xDA\u010Dinnost disku ${pct(eta(s))} \xB7 rotace ${fixed(spinA(s), 3)}</small></div>`;
    }
    if (s.ch === 6) {
      const j = linked(s), w = web(s);
      return `<div class="ind"><span>${X.indicator}</span><b class="mono">${j} z ${MAIN}</b><div class="bar"><b style="width:${Math.max(0.5, j / MAIN * 100)}%"></b></div><small>Smy\u010Dky ${w.loops} \xB7 ustupuj\xEDc\xED kupy ${w.win} \xB7 zachycen\xE9 sv\u011Btlo ${pct(cap6(s))}</small></div>`;
    }
    if (s.ch === 8) {
      const f = Math.round((s.prog.fr8 || 0) / 10);
      return `<div class="ind"><span>${X.indicator}</span><b class="mono">${f} %</b><div class="bar"><b style="width:${Math.max(0.5, f)}%"></b></div><small>Rud\xFD posuv z \u2248 ${zOf(s).toFixed(1).replace(".", ",")} \xB7 za\u017Eehnut\xE9 galaxie ${s.prog.ig8 || 0} \xB7 ${s.prog.perc8 ? "perkolace \u2713" : "nejv\u011Bt\u0161\xED spojen\xE1 s\xED\u0165 " + (RT8.size.length ? Math.max(1, ...RT8.size) : 0)}</small></div>`;
    }
    if (s.ch === 9) {
      const a = answered(s), all = NODES9.length;
      return `<div class="ind"><span>${X.indicator}</span><b class="mono">${a} z ${all}</b><div class="bar"><b style="width:${Math.max(0.5, a / all * 100)}%"></b></div><small>Souhv\u011Bzd\xED v souzvuku ${chordsDone(s)} z 5 \xB7 cel\xFD horizont ${s.ans.hz || 0}\xD7</small></div>`;
    }
    if (s.ch === 7) {
      const j = litWalls(s), all = LIVE.length;
      return `<div class="ind"><span>${X.indicator}</span><b class="mono">${j} z ${all}</b><div class="bar"><b style="width:${Math.max(0.5, j / all * 100)}%"></b></div><small>Zm\u011B\u0159en\xE9 galaxie ${num(galCount(s))} \xB7 pr\xE1zdnoty ${mappedVoids(s)} z ${VOIDS.length} \xB7 objevy ${rareFound(s)} z 8 \xB7 spojnice ${Math.min(20, s.foam.l.length)} z 20</small></div>`;
    }
    if (s.ch === 5) {
      const j = tapped(s), all = SATS.length;
      return `<div class="ind"><span>${X.indicator}</span><b class="mono">${j} z ${all}</b><div class="bar"><b style="width:${Math.max(0.5, j / all * 100)}%"></b></div><small>Pohlcen\xE9 ${joined(s)} \xB7 v proudech ${num(s.prog.S5 || 0)} M\u2609 \xB7 zachycen\xE9 sv\u011Btlo ${pct(cap5(s))}</small></div>`;
    }
    const so = starsOn(s).v;
    return `<div class="ind"><span>${X.indicator}</span><b class="mono">${count(so)} ze 100 G</b><div class="bar"><b style="width:${Math.max(0.5, (Math.log10(Math.max(so, 1)) - 4) / 7 * 100)}%"></b></div><small>Kolonie: ${colCount(s)} \xB7 zachycen\xE9 sv\u011Btlo ${pct(capture(s))}${s.prog.cb4 ? ` \xB7 rekordn\xED vlna ${s.prog.cb4}` : ""}</small></div>`;
  }
  function statRows() {
    const C = chOf(s), rows2 = [[UI.power, si(power(s), "W")]];
    rows2.push([`${curName(C.cur)}${UI.perSec}`, fmtCur(C.cur, RT.rate[C.cur])]);
    rows2.push([`${UI.res.data}${UI.perSec}`, si(dataRate(s), "B")]);
    if (s.ch === 6 && !s.r.cmb6) rows2.push([UI.exped, `${flying(s)} / ${slots(s)}`]);
    if (s.run) rows2.push(["\xBB" + ship().who, `${find("m", s.run.id).n} \xB7 <span class="mono">${duration(s.run.left)}</span>`]);
    return rows2;
  }
  var logLen = -1;
  function journal() {
    const k = s.log.length + ":" + (s.log[s.log.length - 1]?.t ?? 0);
    if (logLen === k) return;
    logLen = k;
    const box2 = $("log");
    box2.innerHTML = "";
    let first = true;
    for (const e of s.log.slice(-40).reverse()) {
      const t = find("jour", e.k);
      if (!t) continue;
      const kind = e.kind || "story";
      const d = h("div", "entry " + kind + (first && s.t - e.t < 3 ? " new" : ""));
      first = false;
      const lab = kind === "fact" ? UI.fact : kind === "report" ? UI.report : UI.diary;
      d.innerHTML = `<span class="t">${lab} \xB7 ${clock(e.t)}</span>`;
      d.appendChild(document.createTextNode(t));
      box2.appendChild(d);
    }
  }
  function clock(t) {
    const m = Math.floor(t / 60);
    return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  }
  function need3(r) {
    return r >= 2 ? { big: true, v: times(r) } : { big: false, v: pct(Math.max(0, r - 1)) };
  }
  function bCat(id) {
    const d = BMAP[id];
    if (d.kind === "data") return "data";
    if (s.ch === 1 && d.kind === "gen" || d.kind === "swarm") return "energy";
    return "cur";
  }
  var ship = () => ({ who: "Vesper", send: UI.send, running: UI.running, busy: UI.busy, ...tx(s.ch).ship || {} });
  var rows = {};
  function setHTML(el2, html) {
    if (el2._h !== html) {
      el2._h = html;
      el2.innerHTML = html;
    }
  }
  function setDis(el2, d) {
    if (el2.disabled !== d) el2.disabled = d;
  }
  function effect(id) {
    const d = BMAP[id], own = chOf(s).effect?.(s, id);
    if (own) return own;
    const ms = d.kind === "gen" || d.kind === "data" ? ` \xB7 ${UI.mileHint(Math.floor(n(s, id) / 25) * 25 + 25)}` : "";
    if (d.kind === "gen" && s.ch === 1) return `+${si(genW(s, id), "W")} ${UI.perPiece}${ms}`;
    if (d.kind === "gen") return `+${mass(prodRate(s, id) * plasmaMult(s))}/s ${UI.perPiece}${ms}`;
    if (d.kind === "data") return `+${si(d.d * mile(n(s, id)) * chOf(s).dataMult(s), "B")}/s ${UI.perPiece}${ms}`;
    if (d.kind === "swarm") return `+${si(L_ALDRA * colArea(s) * salvo(s), "W")} za salvu (${count(salvo(s))} ks)`;
    if (d.kind === "unit") return `V provozu: ${count(n(s, id))}`;
    return find("b", id)?.d || "";
  }
  function buildList() {
    const C = chOf(s);
    const ids = C.build.filter((b) => unlocked(s, b.id)).sort((a, b) => (s.unl["b_" + b.id] ?? 0) - (s.unl["b_" + a.id] ?? 0) || C.build.indexOf(b) - C.build.indexOf(a)).map((b) => b.id);
    const autos3 = [];
    if (s.ch === 1 && n(s, "dock")) autos3.push(["dock", UI.autoDock]);
    if (s.ch === 1 && s.r.assembly) autos3.push(["assembly", UI.autoAsm(GEN1.filter((g) => s.unl["b_" + g] != null).map((g) => find("b", g).n.toLowerCase()))]);
    if (s.ch === 2 && n(s, "fact")) autos3.push(["fact", UI.autoFact]);
    if (s.ch === 6) {
      for (const id of ["weave6", "loop6", "save6"]) if (n(s, id)) autos3.push([id, UI.auto6[id]]);
    }
    if (s.ch === 7 && n(s, "tele7")) autos3.push(["tele7", UI.auto7.tele7]);
    if (s.ch === 8) {
      for (const id of ["auto8", "pump8"]) if (n(s, id)) autos3.push([id, UI.auto8[id]]);
    }
    if (s.ch === 9 && n(s, "auto9")) autos3.push(["auto9", UI.auto9.auto9]);
    const key = "b" + s.ch + ids.join(",") + "|" + autos3.map((a) => a[1]).join(",") + buyN;
    const box2 = $("dockBody");
    if (key !== listKey) {
      listKey = key;
      box2.innerHTML = "";
      const bar = h("div", "buybar");
      for (const k of [1, 10, 0]) {
        const b = h("button", buyN === k ? "on" : "", k ? `\xD7${k}` : UI.max);
        b.onclick = () => {
          buyN = k;
          listKey = "";
          updateUI();
        };
        bar.appendChild(b);
      }
      box2.appendChild(bar);
      for (const [id, label2] of autos3) {
        const r = h("div", "auto");
        const b = h("button", "tog");
        b.onclick = () => {
          s.auto[id] = s.auto[id] === false;
        };
        r.append(h("span", "", label2), b);
        rows["auto_" + id] = b;
        box2.appendChild(r);
      }
      for (const id of ids) {
        const d = BMAP[id], t = find("b", id);
        const r = h("div", "row c-" + bCat(id) + (d.tier === 2 ? " t2" : "") + (s.t - (s.unl["b_" + id] ?? -99) < 6 ? " fresh" : ""));
        r.innerHTML = `<div class="nm"><b>${t.n}</b><small class="eff"></small></div><span class="cnt mono"></span>`;
        const b = h("button", "buy");
        b.onclick = () => {
          const k = d.kind === "swarm" ? Math.max(1, buyN || maxAfford(s, id)) : buyN || maxAfford(s, id);
          if (buy(s, id, Math.max(1, k))) ping("chime", 660, 0.012, 1);
          updateUI();
        };
        b.title = t.d;
        r.appendChild(b);
        rows[id] = { r, b, eff: r.querySelector(".eff"), cnt: r.querySelector(".cnt") };
        box2.appendChild(r);
      }
    }
    for (const [id] of autos3) {
      const b = rows["auto_" + id];
      const on2 = s.auto[id] !== false;
      setHTML(b, on2 ? UI.autoOn : UI.autoOff);
      b.classList.toggle("on", on2);
    }
    for (const id of ids) {
      const d = BMAP[id], R3 = rows[id];
      if (!R3) continue;
      const mx = maxed(s, id), lvl = n(s, id);
      const ct = d.kind === "swarm" ? count(s.n) : d.max != null ? `${lvl}/${d.max}` : count(lvl);
      if (R3.cnt.textContent !== ct) R3.cnt.textContent = ct;
      setHTML(R3.eff, sx(effect(id)));
      if (mx) {
        setHTML(R3.b, UI.maxed);
        setDis(R3.b, true);
        continue;
      }
      const k = Math.max(1, buyN || maxAfford(s, id)), c = costN(s, id, k);
      setHTML(R3.b, sx(`${k > 1 ? `\xD7${k} ` : ""}<span class="mono">${fmtCur(d.cur, c)}</span>`));
      setDis(R3.b, s.res[d.cur] < c);
    }
  }
  function researchList() {
    const C = chOf(s), vis = C.research.filter((r) => rVisible(s, r.id));
    const open2 = vis.filter((r) => !s.r[r.id]).sort((a, b) => (s.unl["r_" + b.id] ?? 0) - (s.unl["r_" + a.id] ?? 0));
    const done = vis.filter((r) => s.r[r.id]);
    const key = "r" + open2.map((r) => r.id).join(",") + "|" + done.length;
    const box2 = $("dockBody");
    if (key !== listKey) {
      listKey = key;
      box2.innerHTML = "";
      const head = h("div", "rhead");
      head.innerHTML = `<div><span class="ph">${UI.tabs.research}</span><b class="mono" id="rData"></b><small class="mono" id="rRate"></small></div><small class="dim">${UI.researchNote}</small>`;
      box2.appendChild(head);
      for (const r of open2) {
        const t = find("r", r.id), card = h("div", "card rc" + (r.final ? " final" : "") + (r.lvl2 ? " lvl2" : "") + (s.t - (s.unl["r_" + r.id] ?? -99) < 6 ? " fresh" : ""));
        card.innerHTML = `<div class="rt"><i class="ri">${r.final ? "\u2605" : r.lvl2 ? "\u25C6" : "\u2726"}</i><b>${t.n}</b></div><p>${t.d}</p><div class="rp"><div class="pbar"><b></b></div><small class="mono eta"></small></div>`;
        const b = h("button", "buy");
        b.onclick = () => {
          if (doResearch(s, r.id)) chime();
          updateUI();
        };
        card.appendChild(b);
        rows["r_" + r.id] = { b, card, bar: card.querySelector(".pbar b"), eta: card.querySelector(".eta") };
        box2.appendChild(card);
      }
      if (!open2.length) box2.appendChild(h("div", "card rc empty", `<p>${UI.researchNone}</p>`));
      if (done.length) box2.appendChild(h("div", "rdone", `<span class="ph">${UI.researchDone} (${done.length})</span>` + done.map((r) => `<span class="tag" title="${find("r", r.id).d}">\u2713 ${find("r", r.id).n}</span>`).join("")));
    }
    const rate = dataRate(s);
    setHTML($("rData"), sx(si(s.res.data, "B")));
    setHTML($("rRate"), sx(`+${si(rate, "B")}/s`));
    for (const r of open2) {
      const R3 = rows["r_" + r.id], ok2 = s.res.data >= r.cost, f = Math.min(1, s.res.data / r.cost);
      setHTML(R3.b, sx(`<span class="mono">${si(r.cost, "B")}</span>`));
      setDis(R3.b, !ok2);
      R3.card.classList.toggle("ready", ok2);
      R3.bar.style.width = `${f * 100}%`;
      setHTML(R3.eta, ok2 ? UI.researchReady : rate > 0 ? `${pct(f)} \xB7 ${UI.researchIn(duration((r.cost - s.res.data) / rate))}` : pct(f));
    }
  }
  function missionList() {
    const C = chOf(s), vis = C.missions.filter((m) => mVisible(s, m.id));
    const open2 = vis.filter((m) => !s.mis[m.id]).sort((a, b) => (s.unl["m_" + b.id] ?? 0) - (s.unl["m_" + a.id] ?? 0));
    const done = vis.filter((m) => s.mis[m.id]);
    const key = "m" + open2.map((m) => m.id).join(",") + "|" + done.length + (s.run?.id || "");
    const box2 = $("dockBody");
    if (key !== listKey) {
      listKey = key;
      box2.innerHTML = "";
      for (const m of open2) {
        const t = find("m", m.id), card = h("div", "card mis");
        card.id = "mis_" + m.id;
        card.innerHTML = `<b>${t.n}</b><small>${t.p}</small><p>Odm\u011Bna: ${t.r}</p><div class="pbar"><b></b></div>`;
        const b = h("button", "buy");
        b.onclick = () => {
          if (startMission(s, m.id)) {
            ping("chime", 440, 0.02, 2);
            view = m.view;
          }
          updateUI();
        };
        card.onmouseenter = () => {
          view = m.view;
        };
        card.appendChild(b);
        rows["m_" + m.id] = { b, bar: card.querySelector(".pbar b"), card };
        box2.appendChild(card);
      }
      if (!open2.length) box2.appendChild(h("div", "card rc empty", `<p>${UI.missionsNone}</p>`));
      if (done.length) {
        const d = h("details", "done");
        d.innerHTML = `<summary>${UI.missionsDone} (${done.length})</summary>` + done.map((m) => `<div><b>${find("m", m.id).n}</b> \u2013 ${find("m", m.id).r}</div>`).join("");
        box2.appendChild(d);
      }
    }
    for (const m of open2) {
      const R3 = rows["m_" + m.id], run = s.run?.id === m.id;
      R3.bar.parentElement.hidden = !run;
      if (run) {
        R3.bar.style.width = `${(1 - s.run.left / s.run.dur) * 100}%`;
        setHTML(R3.b, `${ship().running} \xB7 ${duration(s.run.left)}`);
        setDis(R3.b, true);
        continue;
      }
      setHTML(R3.b, s.run ? ship().busy : sx(`${ship().send} \xB7 <span class="mono">${si(m.cost, "J")}</span> \xB7 ${duration(m.dur)}`));
      setDis(R3.b, !!s.run || s.res.energy < m.cost);
    }
  }
  function detailText() {
    const key = "d" + s.ch + s.stage + finalReady(s);
    const box2 = $("dockBody"), X = tx(s.ch), N = stagesOf(s);
    if (key !== listKey) {
      listKey = key;
      box2.innerHTML = "";
      const head = h("div", "rhead");
      head.innerHTML = `<div><span class="ph">${X.title}</span><b>${UI.detail[s.ch]}</b></div><small class="dim">${UI.detailNote[s.ch] || ""}</small>`;
      box2.appendChild(head);
      box2.appendChild(h("canvas", "", "")).id = "detc";
      const tl = h("div", "tl");
      for (let i = 0; i < N; i++) {
        const st = i < s.stage ? "done" : i === s.stage ? "now" : "next";
        const g = stageGoal(s, i), ex = s.ch === 1 ? `<small>${X.layer[i]} \xB7 ${i ? `${count(Math.pow(T1.layerMult, i))}\xD7 v\xEDc rudy` : "z\xE1kladn\xED v\xFDnos"}</small>` : "";
        if (st === "next") {
          tl.appendChild(h("div", "st next", `<i>${i + 1}</i><b>???</b><small>${UI.stageHidden}</small>`));
          continue;
        }
        tl.appendChild(h("div", "st " + st, sx(`<i>${st === "done" ? "\u2713" : i + 1}</i><b>${X.stages[i]}</b><small class="mono">${UI.goal}: ${si(g, "W")} \xB7 ${K(g) < 0 ? UI.kBelow : "K " + fixed(K(g), 2)}</small>${ex}${st === "now" ? `<div class="bar"><b id="tlBar"></b></div>` : ""}`)));
      }
      box2.appendChild(tl);
    }
    const bar = document.getElementById("tlBar");
    if (bar && !finalReady(s)) {
      const P2 = power(s), goal = stageGoal(s), prev = s.stage > 0 ? stageGoal(s, s.stage - 1) : s.ch === 1 ? 500 : s.base;
      bar.style.width = `${Math.max(0, Math.min(1, Math.log(P2 / prev) / Math.log(goal / prev))) * 100}%`;
    }
  }
  function flash(id) {
    setTimeout(() => {
      const e = document.getElementById(id);
      if (e) {
        e.scrollIntoView({ block: "nearest" });
        e.classList.add("flash");
        setTimeout(() => e.classList.remove("flash"), 1200);
      }
    }, 50);
  }
  function onEvent(e) {
    if (e.type === "stage") {
      toast(`${tx(s.ch).stages[s.stage] ?? ""}`);
      chime();
    }
    if (e.type === "mdone") {
      toast(`${find("m", e.id).n}: ${find("m", e.id).r}`);
      chime();
    }
    if (e.type === "journal") {
      logLen = -1;
      ping("chime", 990, 8e-3, 2);
    }
    if (e.type === "final") startTransition();
    if (e.type === "theend") modal(UI.theEnd, `<p>${UI.theEndBody}</p>`, false);
    if (e.type === "winopen6") {
      toast(`${UI.win6}: ${tx(6).node[+e.id] || ""}`);
      ping("chime", 520, 0.025, 2.4);
    }
    if (e.type === "ring6" || e.type === "fin6") chime();
    if (e.type === "end6") {
      s.done = 6;
      save();
      if (inEnds(s)) setTimeout(openDecision, 1200);
      else setTimeout(() => modal(UI.endT, UI.end6.map((p) => `<p>${p}</p>`).join(""), false, () => openDecision(), ENDS.decide), 2500);
    }
  }
  function startTransition() {
    if (s.ch === 4) {
      view = "galaxy";
      setTab("build");
      boom();
      setTimeout(() => modal(UI.awakeT, (img("sgra") ? `<img class="intro" src="${imgSrc("sgra")}" alt="">` : "") + UI.awake.map((p) => `<p>${p}</p>`).join(""), false, () => {
        trans = 3.2;
        boom();
      }, UI.awakeNext), 4500);
      return;
    }
    if (s.ch === 5) {
      view = chOf(s).view;
      setTab("build");
      boom();
      setTimeout(() => modal(UI.mergeT, UI.merge.map((p) => `<p>${p}</p>`).join(""), false, () => {
        trans = 3.2;
        boom();
      }, UI.awakeNext), s.sat.m31?.g === 2 ? 1500 : 6500);
      return;
    }
    if (s.ch === 8 || s.ch === 9) {
      view = chOf(s).view;
      setTab("build");
      boom();
      setTimeout(() => playEnding(), 2500);
      return;
    }
    if (s.ch === 7) {
      view = chOf(s).view;
      setTab("build");
      boom();
      setTimeout(() => playEnding(), 2500);
      return;
    }
    if (s.ch >= 6) {
      view = chOf(s).view;
      setTab("build");
      boom();
      toast(UI.fin6);
      return;
    }
    trans = 3.2;
    boom();
  }
  function afterTransition() {
    archiveData(s);
    nextChapter(s);
    fxClear();
    MECH[s.ch].reset();
    view = chOf(s).view;
    listKey = "";
    logLen = -1;
    document.body.dataset.ch = String(s.ch);
    setTab("build");
    save();
    showIntro();
  }
  var modalCb = null;
  function modal(title, html, cancel, cb, okText = UI.ok) {
    $("modalTitle").textContent = title;
    $("modalBody").innerHTML = html;
    $("modalOk").textContent = okText;
    $("modalCancel").hidden = !cancel;
    $("modalCancel").textContent = UI.cancel;
    $("modal").hidden = false;
    modalCb = cb || null;
  }
  function closeModal(ok2) {
    $("modal").hidden = true;
    const cb = modalCb;
    modalCb = null;
    cb?.(ok2);
  }
  function showIntro() {
    const X = tx(s.ch);
    const pic = img("intro" + s.ch);
    modal(X.intro.h, (pic ? `<img class="intro" src="${imgSrc("intro" + s.ch)}" alt="">` : "") + `<p class="chap">${X.title}</p>` + X.intro.p.map((p) => `<p>${p}</p>`).join(""), false, () => {
      s.story["intro" + s.ch] = 1;
      save();
    });
  }
  function showOffline(o) {
    modal(UI.offline, `<p>${duration(o.sec)} \xB7 ${UI.offlineNote}</p><table>${o.out.map(([k, v]) => `<tr><td>${curName(k)}</td><td class="mono">+${fmtCur(k, v)}</td></tr>`).join("")}</table>`, false);
  }
  function showK() {
    const P2 = power(s);
    const items = KTYPES.filter((t) => t.ch <= s.ch).map((t) => `<li${P2 >= t.w ? ' class="ok"' : ""}>${UI.types[t.k]}</li>`).join("");
    modal(UI.ktitle, `<p>${UI.kbody}</p><p class="mono big">K ${fixed(K(P2), 2)} \xB7 ${si(P2, "W")}</p><ul class="kt">${items}</ul><p class="dim">${UI.kmore}</p>`, false);
  }
  function showSettings() {
    modal(UI.settings, `
    <div class="set"><label><input type="checkbox" id="optFx" ${s.opt.fx !== 0 ? "checked" : ""}> ${UI.effects}</label></div>
    <div class="set"><label>${UI.volume} <input type="range" id="optVol" min="0" max="1" step="0.05" value="${s.opt.vol}"></label></div>
    <div class="set"><label>${UI.noiseVol} <input type="range" id="optNoise" min="0" max="1" step="0.05" value="${s.opt.noise ?? 0.7}"></label></div>
    <div class="set row"><button class="btn" id="expBtn">${UI.export}</button><button class="btn" id="impBtn">${UI.import}</button><button class="btn danger" id="resBtn">${UI.reset}</button></div>
    <textarea id="saveTxt" rows="3" placeholder="\u2026"></textarea>
    <p class="dim mono">${VERSION}</p>`, false, void 0, UI.close);
    $("optFx").onchange = (e) => {
      s.opt.fx = e.target.checked ? 1 : 0;
      setFx(!!s.opt.fx);
    };
    $("optVol").oninput = (e) => {
      s.opt.vol = +e.target.value;
      setVolumes({ master: s.opt.vol });
    };
    $("optNoise").oninput = (e) => {
      s.opt.noise = +e.target.value;
      setVolumes({ noise: s.opt.noise });
    };
    $("expBtn").onclick = () => {
      const t = encodeSave(s);
      $("saveTxt").value = t;
      navigator.clipboard?.writeText(t).then(() => toast(UI.copied)).catch(() => {
      });
    };
    $("impBtn").onclick = () => {
      const st = decodeSave($("saveTxt").value);
      if (!st) {
        toast(UI.bad);
        return;
      }
      s = st;
      save();
      location.reload();
    };
    $("resBtn").onclick = (e) => {
      if (e.target.dataset.sure) {
        localStorage.removeItem(SAVE_KEY);
        s = newState();
        location.reload();
        return;
      }
      e.target.dataset.sure = "1";
      e.target.textContent = UI.resetConfirm;
    };
  }
  var toastT = 0;
  function toast(t) {
    const el2 = $("toast");
    el2.textContent = t;
    el2.hidden = false;
    clearTimeout(toastT);
    toastT = window.setTimeout(() => el2.hidden = true, 3200);
  }

  // src/main.ts
  start();
})();
