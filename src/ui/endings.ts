// Rozhodnutí → úsek → konec → návrat k Rozhodnutí. Po obou koncích (a, b) se otevře třetí volba (c) – teplý konec.
// Stav v s.prog: endA/endB/endC = viděný konec, pick = rozehraná volba (1 a, 2 b, 3 c), seg = číslo úseku.
// Úseky zatím jen kostra (okno s přechodem ke konci) – mechaniky přijdou postupně.
import type { State } from "../core/state";
import { ENDS as X } from "../i18n/ends";

const KEYS = ["a", "b", "c"];
let S: () => State, SAVE: () => void, PING: () => void, START: (k: number) => boolean = () => false;
let el: HTMLDivElement | null = null, pulseT = 0, timers: number[] = [];

export function initEnds(o: { s: () => State; save: () => void; ping: () => void; startSeg?: (k: number) => boolean }) {
  S = o.s; SAVE = o.save; PING = o.ping; if (o.startSeg) START = o.startSeg;
  // tlačítko pro návrat k Rozhodnutí, když hráč okno odložil („Ještě ne“)
  const b = document.createElement("button"); b.id = "decBtn"; b.className = "btn pri"; b.textContent = X.decT; b.hidden = true; b.onclick = openDecision;
  document.body.appendChild(b);
  setInterval(() => { const s = S(); b.hidden = !!el || !waiting(s); b.textContent = s.prog.pick ? X.seg[Math.max(0, (s.prog.seg || 1) - 1)].n : X.decT; }, 500);
}
const P = () => S().prog;
/** Čeká hráč na Rozhodnutí (nebo na úsek, který se zatím nehraje)? Během hraného úseku ne. */
function waiting(s: State) {
  if (s.prog.endC) return false;
  if (s.ch === 6) return s.prog.f6 === 3;
  const fin = ({ 7: "edge7", 8: "type4", 9: "ans9" } as Record<number, string>)[s.ch];
  if (fin) return !!s.r[fin] && !(s.prog.pick && s.prog.seg === s.ch - 6);
  return false;
}
export const seenCount = (s: State) => (s.prog.endA ? 1 : 0) + (s.prog.endB ? 1 : 0);
/** Je hráč v rozhodovací části (po finále Kap. 6)? */
export const inEnds = (s: State) => !!(s.prog.pick || s.prog.endA || s.prog.endB || s.prog.endC);

function clear() { timers.forEach((t) => clearTimeout(t)); timers = []; clearInterval(pulseT); }
function close() { clear(); el?.remove(); el = null; }
function open(cls = "") {
  close();
  el = document.createElement("div"); el.id = "cine"; el.className = cls;
  el.innerHTML = `<div class="ring"></div><div class="ring r2"></div><div class="col"></div>`;
  document.body.appendChild(el);
  PING(); pulseT = window.setInterval(PING, 7300);
  return el.querySelector(".col") as HTMLDivElement;
}
function btn(col: HTMLElement, text: string, cb: () => void, cls = "btn pri") {
  const b = document.createElement("button"); b.className = cls; b.textContent = text; b.onclick = cb; col.appendChild(b); return b;
}
/** Řádky se objevují postupně; klik kamkoli zobrazí další hned. */
function lines(col: HTMLElement, ps: string[], done: () => void) {
  const ps2 = ps.map((p) => { const e = document.createElement("p"); e.textContent = p; col.appendChild(e); return e; });
  let k = 0;
  const next = () => {
    if (k < ps2.length) { ps2[k++].classList.add("on"); timers.push(window.setTimeout(next, 4200)); }
    else { el && (el.onclick = null); done(); }
  };
  if (el) el.onclick = (e) => { if ((e.target as HTMLElement).tagName === "BUTTON") return; clear(); pulseT = window.setInterval(PING, 7300); next(); };
  timers.push(window.setTimeout(next, 900));
}

export function openDecision() {
  const s = S(), p = P();
  if (p.endC) return;
  if (p.pick) { openSegment(); return; }
  const col = open("dec");
  col.innerHTML = `<h2>${X.decT}</h2>` + X.dec.map((t) => `<p class="on">${t}</p>`).join("") + (p.endA && p.endB ? `<p class="on">${X.decBoth}</p>` : "")
    + (seenCount(s) ? `<p class="on dim">${X.memory(seenCount(s))}</p>` : "");
  const box = document.createElement("div"); box.className = "opts"; col.appendChild(box);
  KEYS.forEach((k, i) => {
    if (k === "c" && !(p.endA && p.endB)) return;
    const seen = !!p["end" + k.toUpperCase()];
    const b = document.createElement("button"); b.className = "opt" + (seen ? " seen" : ""); b.disabled = seen;
    b.innerHTML = `<b>${X.opt[k].n}</b><span>${seen ? X.seen : X.opt[k].d}</span>`;
    b.onclick = () => { p.pick = i + 1; p.seg = seenCount(s) + 1; SAVE(); openSegment(); };
    box.appendChild(b);
  });
  btn(col, X.later, close, "btn");
}

function openSegment() {
  const p = P(), k = Math.max(1, Math.min(3, p.seg || 1)), sg = X.seg[k - 1];
  if (START(k)) { close(); return; }   // úsek se hraje jako kapitola
  const col = open("seg");
  col.innerHTML = `<h2>${sg.n}</h2><p class="on">${sg.p}</p><p class="on dim">${X.segWip}</p>`;
  btn(col, X.toEnd, () => playEnding(KEYS[(p.pick || 1) - 1]));
  btn(col, X.later, close, "btn");
}

/** Konec podle rozehrané volby (volá se i z app.ts po dohrání úseku). */
export function playEnding(k = KEYS[(P().pick || 1) - 1]) {
  const E = X.end[k], col = open("end");
  col.innerHTML = `<p class="chap on">${X.endT(E.n)}</p>`;
  lines(col, E.p, () => {
    const kn = document.createElement("div"); kn.className = "know"; kn.innerHTML = `<span>${X.knowT}</span><b>${E.know}</b>`; col.appendChild(kn);
    if (k === "c") {
      const p = P(); p.endC = 1; p.pick = 0; SAVE();
      btn(col, X.onward, () => { const c2 = open("end"); c2.innerHTML = `<h2>${X.endlessT}</h2><p class="on">${X.beyond}</p><p class="on dim">${X.endless}</p>`; btn(c2, "Pokračovat", close); });
      return;
    }
    btn(col, X.ret, () => {
      const p = P(); p["end" + k.toUpperCase()] = 1; p.pick = 0; p.seg = 0; SAVE();
      const c2 = open("back");
      lines(c2, E.back, () => btn(c2, X.decide, openDecision));
    });
  });
}
