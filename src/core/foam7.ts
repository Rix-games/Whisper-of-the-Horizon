// Kap. 7 Kosmická pavučina: galaxie v pěně kolem prázdnot (Voronoiho stěny), generované deterministicky.
// Scéna 1600×1000: pozorovatel (Vesper) dole uprostřed, přehlídka je vějíř nahoru (jako výseče SDSS / 2dF).
// Při změně generátoru zvednout FV – uložené odkrytí galaxií se pak zahodí (stěny se odkryjí znovu, nic jiného se neztratí).
export const FV = 1;
export const OX = 800, OY = 975, FR = 900;              // střed a poloměr vějíře (px scény)
export const A0 = -Math.PI * 0.9, A1 = -Math.PI * 0.1;   // rozsah úhlů vějíře
/** 1 px ≈ 3,4 mil. ly (okraj vějíře ~3 mld. ly). */
export const LY7 = 3.4;

export interface Gal { i: number; x: number; y: number; r: number; a: number; w: number; }
export interface Wall { i: number; g: number[]; r: number; v: number[]; name?: string; }
export interface Void { i: number; x: number; y: number; r: number; walls: number[]; name?: string; }

function rng(seed: number) { let t = seed >>> 0; return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }

const R = rng(7300);
const inFan = (x: number, y: number) => { const r = Math.hypot(x - OX, y - OY), a = Math.atan2(y - OY, x - OX); return r < FR && a > A0 && a < A1; };
// středy prázdnot: rovnoměrně po vějíři s minimálním rozestupem, k okraji větší
const seeds: [number, number][] = [];
for (let k = 0; k < 4000 && seeds.length < 64; k++) {
  const a = A0 - 0.15 + R() * (A1 - A0 + 0.3), r = 40 + Math.sqrt(R()) * (FR + 120);
  const x = OX + Math.cos(a) * r, y = OY + Math.sin(a) * r, gap = 70 + 0.11 * r;
  if (seeds.every(([sx, sy]) => Math.hypot(sx - x, sy - y) > gap)) seeds.push([x, y]);
}
// prázdnota v Pastýři: jedna velká a skoro prázdná
const BOOT: [number, number] = [OX + Math.cos(-Math.PI * 0.57) * FR * 0.56, OY + Math.sin(-Math.PI * 0.57) * FR * 0.56];
const BOOT_R = 88;
for (let i = seeds.length - 1; i >= 0; i--) if (Math.hypot(seeds[i][0] - BOOT[0], seeds[i][1] - BOOT[1]) < BOOT_R + 40) seeds.splice(i, 1);
seeds.push(BOOT);
const BOOT_I = seeds.length - 1;

export const GALS: Gal[] = [];
const wallKey = new Map<string, number>();
export const WALLS: Wall[] = [];
function addGal(x: number, y: number, wk: string | null) {
  const r = Math.hypot(x - OX, y - OY), a = Math.atan2(y - OY, x - OX);
  let w = -1;
  if (wk) { if (!wallKey.has(wk)) { wallKey.set(wk, WALLS.length); WALLS.push({ i: WALLS.length, g: [], r: 0, v: wk.startsWith("v") ? wk.slice(1).split("-").map(Number) : [] }); } w = wallKey.get(wk)!; }
  const g = { i: GALS.length, x, y, r, a, w }; GALS.push(g); if (w >= 0) WALLS[w].g.push(g.i);
}
for (let n = 0; n < 60000 && GALS.length < 3300; n++) {
  const a = A0 + R() * (A1 - A0), r = 25 + Math.sqrt(R()) * (FR - 30), x = OX + Math.cos(a) * r, y = OY + Math.sin(a) * r;
  let d1 = 1e9, d2 = 1e9, i1 = 0, i2 = 0;
  for (let k = 0; k < seeds.length; k++) { const s = seeds[k], big = k === BOOT_I ? BOOT_R * 0.55 : 0, d = Math.hypot(s[0] - x, s[1] - y) - big; if (d < d1) { d2 = d1; i2 = i1; d1 = d; i1 = k; } else if (d < d2) { d2 = d; i2 = k; } }
  const width = 6 + 0.012 * r;                        // stěny dál od nás jsou v přehlídce rozmazanější
  if (d2 - d1 > width * (0.6 + R())) { if (R() < 0.012) addGal(x, y, null); continue; }   // řídké galaxie v prázdnotách
  if (i1 === BOOT_I || i2 === BOOT_I) { if (R() < 0.35) continue; }
  addGal(x, y, "v" + Math.min(i1, i2) + "-" + Math.max(i1, i2));
}
// Shapleyho nadkupa: hustý uzel; Sloanova Velká zeď: dlouhý oblouk napříč vějířem
const SH: [number, number] = [OX + Math.cos(-Math.PI * 0.33) * FR * 0.4, OY + Math.sin(-Math.PI * 0.33) * FR * 0.4];
for (let k = 0; k < 110; k++) { const a = R() * 6.283, r = Math.pow(R(), 1.6) * 34; addGal(SH[0] + Math.cos(a) * r, SH[1] + Math.sin(a) * r, "shap"); }
for (let k = 0; k < 230; k++) { const t = R(), a = -Math.PI * (0.7 - 0.36 * t), rr = FR * (0.8 + 0.025 * Math.sin(t * 9)) + (R() - 0.5) * 16; const x = OX + Math.cos(a) * rr, y = OY + Math.sin(a) * rr; if (inFan(x, y)) addGal(x, y, "sloan"); }

// stěny: jen ty s aspoň 7 galaxiemi, ostatní galaxie zůstanou „v poli“
for (const w of WALLS) { if (w.g.length < 7) { for (const gi of w.g) GALS[gi].w = -1; w.g = []; } }
export const LIVE: Wall[] = WALLS.filter((w) => w.g.length >= 7);
for (const w of LIVE) w.r = w.g.reduce((a, gi) => a + GALS[gi].r, 0) / w.g.length;
export const SHAP = wallKey.get("shap")!, SLOAN = wallKey.get("sloan")!;
WALLS[SHAP].name = "shap"; WALLS[SLOAN].name = "sloan";

/** Těžiště stěn a dvojice vzdálené o standardní délku baryonových oscilací (~490 mil. ly = 144 px, ±12 %). */
export const WC7: [number, number][] = WALLS.map((w) => (w.g.length ? [w.g.reduce((a, i) => a + GALS[i].x, 0) / w.g.length, w.g.reduce((a, i) => a + GALS[i].y, 0) / w.g.length] : [0, 0]));
export const BAO = 144, BAO_W = 17;
export const BAO_ADJ: number[][] = WALLS.map((w) => (w.g.length < 7 ? [] : LIVE.filter((v) => v.i !== w.i && Math.abs(Math.hypot(WC7[v.i][0] - WC7[w.i][0], WC7[v.i][1] - WC7[w.i][1]) - BAO) < BAO_W).map((v) => v.i)));

// prázdnoty uvnitř vějíře: středy, jejichž všechny stěny (s galaxiemi) leží ve vějíři
export const VOIDS: Void[] = [];
seeds.forEach(([x, y], k) => {
  if (!inFan(x, y)) return;
  const walls = LIVE.filter((w) => w.v.includes(k)).map((w) => w.i);
  if (walls.length < 3) return;
  const v: Void = { i: VOIDS.length, x, y, r: 0, walls };
  v.r = Math.min(...walls.map((wi) => Math.min(...WALLS[wi].g.map((gi) => Math.hypot(GALS[gi].x - x, GALS[gi].y - y)))));
  if (k === BOOT_I) v.name = "boot";
  VOIDS.push(v);
});
export const BOOTV = VOIDS.findIndex((v) => v.name === "boot");

// vzácné objekty ukryté ve stěnách (katalog objevů) – 8 galaxií rovnoměrně podle vzdálenosti, nalezené = odkryté
export const RARE_IDS = ["quasar", "lens", "radio", "blob", "lonely", "merger", "relay", "fossil"];
export const RARE: number[] = (() => {
  const c = GALS.filter((g) => g.w >= 0 && g.r > FR * 0.2).sort((a, b) => a.r - b.r);
  return RARE_IDS.map((_, i) => c[Math.floor(((i + 0.5) / RARE_IDS.length) * c.length)].i);
})();
