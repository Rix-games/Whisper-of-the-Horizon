// Texty Kapitoly 7 – Kosmická pavučina (1. úsek závěru). Klíče = id v src/chapters/ch7.ts.
// Deník a zajímavosti se berou z příběhu závěru (src/i18n/ends.ts, úsek 1).
import { ENDS } from "./ends";
const S1 = ENDS.seg[0];
const jour: Record<string, string> = {};
S1.l.forEach((t, i) => (jour["p_l" + String(i + 1).padStart(2, "0")] = t));
S1.a.forEach((t, i) => (jour["p_a" + (i + 1)] = t));
S1.b.forEach((t, i) => (jour["p_b" + (i + 1)] = t));
S1.f.forEach((t, i) => (jour["p_f" + (i + 1)] = t));

export const CS7 = {
  name: S1.n,
  title: S1.n,
  intro: {
    h: "Za Laniakeou",
    p: [
      S1.p,
      "Přehlídka rudého posuvu zjistí u každé galaxie, jak rychle se vzdaluje, a z toho určí její vzdálenost. Za každou změřenou galaxii dostaneš surovinu Spektra.",
      "Podrž tlačítko myši a veď clonu po slabých čárkách, to jsou galaxie se vzdáleností odhadnutou jen z barvy. Pusť a deska se vyčte. Čím víc galaxií na ní patří jedné stěně, tím víc Spekter dostaneš, až trojnásobek. Skoro celá změřená stěna se rozsvítí a zvedne výkon.",
    ],
  },
  stages: ["Okraj Laniakey", "Shapleyho nadkupa", "Prázdnota v Pastýři", "Stěny a vlákna", "Sloanova Velká zeď", "Hlubina", "Hranice přehlídky"],
  indicator: "Rozsvícené stěny",
  ship: { who: "Vesper", send: "Vyslat Vesper", running: "Vesper letí", busy: "Vesper je na cestě" },
  card: { stage: "Stadium {n} z {of}", where: "Kde", gals: "Změřené galaxie", walls: "Rozsvícené stěny", voids: "Zmapované prázdnoty", spec: "Spektra", real: "Světlo odtud letí", cut: "Výseč přehlídky" },
  phase: [
    { n: "Za předělem", where: "~250 milionů ly", real: "250 milionů let", t: "Za gravitačním předělem Laniakey začínají sousední nadkupy. Přehlídka měří u každé galaxie rudý posuv – jak rychle se vzdaluje – a z toho její vzdálenost." },
    { n: "Největší soustředění hmoty", where: "~650 milionů ly", real: "650 milionů let", t: "Shapleyho nadkupa má přes osm tisíc galaxií v desítkách kup. Část pohybu Místní skupiny míří právě k ní." },
    { n: "Obří prázdnota", where: "~700 milionů ly", real: "700 milionů let", t: "Prázdnota v Pastýři má průměr asi 330 milionů světelných let. Místo tisíců galaxií je v ní jen asi šedesát." },
    { n: "Pěna", where: "~1 miliarda ly", real: "miliardu let", t: "Na největších škálách vypadá vesmír jako pěna. Galaxie leží na stěnách a vláknech kolem prázdnot, které zabírají většinu objemu." },
    { n: "Velká zeď", where: "~1 miliarda ly, délka 1,4 miliardy ly", real: "miliardu let", t: "Sloanovu Velkou zeď objevili v roce 2003 v datech přehlídky SDSS. Patří k největším známým strukturám ve vesmíru." },
    { n: "Hlubina", where: "2–3 miliardy ly", real: "2–3 miliardy let", t: "Čím dál přehlídka sahá, tím slabší galaxie vidí. Pěna ale vypadá stejně všude, kam dohlédneme." },
    { n: "Hranice přehlídky", where: "~3 miliardy ly", real: "3 miliardy let", t: "Dál už přehlídky zachytí jen ty nejjasnější galaxie." },
  ],
  hint: [
    "Drž tlačítko, veď clonu po jedné stěně a pusť. Čistý tah dá až 3× víc Spekter. Když clonu podržíš na rozsvícené stěně, prohloubíš ji a bude svítit 1,35× víc. Každý vzácný objekt zvedne výkon o 6 %.",
    "Dalekohledy měří a zběžně prohlubují samy. Hlubší stěny a spojnice pravítka zůstávají na tobě: po dokončené stěně se ukáže kruh, a když na něm stihneš další stěnu, výkon stoupne o 3 %.",
  ],
  tip: {
    wall: "Stěna pěny",
    lit: "Rozsvícená stěna",
    seen: (a: number, b: number) => `Odkryto ${a} z ${b} galaxií`,
    voidT: "Prázdnota",
    mapped: "Zmapovaná prázdnota",
    shap: "Shapleyho nadkupa",
    sloan: "Sloanova Velká zeď",
    boot: "Prázdnota v Pastýři",
    dist: (d: string) => `${d} od nás`,
  },
  chain: (k: number) => `Řetěz ×${k}`,
  pure: "čistá stěna",
  deepened: (k: number) => `Hloubka stěny ${k} z 5`,
  deepening: (k: number) => `Prohlubuješ na ${k} z 5`,
  link: (k: number) => (k > 1 ? `Spojnice ×${k}, výkon +3 %` : "Spojnice, výkon +3 %"),
  rareFound: "Objev",
  rare: [
    { n: "Kvasar", d: "jádro galaxie, které přezáří stovky celých galaxií" },
    { n: "Gravitační čočka", d: "kupa ohýbá světlo galaxie za sebou do oblouku" },
    { n: "Rádiová galaxie", d: "výtrysky dlouhé miliony světelných let" },
    { n: "Lyman-alfa blob", d: "obří oblak zářícího vodíku" },
    { n: "Osamělá galaxie", d: "uprostřed prázdnoty, daleko od všech" },
    { n: "Srážka galaxií", d: "dvě spirály, které se právě prolínají" },
    { n: "Stará relé", d: "chladné stavby podle tvých plánů" },
    { n: "Fosilní skupina", d: "jedna obří eliptická galaxie, která pohltila ostatní" },
  ],
  wallLit: "Stěna se rozsvítila",
  voidMapped: "Prázdnota zmapována",
  b: {
    fiber7: { n: "Spektrograf", d: "Optická vlákna navíc. Měří rychleji a na desku se vejde víc galaxií." },
    deep7: { n: "Hloubka přehlídky", d: "Delší expozice zachytí slabší a vzdálenější galaxie. Výseč dosáhne dál." },
    arch7: { n: "Archiv spekter", d: "Ukládá a zpracovává změřená spektra. Dává data." },
    wide7: { n: "Širší clona", d: "Větší zorné pole. Clona pokryje víc oblohy najednou." },
    stack7: { n: "Mapy hustoty", d: "Z odkrytých galaxií se skládají mapy hustoty. Rozsvícené stěny dávají víc světla." },
    tele7: { n: "Automatický dalekohled", d: "Robotický dalekohled sám přehlíží oblohu svou výsečí tam a zpět." },
    plate7: { n: "Děrované desky", d: "Kovové desky s otvory vyvrtanými podle poloh galaxií. Automatické dalekohledy měří rychleji." },
    radio7: { n: "Rádiová přehlídka", d: "Rádiové antény mapují vodík v galaxiích. Hodně dat." },
    arch7r: { n: "Katalog galaxií", d: "Spojí měření do jednoho katalogu. Každá galaxie dá víc Spekter." },
  },
  r: {
    photz7: { n: "Fotometrické rudé posuvy", d: "Vzdálenost odhadnutá z barev galaxie, bez plného spektra. Odkrývání je 1,5× rychlejší a Spekter přibývá 2× víc." },
    void7r: { n: "Katalog prázdnot", d: "Prázdnota je zmapovaná, když svítí všechny stěny kolem ní. Místo 4 % výkonu teď každá přidá 8 %." },
    tele7r: { n: "Robotické dalekohledy", d: "Dalekohledy, které samy volí, kam se dívat. Odemkne automatické dalekohledy." },
    bao7: { n: "Baryonové oscilace", d: "Zvukové vlny raného vesmíru se otiskly do rozložení galaxií. Stěny bývají 490 milionů světelných let od sebe. Hotová stěna ukáže kruh v téhle vzdálenosti. Stihneš na něm další? Spojnice zvedne výkon o 3 %, nejvýš jich je dvacet." },
    edge7: { n: "Hranice přehlídky", d: "Dotáhne přehlídku tak daleko, jak jen dohlédne. Dokončí kapitolu." },
  },
  m: {
    shap7: { n: "Jádro Shapleyho nadkupy", p: "Shapleyho nadkupa, ~650 mil. ly", r: "Dat přibývá 2× rychleji" },
    boot7: { n: "Osamělá galaxie v Pastýři", p: "Střed prázdnoty v Pastýři", r: "Spekter přibývá 1,5× rychleji" },
    relay7: { n: "Stará relé", p: "Stěna za prázdnotou", r: "Výkon stoupne 1,3×" },
    sloan7: { n: "Sloanova Velká zeď", p: "~1 mld. ly, délka 1,4 mld. ly", r: "Výkon stoupne 1,3×" },
    cold7: { n: "Chladná skvrna", p: "Prázdnota v Eridanu, ~1,8 mld. ly napříč", r: "Dat přibývá 2× rychleji" },
  },
  jour,
};
