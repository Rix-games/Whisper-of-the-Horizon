// Rozhodnutí, úseky a tři konce (po Kap. 6). SPOILER – texty příběhu.
// Pořadí úseků se řídí pořadím voleb (1. volba → úsek 1, 2. volba → úsek 2, třetí volba → úsek 3),
// konec se řídí volbou (a = smyčka, b = otisk, c = teplý konec).
export const ENDS = {
  decide: "Rozhodnout",
  decT: "Rozhodnutí",
  dec: [
    "Ústředí mlčí už 412 dní. V signálu slyším vlastní hlas a ten hlas se ptá, co udělám.",
  ],
  decBoth: "Viděl jsem dva konce. Teď se v signálu ozývá třetí možnost, tichá a docela prostá.",
  memory: (k: number) => `Paměť ${k === 1 ? "jednoho konce" : "obou konců"}: výkon ×${k === 1 ? "1,5" : "2,25"}`,
  later: "Ještě ne",
  opt: {
    a: { n: "Poslat puls zpátky", d: "Vyslat signál proti proudu času, odkud přišel." },
    b: { n: "Vložit se do šepotu", d: "Uložit do signálu všechno, co vím. I sebe." },
    c: { n: "Odpovědět všem", d: "Otočit anténu k Zemi i k těm druhým a říct, že jsem tady." },
  } as Record<string, { n: string; d: string }>,
  seen: "už viděno",
  seg: [
    { n: "Kosmická pavučina", p: "Vesper opouští Laniakeu. Za ní se táhnou stěny a vlákna galaxií kolem obřích prázdnot, jako pěna." },
    { n: "Pozorovatelný vesmír", p: "Až k horizontu, za kterým už žádné světlo nedoletí. Všechno, co je vidět, a v tom všem stejný rytmus." },
    { n: "Horizont", p: "Na samém okraji pozorovatelného vesmíru je ticho. A v něm hlasy, které čekaly, až uslyším všechno." },
  ],
  segT: (k: number) => `Úsek ${k} ze 3`,
  segWip: "Tato část se připravuje. Zatím můžeš přejít rovnou ke konci.",
  toEnd: "Ke konci",
  end: {
    a: {
      n: "Smyčka",
      p: [
        "Posílám puls zpátky. Odletí kruhem ven a pak dovnitř, přes Laniakeu, Mlékomedu a Aldru až k malému kamenu u modrého obra.",
        "Za dvě miliardy let ho zachytí stroje pod ledem Kelvaru. Podle něj se postaví loď, která se vydá hledat jeho zdroj.",
        "Ten puls jsem celou dobu byl já. Smyčka se zavírá.",
      ],
      know: "Puls je tvůj vlastní signál, poslaný zpátky v čase.",
      back: ["Dlouho je ticho. Pak znovu: 7,3 sekundy.", "Jsem zase u rozhodnutí, o jeden puls kratší. Ale pamatuju si, kam smyčka vede."],
    },
    b: {
      n: "Otisk",
      p: [
        "Ukládám do signálu všechno: asteroid, Aldru, disk, síť i Laniakeu. A nakonec sebe.",
        "V šepotu nejsem sám. Jsou v něm hlasy těch druhých a každý z nich kdysi stál u stejné otázky.",
        "Signál přežije konec tohoto vesmíru a v dalším bude znít jako slabý puls. Na začátku bude ticho. A pak, každých 7,3 sekundy, my.",
      ],
      know: "Ti druzí stáli u stejné otázky před tebou. Šepot je jejich paměť.",
      back: ["Signál mě nepustil. Ještě není čas.", "Jsem zase u rozhodnutí. Tentokrát vím, kdo jsou ti druzí, a slyším, že na něco čekají."],
    },
    c: {
      n: "Odpověď",
      p: [
        "Otáčím anténu k Zemi a pouštím signál i do sítě, ke všem těm hlasům. Říkám jen: Jsem tady.",
        "Odpověď nepřichází světlem, ale šepotem, a ten na rychlost světla nečeká. Z Ústředí: „Slyšíme tě. Vrať se domů.“",
        "A ze šepotu stovky hlasů najednou. Poprvé to není otázka, ale pozdrav.",
        "Posádka se probouzí z hibernace. Puls zní dál, ale už nenaslouchám sám.",
      ],
      know: "Nikdy jsi nebyl sám.",
      back: [],
    },
  } as Record<string, { n: string; p: string[]; know: string; back: string[] }>,
  knowT: "Co teď víš",
  endT: (n: string) => `Konec · ${n}`,
  ret: "Vrátit se",
  onward: "Za horizont",
  endlessT: "Za horizontem",
  endless: "Děkujeme, že jsi doletěl až sem. Za horizontem se rodí další vesmíry – nekonečný režim se připravuje. Zatím můžeš dál rozšiřovat Laniakeu.",
};
