// Texty Kapitoly 9 – Odpověď (3. úsek závěru, teplý konec). Klíče = id v src/chapters/ch9.ts.
// Deník a zajímavosti z příběhu závěru (src/i18n/ends.ts, úsek 3).
import { ENDS } from "./ends";
const S3 = ENDS.seg[2];
const jour: Record<string, string> = {};
S3.l.forEach((t, i) => (jour["h_l" + String(i + 1).padStart(2, "0")] = t));
S3.f.forEach((t, i) => (jour["h_f" + (i + 1)] = t));

export const CS9 = {
  name: S3.n,
  title: S3.n,
  intro: {
    h: "Odpověď",
    p: [
      S3.p,
      "Z Vesperu vysíláš vlny odpovědi. Světlo, které vlna zasáhne, se rozsvítí a pošle ji dál. Po dost zásazích (kroužek kolem něj se zaplní) odpoví a zůstane v síti. Vzdálenější světla jich potřebují víc.",
      "Kliknutím vyšleš kruhovou vlnu. Tahem od Vesperu vyšleš směrovou, která doletí 2,5× dál. Nejsilnější je vlna v rytmu pulsu, tedy ve chvíli, kdy se zaplní kroužek u Vesperu. Hlasy těch druhých tvoří souhvězdí: rozsviť celé najednou a zazní souzvuk.",
    ],
  },
  stages: ["Ticho", "První odpovědi", "Hlasy", "Souzvuk", "Sbor", "Horizont", "Odpověď"],
  indicator: "Světla v síti",
  ship: { who: "Signál", send: "Vyslat signál", running: "Signál letí", busy: "Signál je na cestě" },
  card: { stage: "Stadium {n} z {of}", where: "Kde", ans: "Světla v síti", chords: "Souhvězdí v souzvuku", hz: "Celý horizont", echo: "Ozvěny", real: "Světlo odtud letí", cut: "Síť odpovědí" },
  phase: [
    { n: "Ticho", where: "Okolí Vesperu", real: "—", t: "Na okraji pozorovatelného vesmíru je ticho. Není prázdné, spíš jako v sále před prvním tónem." },
    { n: "První odpovědi", where: "Stovky milionů ly", real: "—", t: "Světla v síti odpovídají a předávají vlnu dál. Každé, které jednou odpoví, v síti zůstane." },
    { n: "Hlasy", where: "Miliardy ly", real: "—", t: "Mezi světly jsou hlasy těch druhých. Svítí déle a tvoří souhvězdí." },
    { n: "Souzvuk", where: "Napříč sítí", real: "—", t: "Když se rozsvítí celé souhvězdí najednou, hlasy se sladí do jednoho souzvuku." },
    { n: "Sbor", where: "Celá síť", real: "—", t: "Odpovědi se potkávají. Kde se zkříží dvě vlny naráz, světlo zesílí. To je rezonance." },
    { n: "Horizont", where: "~16 miliard ly", real: "—", t: "Kosmologický horizont událostí. Světlo, které odtud dnes vyrazí, na Zemi už nikdy nedoletí." },
    { n: "Odpověď", where: "Všude", real: "—", t: "Celý horizont svítí. Zbývá říct to nahlas." },
  ],
  hint: [
    "Kliknutím vyšleš kruhovou vlnu, tahem od Vesperu směrovou, která doletí dál. V rytmu pulsu je vlna silnější. Celé souhvězdí rozsvícené naráz zvedne výkon.",
    "Miř směrové vlny tam, kde ještě nikdo neodpověděl, a skládej z hlasů celá souhvězdí. Když jich zní víc naráz, vznikne akord a výkon stoupne natrvalo. Vlna v rytmu pulsu nabíjí světla dvakrát rychleji.",
  ],
  tip: { light: "Světlo", amp: "Zesilovač", voice: "Hlas", hz: "Horizont" },
  beat: "V rytmu!",
  res: "Rezonance",
  chord: "Souzvuk! Souhvězdí odpovídá",
  accord: (k: number) => `Akord ${k < 5 ? "ze" : "z"} ${k} souhvězdí! Výkon natrvalo výš`,
  hz: "Celý horizont svítí",
  b: {
    range9: { n: "Silnější vysílač", d: "Vlny Vesperu i světel doletí dál." },
    glow9: { n: "Delší záře", d: "Rozsvícená světla svítí déle, takže celé souhvězdí snáz rozsvítíš naráz." },
    arch9: { n: "Archiv odpovědí", d: "Ukládá, co síť odpověděla. Dává data." },
    cd9: { n: "Rychlejší dobíjení", d: "Vysílač se rychleji dobije a dřív vyšleš další vlnu." },
    amp9: { n: "Zesilovače hlasu", d: "Každé světlo v síti dá víc výkonu a další se rychleji nabíjejí." },
    auto9: { n: "Ozvěna Vesperu", d: "Vesper vysílá sám v rytmu pulsu." },
    relay9: { n: "Relé hlasů", d: "Světla občas vyšlou ještě druhou, opožděnou vlnu." },
    net9: { n: "Síť přijímačů", d: "Přijímače po celé síti. Hodně dat." },
  },
  r: {
    rhy9: { n: "Rytmus pulsu", d: "Přesnější naladění na puls. Na vlnu v rytmu máš 2× víc času." },
    res9: { n: "Rezonanční síť", d: "Rezonance, tedy střet dvou vln na jednom světle, dá 3× víc Ozvěn. Ostatních Ozvěn přibývá 1,3× rychleji." },
    auto9r: { n: "Ozvěna Vesperu", d: "Vesper se naučí vysílat sám. Odemkne automatické vysílání." },
    far9: { n: "Dlouhé ozvěny", d: "Světla předají vlnu o 30 % dál." },
    ans9: { n: "Odpověď", d: "Řekneš to nahlas, všem najednou. Dokončí kapitolu." },
  },
  m: {
    sun9: { n: "Sluneční soustava", p: "Malá modrá planeta", r: "Ozvěn přibývá 1,5× rychleji" },
    kel9: { n: "Ozvěna Kelvaru", p: "Stroje pod ledem", r: "Dat přibývá 2× rychleji" },
    m319: { n: "Hlas z Andromedy", p: "Milkomeda", r: "Výkon stoupne 1,3×" },
    edge9: { n: "Okraj horizontu", p: "~16 miliard ly", r: "Výkon stoupne 1,3×" },
  },
  jour,
};
