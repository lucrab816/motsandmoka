const verbTables = {
  fr: {
    people: ["je", "tu", "il / elle", "nous", "vous", "ils / elles"],
    endings: {
      imperfect: ["ais", "ais", "ait", "ions", "iez", "aient"],
      future: ["ai", "as", "a", "ons", "ez", "ont"],
      conditional: ["ais", "ais", "ait", "ions", "iez", "aient"]
    },
    verbs: {
      aller: ["去", "vais vas va allons allez vont", "all", "ir", "allé", "être", "aille ailles aille allions alliez aillent", "Je vais à la gare.", "我去火车站。"],
      avoir: ["有", "ai as a avons avez ont", "av", "aur", "eu", "avoir", "aie aies ait ayons ayez aient", "J’ai deux frères.", "我有两个兄弟。"],
      être: ["是；在", "suis es est sommes êtes sont", "ét", "ser", "été", "avoir", "sois sois soit soyons soyez soient", "Nous sommes à la maison.", "我们在家。"],
      faire: ["做", "fais fais fait faisons faites font", "fais", "fer", "fait", "avoir", "fasse fasses fasse fassions fassiez fassent", "Je fais du café.", "我在煮咖啡。"],
      parler: ["说话", "parle parles parle parlons parlez parlent", "parl", "parler", "parlé", "avoir", "parle parles parle parlions parliez parlent", "Tu parles français ?", "你说法语吗？"],
      finir: ["完成", "finis finis finit finissons finissez finissent", "finiss", "finir", "fini", "avoir", "finisse finisses finisse finissions finissiez finissent", "Je finis le travail à six heures.", "我六点结束工作。"],
      prendre: ["拿；乘坐", "prends prends prend prenons prenez prennent", "pren", "prendr", "pris", "avoir", "prenne prennes prenne prenions preniez prennent", "On prend le train demain.", "我们明天坐火车。"],
      venir: ["来", "viens viens vient venons venez viennent", "ven", "viendr", "venu", "être", "vienne viennes vienne venions veniez viennent", "Ils viennent ce soir.", "他们今晚来。"],
      vouloir: ["想要", "veux veux veut voulons voulez veulent", "voul", "voudr", "voulu", "avoir", "veuille veuilles veuille voulions vouliez veuillent", "Je voudrais un café.", "我想要一杯咖啡。"],
      pouvoir: ["能；可以", "peux peux peut pouvons pouvez peuvent", "pouv", "pourr", "pu", "avoir", "puisse puisses puisse puissions puissiez puissent", "Vous pouvez entrer.", "您可以进来。"],
      devoir: ["必须；欠", "dois dois doit devons devez doivent", "dev", "devr", "dû", "avoir", "doive doives doive devions deviez doivent", "Je dois partir maintenant.", "我现在得走了。"],
      savoir: ["知道；会", "sais sais sait savons savez savent", "sav", "saur", "su", "avoir", "sache saches sache sachions sachiez sachent", "Tu sais nager ?", "你会游泳吗？"],
      dire: ["说；告诉", "dis dis dit disons dites disent", "dis", "dir", "dit", "avoir", "dise dises dise disions disiez disent", "Elle dit la vérité.", "她说的是实话。"],
      voir: ["看见", "vois vois voit voyons voyez voient", "voy", "verr", "vu", "avoir", "voie voies voie voyions voyiez voient", "Je vois la mer.", "我看见大海了。"],
      suivre: ["跟随", "suis suis suit suivons suivez suivent", "suiv", "suivr", "suivi", "avoir", "suive suives suive suivions suiviez suivent", "Je suis le guide.", "我跟着导游走。"]
    }
  },
  it: {
    people: ["io", "tu", "lui / lei", "noi", "voi", "loro"],
    endings: {
      imperfect: ["vo", "vi", "va", "vamo", "vate", "vano"],
      future: ["ò", "ai", "à", "emo", "ete", "anno"],
      conditional: ["ei", "esti", "ebbe", "emmo", "este", "ebbero"]
    },
    verbs: {
      andare: ["去", "vado vai va andiamo andate vanno", "anda", "andr", "andato", "essere", "vada vada vada andiamo andiate vadano", "Andiamo al cinema stasera.", "我们今晚去看电影。"],
      avere: ["有", "ho hai ha abbiamo avete hanno", "ave", "avr", "avuto", "avere", "abbia abbia abbia abbiamo abbiate abbiano", "Ho una domanda.", "我有个问题。"],
      essere: ["是；在", "sono sei è siamo siete sono", "ero eri era eravamo eravate erano", "sar", "stato", "essere", "sia sia sia siamo siate siano", "Siamo a casa.", "我们在家。"],
      fare: ["做", "faccio fai fa facciamo fate fanno", "face", "far", "fatto", "avere", "faccia faccia faccia facciamo facciate facciano", "Faccio il caffè.", "我在煮咖啡。"],
      parlare: ["说话", "parlo parli parla parliamo parlate parlano", "parla", "parler", "parlato", "avere", "parli parli parli parliamo parliate parlino", "Parli italiano?", "你说意大利语吗？"],
      finire: ["完成", "finisco finisci finisce finiamo finite finiscono", "fini", "finir", "finito", "avere", "finisca finisca finisca finiamo finiate finiscano", "Finisco il lavoro alle sei.", "我六点结束工作。"],
      prendere: ["拿；乘坐", "prendo prendi prende prendiamo prendete prendono", "prende", "prender", "preso", "avere", "prenda prenda prenda prendiamo prendiate prendano", "Prendiamo il treno domani.", "我们明天坐火车。"],
      venire: ["来", "vengo vieni viene veniamo venite vengono", "veni", "verr", "venuto", "essere", "venga venga venga veniamo veniate vengano", "Vieni con noi?", "你和我们一起去吗？"],
      volere: ["想要", "voglio vuoi vuole vogliamo volete vogliono", "vole", "vorr", "voluto", "avere", "voglia voglia voglia vogliamo vogliate vogliano", "Vorrei un caffè.", "我想要一杯咖啡。"],
      potere: ["能；可以", "posso puoi può possiamo potete possono", "pote", "potr", "potuto", "avere", "possa possa possa possiamo possiate possano", "Posso entrare?", "我可以进来吗？"],
      dovere: ["必须；欠", "devo devi deve dobbiamo dovete devono", "dove", "dovr", "dovuto", "avere", "debba debba debba dobbiamo dobbiate debbano", "Devo partire subito.", "我得马上出发。"],
      sapere: ["知道；会", "so sai sa sappiamo sapete sanno", "sape", "sapr", "saputo", "avere", "sappia sappia sappia sappiamo sappiate sappiano", "Sai nuotare?", "你会游泳吗？"],
      dire: ["说；告诉", "dico dici dice diciamo dite dicono", "dice", "dir", "detto", "avere", "dica dica dica diciamo diciate dicano", "Dice sempre la verità.", "他总是说实话。"],
      vedere: ["看见", "vedo vedi vede vediamo vedete vedono", "vede", "vedr", "visto", "avere", "veda veda veda vediamo vediate vedano", "Vedo il mare.", "我看见大海了。"],
      stare: ["待着；处于某种状态", "sto stai sta stiamo state stanno", "sta", "star", "stato", "essere", "stia stia stia stiamo stiate stiano", "Come stai?", "你好吗？"]
    }
  }
};

const verbTenseLabels = {
  fr: ["现在时 · Présent", "复合过去时 · Passé composé", "未完成过去时 · Imparfait", "简单将来时 · Futur simple", "条件式现在时 · Conditionnel présent", "虚拟式现在时 · Subjonctif présent"],
  it: ["现在时 · Presente", "近过去时 · Passato prossimo", "未完成过去时 · Imperfetto", "简单将来时 · Futuro semplice", "条件式现在时 · Condizionale presente", "虚拟式现在时 · Congiuntivo presente"]
};

function normalizeVerb(value) {
  return value.normalize("NFC").toLowerCase().replace(/’/g, "'").trim().replace(/\s+/g, " ");
}

function verbWithPerson(person, form, language) {
  if (language === "fr" && person === "je" && /^[aeéèêëiouh]/i.test(form)) return "j’" + form;
  return person + " " + form;
}

function conjugateVerb(language, lemma) {
  const { verbs, people, endings } = verbTables[language];
  const [meaning, present, imperfect, future, participle, auxiliary, subjunctive, example, exampleZh] = verbs[lemma];
  const agreement = auxiliary === (language === "fr" ? "être" : "essere");
  const compound = verbs[auxiliary][1].split(" ").map((form, index) => {
    if (!agreement) return [form + " " + participle];
    const variants = language === "fr"
      ? (index < 3 ? [participle, participle + "e"] : [participle + "s", participle + "es"])
      : (index < 3 ? [participle, participle.slice(0, -1) + "a"] : [participle.slice(0, -1) + "i", participle.slice(0, -1) + "e"]);
    // Vous can address one person or several people.
    if (language === "fr" && index === 4) variants.unshift(participle, participle + "e");
    return variants.map(part => form + " " + part);
  });
  const forms = [
    present.split(" "),
    compound,
    imperfect.includes(" ") ? imperfect.split(" ") : endings.imperfect.map(ending => imperfect + ending),
    endings.future.map(ending => future + ending),
    endings.conditional.map(ending => future + ending),
    subjunctive.split(" ")
  ];
  const tenses = forms.map((rows, index) => ({
    label: verbTenseLabels[language][index],
    rows: rows.map((row, personIndex) => ({
      person: people[personIndex],
      forms: Array.isArray(row) ? row : [row]
    }))
  }));
  return { lemma, meaning, example, exampleZh, tenses };
}

function findVerbs(language, query) {
  const normalized = normalizeVerb(query);
  if (!normalized) return [];
  const matches = [];
  for (const lemma of Object.keys(verbTables[language].verbs)) {
    const verb = conjugateVerb(language, lemma);
    const exact = normalized === lemma;
    const tenses = verb.tenses.map(tense => ({
      ...tense,
      rows: tense.rows.map(row => ({
        ...row,
        matches: exact ? [] : row.forms.filter(form => normalizeVerb(form) === normalized ||
          row.person.split(" / ").some(person => normalizeVerb(verbWithPerson(person, form, language)) === normalized))
      }))
    }));
    if (exact || tenses.some(tense => tense.rows.some(row => row.matches.length))) matches.push({ ...verb, tenses, exact });
  }
  return matches.sort((a, b) => Number(b.exact) - Number(a.exact));
}
