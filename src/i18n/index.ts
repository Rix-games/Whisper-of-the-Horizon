// Texty hry. Kapitoly: cs1.ts … cs4.ts. Obecné rozhraní: UI níže.
import { CS1 } from "./cs1";
import { CS2 } from "./cs2";
import { CS3 } from "./cs3";
import { CS4 } from "./cs4";
import { CS5 } from "./cs5";
import { CS6 } from "./cs6";
import { CS7 } from "./cs7";
import { CS8 } from "./cs8";
import { CS9 } from "./cs9";

export const TX: Record<number, typeof CS1 & { layer?: string[] }> = { 1: CS1, 2: CS2 as any, 3: CS3 as any, 4: CS4 as any, 5: CS5 as any, 6: CS6 as any, 7: CS7 as any, 8: CS8 as any, 9: CS9 as any };
export const tx = (ch: number) => TX[ch];
/** Najde text stavby/výzkumu/mise/útržku v libovolné kapitole. */
export function find(kind: "b" | "r" | "m" | "jour" | "sat", id: string): any {
  for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9]) { const v = (TX[k] as any)[kind]?.[id]; if (v) return v; }
  return null;
}

export const UI = {
  game: "Šepot Horizontu",
  res: { ore: "Ruda", plasma: "Plazma", mass: "Hmota", sails: "Zárodky", streams: "Hvězdné proudy", fil: "Vlákna", spec: "Spektra", phot: "Fotony", echo: "Ozvěny", energy: "Energie", data: "Data" } as Record<string, string>,
  tabs: { build: "Stavby", research: "Výzkum", map: "Mapa", detail: "Detail" } as Record<string, string>,
  ladderHole: "Díra",
  ladderCh: ["Asteroid", "Hvězda", "Díra", "Galaxie", "Místní skupina", "Laniakea", "Pavučina", "Úsvit", "Horizont"],   // žebřík = kapitoly
  awakeT: "Sagittarius A* se probudila",
  awake: ["Výtrysky ze středu galaxie zasáhly všechna ramena. Každá kolonie je zachytila ve stejnou chvíli.", "Pak se puls vrátil. Už nepřichází z díry po Aldře, ale přímo ze středu galaxie."],
  ladder: ["Asteroid", "Hvězda", "Soustava", "Okolí", "Galaxie", "Místní skupina", "Laniakea"],
  power: "Výkon",
  perSec: "/s",
  stage: "Stadium",
  goal: "Cíl stadia",
  stageHidden: "Zatím neznámé",
  powerShort: "výkon",
  unitsTip: "Zásoba energie je v joulech (J) a platí se z ní mise. Výkon ve wattech (W) říká, kolik energie přibude za sekundu: 1 W = 1 J za sekundu.",
  noiseVol: "Šum vesmíru",
  kBelow: "K < 0",
  toType: (k: number, n: { big: boolean; v: string }) => `Do Typu ${["", "I", "II", "III", "IV"][k] || k}: ${n.big ? `potřeba ${n.v} větší výkon` : `chybí ${n.v} výkonu`}`,
  typeMax: "Typ IV dosažen",
  needMore: (n: { big: boolean; v: string }) => (n.big ? `Potřebuješ ${n.v} větší výkon` : `Do cíle chybí ${n.v} výkonu`),
  perPiece: "za kus",
  mileHint: (n: number) => `při ${n} ks ×2`,
  stageDone: "Všechna stadia hotová",
  finalHint: (n: string) => `Dokonči výzkum „${n}“`,
  buy: "Koupit", max: "Max", maxed: "Hotovo", level: "úr.",
  newer: "Nejnovější nahoře",
  researchDone: "Hotový výzkum",
  researchNote: "Výzkum platíš daty. Nové směry se objeví s postupem.",
  researchNone: "Teď není co zkoumat. Další směr se objeví s postupem.",
  researchReady: "Připraveno",
  researchIn: (t: string) => `za ~${t}`,
  detailNote: { 1: "Čím hlouběji laser řeže, tím bohatší ruda.", 2: "Řez Aldrou ukazuje, co právě hoří v jádře. S každým stadiem se mění světlo i velikost hvězdy.", 3: "Disk díry z boku. Čím rychleji se díra točí, tím blíž k ní sahá vnitřní prstenec.", 4: "Mléčná dráha z boku. Světla jsou tvoje kolonie. Zelený pás ukazuje, kam zárodky zatím doletí.", 5: "Slapy velké galaxie roztahují trpasličí galaxii do dlouhého proudu hvězd. Tak vypadá každá sklizeň.", 6: "Mapa toků galaxií v Laniakee. Všechny proudy se sbíhají k Velkému atraktoru, a s nimi i tvoje výpravy.", 7: "Celá přehlídka zmenšená do jedné výseče. Barva ukazuje rudý posuv: čím dál, tím teplejší světlo." , 8: "Průhledná část vesmíru a zažehnuté galaxie. Barva mlhy ukazuje hustotu vodíku.", 9: "Světla, která už odpověděla, od Vesperu až k horizontu."} as Record<number, string>,
  missionsDone: "Splněné mise",
  missionsNone: "Teď není kam letět. Nové cíle se objeví s postupem.",
  send: "Vyslat Vesper", running: "Vesper letí", busy: "Vesper je na cestě",
  duration: "Let",
  autoOn: "Zapnuto", autoOff: "Vypnuto",
  autoAsm: (names: string[]) => `Autonomní montáž staví: ${names.join(", ")}`,
  autoDock: "Montážní dok staví drony",
  autoFact: "Továrny vypouštějí kolektory",
  journal: "Palubní deník",
  report: "Hlášení",
  diary: "Deník",
  fact: "Zajímavost",
  settings: "Nastavení",
  sound: "Zvuk", effects: "Efekty", volume: "Hlasitost",
  export: "Uložit do textu", import: "Nahrát z textu", reset: "Začít znovu",
  resetConfirm: "Opravdu? Dalším kliknutím se hra smaže",
  copied: "Uložená hra je ve schránce.",
  loaded: "Hra nahrána.",
  bad: "Text nejde přečíst jako uložená hra.",
  ok: "Pokračovat", cancel: "Zrušit", close: "Zavřít",
  offline: "Během tvé nepřítomnosti",
  offlineNote: "Bez tebe běží všechno jen zčásti a nejdéle deset minut.",
  locked: "Zatím mimo dosah",
  passiveView: "Pohled – hraje se jinde",
  next: "Další kapitola",
  theEnd: "Konec dostupného obsahu",
  theEndBody: "Další část se připravuje.",
  exped: "Výpravy na cestě",
  auto7: { tele7: "Automatické dalekohledy přehlížejí oblohu" },
  auto8: { auto8: "Hvězdotvorné vlny zažehují galaxie", pump8: "Automatické pumpy zrychlují růst bublin" },
  auto9: { auto9: "Ozvěna Vesperu vysílá v rytmu pulsu" },
  auto6: { weave6: "Tkalci sítě posílají výpravy", loop6: "Uzávěry smyček připojují vlákna", save6: "Záchranné výpravy chytají ustupující kupy" },
  win6: "Stihni ustupující kupu",
  fin6: "Reliktní záření: vrstva 1 ze 3",
  finGoal: "Reliktní záření",
  finStep: ["Vrstva 1 ze 3: vyrovnej dipól", "Vrstva 2 ze 3: odečti popředí", "Vrstva 3 ze 3: najdi 7 kruhů", "Signál je složený"],
  endT: "Otázka",
  end6: ["Sedm kruhů v nejstarším světle vesmíru pulzuje v rytmu 7,3 sekundy. Puls je starší než vesmír sám.", "Signál se poskládal a zní tvým hlasem. Je to otázka a odpověď je na tobě."],
  end6Body: "Rozhodnutí a konce se připravují. Laniakea dál svítí a síť můžeš rozšiřovat.",
  mergeT: "Milkomeda",
  merge: ["Andromeda a Mléčná dráha splynuly v jednu velkou eliptickou galaxii. Obě černé díry se k sobě pomalu stáčejí.", "Pak se puls ozval znovu. Silnější a z dálky, ze směru souhvězdí Panny."],
  awakeNext: "Pokračovat",
  ktitle: "Kardaševova škála",
  kbody: "Měří civilizaci podle výkonu, který využívá. K = (log₁₀ P − 6) / 10. Výkon je ve wattech (W), uložená energie v joulech (J): 1 W = 1 J za sekundu.",
  types: {
    1: "Typ I – výkon v měřítku celé planety, 10¹⁶ W. Na Zemi dopadá ze Slunce asi 17× víc.",
    2: "Typ II – výkon celé hvězdy. Slunce vyzařuje 3,8·10²⁶ W.",
    3: "Typ III – výkon celé galaxie, zhruba 5·10³⁶ W pro Mléčnou dráhu.",
    4: "Typ IV – 10⁴⁶ W, tolik svítí zhruba dvě miliardy galaxií jako Mléčná dráha. Kardašev končil Typem III, tenhle přidalo až pozdější rozšíření škály.",
  } as Record<number, string>,
  kmore: "Další typy se ukážou, až se k nim přiblížíš.",
  detail: { 1: "Řez asteroidem", 2: "Život Aldry", 3: "Řez diskem", 4: "Řez galaxií", 5: "Slapový proud", 6: "Tok galaxií", 7: "Přehlídka rudého posuvu", 8: "Reionizace", 9: "Odpověď" } as Record<number, string>,
};
