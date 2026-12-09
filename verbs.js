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

function formsFromStems(stems, endings) {
  return endings.map((ending, index) => (Array.isArray(stems) ? stems[index] : stems) + ending);
}

function reflexiveRomanceVerb(language, [meaning, present, imperfect, future, participle, , subjunctive, example, exampleZh]) {
  const auxiliary = language === "fr" ? "être" : "essere";
  return [meaning, present, imperfect, future, participle, auxiliary, subjunctive, example, exampleZh, { reflexive: true }];
}

function frenchEr(lemma, meaning, example, exampleZh, { auxiliary = "avoir", note } = {}) {
  const stem = lemma.slice(0, -2);
  const present = formsFromStems(stem, ["e", "es", "e", "ons", "ez", "ent"]);
  const subjunctive = formsFromStems(stem, ["e", "es", "e", "ions", "iez", "ent"]);
  return [meaning, present.join(" "), stem, lemma, stem + "é", auxiliary, subjunctive.join(" "), example, exampleZh, { note }];
}

Object.assign(verbTables.fr.verbs, {
  aimer: frenchEr("aimer", "喜欢；爱", "J’aime cette chanson.", "我喜欢这首歌。"),
  donner: frenchEr("donner", "给", "Je te donne mon numéro.", "我把我的号码给你。"),
  demander: frenchEr("demander", "询问；请求", "Elle demande le prix.", "她在问价格。"),
  trouver: frenchEr("trouver", "找到；觉得", "Je trouve la solution.", "我找到了办法。"),
  penser: frenchEr("penser", "想；认为", "Je pense à mes vacances.", "我在想我的假期。"),
  passer: frenchEr("passer", "经过；度过", "Nous passons la journée ensemble.", "我们一起度过这一天。", { note: "表中使用 avoir，对应「度过」等用法。表示经过某处时常用 être，如 je suis passé par la gare。" }),
  rester: frenchEr("rester", "留下；待", "Tu restes à la maison ?", "你留在家里吗？", { auxiliary: "être" }),
  arriver: frenchEr("arriver", "到达；发生", "Le train arrive à midi.", "火车中午到。", { auxiliary: "être" }),
  entrer: frenchEr("entrer", "进入", "Elle entre dans la salle.", "她走进房间。", { auxiliary: "être" }),
  rentrer: frenchEr("rentrer", "返回；回家", "Je rentre tard ce soir.", "我今晚很晚回家。", { auxiliary: "être", note: "表示回家用 être。及物用法常用 avoir，如 j’ai rentré le vélo。" }),
  tomber: frenchEr("tomber", "掉落；摔倒", "Les feuilles tombent.", "树叶落下了。", { auxiliary: "être" }),
  monter: frenchEr("monter", "上去；抬高", "Nous montons au troisième étage.", "我们上三楼。", { auxiliary: "être", note: "表中对应不及物用法。带直接宾语时常用 avoir，如 j’ai monté les valises。" }),
  retourner: frenchEr("retourner", "回去；翻转", "Nous retournons à Lyon.", "我们回里昂。", { auxiliary: "être", note: "表中对应「回去」。表示翻转某物时用 avoir，如 j’ai retourné la carte。" }),
  travailler: frenchEr("travailler", "工作", "Elle travaille le samedi.", "她星期六上班。"),
  jouer: frenchEr("jouer", "玩；演奏", "Ils jouent aux cartes.", "他们在打牌。"),
  écouter: frenchEr("écouter", "听", "J’écoute la radio.", "我在听广播。"),
  regarder: frenchEr("regarder", "看；观看", "On regarde un film ?", "我们看部电影吧？"),
  habiter: frenchEr("habiter", "居住", "Tu habites près du métro ?", "你住在地铁附近吗？"),
  chercher: frenchEr("chercher", "寻找", "Je cherche mes clés.", "我在找钥匙。"),
  porter: frenchEr("porter", "穿戴；携带", "Il porte un manteau bleu.", "他穿着一件蓝色外套。"),
  laisser: frenchEr("laisser", "留下；让", "Laisse la fenêtre ouverte.", "让窗户开着。"),
  utiliser: frenchEr("utiliser", "使用", "J’utilise cette application.", "我在用这个应用。"),
  expliquer: frenchEr("expliquer", "解释", "Je t’explique la règle.", "我给你解释这条规则。"),
  préparer: frenchEr("préparer", "准备", "Nous préparons le dîner.", "我们在准备晚饭。"),
  oublier: frenchEr("oublier", "忘记", "N’oublie pas ton parapluie.", "别忘了带伞。"),
  payer: ["付钱", "paie paies paie payons payez paient", "pay", "paier", "payé", "avoir", "paie paies paie payions payiez paient", "Je paie par carte.", "我刷卡付款。", { note: "部分形式也可保留 y，如 je paye、je payerai。" }],
  acheter: ["买", "achète achètes achète achetons achetez achètent", "achet", "achèter", "acheté", "avoir", "achète achètes achète achetions achetiez achètent", "J’achète du pain.", "我买面包。"],
  appeler: ["打电话；叫", "appelle appelles appelle appelons appelez appellent", "appel", "appeller", "appelé", "avoir", "appelle appelles appelle appelions appeliez appellent", "Je t’appelle demain.", "我明天给你打电话。"],
  envoyer: ["发送", "envoie envoies envoie envoyons envoyez envoient", "envoy", "enverr", "envoyé", "avoir", "envoie envoies envoie envoyions envoyiez envoient", "Elle envoie un message.", "她发了一条消息。"],
  manger: ["吃", "mange manges mange mangeons mangez mangent", "mangeais mangeais mangeait mangions mangiez mangeaient", "manger", "mangé", "avoir", "mange manges mange mangions mangiez mangent", "Nous mangeons à midi.", "我们中午吃饭。"],
  commencer: ["开始", "commence commences commence commençons commencez commencent", "commençais commençais commençait commencions commenciez commençaient", "commencer", "commencé", "avoir", "commence commences commence commencions commenciez commencent", "Le cours commence à neuf heures.", "课程九点开始。"],
  choisir: ["选择", "choisis choisis choisit choisissons choisissez choisissent", "choisiss", "choisir", "choisi", "avoir", "choisisse choisisses choisisse choisissions choisissiez choisissent", "Je choisis le menu du jour.", "我选今日套餐。"],
  réussir: ["成功；通过", "réussis réussis réussit réussissons réussissez réussissent", "réussiss", "réussir", "réussi", "avoir", "réussisse réussisses réussisse réussissions réussissiez réussissent", "Elle a réussi son examen.", "她通过了考试。"],
  partir: ["离开；出发", "pars pars part partons partez partent", "part", "partir", "parti", "être", "parte partes parte partions partiez partent", "Je pars demain matin.", "我明早出发。"],
  sortir: ["出去；拿出", "sors sors sort sortons sortez sortent", "sort", "sortir", "sorti", "être", "sorte sortes sorte sortions sortiez sortent", "Tu sors ce soir ?", "你今晚出门吗？", { note: "表示出门用 être。带直接宾语时常用 avoir，如 j’ai sorti les poubelles。" }],
  dormir: ["睡觉", "dors dors dort dormons dormez dorment", "dorm", "dormir", "dormi", "avoir", "dorme dormes dorme dormions dormiez dorment", "Le bébé dort.", "宝宝睡着了。"],
  ouvrir: ["打开", "ouvre ouvres ouvre ouvrons ouvrez ouvrent", "ouvr", "ouvrir", "ouvert", "avoir", "ouvre ouvres ouvre ouvrions ouvriez ouvrent", "J’ouvre la porte.", "我把门打开。"],
  offrir: ["赠送；提供", "offre offres offre offrons offrez offrent", "offr", "offrir", "offert", "avoir", "offre offres offre offrions offriez offrent", "Elle offre un livre à sa sœur.", "她送了姐姐一本书。"],
  lire: ["阅读", "lis lis lit lisons lisez lisent", "lis", "lir", "lu", "avoir", "lise lises lise lisions lisiez lisent", "Je lis avant de dormir.", "我睡前看书。"],
  écrire: ["写", "écris écris écrit écrivons écrivez écrivent", "écriv", "écrir", "écrit", "avoir", "écrive écrives écrive écrivions écriviez écrivent", "Il écrit un courriel.", "他在写一封邮件。"],
  boire: ["喝", "bois bois boit buvons buvez boivent", "buv", "boir", "bu", "avoir", "boive boives boive buvions buviez boivent", "Je bois un verre d’eau.", "我喝一杯水。"],
  mettre: ["放；穿上", "mets mets met mettons mettez mettent", "mett", "mettr", "mis", "avoir", "mette mettes mette mettions mettiez mettent", "Mets les clés sur la table.", "把钥匙放在桌上。"],
  comprendre: ["理解", "comprends comprends comprend comprenons comprenez comprennent", "compren", "comprendr", "compris", "avoir", "comprenne comprennes comprenne comprenions compreniez comprennent", "Je comprends la question.", "我明白这个问题。"],
  apprendre: ["学习；得知", "apprends apprends apprend apprenons apprenez apprennent", "appren", "apprendr", "appris", "avoir", "apprenne apprennes apprenne apprenions appreniez apprennent", "J’apprends le français.", "我在学法语。"],
  connaître: ["认识；了解", "connais connais connaît connaissons connaissez connaissent", "connaiss", "connaîtr", "connu", "avoir", "connaisse connaisses connaisse connaissions connaissiez connaissent", "Vous connaissez ce quartier ?", "您熟悉这一带吗？"],
  attendre: ["等待", "attends attends attend attendons attendez attendent", "attend", "attendr", "attendu", "avoir", "attende attendes attende attendions attendiez attendent", "On attend le bus.", "我们在等公交车。"],
  répondre: ["回答；回复", "réponds réponds répond répondons répondez répondent", "répond", "répondr", "répondu", "avoir", "réponde répondes réponde répondions répondiez répondent", "Il répond à mon message.", "他回复了我的消息。"],
  entendre: ["听见", "entends entends entend entendons entendez entendent", "entend", "entendr", "entendu", "avoir", "entende entendes entende entendions entendiez entendent", "J’entends la pluie.", "我听见雨声。"],
  vendre: ["出售", "vends vends vend vendons vendez vendent", "vend", "vendr", "vendu", "avoir", "vende vendes vende vendions vendiez vendent", "Elle vend son vélo.", "她要卖掉自己的自行车。"],
  perdre: ["丢失；输", "perds perds perd perdons perdez perdent", "perd", "perdr", "perdu", "avoir", "perde perdes perde perdions perdiez perdent", "Il a perdu ses clés.", "他弄丢了钥匙。"],
  descendre: ["下去；把……搬下来", "descends descends descend descendons descendez descendent", "descend", "descendr", "descendu", "être", "descende descendes descende descendions descendiez descendent", "Nous descendons du train.", "我们下火车。", { note: "表中对应不及物用法。带直接宾语时常用 avoir，如 j’ai descendu les valises。" }],
  recevoir: ["收到；接待", "reçois reçois reçoit recevons recevez reçoivent", "recev", "recevr", "reçu", "avoir", "reçoive reçoives reçoive recevions receviez reçoivent", "J’ai reçu ta lettre.", "我收到了你的信。"],
  tenir: ["握住；保持", "tiens tiens tient tenons tenez tiennent", "ten", "tiendr", "tenu", "avoir", "tienne tiennes tienne tenions teniez tiennent", "Je tiens la porte.", "我扶着门。"],
  vivre: ["生活；活着", "vis vis vit vivons vivez vivent", "viv", "vivr", "vécu", "avoir", "vive vives vive vivions viviez vivent", "Ils vivent à Marseille.", "他们住在马赛。"],
  croire: ["相信；认为", "crois crois croit croyons croyez croient", "croy", "croir", "cru", "avoir", "croie croies croie croyions croyiez croient", "Je crois qu’il a raison.", "我认为他说得对。"],
  sentir: ["感觉；闻到", "sens sens sent sentons sentez sentent", "sent", "sentir", "senti", "avoir", "sente sentes sente sentions sentiez sentent", "Tu sens le café ?", "你闻到咖啡味了吗？"],
  rire: ["笑", "ris ris rit rions riez rient", "ri", "rir", "ri", "avoir", "rie ries rie riions riiez rient", "Nous rions beaucoup ensemble.", "我们在一起经常笑。"],
  courir: ["跑", "cours cours court courons courez courent", "cour", "courr", "couru", "avoir", "coure coures coure courions couriez courent", "Il court tous les matins.", "他每天早上跑步。"],
  falloir: ["需要；必须", "- - faut - - -", "fall", "faudr", "fallu", "avoir", "- - faille - - -", "Il faut partir.", "该出发了。", { impersonal: true }],
  pleuvoir: ["下雨", "- - pleut - - -", "pleuv", "pleuvr", "plu", "avoir", "- - pleuve - - -", "Il pleut depuis ce matin.", "从今天早上起就一直下雨。", { impersonal: true }]
});

Object.assign(verbTables.fr.verbs, {
  "se lever": reflexiveRomanceVerb("fr", ["起床；站起来", "lève lèves lève levons levez lèvent", "lev", "lèver", "levé", null, "lève lèves lève levions leviez lèvent", "Je me lève à sept heures.", "我七点起床。"]),
  "s'appeler": reflexiveRomanceVerb("fr", ["名叫；互相打电话", "appelle appelles appelle appelons appelez appellent", "appel", "appeller", "appelé", null, "appelle appelles appelle appelions appeliez appellent", "Comment tu t’appelles ?", "你叫什么名字？"]),
  "se laver": reflexiveRomanceVerb("fr", frenchEr("laver", "清洗自己", "Elle se lave avant de sortir.", "她出门前洗漱。")),
  "se reposer": reflexiveRomanceVerb("fr", frenchEr("reposer", "休息", "On se repose après le déjeuner.", "我们午饭后休息。")),
  "se souvenir": reflexiveRomanceVerb("fr", ["记得；想起", "souviens souviens souvient souvenons souvenez souviennent", "souven", "souviendr", "souvenu", null, "souvienne souviennes souvienne souvenions souveniez souviennent", "Je me souviens de cette journée.", "我记得那一天。"])
});

function italianRegular(lemma, meaning, example, exampleZh, { auxiliary = "avere", isc = false, futureStem, note } = {}) {
  const group = lemma.slice(-3);
  const stem = lemma.slice(0, -3);
  const are = group === "are";
  const ire = group === "ire";
  const endings = {
    present: ["o", "i", are ? "a" : "e", "iamo", ire ? "ite" : are ? "ate" : "ete", are ? "ano" : "ono"],
    subjunctive: [are ? "i" : "a", are ? "i" : "a", are ? "i" : "a", "iamo", "iate", are ? "ino" : "ano"]
  };
  const conjugate = suffixes => suffixes.map((suffix, index) => {
    if (isc && [0, 1, 2, 5].includes(index)) return stem + "isc" + suffix;
    if (/[cg]$/.test(stem) && are && suffix.startsWith("i")) return stem + "h" + suffix;
    return stem.endsWith("i") && suffix.startsWith("i") ? stem + suffix.slice(1) : stem + suffix;
  }).join(" ");
  const future = futureStem ?? (are ? stem + (/[cg]$/.test(stem) ? "her" : "er") : lemma.slice(0, -1));
  return [meaning, conjugate(endings.present), stem + group[0], future, stem + group[0] + "to", auxiliary, conjugate(endings.subjunctive), example, exampleZh, { note }];
}

Object.assign(verbTables.it.verbs, {
  mangiare: italianRegular("mangiare", "吃", "Mangio a casa oggi.", "我今天在家吃饭。", { futureStem: "manger" }),
  lavorare: italianRegular("lavorare", "工作", "Lavoro da casa.", "我在家办公。"),
  abitare: italianRegular("abitare", "居住", "Abito vicino alla stazione.", "我住在火车站附近。"),
  studiare: italianRegular("studiare", "学习", "Studio italiano ogni sera.", "我每天晚上学意大利语。"),
  ascoltare: italianRegular("ascoltare", "听", "Ascolto la radio.", "我在听广播。"),
  guardare: italianRegular("guardare", "看；注视", "Guardiamo un film?", "我们看部电影吧？"),
  aspettare: italianRegular("aspettare", "等待", "Aspetto l’autobus.", "我在等公交车。"),
  comprare: italianRegular("comprare", "买", "Compro il pane.", "我买面包。"),
  pagare: italianRegular("pagare", "付钱", "Paghiamo con la carta.", "我们刷卡付款。"),
  cercare: italianRegular("cercare", "寻找", "Cerco le chiavi.", "我在找钥匙。"),
  trovare: italianRegular("trovare", "找到；觉得", "Non trovo il telefono.", "我找不到手机。"),
  pensare: italianRegular("pensare", "想；认为", "Penso alla prossima vacanza.", "我在想下一次假期。"),
  chiamare: italianRegular("chiamare", "打电话；叫", "Ti chiamo domani.", "我明天给你打电话。"),
  aiutare: italianRegular("aiutare", "帮助", "Ti aiuto con le valigie.", "我帮你拿行李。"),
  lasciare: italianRegular("lasciare", "离开；留下", "Lascio le chiavi qui.", "我把钥匙留在这里。", { futureStem: "lascer" }),
  portare: italianRegular("portare", "携带；送去", "Porto un ombrello.", "我带一把伞。"),
  arrivare: italianRegular("arrivare", "到达", "Il treno arriva a mezzogiorno.", "火车中午到。", { auxiliary: "essere" }),
  entrare: italianRegular("entrare", "进入", "Entriamo dal cortile.", "我们从院子进去。", { auxiliary: "essere" }),
  tornare: italianRegular("tornare", "回来；返回", "Torniamo a casa.", "我们回家。", { auxiliary: "essere" }),
  passare: italianRegular("passare", "经过；度过", "Passo la serata a casa.", "我今晚在家过。", { note: "表中对应「度过」。表示顺路经过时常用 essere，如 sono passato da casa tua。" }),
  restare: italianRegular("restare", "留下；待", "Restiamo qui fino a domani.", "我们在这里待到明天。", { auxiliary: "essere" }),
  iniziare: italianRegular("iniziare", "开始", "Inizio il lavoro alle nove.", "我九点开始工作。", { note: "表中对应及物用法。主语是开始的活动时，也可用 essere，如 la lezione è iniziata。" }),
  cominciare: italianRegular("cominciare", "开始", "Comincio un nuovo corso.", "我开始上一门新课。", { futureStem: "comincer", note: "表中对应及物用法。不及物例子：la riunione è cominciata。" }),
  cambiare: italianRegular("cambiare", "更换；改变", "Cambio treno a Milano.", "我在米兰换火车。", { note: "表中对应及物用法。表示自身发生变化时，可以用 essere，如 il tempo è cambiato。" }),
  dimenticare: italianRegular("dimenticare", "忘记", "Ho dimenticato il biglietto.", "我忘带票了。"),
  ricordare: italianRegular("ricordare", "记得；提醒", "Ricordo il suo nome.", "我记得他的名字。"),
  spiegare: italianRegular("spiegare", "解释", "Spiego la regola con un esempio.", "我用一个例子来解释这条规则。"),
  usare: italianRegular("usare", "使用", "Uso il computer per lavoro.", "我用电脑工作。"),
  vendere: italianRegular("vendere", "卖", "Vendo la mia bicicletta.", "我要卖掉我的自行车。"),
  credere: italianRegular("credere", "相信；认为", "Credo che sia vero.", "我觉得这是真的。"),
  ricevere: italianRegular("ricevere", "收到；接待", "Ho ricevuto il tuo messaggio.", "我收到了你的消息。"),
  dormire: italianRegular("dormire", "睡觉", "Il bambino dorme.", "孩子在睡觉。"),
  partire: italianRegular("partire", "出发；离开", "Partiamo domani mattina.", "我们明天早上出发。", { auxiliary: "essere" }),
  seguire: italianRegular("seguire", "跟随；关注", "Seguiamo la guida.", "我们跟着导游走。"),
  sentire: italianRegular("sentire", "听见；感觉", "Sento la pioggia.", "我听见了雨声。"),
  capire: italianRegular("capire", "理解", "Non capisco questa parola.", "我不懂这个词。", { isc: true }),
  preferire: italianRegular("preferire", "更喜欢", "Preferisco il tè.", "我更喜欢茶。", { isc: true }),
  pulire: italianRegular("pulire", "清洁", "Pulisco la cucina.", "我在打扫厨房。", { isc: true }),
  dare: ["给", "do dai dà diamo date danno", "da", "dar", "dato", "avere", "dia dia dia diamo diate diano", "Ti do il mio numero.", "我把我的号码给你。"],
  bere: ["喝", "bevo bevi beve beviamo bevete bevono", "beve", "berr", "bevuto", "avere", "beva beva beva beviamo beviate bevano", "Bevo un bicchiere d’acqua.", "我喝一杯水。"],
  uscire: ["出去；出门", "esco esci esce usciamo uscite escono", "usci", "uscir", "uscito", "essere", "esca esca esca usciamo usciate escano", "Esci stasera?", "你今晚出门吗？"],
  rimanere: ["留下；剩余", "rimango rimani rimane rimaniamo rimanete rimangono", "rimane", "rimarr", "rimasto", "essere", "rimanga rimanga rimanga rimaniamo rimaniate rimangano", "Rimango a casa oggi.", "我今天待在家里。"],
  tenere: ["拿着；保留", "tengo tieni tiene teniamo tenete tengono", "tene", "terr", "tenuto", "avere", "tenga tenga tenga teniamo teniate tengano", "Tengo la porta aperta.", "我扶着门让它开着。"],
  vivere: ["生活；居住", "vivo vivi vive viviamo vivete vivono", "vive", "vivr", "vissuto", "avere", "viva viva viva viviamo viviate vivano", "Vivo a Roma da tre anni.", "我在罗马住了三年。"],
  leggere: ["阅读", "leggo leggi legge leggiamo leggete leggono", "legge", "legger", "letto", "avere", "legga legga legga leggiamo leggiate leggano", "Leggo prima di dormire.", "我睡前看书。"],
  scrivere: ["写", "scrivo scrivi scrive scriviamo scrivete scrivono", "scrive", "scriver", "scritto", "avere", "scriva scriva scriva scriviamo scriviate scrivano", "Ti scrivo domani.", "我明天写信给你。"],
  mettere: ["放；穿上", "metto metti mette mettiamo mettete mettono", "mette", "metter", "messo", "avere", "metta metta metta mettiamo mettiate mettano", "Metto il libro sul tavolo.", "我把书放在桌上。"],
  aprire: ["打开", "apro apri apre apriamo aprite aprono", "apri", "aprir", "aperto", "avere", "apra apra apra apriamo apriate aprano", "Apro la finestra.", "我打开窗户。"],
  chiudere: ["关闭", "chiudo chiudi chiude chiudiamo chiudete chiudono", "chiude", "chiuder", "chiuso", "avere", "chiuda chiuda chiuda chiudiamo chiudiate chiudano", "Chiudo la porta.", "我关门。"],
  rispondere: ["回答；回复", "rispondo rispondi risponde rispondiamo rispondete rispondono", "risponde", "risponder", "risposto", "avere", "risponda risponda risponda rispondiamo rispondiate rispondano", "Rispondo alla tua email.", "我回复你的邮件。"],
  chiedere: ["询问；请求", "chiedo chiedi chiede chiediamo chiedete chiedono", "chiede", "chieder", "chiesto", "avere", "chieda chieda chieda chiediamo chiediate chiedano", "Chiedo un’informazione.", "我问个事。"],
  scegliere: ["选择", "scelgo scegli sceglie scegliamo scegliete scelgono", "sceglie", "sceglier", "scelto", "avere", "scelga scelga scelga scegliamo scegliate scelgano", "Scelgo il menu del giorno.", "我选今日套餐。"],
  perdere: ["丢失；错过；输", "perdo perdi perde perdiamo perdete perdono", "perde", "perder", "perso", "avere", "perda perda perda perdiamo perdiate perdano", "Ho perso il treno.", "我错过了火车。"],
  piacere: ["使喜欢；合意", "piaccio piaci piace piacciamo piacete piacciono", "piace", "piacer", "piaciuto", "essere", "piaccia piaccia piaccia piacciamo piacciate piacciano", "Mi piace questa canzone.", "我喜欢这首歌。"],
  conoscere: ["认识；了解", "conosco conosci conosce conosciamo conoscete conoscono", "conosce", "conoscer", "conosciuto", "avere", "conosca conosca conosca conosciamo conosciate conoscano", "Conosci questa persona?", "你认识这个人吗？"],
  nascere: ["出生；产生", "nasco nasci nasce nasciamo nascete nascono", "nasce", "nascer", "nato", "essere", "nasca nasca nasca nasciamo nasciate nascano", "Mia nonna è nata a Napoli.", "我奶奶出生在那不勒斯。"],
  succedere: ["发生", "succedo succedi succede succediamo succedete succedono", "succede", "succeder", "successo", "essere", "succeda succeda succeda succediamo succediate succedano", "Che cosa è successo?", "发生了什么事？", { note: "表示「发生」时，通常只用第三人称。" }],
  tradurre: ["翻译", "traduco traduci traduce traduciamo traducete traducono", "traduce", "tradurr", "tradotto", "avere", "traduca traduca traduca traduciamo traduciate traducano", "Traduco il testo in italiano.", "我把这段文字译成意大利语。"],
  correre: ["跑", "corro corri corre corriamo correte corrono", "corre", "correr", "corso", "avere", "corra corra corra corriamo corriate corrano", "Ho corso per mezz’ora.", "我跑了半小时。", { note: "表中对应跑步活动。强调跑到某处时，也可用 essere，如 sono corso a casa。" }]
});

Object.assign(verbTables.it.verbs, {
  alzarsi: reflexiveRomanceVerb("it", italianRegular("alzare", "起床；站起来", "Mi alzo alle sette.", "我七点起床。")),
  chiamarsi: reflexiveRomanceVerb("it", italianRegular("chiamare", "名叫", "Come ti chiami?", "你叫什么名字？")),
  svegliarsi: reflexiveRomanceVerb("it", italianRegular("svegliare", "醒来", "Mi sveglio presto.", "我醒得早。")),
  lavarsi: reflexiveRomanceVerb("it", italianRegular("lavare", "清洗自己", "Mi lavo prima di uscire.", "我出门前先洗漱。")),
  vestirsi: reflexiveRomanceVerb("it", italianRegular("vestire", "穿衣服", "Mi vesto in fretta.", "我很快地穿好衣服。"))
});

function germanRegular(lemma, meaning, example, exampleZh, { prefix = "", auxiliary = "haben" } = {}) {
  const infinitive = lemma.slice(prefix.length);
  const stem = infinitive.slice(0, -2);
  const connector = /(?:[dt]|[^aeiouäöühlnrm][mn])$/.test(stem) ? "e" : "";
  const present = formsFromStems(stem, ["e", /[sßxz]$/.test(stem) ? "t" : connector + "st", connector + "t", "en", connector + "t", "en"]);
  const past = formsFromStems(stem + connector, ["te", "test", "te", "ten", "tet", "ten"]);
  const takesGe = !infinitive.endsWith("ieren") && !/^(be|emp|ent|er|ge|miss|ver|zer)/.test(infinitive);
  const participle = prefix + (takesGe ? "ge" : "") + stem + connector + "t";
  return [meaning, present.join(" "), past.join(" "), participle, auxiliary, example, exampleZh, { prefix }];
}

verbTables.de = {
  people: ["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"],
  verbs: {
    sein: ["是；在", "bin bist ist sind seid sind", "war warst war waren wart waren", "gewesen", "sein", "Ich bin zu Hause.", "我在家。", { subjunctive: "wäre wärst wäre wären wärt wären" }],
    haben: ["有", "habe hast hat haben habt haben", "hatte hattest hatte hatten hattet hatten", "gehabt", "haben", "Hast du Zeit?", "你有空吗？", { subjunctive: "hätte hättest hätte hätten hättet hätten" }],
    werden: ["成为；将会", "werde wirst wird werden werdet werden", "wurde wurdest wurde wurden wurdet wurden", "geworden", "sein", "Es wird langsam dunkel.", "天渐渐黑了。", { subjunctive: "würde würdest würde würden würdet würden", note: "这里是「变成」的形式。作被动助动词时，完成时用 worden。" }],
    können: ["能；会", "kann kannst kann können könnt können", "konnte konntest konnte konnten konntet konnten", "gekonnt", "haben", "Ich kann schwimmen.", "我会游泳。", { subjunctive: "könnte könntest könnte könnten könntet könnten", note: "带另一个动词时，完成时通常用双不定式，如 ich habe kommen können。" }],
    müssen: ["必须", "muss musst muss müssen müsst müssen", "musste musstest musste mussten musstet mussten", "gemusst", "haben", "Wir müssen los.", "我们得走了。", { subjunctive: "müsste müsstest müsste müssten müsstet müssten", note: "带另一个动词时，完成时通常用双不定式，如 ich habe arbeiten müssen。" }],
    wollen: ["想要", "will willst will wollen wollt wollen", "wollte wolltest wollte wollten wolltet wollten", "gewollt", "haben", "Ich will nach Hause.", "我想回家。", { subjunctive: "wollte wolltest wollte wollten wolltet wollten", note: "带另一个动词时，完成时通常用双不定式，如 ich habe bleiben wollen。" }],
    sollen: ["应该；据说", "soll sollst soll sollen sollt sollen", "sollte solltest sollte sollten solltet sollten", "gesollt", "haben", "Du sollst hier warten.", "你应该在这里等。", { subjunctive: "sollte solltest sollte sollten solltet sollten", note: "带另一个动词时，完成时通常用双不定式，如 ich habe warten sollen。" }],
    dürfen: ["获准；可以", "darf darfst darf dürfen dürft dürfen", "durfte durftest durfte durften durftet durften", "gedurft", "haben", "Darf ich hereinkommen?", "我可以进来吗？", { subjunctive: "dürfte dürftest dürfte dürften dürftet dürften", note: "带另一个动词时，完成时通常用双不定式，如 ich habe gehen dürfen。" }],
    mögen: ["喜欢", "mag magst mag mögen mögt mögen", "mochte mochtest mochte mochten mochtet mochten", "gemocht", "haben", "Ich mag diesen Film.", "我喜欢这部电影。", { subjunctive: "möchte möchtest möchte möchten möchtet möchten" }],
    wissen: ["知道", "weiß weißt weiß wissen wisst wissen", "wusste wusstest wusste wussten wusstet wussten", "gewusst", "haben", "Das weiß ich nicht.", "这个我不知道。", { subjunctive: "wüsste wüsstest wüsste wüssten wüsstet wüssten" }],
    gehen: ["去；走", "gehe gehst geht gehen geht gehen", "ging gingst ging gingen gingt gingen", "gegangen", "sein", "Wir gehen zu Fuß.", "我们步行去。", { subjunctive: "ginge gingest ginge gingen ginget gingen" }],
    kommen: ["来；到达", "komme kommst kommt kommen kommt kommen", "kam kamst kam kamen kamt kamen", "gekommen", "sein", "Wann kommt der Zug?", "火车什么时候到？", { subjunctive: "käme kämest käme kämen kämet kämen" }],
    bleiben: ["留下；待", "bleibe bleibst bleibt bleiben bleibt bleiben", "blieb bliebst blieb blieben bliebt blieben", "geblieben", "sein", "Ich bleibe heute hier.", "我今天就待在这里。"],
    fahren: ["乘车；开车", "fahre fährst fährt fahren fahrt fahren", "fuhr fuhrst fuhr fuhren fuhrt fuhren", "gefahren", "sein", "Wir fahren mit dem Zug.", "我们坐火车。", { note: "表中对应出行。表示驾驶某辆车时也可用 haben，如 ich habe den Wagen gefahren。" }],
    laufen: ["跑；走", "laufe läufst läuft laufen lauft laufen", "lief liefst lief liefen lieft liefen", "gelaufen", "sein", "Ich laufe nach Hause.", "我跑回家。"],
    fliegen: ["飞；坐飞机", "fliege fliegst fliegt fliegen fliegt fliegen", "flog flogst flog flogen flogt flogen", "geflogen", "sein", "Sie fliegt morgen nach Berlin.", "她明天飞柏林。"],
    lesen: ["读", "lese liest liest lesen lest lesen", "las lasest las lasen last lasen", "gelesen", "haben", "Ich lese vor dem Schlafengehen.", "我睡前看书。"],
    schreiben: ["写", "schreibe schreibst schreibt schreiben schreibt schreiben", "schrieb schriebst schrieb schrieben schriebt schrieben", "geschrieben", "haben", "Ich schreibe dir morgen.", "我明天写信给你。"],
    sehen: ["看见；看", "sehe siehst sieht sehen seht sehen", "sah sahst sah sahen saht sahen", "gesehen", "haben", "Ich sehe die Berge.", "我看见群山了。"],
    sprechen: ["说；交谈", "spreche sprichst spricht sprechen sprecht sprechen", "sprach sprachst sprach sprachen spracht sprachen", "gesprochen", "haben", "Sprichst du Deutsch?", "你会说德语吗？"],
    sagen: germanRegular("sagen", "说；告诉", "Sag mir bitte Bescheid.", "请告诉我一声。"),
    fragen: germanRegular("fragen", "询问", "Ich frage nach dem Preis.", "我问一下价格。"),
    antworten: germanRegular("antworten", "回答；回复", "Sie antwortet heute.", "她今天会回复。"),
    hören: germanRegular("hören", "听；听见", "Ich höre Musik.", "我在听音乐。"),
    verstehen: ["理解", "verstehe verstehst versteht verstehen versteht verstehen", "verstand verstandest verstand verstanden verstandet verstanden", "verstanden", "haben", "Ich verstehe die Frage.", "我明白这个问题。"],
    lernen: germanRegular("lernen", "学习", "Wir lernen jeden Tag.", "我们每天都学习。"),
    arbeiten: germanRegular("arbeiten", "工作", "Ich arbeite von zu Hause.", "我在家办公。"),
    machen: germanRegular("machen", "做；制作", "Ich mache Kaffee.", "我在煮咖啡。"),
    tun: ["做", "tue tust tut tun tut tun", "tat tatest tat taten tatet taten", "getan", "haben", "Was kann ich für dich tun?", "我能为你做什么？"],
    geben: ["给", "gebe gibst gibt geben gebt geben", "gab gabst gab gaben gabt gaben", "gegeben", "haben", "Gib mir bitte den Schlüssel.", "请把钥匙给我。", { subjunctive: "gäbe gäbest gäbe gäben gäbet gäben" }],
    nehmen: ["拿；乘坐", "nehme nimmst nimmt nehmen nehmt nehmen", "nahm nahmst nahm nahmen nahmt nahmen", "genommen", "haben", "Wir nehmen den Bus.", "我们坐公交车。"],
    finden: ["找到；觉得", "finde findest findet finden findet finden", "fand fandest fand fanden fandet fanden", "gefunden", "haben", "Ich finde den Schlüssel nicht.", "我找不到钥匙。"],
    suchen: germanRegular("suchen", "寻找", "Wir suchen eine Wohnung.", "我们在找一套公寓。"),
    denken: ["想；认为", "denke denkst denkt denken denkt denken", "dachte dachtest dachte dachten dachtet dachten", "gedacht", "haben", "Ich denke oft daran.", "我经常想起这件事。"],
    glauben: germanRegular("glauben", "相信；认为", "Ich glaube, sie hat recht.", "我觉得她说得对。"),
    kennen: ["认识；熟悉", "kenne kennst kennt kennen kennt kennen", "kannte kanntest kannte kannten kanntet kannten", "gekannt", "haben", "Kennst du diese Straße?", "你熟悉这条街吗？"],
    brauchen: germanRegular("brauchen", "需要", "Ich brauche deine Hilfe.", "我需要你的帮助。"),
    helfen: ["帮助", "helfe hilfst hilft helfen helft helfen", "half halfst half halfen halft halfen", "geholfen", "haben", "Kannst du mir helfen?", "你能帮我吗？"],
    essen: ["吃", "esse isst isst essen esst essen", "aß aßest aß aßen aßt aßen", "gegessen", "haben", "Wir essen um zwölf.", "我们十二点吃饭。"],
    trinken: ["喝", "trinke trinkst trinkt trinken trinkt trinken", "trank trankst trank tranken trankt tranken", "getrunken", "haben", "Ich trinke Wasser.", "我喝水。"],
    schlafen: ["睡觉", "schlafe schläfst schläft schlafen schlaft schlafen", "schlief schliefst schlief schliefen schlieft schliefen", "geschlafen", "haben", "Das Kind schläft schon.", "孩子已经睡了。"],
    kaufen: germanRegular("kaufen", "买", "Ich kaufe Brot.", "我买面包。"),
    bezahlen: germanRegular("bezahlen", "付款", "Ich bezahle mit Karte.", "我刷卡付款。"),
    bestellen: germanRegular("bestellen", "点单；订购", "Wir bestellen zwei Kaffee.", "我们点两杯咖啡。"),
    verkaufen: germanRegular("verkaufen", "卖", "Sie verkauft ihr Fahrrad.", "她要卖掉自己的自行车。"),
    wohnen: germanRegular("wohnen", "居住", "Ich wohne in der Nähe.", "我就住在附近。"),
    leben: germanRegular("leben", "生活；活着", "Sie lebt seit drei Jahren in Berlin.", "她在柏林住了三年。"),
    spielen: germanRegular("spielen", "玩；演奏", "Er spielt Klavier.", "他弹钢琴。"),
    warten: germanRegular("warten", "等待", "Wir warten auf den Bus.", "我们在等公交车。"),
    erklären: germanRegular("erklären", "解释", "Ich erkläre dir die Regel.", "我给你解释这条规则。"),
    erzählen: germanRegular("erzählen", "讲述", "Sie erzählt eine Geschichte.", "她在讲故事。"),
    besuchen: germanRegular("besuchen", "看望；参观", "Wir besuchen morgen das Museum.", "我们明天参观博物馆。"),
    benutzen: germanRegular("benutzen", "使用", "Ich benutze diese App jeden Tag.", "我每天都用这个应用。"),
    telefonieren: germanRegular("telefonieren", "打电话", "Wir telefonieren morgen.", "我们明天通电话。"),
    öffnen: germanRegular("öffnen", "打开", "Ich öffne das Fenster.", "我打开窗户。"),
    schließen: ["关上；关闭", "schließe schließt schließt schließen schließt schließen", "schloss schlossest schloss schlossen schlosst schlossen", "geschlossen", "haben", "Der Laden schließt um acht.", "商店八点关门。"],
    bringen: ["带来；送", "bringe bringst bringt bringen bringt bringen", "brachte brachtest brachte brachten brachtet brachten", "gebracht", "haben", "Ich bringe dir ein Glas Wasser.", "我给你拿杯水。"],
    schicken: germanRegular("schicken", "发送；寄", "Ich schicke dir eine Nachricht.", "我给你发条消息。"),
    treffen: ["遇见；见面", "treffe triffst trifft treffen trefft treffen", "traf trafst traf trafen traft trafen", "getroffen", "haben", "Ich treffe morgen eine Freundin.", "我明天和一个朋友见面。"],
    tragen: ["拿；穿戴", "trage trägst trägt tragen tragt tragen", "trug trugst trug trugen trugt trugen", "getragen", "haben", "Er trägt eine blaue Jacke.", "他穿着一件蓝色外套。"],
    vergessen: ["忘记", "vergesse vergisst vergisst vergessen vergesst vergessen", "vergaß vergaßest vergaß vergaßen vergaßt vergaßen", "vergessen", "haben", "Ich habe meinen Schlüssel vergessen.", "我忘带钥匙了。"],
    verlieren: ["丢失；输", "verliere verlierst verliert verlieren verliert verlieren", "verlor verlorst verlor verloren verlort verloren", "verloren", "haben", "Sie hat ihr Handy verloren.", "她把手机弄丢了。"],
    beginnen: ["开始", "beginne beginnst beginnt beginnen beginnt beginnen", "begann begannst begann begannen begannt begannen", "begonnen", "haben", "Der Kurs beginnt um neun.", "课程九点开始。"],
    anfangen: ["开始", "fange fängst fängt fangen fangt fangen", "fing fingst fing fingen fingt fingen", "angefangen", "haben", "Wann fängt der Film an?", "电影什么时候开始？", { prefix: "an" }],
    anrufen: ["打电话给", "rufe rufst ruft rufen ruft rufen", "rief riefst rief riefen rieft riefen", "angerufen", "haben", "Ich rufe dich morgen an.", "我明天给你打电话。", { prefix: "an" }],
    aufstehen: ["起床；站起", "stehe stehst steht stehen steht stehen", "stand standest stand standen standet standen", "aufgestanden", "sein", "Ich stehe um sieben auf.", "我七点起床。", { prefix: "auf" }],
    einkaufen: germanRegular("einkaufen", "购物", "Wir kaufen samstags ein.", "我们星期六去买东西。", { prefix: "ein" }),
    mitkommen: ["一起来；同行", "komme kommst kommt kommen kommt kommen", "kam kamst kam kamen kamt kamen", "mitgekommen", "sein", "Kommst du morgen mit?", "你明天一起来吗？", { prefix: "mit" }],
    ankommen: ["抵达", "komme kommst kommt kommen kommt kommen", "kam kamst kam kamen kamt kamen", "angekommen", "sein", "Der Zug kommt um acht an.", "火车八点到。", { prefix: "an" }],
    aufmachen: germanRegular("aufmachen", "打开", "Mach bitte die Tür auf.", "请把门打开。", { prefix: "auf" }),
    zuhören: germanRegular("zuhören", "听；倾听", "Hör mir bitte zu.", "请听我说。", { prefix: "zu" }),
    stehen: ["站着；位于", "stehe stehst steht stehen steht stehen", "stand standest stand standen standet standen", "gestanden", "haben", "Der Bus steht vor dem Haus.", "公交车停在房子前面。", { note: "在德国南部、奥地利和瑞士也常用 sein 作完成时助动词。" }],
    sitzen: ["坐着", "sitze sitzt sitzt sitzen sitzt sitzen", "saß saßest saß saßen saßt saßen", "gesessen", "haben", "Wir sitzen draußen.", "我们坐在外面。", { note: "在德国南部、奥地利和瑞士也常用 sein 作完成时助动词。" }],
    liegen: ["躺；位于", "liege liegst liegt liegen liegt liegen", "lag lagst lag lagen lagt lagen", "gelegen", "haben", "Das Buch liegt auf dem Tisch.", "书在桌上。", { note: "在德国南部、奥地利和瑞士也常用 sein 作完成时助动词。" }],
    setzen: germanRegular("setzen", "使坐下；放置", "Setz das Kind bitte auf den Stuhl.", "请让孩子坐到椅子上。"),
    legen: germanRegular("legen", "放下；平放", "Leg bitte das Buch auf den Tisch.", "请把书放在桌上。"),
    stellen: germanRegular("stellen", "竖着放；提出", "Ich stelle die Flasche in den Kühlschrank.", "我把瓶子放进冰箱。"),
    schwimmen: ["游泳", "schwimme schwimmst schwimmt schwimmen schwimmt schwimmen", "schwamm schwammst schwamm schwammen schwammt schwammen", "geschwommen", "sein", "Wir sind ans andere Ufer geschwommen.", "我们游到了对岸。", { note: "表中强调游到某处。单纯描述游泳这项活动时，也可见 haben。" }],
    reisen: germanRegular("reisen", "旅行", "Wir reisen morgen nach Italien.", "我们明天去意大利旅行。", { auxiliary: "sein" })
  }
};

const verbTenseLabels = {
  fr: ["现在时 · Présent", "复合过去时 · Passé composé", "未完成过去时 · Imparfait", "简单将来时 · Futur simple", "条件式现在时 · Conditionnel présent", "虚拟式现在时 · Subjonctif présent"],
  it: ["现在时 · Presente", "近过去时 · Passato prossimo", "未完成过去时 · Imperfetto", "简单将来时 · Futuro semplice", "条件式现在时 · Condizionale presente", "虚拟式现在时 · Congiuntivo presente"],
  de: ["现在时 · Präsens", "现在完成时 · Perfekt", "过去时 · Präteritum", "第一将来时 · Futur I", "第二虚拟式 · Konjunktiv II", "过去完成时 · Plusquamperfekt"]
};

function normalizeVerb(value) {
  return value.normalize("NFC").toLowerCase().replace(/’/g, "'").trim().replace(/\s+/g, " ");
}

function verbWithPerson(person, form, language) {
  if (language === "fr" && person === "je" && /^[aeéèêëiouh]/i.test(form)) return "j’" + form;
  return person + " " + form;
}

function verbPhrases(row, form, language) {
  const people = row.person.split(" / ");
  if (language !== "de" && people.length === 2 && row.forms.length === 2) {
    // The two forms in these rows are ordered masculine, then feminine.
    return [verbWithPerson(people[row.forms.indexOf(form)], form, language)];
  }
  return people.map(person => verbWithPerson(person, form, language));
}

function romanceVerbForms(language, [meaning, present, imperfect, future, participle, auxiliary, subjunctive, example, exampleZh, options = {}]) {
  const { verbs, endings } = verbTables[language];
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
  if (!options.reflexive) return { meaning, example, exampleZh, participle, forms, ...options };
  const pronouns = language === "fr" ? ["me", "te", "se", "nous", "vous", "se"] : ["mi", "ti", "si", "ci", "vi", "si"];
  const reflexiveForms = forms.map(rows => rows.map((row, index) => {
    const pronoun = pronouns[index];
    return [row].flat().map(form => language === "fr" && index !== 3 && index !== 4 && /^[aeéèêëiouh]/i.test(form)
      ? pronoun[0] + "’" + form
      : pronoun + " " + form);
  }));
  return { meaning, example, exampleZh, participle, forms: reflexiveForms, ...options };
}

function germanVerbForms(lemma, [meaning, present, past, participle, auxiliary, example, exampleZh, { prefix, subjunctive, note } = {}]) {
  const verbs = verbTables.de.verbs;
  const withEnding = (finite, ending) => finite.split(" ").map(form => ending ? form + " " + ending : form);
  const forms = [
    withEnding(present, prefix),
    withEnding(verbs[auxiliary][1], participle),
    withEnding(past, prefix),
    withEnding(verbs.werden[1], lemma),
    subjunctive ? withEnding(subjunctive, prefix) : withEnding(verbs.werden[7].subjunctive, lemma),
    withEnding(verbs[auxiliary][2], participle)
  ];
  return { meaning, example, exampleZh, participle, forms, note };
}

function conjugateVerb(language, lemma) {
  const { people, verbs } = verbTables[language];
  const entry = verbs[lemma];
  const { meaning, example, exampleZh, participle, forms, note, impersonal } = language === "de"
    ? germanVerbForms(lemma, entry)
    : romanceVerbForms(language, entry);
  const tenses = forms.map((rows, index) => ({
    label: verbTenseLabels[language][index],
    rows: impersonal
      ? [{ person: "il", forms: [rows[2]].flat() }]
      : rows.map((row, personIndex) => ({
        person: people[personIndex],
        forms: Array.isArray(row) ? row : [row]
      }))
  }));
  return { lemma, meaning, example, exampleZh, participle, tenses, note };
}

function findVerbs(language, query) {
  const normalized = normalizeVerb(query);
  if (!normalized) return [];
  const matches = [];
  for (const lemma of Object.keys(verbTables[language].verbs)) {
    const verb = conjugateVerb(language, lemma);
    const exact = normalized === lemma;
    const participleMatch = normalized === normalizeVerb(verb.participle);
    const tenses = verb.tenses.map(tense => ({
      ...tense,
      rows: tense.rows.map(row => ({
        ...row,
        matches: exact ? [] : row.forms.filter(form => normalizeVerb(form) === normalized ||
          verbPhrases(row, form, language).some(phrase => normalizeVerb(phrase) === normalized))
      }))
    }));
    if (exact || participleMatch || tenses.some(tense => tense.rows.some(row => row.matches.length))) {
      matches.push({ ...verb, tenses, exact, participleMatch });
    }
  }
  return matches.sort((a, b) => Number(b.exact) - Number(a.exact));
}
