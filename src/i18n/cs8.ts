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
      "Díváš se tak daleko, že vidíš vesmír jen pár set milionů let po Velkém třesku. Je zahalený mlhou neutrálního vodíku. Kolem prvních galaxií a kvasarů rostou průhledné bubliny. Čím víc vesmíru je průhledného, tím vyšší máš výkon.",
      "Kliknutím zažehneš galaxii v mlze. Podrž tlačítko na bublině a pumpuješ do ní záření ze zásobníku. Okraj bubliny zažehne další galaxie. Z probuzeného kvasaru (zlatý kroužek) táhni a pusť: výtrysk prorazí mlhu na obě strany.",
    ],
  },
  stages: ["Temný věk", "První hvězdy", "První galaxie", "Věk kvasarů", "Reionizace", "Průhledný vesmír", "Typ IV"],
  indicator: "Průhledný vesmír",
  ship: { who: "Sonda", send: "Vyslat sondu", running: "Sonda letí", busy: "Sonda je na cestě" },
  card: { stage: "Stadium {n} z {of}", where: "Kdy", z: "Rudý posuv", frac: "Průhledný vesmír", ign: "Zažehnuté galaxie", phot: "Fotony", real: "Světlo odtud letí", cut: "Reionizace" },
  phase: [
    { n: "Temný věk", where: "~100–200 milionů let po Velkém třesku", real: "13,6 miliardy let", t: "Po vzniku reliktního záření vesmír vychladl a potemněl. Žádné hvězdy ještě nesvítily a všude byl jen neutrální vodík, který pohlcuje ultrafialové světlo." },
    { n: "První hvězdy", where: "~200 milionů let", real: "13,6 miliardy let", t: "Hvězdy první generace byly obří a horké a žily krátce. Jejich ultrafialové záření začalo trhat elektrony z atomů vodíku." },
    { n: "První galaxie", where: "~300 milionů let", real: "13,5 miliardy let", t: "Webbův dalekohled vidí galaxie méně než 300 milionů let po Velkém třesku. Jsou malé a plné mladých modrých hvězd." },
    { n: "Věk kvasarů", where: "~700 milionů let", real: "13,1 miliardy let", t: "Kvasary jsou jádra galaxií s rostoucí černou dírou. Přezáří stovky celých galaxií a ionizují plyn na obrovské vzdálenosti." },
    { n: "Reionizace", where: "~500–900 milionů let", real: "13 miliard let", t: "Bubliny ionizovaného plynu rostou a splývají. Mlha se trhá a světlo poprvé volně prochází vesmírem." },
    { n: "Průhledný vesmír", where: "~1 miliarda let", real: "12,8 miliardy let", t: "Reionizace skončila. Plyn mezi galaxiemi je od té doby ionizovaný a průhledný, proto dnes vidíme tak daleko." },
    { n: "Typ IV", where: "celý pozorovatelný vesmír", real: "13,8 miliardy let", t: "Typ IV na rozšířené Kardaševově škále, řádově 10⁴⁶ W. Energie se tu měří v měřítku celého pozorovatelného vesmíru." },
  ],
  hint: [
    "Klikni na galaxii v mlze, pak podrž tlačítko na její bublině a pumpuj. Okraj bubliny zažehne další galaxie: kaskáda. V řídké mlze rostou bubliny rychle, v hustých vláknech pomalu.",
    "Miř výtrysky kvasarů tak, aby propojily průhledná místa od jednoho okraje k druhému. Tomu se říká perkolace a výkon po ní stoupne 1,5×.",
  ],
  tip: { galaxy: "Galaxie v mlze", lit: "Zažehnutá galaxie", quasar: "Kvasar", sleep: "Kvasar spí", aim: "Táhni a pusť – výtrysk", pump: "Zásobník záření" },
  casc: (k: number) => `Kaskáda ×${k}`,
  jet: "Výtrysk!",
  wake: "Kvasar se probouzí",
  perc: "Perkolace! Světlo prošlo napříč vesmírem, výkon ×1,5",
  chim: (k: number) => (k > 1 ? `Komín v pásmu ×${k}` : "Komín v pásmu"),
  merge: (a: number, b: number) => `Sítě se spojily: ${a} + ${b}`,
  dry: "Zásobník se dobíjí",
  combo: (k: number) => `skok +${k * 10} %`,
  willMerge: (k: number) => (k === 1 ? "Spojí další síť" : k < 5 ? `Spojí ${k} další sítě` : `Spojí ${k} dalších sítí`),
  willLight: (k: number) => (k === 1 ? "Zažehne další galaxii" : `Zažehne ${k} ${k < 5 ? "galaxie" : "galaxií"}`),
  rule: ["Rozžehni první světla v mlze", "Hvězdy žijí krátce: tlak roste 2× rychleji, skoky jsou menší", "Vlákna mlhy jsou hustší, hledej řidší cesty", "Probouzejí se kvasary: táhni od zlatého kroužku a pusť výtrysk", "Rudé oblaky brzdí bubliny, dokud je neprorazí výtrysk", "Propoj průhledná místa od levého okraje k pravému"],
  b: {
    pop8: { n: "Hvězdy první generace", d: "Obří horké hvězdy z čistého vodíku a helia. Bubliny rostou rychleji." },
    tank8: { n: "Zásobník záření", d: "Zásobník pojme víc záření na pumpování a rychleji se dobíjí." },
    lab8: { n: "Spektrograf Lyman-alfa", d: "Měří čáru vodíku Lyman-alfa u vzdálených galaxií. Dává data." },
    wind8b: { n: "Galaktické větry", d: "Výbuchy supernov vyfukují plyn z galaxií. Kaskáda dosáhne dál." },
    lya8: { n: "Lyman-alfa světlo", d: "Vodík září hlavně tam, kde se bubliny překrývají. Průhledný vesmír dává víc světla." },
    auto8: { n: "Hvězdotvorné vlny", d: "Galaxie se zažehují samy, nejdřív v řídké mlze." },
    pump8: { n: "Automatické pumpy", d: "Bubliny rostou rychleji i bez pumpování." },
    qfield8: { n: "Kvasarové pole", d: "Černé díry v jádrech galaxií rostou rychleji a kvasary se probouzejí častěji." },
    lyb8: { n: "Lyman-alfa les", d: "Mračna vodíku nechávají ve světle kvasarů tisíce tmavých čar. Fotonů přibývá rychleji." },
    h21: { n: "Teleskop 21 cm", d: "Rádiová čára neutrálního vodíku z temného věku. Hodně dat." },
  },
  r: {
    lyf8: { n: "Lyman-alfa fotony", d: "Zachytí světlo vodíkové čáry Lyman-alfa. Fotonů přibývá 2× rychleji." },
    wind8: { n: "Galaktické větry", d: "Supernovy a výtrysky ženou plyn ven z galaxií. Bubliny rostou 1,3× rychleji a kaskáda dosáhne o 20 % dál." },
    auto8r: { n: "Hvězdotvorné vlny", d: "Tvorba hvězd se šíří sama. Odemkne automatické zažehování." },
    cmb8: { n: "Polarizace reliktního záření", d: "Reionizace se otiskla do polarizace reliktního záření. Výkon stoupne 1,25×." },
    type4: { n: "Typ IV", d: "Energie v měřítku celého pozorovatelného vesmíru. Dokončí kapitolu." },
  },
  m: {
    gnz8: { n: "GN-z11", p: "Galaxie ~400 mil. let po Velkém třesku", r: "Dat přibývá 2× rychleji" },
    jades8: { n: "JADES-GS-z14-0", p: "Galaxie ~290 mil. let po Velkém třesku", r: "Fotonů přibývá 1,5× rychleji" },
    qso8: { n: "Kvasar J0313–1806", p: "Jeden z nejvzdálenějších známých kvasarů", r: "Výkon stoupne 1,3×" },
    h21m: { n: "Signál 21 cm", p: "Vodík z temného věku", r: "Dat přibývá 2× rychleji" },
    hudf8: { n: "Hubbleovo ultrahluboké pole", p: "Deset tisíc galaxií na kousku oblohy", r: "Výkon stoupne 1,3×" },
  },
  jour,
};
