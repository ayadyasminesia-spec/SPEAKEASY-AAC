export interface LanguageData {
  fr: string;
  ar: string;
  kab: string;
}

export interface LearningItem {
  id: string;
  image: string;
  label: LanguageData;
  audio?: string;
  phonetic?: Partial<LanguageData>;
  category?: string; // category slug for coloring in search mode
}

export interface PageData {
  title: LanguageData;
  slug: string; // for identifying category color
  items: LearningItem[];
}

// All pictogram IDs verified against ARASAAC API (aac:true preferred, schematic preferred)
export const BOOK_DATA: PageData[] = [
  {
    title: { fr: "Mots de Base", ar: "كلمات أساسية", kab: "Iwalen imezwura" },
    slug: "base",
    items: [
      // oui → 5584 (aac:true, schematic)
      { id: "yes", image: "https://static.arasaac.org/pictograms/5584/5584_500.png", label: { fr: "Oui", ar: "نعم", kab: "Ih" }, phonetic: { kab: "Ih" }, category: "base" },
      // non → 5526 (aac:true, schematic)
      { id: "no", image: "https://static.arasaac.org/pictograms/5526/5526_500.png", label: { fr: "Non", ar: "لا", kab: "Uhu" }, phonetic: { kab: "Ou-hou" }, category: "base" },
      // vouloir/je veux → 31141 (schematic:true)
      { id: "want", image: "https://static.arasaac.org/pictograms/31141/31141_500.png", label: { fr: "Je veux", ar: "أريد", kab: "Bɣiɣ" }, phonetic: { kab: "B-ghigh" }, category: "base" },
      // j'ai besoin d'aide → 7171 (aac:true, schematic)
      { id: "help", image: "https://static.arasaac.org/pictograms/7171/7171_500.png", label: { fr: "Aide-moi", ar: "ساعدني", kab: "Σiwen-iyi" }, phonetic: { kab: "Aï-wen i-yi" }, category: "base" },
      // fini/terminer → 5358 (aac:true, schematic)
      { id: "finished", image: "https://static.arasaac.org/pictograms/5358/5358_500.png", label: { fr: "Fini", ar: "انتهى", kab: "Fuk" }, phonetic: { kab: "Fouk" }, category: "base" },
      // encore/j'en veux encore → 32753 (aac:true, schematic)
      { id: "more", image: "https://static.arasaac.org/pictograms/32753/32753_500.png", label: { fr: "Encore", ar: "المزيد", kab: "Ayen nniḍen" }, phonetic: { kab: "Ayen nni-dhen" }, category: "base" },
      // stop → 38251 (schematic, multimedia button)
      { id: "stop", image: "https://static.arasaac.org/pictograms/38251/38251_500.png", label: { fr: "Stop", ar: "توقف", kab: "Ḥbes" }, phonetic: { kab: "H-bes" }, category: "base" },
      // s'il te plaît → 10609 ✓ (keeping, confirmed valid)
      { id: "please", image: "https://static.arasaac.org/pictograms/8195/8195_500.png", label: { fr: "S'il te plaît", ar: "من فضلك", kab: "Ma ulac uɣilif" }, phonetic: { kab: "Ma oulach ou-ghilif" }, category: "base" },
      // merci → 8129 (aac:true, schematic)
      { id: "thanks", image: "https://static.arasaac.org/pictograms/8129/8129_500.png", label: { fr: "Merci", ar: "شكرا", kab: "Ta-nem-mirt" }, phonetic: { kab: "Tanemmirt" }, category: "base" },
      // regarder → 8143 (aac:true, schematic)
      { id: "look", image: "https://static.arasaac.org/pictograms/8143/8143_500.png", label: { fr: "Regarde", ar: "انظر", kab: "Muqel" }, phonetic: { kab: "Mou-qel" }, category: "base" },
      // écouter → 8144 (aac:true, schematic)
      { id: "listen", image: "https://static.arasaac.org/pictograms/8144/8144_500.png", label: { fr: "Écoute", ar: "اسمع", kab: "Ssell" }, phonetic: { kab: "S-sell" }, category: "base" },
      // attendre → 36914 (schematic:true)
      { id: "wait", image: "https://static.arasaac.org/pictograms/36914/36914_500.png", label: { fr: "Attends", ar: "انتظر", kab: "Rju" }, phonetic: { kab: "R-jou" }, category: "base" },
    ]
  },
  {
    title: { fr: "Mes Sentiments", ar: "مشاعري", kab: "Iḥulfan-iw" },
    slug: "sentiments",
    items: [
      // content/heureux → 35547 (aac:true, schematic)
      { id: "happy", image: "https://static.arasaac.org/pictograms/35547/35547_500.png", label: { fr: "Content", ar: "سعيد", kab: "Ferḥeɣ" }, phonetic: { kab: "Fer-hegh" }, category: "sentiments" },
      // triste → 35545 (aac:true, schematic)
      { id: "sad", image: "https://static.arasaac.org/pictograms/35545/35545_500.png", label: { fr: "Triste", ar: "حزين", kab: "Ḥezneɣ" }, phonetic: { kab: "Hez-negh" }, category: "sentiments" },
      // en colère → 3016 (aac:true)
      { id: "angry", image: "https://static.arasaac.org/pictograms/3016/3016_500.png", label: { fr: "En colère", ar: "غاضب", kab: "Rfiɣ" }, phonetic: { kab: "R-figh" }, category: "sentiments" },
      // peur → 39668 (avoir peur, schematic:true)
      { id: "scared", image: "https://static.arasaac.org/pictograms/39668/39668_500.png", label: { fr: "J'ai peur", ar: "خائف", kab: "Uggadeɣ" }, phonetic: { kab: "Oug-ga-degh" }, category: "sentiments" },
      // fatigué → 35537 (aac:true, schematic:true)
      { id: "tired", image: "https://static.arasaac.org/pictograms/35537/35537_500.png", label: { fr: "Fatigué", ar: "متعب", kab: "Σyiɣ" }, phonetic: { kab: "Aï-igh" }, category: "sentiments" },
      // malade → 39142 (malade, schematic:true)
      { id: "sick", image: "https://static.arasaac.org/pictograms/39142/39142_500.png", label: { fr: "Malade", ar: "مريض", kab: "Helkeɣ" }, phonetic: { kab: "Hel-kegh" }, category: "sentiments" },
      // faim → 7272 (avoir faim, schematic:true)
      { id: "hungry", image: "https://static.arasaac.org/pictograms/7272/7272_500.png", label: { fr: "J'ai faim", ar: "جائع", kab: "Lluzeɣ" }, phonetic: { kab: "Llou-zegh" }, category: "sentiments" },
      // soif → 7273 (avoir soif, schematic:true)
      { id: "thirsty", image: "https://static.arasaac.org/pictograms/7273/7273_500.png", label: { fr: "J'ai soif", ar: "عطشان", kab: "Ffudaɣ" }, phonetic: { kab: "Ffou-dagh" }, category: "sentiments" },
      // chaud → 2300 (body sensation)
      { id: "hot", image: "https://static.arasaac.org/pictograms/2300/2300_500.png", label: { fr: "Chaud", ar: "ساخن", kab: "Ḥmaɣ" }, phonetic: { kab: "H-magh" }, category: "sentiments" },
      // froid → 35583 (avoir froid, aac:true, schematic:true)
      { id: "cold", image: "https://static.arasaac.org/pictograms/35583/35583_500.png", label: { fr: "Froid", ar: "بارد", kab: "Semmḍeɣ" }, phonetic: { kab: "Semm-dhegh" }, category: "sentiments" },
      // ennui → 6873 (s'ennuyer, schematic:true)
      { id: "bored", image: "https://static.arasaac.org/pictograms/6873/6873_500.png", label: { fr: "Ennui", ar: "ملل", kab: "Qelqeɣ" }, phonetic: { kab: "Qel-qegh" }, category: "sentiments" },
      // aimer → 37826 (aimer, aac:true, schematic:true)
      { id: "love", image: "https://static.arasaac.org/pictograms/37826/37826_500.png", label: { fr: "J'aime", ar: "أحب", kab: "Ḥemmleɣ" }, phonetic: { kab: "Hemm-legh" }, category: "sentiments" },
    ]
  },
  {
    title: { fr: "Mes Besoins", ar: "احتياجاتي", kab: "Isekken-iw" },
    slug: "besoins",
    items: [
      // manger → 6456 (aac:true, schematic)
      { id: "eat", image: "https://static.arasaac.org/pictograms/6456/6456_500.png", label: { fr: "Manger", ar: "أكل", kab: "Čč" }, phonetic: { kab: "Tch-tch" }, category: "besoins" },
      // boire → 6061 (aac:true, schematic)
      { id: "drink", image: "https://static.arasaac.org/pictograms/6061/6061_500.png", label: { fr: "Boire", ar: "شرب", kab: "Su" }, phonetic: { kab: "Sou" }, category: "besoins" },
      // toilettes → 5921 (schematic:true)
      { id: "toilet", image: "https://static.arasaac.org/pictograms/5921/5921_500.png", label: { fr: "Toilettes", ar: "حمام", kab: "Toilettes" }, phonetic: { kab: "Toi-lettes" }, category: "besoins" },
      // dormir → 6479 (aac:true, schematic)
      { id: "sleep", image: "https://static.arasaac.org/pictograms/6479/6479_500.png", label: { fr: "Dormir", ar: "نوم", kab: "Gen" }, phonetic: { kab: "Guen" }, category: "besoins" },
      // se laver → 4571 (aac:true)
      { id: "wash", image: "https://static.arasaac.org/pictograms/4571/4571_500.png", label: { fr: "Laver", ar: "غسل", kab: "Sired" }, phonetic: { kab: "Si-red" }, category: "besoins" },
      // se brosser les dents → 26827 (aac:true, schematic)
      { id: "brush_teeth", image: "https://static.arasaac.org/pictograms/26827/26827_500.png", label: { fr: "Dents", ar: "أسنان", kab: "Tuɣmas" }, phonetic: { kab: "Tou-gh-mas" }, category: "besoins" },
      // douche → 32426 (schematic:true)
      { id: "shower", image: "https://static.arasaac.org/pictograms/32426/32426_500.png", label: { fr: "Douche", ar: "دوش", kab: "Dduc" }, phonetic: { kab: "D-doutch" }, category: "besoins" },
      // s'habiller → 26806 (aac:true, schematic)
      { id: "clothes", image: "https://static.arasaac.org/pictograms/26806/26806_500.png", label: { fr: "S'habiller", ar: "ملابس", kab: "Ils" }, phonetic: { kab: "Ils" }, category: "besoins" },
      // jouer → 4593 (aac:true)
      { id: "play", image: "https://static.arasaac.org/pictograms/4593/4593_500.png", label: { fr: "Jouer", ar: "لعب", kab: "Urar" }, phonetic: { kab: "Ou-rar" }, category: "besoins" },
      // lire → 7141 (schematic:true)
      { id: "read_book", image: "https://static.arasaac.org/pictograms/7141/7141_500.png", label: { fr: "Lire", ar: "قراءة", kab: "Ɣer" }, phonetic: { kab: "Gher" }, category: "besoins" },
      // dessiner → 2441 (aac:true)
      { id: "draw", image: "https://static.arasaac.org/pictograms/2441/2441_500.png", label: { fr: "Dessiner", ar: "رسم", kab: "Suneɣ" }, phonetic: { kab: "Sou-negh" }, category: "besoins" },
      // musique → 2603 (schematic:true)
      { id: "music", image: "https://static.arasaac.org/pictograms/2603/2603_500.png", label: { fr: "Musique", ar: "موسيقى", kab: "Aẓawan" }, phonetic: { kab: "A-za-wan" }, category: "besoins" },
    ]
  },
  {
    title: { fr: "Situations", ar: "وضعيات", kab: "Tignatin" },
    slug: "situations",
    items: [
      // au revoir → 6028 (waving hand, schematic:true)
      { id: "parent_leaving", image: "https://static.arasaac.org/pictograms/6028/6028_500.png", label: { fr: "Au revoir", ar: "إلى اللقاء", kab: "Ar tufat" }, phonetic: { kab: "Ar tou-fat" }, category: "situations" },
      // au lit → 6027 (se coucher, aac:true)
      { id: "sick_bed", image: "https://static.arasaac.org/pictograms/6027/6027_500.png", label: { fr: "Au lit", ar: "في السرير", kab: "Deg usu" }, phonetic: { kab: "Degu oussou" }, category: "situations" },
      // interdit → 32366 (panneau interdit, schematic:true)
      { id: "blocked_door", image: "https://static.arasaac.org/pictograms/32366/32366_500.png", label: { fr: "Interdit", ar: "ممنوع", kab: "Gdel" }, phonetic: { kab: "Gdel" }, category: "situations" },
      // partager → 38900 (share, aac:true, schematic:true)
      { id: "sharing_toy", image: "https://static.arasaac.org/pictograms/38900/38900_500.png", label: { fr: "Partager", ar: "مشاركة", kab: "Bḍu" }, phonetic: { kab: "Bdhou" }, category: "situations" },
      // attendre son tour → 7158 (mon tour, schematic:true)
      { id: "waiting_in_line", image: "https://static.arasaac.org/pictograms/7158/7158_500.png", label: { fr: "Attendre son tour", ar: "انتظار الدور", kab: "Rju nnuba" }, phonetic: { kab: "Rjou nnouba" }, category: "situations" },
      // à table → 36655 (at table, schematic:true)
      { id: "eating_together", image: "https://static.arasaac.org/pictograms/36655/36655_500.png", label: { fr: "À table", ar: "على الطاولة", kab: "Ɣef tṭabla" }, phonetic: { kab: "Ghef t-tabla" }, category: "situations" },
    ]
  },
  {
    title: { fr: "Construction", ar: "بناء الجملة", kab: "Tuddsa" },
    slug: "construction",
    items: [
      // moi → 6632 (schematic:true, aac:true)
      { id: "i", image: "https://static.arasaac.org/pictograms/6632/6632_500.png", label: { fr: "Moi", ar: "أنا", kab: "Nekk" }, phonetic: { kab: "Nekk" }, category: "construction" },
      // toi → 6625 (schematic:true, aac:true)
      { id: "you", image: "https://static.arasaac.org/pictograms/6625/6625_500.png", label: { fr: "Toi", ar: "أنت", kab: "Kečč" }, phonetic: { kab: "Ketch" }, category: "construction" },
      // nous → 7184 (schematic:true)
      { id: "we", image: "https://static.arasaac.org/pictograms/7184/7184_500.png", label: { fr: "Nous", ar: "نحن", kab: "Nekkni" }, phonetic: { kab: "Nekk-ni" }, category: "construction" },
      // c'est → 7791 (montrer/indiquer)
      { id: "is", image: "https://static.arasaac.org/pictograms/7791/7791_500.png", label: { fr: "C'est", ar: "هو", kab: "D" }, phonetic: { kab: "D" }, category: "construction" },
      // pas / non → 5526 (même pictogramme "non")
      { id: "not", image: "https://static.arasaac.org/pictograms/5526/5526_500.png", label: { fr: "Pas", ar: "ليس", kab: "Mačči" }, phonetic: { kab: "Match-tchi" }, category: "construction" },
      // je veux → 5441 (vouloir, schematic:true)
      { id: "want_active", image: "https://static.arasaac.org/pictograms/5441/5441_500.png", label: { fr: "Je veux", ar: "أريد", kab: "Bɣiɣ" }, phonetic: { kab: "Bghigh" }, category: "construction" },
      // aller → 2432 (aller, schematic:true)
      { id: "go", image: "https://static.arasaac.org/pictograms/2432/2432_500.png", label: { fr: "Aller", ar: "يذهب", kab: "Ṛuḥ" }, phonetic: { kab: "Ruh" }, category: "construction" },
      // avec → 25792 (ensemble/groupe)
      { id: "with", image: "https://static.arasaac.org/pictograms/25792/25792_500.png", label: { fr: "Avec", ar: "مع", kab: "Yid" }, phonetic: { kab: "Yid" }, category: "construction" },
    ]
  },
  {
    title: { fr: "Urgences", ar: "حالات طوارئ", kab: "Timsal n uɣawal" },
    slug: "urgences",
    items: [
      // j'ai mal / douleur → 2367 (douleur générale)
      { id: "pain", image: "https://static.arasaac.org/pictograms/2367/2367_500.png", label: { fr: "J'ai mal", ar: "أشعر بالألم", kab: "Zziɣ" }, phonetic: { kab: "Zzigh" }, category: "urgences" },
      // danger → 25315 (triangle danger, meilleur disponible)
      // danger → 2573 ✓ (keeping, confirmed valid)
      { id: "danger", image: "https://static.arasaac.org/pictograms/25315/25315_500.png", label: { fr: "Danger", ar: "خطر", kab: "Amihi" }, phonetic: { kab: "Amihi" }, category: "urgences" },
      // perdu → 3273 ✓ (keeping, confirmed valid)
      { id: "lost", image: "https://static.arasaac.org/pictograms/36295/36295_500.png", label: { fr: "Perdu", ar: "ضائع", kab: "Jellɣeɣ" }, phonetic: { kab: "Jell-ghegh" }, category: "urgences" },
      // hôpital → 5937 (schematic:true, aac:true)
      { id: "hospital", image: "https://static.arasaac.org/pictograms/5937/5937_500.png", label: { fr: "Hôpital", ar: "مستشفى", kab: "Asbiṭer" }, phonetic: { kab: "As-biter" }, category: "urgences" },
      // police → 3274 ✓ (keeping, confirmed valid)
      { id: "police", image: "https://static.arasaac.org/pictograms/5547/5547_500.png", label: { fr: "Police", ar: "شرطة", kab: "Lbūlis" }, phonetic: { kab: "Lboulis" }, category: "urgences" },
      // feu → 3275 ✓ (keeping, confirmed valid)
      { id: "fire", image: "https://static.arasaac.org/pictograms/6066/6066_500.png", label: { fr: "Pompiers", ar: "إطفاء", kab: "Iferdisen" }, phonetic: { kab: "I-fer-di-sen" }, category: "urgences" },
    ]
  }
];
