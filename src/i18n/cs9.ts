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
      "Z Vesperu vysíláš vlny odpovědi. Světlo, které vlna zasáhne, se rozsvítí a vyšle vlastní vlnu. Vzdálenější světla potřebují víc zásahů (kroužek kolem nich se plní), pak odpoví a zůstanou v síti. Hlasy těch druhých tvoří souhvězdí.",
      "Klikni – kruhová vlna. Táhni od Vesperu a pusť – směrová vlna, která doletí 2,5× dál. Klik v rytmu pulsu (kroužek u Vesperu se naplní) = silnější vlna. Rozsviť celé souhvězdí najednou – souzvuk.",
    ],
  },
  stages: ["Ticho", "První odpovědi", "Hlasy", "Souzvuk", "Sbor", "Horizont", "Odpověď"],
  indicator: "Odpovězená světla",
  ship: { who: "Vesper", send: "Vyslat signál", running: "Signál letí", busy: "Signál je na cestě" },
  card: { stage: "Stadium {n} z {of}", where: "Kde", ans: "Odpovězená světla", chords: "Ozvaná souhvězdí", hz: "Celý horizont", echo: "Ozvěny", real: "Světlo odtud letí", cut: "Síť odpovědí" },
  phase: [
    { n: "Ticho", where: "Okolí Vesperu", real: "—", t: "Na okraji pozorovatelného vesmíru je ticho. Ne prázdné – spíš jako sál před prvním tónem." },
    { n: "První odpovědi", where: "Stovky milionů ly", real: "—", t: "Světla v síti odpovídají a předávají vlnu dál. Každé, které jednou odpoví, v síti zůstane." },
    { n: "Hlasy", where: "Miliardy ly", real: "—", t: "Mezi světly jsou hlasy těch druhých. Svítí déle a tvoří souhvězdí." },
    { n: "Souzvuk", where: "Napříč sítí", real: "—", t: "Když se rozsvítí celé souhvězdí najednou, hlasy se sladí do jednoho souzvuku." },
    { n: "Sbor", where: "Celá síť", real: "—", t: "Odpovědi se potkávají. Kde se zkříží dvě vlny naráz, světlo zesílí – rezonance." },
    { n: "Horizont", where: "~16 miliard ly", real: "—", t: "Kosmologický horizont událostí: světlo, které odtud vyrazí dnes, k nám už nikdy nedoletí. A přesto odpověď dorazí." },
    { n: "Odpověď", where: "Všude", real: "—", t: "Celý horizont svítí. Zbývá říct to nahlas." },
  ],
  hint: [
    "Klikni – kruhová vlna, táhni od Vesperu – směrová vlna dál. V rytmu pulsu je vlna silnější. Rozsviť celé souhvězdí naráz.",
    "Ozvěna Vesperu vysílá sama v rytmu pulsu. Ty miř směrové vlny tam, kde ještě nikdo neodpověděl – a nakonec rozsviť celý horizont naráz.",
  ],
  tip: { light: "Světlo", amp: "Zesilovač", voice: "Hlas", hz: "Horizont" },
  beat: "V rytmu!",
  res: "Rezonance",
  chord: "Souzvuk! Souhvězdí odpovídá",
  hz: "Celý horizont svítí",
  b: {
    range9: { n: "Silnější vysílač", d: "Vlny Vesperu i světel doletí dál." },
    glow9: { n: "Delší záře", d: "Rozsvícená světla svítí déle – snáz se potkají." },
    arch9: { n: "Archiv odpovědí", d: "Ukládá, co síť odpověděla. Dává data." },
    cd9: { n: "Rychlejší dobíjení", d: "Vlna se dobije rychleji." },
    amp9: { n: "Zesilovače hlasu", d: "Každé odpovězené světlo dává víc." },
    auto9: { n: "Ozvěna Vesperu", d: "Vesper vysílá sám v rytmu pulsu." },
    relay9: { n: "Relé hlasů", d: "Světla občas vyšlou ještě druhou, opožděnou vlnu." },
    net9: { n: "Síť přijímačů", d: "Přijímače po celé síti. Hodně dat." },
  },
  r: {
    rhy9: { n: "Rytmus pulsu", d: "Naladění na puls 7,3 s. Okno pro vlnu v rytmu je 2× širší." },
    res9: { n: "Rezonanční síť", d: "Kde se potkají dvě vlny naráz, rezonance dává 3× víc Ozvěn." },
    auto9r: { n: "Ozvěna Vesperu", d: "Vesper se naučí vysílat sám. Odemkne automatické vysílání." },
    far9: { n: "Dlouhé ozvěny", d: "Světla předají vlnu o 30 % dál." },
    ans9: { n: "Odpověď", d: "Říct to nahlas, všem najednou." },
  },
  m: {
    sun9: { n: "Sluneční soustava", p: "Malá modrá planeta", r: "Ozvěn přibývá 1,5× rychleji" },
    kel9: { n: "Ozvěna Kelvaru", p: "Stroje pod ledem", r: "Dat přibývá 2× rychleji" },
    m319: { n: "Hlas z Andromedy", p: "Milkomeda", r: "Výkon 1,3×" },
    edge9: { n: "Okraj horizontu", p: "~16 miliard ly", r: "Výkon 1,3×" },
  },
  jour,
};
