import { GV, remapColonies } from "./galaxy";
// Stav hry 1.0 (předělávka). Vše, co se ukládá.
export const SAVE_KEY = "sepot-horizontu-1";
export const SAVE_VERSION = 2;

export type Cur = "ore" | "plasma" | "mass" | "sails" | "streams" | "fil" | "spec" | "phot" | "echo";

export interface LogEntry { t: number; k: string; kind: "story" | "fact" | "report"; }

export interface State {
  v: number;
  ch: number;            // 1..5 (zatím)
  stage: number;         // index stadia v kapitole
  t: number;             // celkový herní čas (s)
  chT: number;           // čas v kapitole (s)
  stT: number;           // čas ve stadiu (s)
  res: { ore: number; plasma: number; mass: number; sails: number; streams: number; fil: number; spec: number; phot: number; echo: number; energy: number; data: number };
  tot: { ore: number; plasma: number; mass: number; sails: number; streams: number; fil: number; spec: number; phot: number; echo: number };
  b: Record<string, number>;        // stavby a vylepšení (počty / úrovně)
  r: Record<string, number>;        // hotový výzkum (1)
  mis: Record<string, number>;      // hotové mise (1)
  run: { id: string; left: number; dur: number } | null; // běžící mise
  unl: Record<string, number>;      // čas odemčení (řazení, tečky)
  seen: Record<string, number>;     // přečtené / zobrazené věci
  log: LogEntry[];
  base: number;                     // zmrazený výkon minulých kapitol (W)
  auto: Record<string, boolean>;    // zapnutá automatika
  bank: Record<string, number>;     // banky automatiky
  // Kap. 2: kolektory roje
  n: number;
  // Kap. 3: disk díry (kg), řetěz, teplo disku (s), články řetězu od posledního vypuštění, výtrysky dohromady (s výroby)
  hole: { D: number; combo: number; flares: number; hits: number; perfect: number; booms: number; heat: number; k: number; J: number };
  // Kap. 4: osídlené uzly galaxie (bitová mapa v řetězci "0/1")
  col: string;
  gv: number;                       // verze rozmístění uzlů galaxie
  // Kap. 5: satelitní galaxie (výstřednost e, střední anomálie M, zbývající hvězdy st 0–1, g: 0 obíhá, 1 pohlcena, 2 splynula)
  sat: Record<string, { e: number; M: number; st: number; g: number }>;
  prog: Record<string, number>;
  // Kap. 6: síť Laniakey – připojené uzly a vlákna ("0/1"), smyčky, zachycené ustupující kupy, letící výpravy, okno předělu
  web: { n: string; e: string; loops: number; win: number; ex: { p: number[]; t: number; d: number; a?: number }[]; wo: { i: number; t: number } | null; wt: number; wv: number };
  // Kap. 7: kosmická pavučina – odkryté galaxie a rozsvícené stěny ("0/1"), zmapované prázdnoty, úhel výseče, hloubka stěn a rozpracované prohloubení, spojnice pravítka
  foam: { fv: number; g: string; w: string; v: string; a: number; d: number[]; p: number[]; l: string[] };
  // Kap. 8: reionizace – poloměry bublin, zažehnuté galaxie, probuzené kvasary, výtrysky [úhel, délka], zásobník záření, rozehraná epocha, průhlednost epoch
  dawn: { r: number[]; on: string; q: string; j: Record<string, [number, number]>; pump: number; e: number; fr: number[] };
  // Kap. 9: odpověď do sítě – odpovězená světla, ozvaná souhvězdí
  ans: { n: string; g: string; hz: number };
  best: { chainHand: number; reson: number };
  stats: { cuts: number; full: number; flares: number; perfect: number; cme: number; sweeps: number };
  done: number;                     // nejvyšší dokončená kapitola
  last: number;                     // reálný čas posledního uložení (ms)
  opt: { sound: boolean; vol: number; noise: number; fx: number };
  story: Record<string, number>;    // úvodní okna
}

export function newState(): State {
  return {
    v: SAVE_VERSION, ch: 1, stage: 0, t: 0, chT: 0, stT: 0,
    res: { ore: 0, plasma: 0, mass: 0, sails: 0, streams: 0, fil: 0, spec: 0, phot: 0, echo: 0, energy: 0, data: 0 },
    tot: { ore: 0, plasma: 0, mass: 0, sails: 0, streams: 0, fil: 0, spec: 0, phot: 0, echo: 0 },
    hole: { D: 0, combo: 0, flares: 0, hits: 0, perfect: 0, booms: 0, heat: 0, k: 0, J: 0 },
    b: {}, r: {}, mis: {}, run: null, unl: {}, seen: {}, log: [],
    base: 0, auto: {}, bank: {}, n: 0, col: "", gv: GV, sat: {}, prog: {}, web: { n: "", e: "", loops: 0, win: 0, ex: [], wo: null, wt: 90, wv: 1 },
    best: { chainHand: 0, reson: 0 },
    stats: { cuts: 0, full: 0, flares: 0, perfect: 0, cme: 0, sweeps: 0 },
    foam: { fv: 0, g: "", w: "", v: "", a: -Math.PI / 2, d: [], p: [], l: [] },
    dawn: { r: [], on: "", q: "", j: {}, pump: 60, e: -1, fr: [] },
    ans: { n: "", g: "", hz: 0 },
    done: 0, last: Date.now(),
    opt: { sound: false, vol: 0.8, noise: 0.7, fx: 1 },
    story: {},
  };
}

/** Doplní chybějící pole starším uloženým hrám. */
export function migrate(o: any): State {
  const s = newState();
  if (!o || typeof o !== "object") return s;
  if ((o.v ?? 1) < 2) {   // 1.0.0-alfa: Galaxie byla Kap. 3, teď je Kap. 4 (vložena Kap. 3 Díra)
    if (o.ch >= 3) o.ch++;
    if (o.done >= 3) o.done++;
    if (o.story?.intro3) { o.story.intro4 = 1; delete o.story.intro3; }
    if (o.seen?.detail3 != null) { o.seen.detail4 = o.seen.detail3; delete o.seen.detail3; }
  }
  for (const k of Object.keys(s)) {
    if (o[k] === undefined) continue;
    if (s[k] && typeof s[k] === "object" && !Array.isArray(s[k]) && o[k] && typeof o[k] === "object") s[k] = { ...s[k], ...o[k] };
    else s[k] = o[k];
  }
  if (o.gv !== GV) { if (s.col) { s.col = remapColonies(s.col); s.prog = {}; } s.gv = GV; }   // nové rozmístění galaxie
  s.v = SAVE_VERSION;
  return s;
}

export function encodeSave(s: State): string {
  const json = JSON.stringify(s);
  return btoa(unescape(encodeURIComponent(json)));
}
export function decodeSave(str: string): State | null {
  try { return migrate(JSON.parse(decodeURIComponent(escape(atob(str.trim()))))); } catch { return null; }
}
