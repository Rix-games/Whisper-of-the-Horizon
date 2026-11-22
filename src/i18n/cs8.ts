// Texty Kapitoly 8 – Rozsvícení vesmíru (2. úsek závěru). Klíče = id v src/chapters/ch8.ts.
// Deník a zajímavosti z příběhu závěru (src/i18n/ends.ts, úsek 2).
import { ENDS } from "./ends";
const S2 = ENDS.seg[1];
const jour: Record<string, string> = {};
S2.l.forEach((t, i) => (jour["r_l" + String(i + 1).padStart(2, "0")] = t));
S2.a.forEach((t, i) => (jour["r_a" + (i + 1)] = t));
S2.b.forEach((t, i) => (jour["r_b" + (i + 1)] = t));
S2.f.forEach((t, i) => (jour["r_f" + (i + 1)] = t));

export const CS8 = {
  name: S2.n,
  title: S2.n,
  intro: {
    h: "Úsvit",
    p: [
      S2.p,
      "Díváš se tak daleko, že vidíš vesmír jen pár set milionů let po Velkém třesku. Je zahalený mlhou neutrálního vodíku. První galaxie a kvasary kolem sebe vyfukují bubliny ionizovaného plynu, bubliny splývají a vesmír se stává průhledným.",
      "Klikni na galaxii v mlze – zažehneš ji. Drž na bublině – pumpuješ do ní záření ze zásobníku. Okraj bubliny zažehne další galaxie. Zažehnutý kvasar: táhni od něj a pusť – vystřelí výtrysk napříč mlhou.",
    ],
  },
  stages: ["Temný věk", "První hvězdy", "První galaxie", "Věk kvasarů", "Reionizace", "Průhledný vesmír", "Typ IV"],
  indicator: "Průhledný vesmír",
  ship: { who: "Vesper", send: "Vyslat sondu", running: "Sonda letí", busy: "Sonda je na cestě" },
  card: { stage: "Stadium {n} z {of}", where: "Kdy", z: "Rudý posuv", frac: "Průhledný vesmír", ign: "Zažehnuté galaxie", phot: "Fotony", real: "Světlo odtud letí", cut: "Reionizace" },
  phase: [
    { n: "Temný věk", where: "~100–200 milionů let po Velkém třesku", real: "13,6 miliardy let", t: "Po vzniku reliktního záření vesmír vychladl a potemněl. Neutrální vodík pohlcoval ultrafialové světlo – hvězdy ještě nesvítily." },
    { n: "První hvězdy", where: "~200 milionů let", real: "13,6 miliardy let", t: "Hvězdy první generace byly obří, horké a krátce žijící. Jejich ultrafialové záření začalo trhat elektrony z atomů vodíku." },
    { n: "První galaxie", where: "~300 milionů let", real: "13,5 miliardy let", t: "Webbův dalekohled vidí galaxie méně než 300 milionů let po Velkém třesku. Jsou malé a plné mladých modrých hvězd." },
    { n: "Věk kvasarů", where: "~700 milionů let", real: "13,1 miliardy let", t: "Kvasary jsou jádra galaxií s rostoucí černou dírou. Svítí víc než tisíc galaxií a ionizují plyn na obrovské vzdálenosti." },
    { n: "Reionizace", where: "~500–900 milionů let", real: "13 miliard let", t: "Bubliny ionizovaného plynu rostou a splývají. Mlha se trhá a světlo poprvé volně prochází vesmírem." },
    { n: "Průhledný vesmír", where: "~1 miliarda let", real: "12,8 miliardy let", t: "Reionizace skončila. Plyn mezi galaxiemi je od té doby ionizovaný a průhledný – proto dnes vidíme tak daleko." },
    { n: "Typ IV", where: "celý pozorovatelný vesmír", real: "13,8 miliardy let", t: "Výkon celého pozorovatelného vesmíru – rozšířený Typ IV na Kardaševově škále, řádově 10⁴⁶ W." },
  ],
  hint: [
    "Klikni na galaxii v mlze, drž na bublině a pumpuj. Okraj bubliny zažehne další galaxie – kaskáda. V řídké mlze bubliny rostou rychle, v hustých vláknech pomalu.",
    "Hvězdotvorné vlny zažehují galaxie samy. Ty miř výtrysky kvasarů tak, aby propojily průhledná místa napříč vesmírem – perkolace.",
  ],
  tip: { galaxy: "Galaxie v mlze", lit: "Zažehnutá galaxie", quasar: "Kvasar", sleep: "Kvasar spí", aim: "Táhni a pusť – výtrysk", pump: "Zásobník záření" },
  casc: (k: number) => `Kaskáda ×${k}`,
  jet: "Výtrysk!",
  wake: "Kvasar se probouzí",
  perc: "Perkolace! Světlo prošlo napříč vesmírem",
  b: {
    pop8: { n: "Hvězdy první generace", d: "Obří horké hvězdy z čistého vodíku a hélia. Bubliny rostou rychleji." },
    tank8: { n: "Zásobník záření", d: "Víc záření na pumpování a rychlejší dobíjení." },
    lab8: { n: "Spektrograf Lyman-alfa", d: "Měří čáru vodíku Lyman-alfa u vzdálených galaxií. Dává data." },
    wind8b: { n: "Galaktické větry", d: "Výbuchy supernov vyfukují plyn z galaxií – kaskáda dosáhne dál." },
    lya8: { n: "Lyman-alfa světlo", d: "Překrývající se bubliny září. Průhledný vesmír dává víc světla." },
    auto8: { n: "Hvězdotvorné vlny", d: "Galaxie se zažehují samy, nejdřív v řídké mlze." },
    pump8: { n: "Automatické pumpy", d: "Bubliny rostou rychleji i bez pumpování." },
    qfield8: { n: "Kvasarové pole", d: "Černé díry v jádrech rostou rychleji – kvasary se probouzejí častěji." },
    lyb8: { n: "Lyman-alfa les", d: "Absorpční čáry vodíku ve světle kvasarů. Víc Fotonů." },
    h21: { n: "Teleskop 21 cm", d: "Rádiová čára neutrálního vodíku z temného věku. Hodně dat." },
  },
  r: {
    lyf8: { n: "Lyman-alfa fotony", d: "Fotony z čáry vodíku Lyman-alfa. Fotonů 2× víc." },
    wind8: { n: "Galaktické větry", d: "Supernovy a výtrysky ženou plyn ven z galaxií. Bubliny rostou 1,3× rychleji a kaskáda dosáhne o 20 % dál." },
    auto8r: { n: "Hvězdotvorné vlny", d: "Tvorba hvězd se šíří sama. Odemkne automatické zažehování." },
    cmb8: { n: "Polarizace reliktního záření", d: "Reionizace se otiskla do polarizace reliktního záření. Výkon 1,25×." },
    type4: { n: "Typ IV", d: "Výkon celého pozorovatelného vesmíru. Dokončí úsek." },
  },
  m: {
    gnz8: { n: "GN-z11", p: "Galaxie ~400 mil. let po Velkém třesku", r: "Dat přibývá 2× rychleji" },
    jades8: { n: "JADES-GS-z14-0", p: "Galaxie ~290 mil. let po Velkém třesku", r: "Fotonů přibývá 1,5× rychleji" },
    qso8: { n: "Kvasar J0313–1806", p: "Jeden z nejstarších kvasarů", r: "Výkon 1,3×" },
    h21m: { n: "Signál 21 cm", p: "Vodík z temného věku", r: "Dat přibývá 2× rychleji" },
    hudf8: { n: "Ultrahluboké pole", p: "Nejhlubší snímek oblohy", r: "Výkon 1,3×" },
  },
  jour,
};
