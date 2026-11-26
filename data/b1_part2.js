window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

/* ===================== B1 – Unit 6 ===================== */
CURRICULUM_UNITS.push({
  id: "b1-06",
  level: "B1",
  order: 6,
  title: "Relative clauses (defining)",
  subtitle: "Persone e luoghi speciali",
  canDo: "Sai descrivere e identificare persone, cose e luoghi con frasi relative (who, which, that, where, whose).",

  grammar: {
    title: "Defining relative clauses: who, which, that, where, whose",
    explanation: [
      "Una <b>defining relative clause</b> (frase relativa determinativa) aggiunge un'informazione <b>indispensabile</b> per capire di chi o di che cosa stiamo parlando. Se la togli, la frase perde il suo significato: <i>The woman <b>who lives next door</b> is a doctor</i> – quale donna? Proprio quella che abita accanto.",
      "In italiano usiamo quasi sempre <b>che</b> (o <i>il quale, cui</i>). In inglese, invece, il pronome cambia in base a ciò a cui si riferisce: <b>who</b> per le persone, <b>which</b> per cose e animali, <b>that</b> per persone <i>e</i> cose (molto comune nel parlato), <b>where</b> per i luoghi, <b>whose</b> per il possesso (= <i>il cui, la cui, i cui</i>).",
      "<b>Whose</b> è sempre seguito da un sostantivo: <i>That's the man <b>whose car</b> was stolen</i> (= l'uomo <i>la cui</i> macchina è stata rubata). Non confonderlo con <b>who's</b> (= who is / who has), che si pronuncia allo stesso modo!",
      "<b>Where</b> sostituisce <i>in which / at which</i>: <i>the town <b>where</b> I grew up</i> = <i>the town <b>which</b> I grew up <b>in</b></i>. Attenzione: se dopo il luogo c'è un verbo senza soggetto, si usa which/that: <i>the town <b>that</b> has a famous castle</i> (la città <i>che</i> ha...).",
      "<b>Omissione del pronome</b>: who/which/that si possono omettere quando sono <b>complemento oggetto</b>, cioè quando dopo il pronome arriva un nuovo soggetto. <i>The book (that) <b>I</b> bought</i> ✅ – il soggetto di <i>bought</i> è <i>I</i>. Ma <i>The man <b>who</b> called you</i>: qui <i>who</i> è il soggetto di <i>called</i> e <b>non</b> si può omettere. In italiano il <i>che</i> non si omette mai: è una differenza molto importante.",
      "Nelle defining relative clauses <b>non si usano virgole</b>. Inoltre la preposizione di solito va alla fine nel parlato: <i>the friend (who) I went on holiday <b>with</b></i> (l'amico <i>con cui</i> sono andato in vacanza). La forma <i>with whom</i> esiste, ma è molto formale."
    ],
    tables: [
      { caption: "Quale pronome relativo?", headers: ["Pronome", "Si riferisce a", "Esempio"],
        rows: [
          ["who", "persone", "the girl who sings in the band"],
          ["which", "cose, animali", "the film which won the prize"],
          ["that", "persone e cose (informale)", "the shop that sells vintage clothes"],
          ["where", "luoghi", "the café where we first met"],
          ["whose", "possesso (il cui / la cui)", "the boy whose dog is called Max"]
        ] },
      { caption: "Si può omettere il pronome?", headers: ["Funzione", "Esempio", "Omissione"],
        rows: [
          ["Soggetto (segue un verbo)", "the man who lives upstairs", "No ❌"],
          ["Oggetto (segue un soggetto)", "the man (who) I met yesterday", "Sì ✅"],
          ["Oggetto + preposizione", "the house (that) I was born in", "Sì ✅"]
        ] }
    ],
    examples: [
      { en: "My grandmother is the person who taught me to cook.", it: "Mia nonna è la persona che mi ha insegnato a cucinare." },
      { en: "This is the café where my parents first met.", it: "Questo è il bar dove i miei genitori si sono conosciuti." },
      { en: "I've got a friend whose brother is a famous chef.", it: "Ho un amico il cui fratello è uno chef famoso." },
      { en: "The village that I visited last summer was amazing.", it: "Il paesino che ho visitato l'estate scorsa era stupendo." },
      { en: "The village I visited last summer was amazing.", it: "Il paesino che ho visitato l'estate scorsa era stupendo. (pronome omesso)" },
      { en: "Is that the teacher who helped you with your exam?", it: "È quello l'insegnante che ti ha aiutato con l'esame?" },
      { en: "It's a beach which is only reachable by boat.", it: "È una spiaggia raggiungibile solo in barca." },
      { en: "She's the colleague I always have lunch with.", it: "È la collega con cui pranzo sempre." }
    ],
    tips: [
      "Errore tipico: <b>The man which lives here</b> ❌ → <b>The man who lives here</b> ✅ (which non si usa per le persone).",
      "Errore tipico: <b>the city where I visited</b> ❌ → <b>the city (that) I visited</b> ✅ (visit ha già un oggetto diretto: niente where).",
      "Non ripetere il pronome personale: <b>The book that I read it</b> ❌ → <b>The book that I read</b> ✅. Il relativo sostituisce già <i>it</i>.",
      "<b>whose</b> (il cui) ≠ <b>who's</b> (who is): <i>the girl <b>whose</b> mother is a pilot</i> / <i>the girl <b>who's</b> a pilot</i>."
    ]
  },

  vocabulary: [
    { en: "role model", it: "modello da seguire", ex: "My aunt was a role model who inspired me to study medicine." },
    { en: "hometown", it: "città natale", ex: "Verona is the hometown where I spent my childhood." },
    { en: "landmark", it: "monumento / punto di riferimento", ex: "The Colosseum is a landmark that everyone recognises." },
    { en: "close friend", it: "amico intimo", ex: "Giulia is a close friend I can always trust." },
    { en: "neighbourhood", it: "quartiere", ex: "I live in a neighbourhood where everybody knows each other." },
    { en: "to look up to", it: "ammirare, prendere come esempio", ex: "He's the coach I've always looked up to." },
    { en: "hidden gem", it: "piccolo tesoro nascosto", ex: "This little restaurant is a hidden gem that tourists never find." },
    { en: "peaceful", it: "tranquillo, sereno", ex: "It's a peaceful park where I go to read." },
    { en: "crowded", it: "affollato", ex: "I hate places that are crowded at the weekend." },
    { en: "to grow up", it: "crescere", ex: "That's the house where I grew up." },
    { en: "generous", it: "generoso", ex: "She's a generous person who always helps others." },
    { en: "view", it: "vista, panorama", ex: "We stayed in a hotel which had an incredible view of the lake." },
    { en: "memorable", it: "memorabile", ex: "Our trip to Sicily was the most memorable holiday I've ever had." },
    { en: "to remind (sb) of", it: "ricordare (a qualcuno) qualcosa", ex: "This is a song that reminds me of my first love." },
    { en: "to get on well with", it: "andare d'accordo con", ex: "He's a colleague I get on really well with." }
  ],

  exercises: [
    { type: "choice", q: "The woman ___ lives next door is a nurse.", options: ["which", "who", "where"], answer: 1,
      explain: "Per le persone si usa <b>who</b> (o that). <i>Which</i> è per le cose." },
    { type: "choice", q: "This is the restaurant ___ we had our first date.", options: ["which", "where", "whose"], answer: 1,
      explain: "Per un luogo in cui succede qualcosa si usa <b>where</b> (= in which)." },
    { type: "choice", q: "I met a man ___ daughter plays for the national team.", options: ["whose", "who's", "who"], answer: 0,
      explain: "<b>whose</b> + sostantivo esprime possesso: l'uomo <i>la cui</i> figlia..." },
    { type: "fill", q: "Have you seen the keys ___ were on the table? (pronome per cose)", answer: ["which", "that"],
      explain: "Per le cose si usa <b>which</b> o <b>that</b>. Qui è soggetto, quindi non si può omettere." },
    { type: "fill", q: "Rome is the city ___ I was born. (luogo)", answer: ["where"],
      explain: "<b>where</b> = in which: la città <i>dove</i> sono nato." },
    { type: "choice", q: "In which sentence can you leave out the relative pronoun?", options: ["The girl who called you is my sister.", "The film that I saw last night was boring.", "The bus which goes to the airport is late."], answer: 1,
      explain: "Si omette solo quando il pronome è oggetto: <i>The film (that) <b>I</b> saw</i> – dopo <i>that</i> c'è un nuovo soggetto." },
    { type: "fill", q: "That's the boy ___ bike was stolen yesterday.", answer: ["whose"],
      explain: "Possesso: il ragazzo <i>la cui</i> bici è stata rubata → <b>whose</b>." },
    { type: "order", words: ["the", "teacher", "She's", "I", "up", "to", "look"], answer: "She's the teacher I look up to",
      it: "È l'insegnante che ammiro." },
    { type: "order", words: ["is", "the", "This", "village", "where", "grew", "my", "up", "father"], answer: "This is the village where my father grew up",
      it: "Questo è il paese dove è cresciuto mio padre." },
    { type: "translate", it: "Il libro che mi hai prestato è fantastico.", answer: ["The book you lent me is fantastic", "The book that you lent me is fantastic", "The book which you lent me is fantastic", "The book you lent me is amazing", "The book that you lent me is amazing", "The book which you lent me is amazing", "The book you lent me is great", "The book that you lent me is great", "The book which you lent me is great"],
      explain: "Il pronome è oggetto (soggetto di lent è <i>you</i>), quindi that/which si possono omettere." },
    { type: "translate", it: "Ho un'amica il cui padre è un pilota.", answer: ["I have a friend whose father is a pilot", "I've got a friend whose father is a pilot", "I have got a friend whose father is a pilot", "I've a friend whose father is a pilot", "I have a friend whose dad is a pilot", "I've got a friend whose dad is a pilot"],
      explain: "<i>il cui</i> = <b>whose</b> + sostantivo." },
    { type: "translate", it: "Conosci qualcuno che parla giapponese?", answer: ["Do you know anyone who speaks Japanese", "Do you know anybody who speaks Japanese", "Do you know someone who speaks Japanese", "Do you know somebody who speaks Japanese", "Do you know anyone that speaks Japanese", "Do you know anybody that speaks Japanese", "Do you know someone that speaks Japanese", "Do you know somebody that speaks Japanese"],
      explain: "Qui <b>who</b> è soggetto di <i>speaks</i>: non si può omettere." }
  ],

  reading: {
    title: "The place that changed my life",
    text: "Everyone has a place which means more to them than any other. For me, it's a small fishing village in Puglia where my grandparents lived. It isn't a famous landmark and you won't find it in many guidebooks, but it's the place where I learned the most important lessons of my life.\n\nMy grandfather was a fisherman who got up every morning at four o'clock. He was the person who taught me to swim, to be patient and to respect the sea. My grandmother, whose cooking was famous in the whole village, ran a tiny restaurant that only had six tables. People who came for lunch often stayed until the evening, talking and laughing.\n\nThe house they lived in was right next to the harbour. From my bedroom I had a view that I still remember perfectly: blue water, colourful boats and old men who were mending their nets. In the summer the village was never crowded, because the tourists who visited Puglia usually preferred the bigger towns.\n\nToday the restaurant is closed and my grandparents are no longer there. But whenever I need to feel calm, I close my eyes and go back to the place I loved most. It's a hidden gem that I will never forget, and the people I met there are still the role models I look up to.",
    glossary: [
      { en: "fishing village", it: "villaggio di pescatori" },
      { en: "guidebook", it: "guida turistica" },
      { en: "to run (ran) a restaurant", it: "gestire un ristorante" },
      { en: "harbour", it: "porto" },
      { en: "to mend", it: "riparare, rammendare" },
      { en: "nets", it: "reti (da pesca)" },
      { en: "whenever", it: "ogni volta che" }
    ],
    questions: [
      { q: "Why is the village special for the writer?", options: ["It's a famous tourist destination.", "Her grandparents lived there and she learned important lessons.", "She was born in a big house there."], answer: 1 },
      { q: "What did the grandfather teach the writer?", options: ["To cook and to fish", "To swim, to be patient and to respect the sea", "To mend nets and drive a boat"], answer: 1 },
      { q: "What was the grandmother famous for?", options: ["Her cooking", "Her colourful boat", "Her big restaurant"], answer: 0 },
      { q: "Why wasn't the village crowded in summer?", options: ["It was too hot.", "Tourists usually preferred the bigger towns.", "The restaurant was closed."], answer: 1 },
      { q: "What does the writer do when she needs to feel calm?", options: ["She goes back to the village by train.", "She cooks her grandmother's recipes.", "She closes her eyes and imagines the village."], answer: 2 }
    ]
  },

  listening: {
    title: "Old photos",
    dialogue: [
      { speaker: "A", name: "Emma", text: "What are you looking at? Are those old photos?" },
      { speaker: "B", name: "Paolo", text: "Yes, I found them in a box. Look, this is the house where I grew up." },
      { speaker: "A", name: "Emma", text: "It's lovely! And who's the man in the hat?" },
      { speaker: "B", name: "Paolo", text: "That's my uncle Franco. He's the person who taught me to play the guitar." },
      { speaker: "A", name: "Emma", text: "And the woman next to him?" },
      { speaker: "B", name: "Paolo", text: "That's Mrs Ricci, our neighbour. She's the lady whose dog bit me when I was six!" },
      { speaker: "A", name: "Emma", text: "Oh no! Poor you. What about this one? Where was it taken?" },
      { speaker: "B", name: "Paolo", text: "That's the beach we used to go to every August. It was a place that nobody else knew about." },
      { speaker: "A", name: "Emma", text: "It looks so peaceful. Is it still like that?" },
      { speaker: "B", name: "Paolo", text: "Not really. Now there's a big hotel which has completely ruined the view." },
      { speaker: "A", name: "Emma", text: "That's a shame. We should find a new hidden gem for this summer." },
      { speaker: "B", name: "Paolo", text: "Good idea! I know someone who could help us." }
    ],
    questions: [
      { q: "Who taught Paolo to play the guitar?", options: ["His neighbour", "His uncle Franco", "His father"], answer: 1 },
      { q: "What happened when Paolo was six?", options: ["Mrs Ricci's dog bit him.", "He moved to a new house.", "He lost his guitar."], answer: 0 },
      { q: "Why is the beach different now?", options: ["It's always crowded with tourists.", "A big hotel has ruined the view.", "It's closed to the public."], answer: 1 }
    ],
    dictation: [
      "This is the house where I grew up.",
      "He's the person who taught me to play the guitar.",
      "Now there's a big hotel which has completely ruined the view."
    ]
  },

  speaking: {
    phrases: [
      "My best friend is someone who always makes me laugh.",
      "This is the town where I spent every summer as a child.",
      "I've got a neighbour whose cat sleeps on my balcony.",
      "The film I saw last night was really moving.",
      "She's the teacher I've always looked up to."
    ],
    prompt: "Descrivi una persona e un luogo speciali per te. Usa almeno una frase con who, una con where e una con whose (o con il pronome omesso).",
    model: "The person who has influenced me the most is my aunt Laura. She's a doctor who works in a small hospital in the mountains, and she's someone I've always looked up to. A place that is very special to me is Lake Garda, where we spent every summer when I was a child. We stayed with a family whose house had a garden right on the water. It's the place I go back to whenever I need to relax."
  },

  conversation: {
    scenario: "Un'amica inglese ti chiede di parlarle della tua città e delle persone importanti della tua vita.",
    aiRole: "Kate, a curious English friend who wants to know about the learner's hometown and important people in their life",
    goal: "Descrivi almeno un luogo e una persona usando frasi relative (who, which, that, where, whose).",
    offline: [
      { bot: "So, tell me about your hometown. What's it like?", expect: ["town", "city", "village", "where", "which", "that"], hint: "It's a small town which is famous for its old castle." },
      { bot: "Is there a place there that you really love?", expect: ["where", "place", "park", "café", "beach", "that", "which"], hint: "Yes, there's a little park where I used to play with my friends." },
      { bot: "That sounds lovely. Who is someone that's important in your life?", expect: ["who", "that", "my", "friend", "mother", "father", "is"], hint: "My grandmother is the person who taught me to cook." },
      { bot: "Why is that person so special to you?", expect: ["because", "who", "always", "taught", "helped", "is"], hint: "Because she's someone who always listens to me." },
      { bot: "Do you know anyone whose job is really unusual?", expect: ["whose", "who", "friend", "job", "works", "yes", "no"], hint: "Yes, I have a friend whose job is testing video games." },
      { bot: "Ha! Last question: what's the best restaurant you've ever been to?", expect: ["restaurant", "where", "that", "which", "i've", "the best"], hint: "The best restaurant I've ever been to is a tiny place in Naples where they make amazing pizza." }
    ]
  }
});

/* ===================== B1 – Unit 7 ===================== */
CURRICULUM_UNITS.push({
  id: "b1-07",
  level: "B1",
  order: 7,
  title: "Reported speech: affermazioni",
  subtitle: "Notizie e pettegolezzi",
  canDo: "Sai riferire ciò che altre persone hanno detto, usando say e tell e cambiando correttamente tempi verbali ed espressioni di tempo e luogo.",

  grammar: {
    title: "Reported speech (statements): say, tell e backshift",
    explanation: [
      "Il <b>reported speech</b> (discorso indiretto) serve a riferire le parole di qualcuno senza citarle alla lettera. Come in italiano, quando il verbo introduttivo è al passato (<i>said, told</i>), il tempo verbale della frase riferita <b>fa un passo indietro</b>: è il cosiddetto <b>backshift</b>. <i>\u201cI'm tired\u201d</i> → <i>She said (that) she <b>was</b> tired</i> (Ha detto che <i>era</i> stanca).",
      "<b>Say vs tell</b>: è l'errore più comune per gli italiani, perché in italiano abbiamo solo <i>dire</i>. <b>Tell</b> vuole sempre la persona a cui si parla, senza preposizione: <i>He <b>told me</b> that...</i>. <b>Say</b> non vuole la persona; se proprio la vuoi aggiungere serve <b>to</b>: <i>He <b>said</b> (to me) that...</i>. Quindi <i>He said me</i> ❌ e <i>He told that</i> ❌ sono sbagliati.",
      "Il backshift funziona così: present simple → past simple; present continuous → past continuous; present perfect e past simple → <b>past perfect</b>; <b>will → would</b>; <b>can → could</b>; <b>may → might</b>; <b>must → had to</b>. I modali <i>would, could, should, might</i> non cambiano.",
      "Cambiano anche <b>pronomi</b>, <b>tempo</b> e <b>luogo</b>, perché il punto di vista è diverso: <i>now → then</i>, <i>today → that day</i>, <i>tomorrow → the next day / the following day</i>, <i>yesterday → the day before / the previous day</i>, <i>next week → the following week</i>, <i>last week → the week before</i>, <i>ago → before</i>, <i>here → there</i>, <i>this → that</i>. Anche in italiano diciamo <i>il giorno dopo</i> invece di <i>domani</i>.",
      "Il backshift <b>non è obbligatorio</b> se ciò che è stato detto è <b>ancora vero</b> o se il verbo introduttivo è al presente: <i>She says she <b>is</b> pregnant</i>; <i>He told me he <b>lives</b> in London</i> (e ci vive ancora). <b>That</b> dopo say/tell si omette spesso nel parlato.",
      "Altri verbi utili per riferire, più precisi di <i>say</i>: <b>explain</b> (spiegare), <b>admit</b> (ammettere), <b>promise</b> (promettere), <b>mention</b> (accennare), <b>claim</b> (sostenere), <b>complain</b> (lamentarsi), <b>reply</b> (rispondere). Tutti funzionano come <i>say</i>: <i>She admitted (that) she had lied</i>."
    ],
    tables: [
      { caption: "Backshift dei tempi verbali", headers: ["Discorso diretto", "Discorso indiretto", "Esempio"],
        rows: [
          ["present simple", "past simple", "\u201cI love it.\u201d → She said she loved it."],
          ["present continuous", "past continuous", "\u201cI'm working.\u201d → He said he was working."],
          ["present perfect", "past perfect", "\u201cI've finished.\u201d → She said she had finished."],
          ["past simple", "past perfect", "\u201cI saw him.\u201d → He said he had seen him."],
          ["will / can", "would / could", "\u201cI'll call.\u201d → She said she would call."],
          ["must / may", "had to / might", "\u201cI must go.\u201d → He said he had to go."]
        ] },
      { caption: "Espressioni di tempo e luogo", headers: ["Diretto", "Indiretto"],
        rows: [
          ["now", "then / at that moment"],
          ["today / tonight", "that day / that night"],
          ["tomorrow", "the next day / the following day"],
          ["yesterday", "the day before / the previous day"],
          ["next week / last week", "the following week / the week before"],
          ["here / this", "there / that"]
        ] }
    ],
    examples: [
      { en: "\u201cI'm getting married.\u201d → Sara said she was getting married.", it: "Sara ha detto che si sposava." },
      { en: "\u201cI've lost my job.\u201d → Tom told me he had lost his job.", it: "Tom mi ha detto che aveva perso il lavoro." },
      { en: "\u201cI'll be there tomorrow.\u201d → She said she would be there the next day.", it: "Ha detto che sarebbe stata lì il giorno dopo." },
      { en: "\u201cWe can't come.\u201d → They told us they couldn't come.", it: "Ci hanno detto che non potevano venire." },
      { en: "\u201cI met him yesterday.\u201d → He said he had met him the day before.", it: "Ha detto che l'aveva incontrato il giorno prima." },
      { en: "\u201cI must leave now.\u201d → She said she had to leave then.", it: "Ha detto che doveva andarsene in quel momento." },
      { en: "He admitted that he had broken the window.", it: "Ha ammesso di aver rotto la finestra." },
      { en: "My sister says she wants to move to Spain.", it: "Mia sorella dice che vuole trasferirsi in Spagna. (nessun backshift: verbo al presente)" }
    ],
    tips: [
      "Errore tipico: <b>She said me that...</b> ❌ → <b>She told me that...</b> ✅ oppure <b>She said that...</b> ✅",
      "Errore tipico: <b>He told that he was busy</b> ❌ → <b>He told <i>us</i> that he was busy</b> ✅ (tell vuole la persona).",
      "Ricorda: <b>will → would</b>. In italiano il futuro nel passato diventa condizionale composto (<i>avrebbe chiamato</i>), in inglese basta <b>would + verbo base</b>: <i>He said he <b>would call</b></i>.",
      "Espressioni fisse con <b>tell</b>: <i>tell the truth</i>, <i>tell a lie</i>, <i>tell a story</i>, <i>tell a joke</i>. Mai <i>say the truth</i> ❌."
    ]
  },

  vocabulary: [
    { en: "gossip", it: "pettegolezzo / pettegolo", ex: "Don't tell Mark anything – he loves gossip." },
    { en: "rumour", it: "voce, diceria", ex: "There's a rumour that the boss is leaving." },
    { en: "headline", it: "titolo (di giornale)", ex: "The headline said the president had resigned." },
    { en: "breaking news", it: "ultim'ora", ex: "We interrupt this programme for some breaking news." },
    { en: "to announce", it: "annunciare", ex: "The company announced that it would close two factories." },
    { en: "to admit", it: "ammettere", ex: "He admitted that he had made a mistake." },
    { en: "to claim", it: "sostenere, affermare", ex: "She claimed that she had never seen the man before." },
    { en: "to deny", it: "negare", ex: "The actor denied that he was getting divorced." },
    { en: "to find out", it: "scoprire, venire a sapere", ex: "I found out that they had been dating for months." },
    { en: "to keep a secret", it: "mantenere un segreto", ex: "Can you keep a secret? Anna is pregnant!" },
    { en: "to spread", it: "diffondere, diffondersi", ex: "The news spread quickly around the office." },
    { en: "apparently", it: "a quanto pare, sembra che", ex: "Apparently, they're moving to Australia." },
    { en: "to get engaged", it: "fidanzarsi (ufficialmente)", ex: "Luca told me he had got engaged." },
    { en: "to break up", it: "lasciarsi, rompere", ex: "She said they had broken up last month." },
    { en: "source", it: "fonte", ex: "A reliable source told the newspaper the story was true." }
  ],

  exercises: [
    { type: "choice", q: "She ___ me that she was tired.", options: ["said", "told", "says"], answer: 1,
      explain: "Con la persona (me) subito dopo si usa <b>told</b>. <i>said me</i> è sbagliato." },
    { type: "choice", q: "He ___ that he would be late.", options: ["told", "said", "told to"], answer: 1,
      explain: "Senza la persona si usa <b>said</b>. <i>Told</i> vuole sempre un complemento: <i>told me/us/her</i>." },
    { type: "choice", q: "\u201cI'm watching TV.\u201d → She said she ___ TV.", options: ["is watching", "was watching", "had watched"], answer: 1,
      explain: "Present continuous → <b>past continuous</b>." },
    { type: "fill", q: "\u201cI will help you.\u201d → He said he ___ help me.", answer: ["would"],
      explain: "Nel discorso indiretto <b>will</b> diventa <b>would</b>." },
    { type: "fill", q: "\u201cI've seen that film.\u201d → Anna said she ___ seen that film.", answer: ["had", "'d"],
      explain: "Present perfect → <b>past perfect</b> (had + participio)." },
    { type: "choice", q: "\u201cI'll call you tomorrow.\u201d → She said she would call me ___.", options: ["tomorrow", "the next day", "the day before"], answer: 1,
      explain: "<i>tomorrow</i> → <b>the next day / the following day</b>." },
    { type: "fill", q: "\u201cI can't swim.\u201d → My cousin told me he ___ swim.", answer: ["couldn't", "could not"],
      explain: "<b>can't → couldn't</b>." },
    { type: "order", words: ["told", "She", "us", "had", "she", "up", "broken", "with", "him"], answer: "She told us she had broken up with him",
      it: "Ci ha detto che l'aveva lasciato." },
    { type: "order", words: ["said", "He", "that", "had", "to", "he", "work", "late"], answer: "He said that he had to work late",
      it: "Ha detto che doveva lavorare fino a tardi." },
    { type: "translate", it: "Mi ha detto che il suo capo se ne andava.", answer: ["He told me his boss was leaving", "He told me that his boss was leaving", "She told me her boss was leaving", "She told me that her boss was leaving"],
      explain: "Persona dopo il verbo → <b>told me</b>; present continuous → past continuous." },
    { type: "translate", it: "Ha detto che sarebbe arrivata il giorno dopo.", answer: ["She said she would arrive the next day", "She said that she would arrive the next day", "She said she would arrive the following day", "She said that she would arrive the following day", "She said she'd arrive the next day", "She said that she'd arrive the next day", "She said she'd arrive the following day", "She said that she'd arrive the following day", "She said she would come the next day", "She said she would come the following day", "She said that she would come the next day", "She said that she would come the following day"],
      explain: "Futuro nel passato: <b>would + verbo base</b>; <i>domani</i> → <b>the next/following day</b>." },
    { type: "translate", it: "Hanno ammesso di aver detto una bugia.", answer: ["They admitted that they had told a lie", "They admitted they had told a lie", "They admitted that they'd told a lie", "They admitted they'd told a lie", "They admitted that they had lied", "They admitted they had lied", "They admitted having lied", "They admitted having told a lie", "They admitted to lying", "They admitted lying"],
      explain: "<b>admit (that)</b> + past perfect. Ricorda: <b>tell a lie</b>, non <i>say a lie</i>." }
  ],

  reading: {
    title: "Office gossip",
    text: "Last Monday started like any other day at the office, until Jenny from Marketing arrived with some news. She told everyone in the kitchen that she had seen our manager, Mr Hayes, leaving a job interview at another company. She said she was sure it was him because he was wearing his famous yellow tie.\n\nBy lunchtime the rumour had spread to every floor. Dan from IT claimed that Mr Hayes had been unhappy for months. Rachel said she had heard that he was moving to New York. Someone even said that the whole department would close the following month. I was a bit worried, I must admit, because I had just bought a flat.\n\nOn Wednesday, Mr Hayes called a meeting. Everyone was nervous. He explained that he had something important to announce. Then he smiled and told us that he wasn't leaving at all. He said he had visited the other company because his daughter worked there and they had had lunch together. He also mentioned that the yellow tie had been a birthday present from her.\n\nThere was a long silence. Finally, Jenny admitted that she had probably made a mistake. Mr Hayes laughed and said that he would forgive her, but only if she brought cakes for everyone the next day. She did, and they were delicious. Since then, our office has been a little more careful about gossip.",
    glossary: [
      { en: "to spread", it: "diffondersi" },
      { en: "to claim", it: "sostenere, affermare" },
      { en: "flat", it: "appartamento" },
      { en: "to call a meeting", it: "convocare una riunione" },
      { en: "to mention", it: "accennare, menzionare" },
      { en: "to forgive", it: "perdonare" },
      { en: "careful", it: "attento, prudente" }
    ],
    questions: [
      { q: "What did Jenny say she had seen?", options: ["Mr Hayes buying a yellow tie", "Mr Hayes leaving a job interview at another company", "Mr Hayes having lunch in New York"], answer: 1 },
      { q: "Why was the narrator worried?", options: ["He had just bought a flat.", "He had lost his job.", "He had argued with Jenny."], answer: 0 },
      { q: "Why had Mr Hayes visited the other company?", options: ["He wanted a new job.", "He had lunch with his daughter, who worked there.", "He had a meeting with a client."], answer: 1 },
      { q: "What did Mr Hayes ask Jenny to do?", options: ["Apologise to everyone by email", "Bring cakes for everyone the next day", "Leave the company"], answer: 1 },
      { q: "What is the main message of the story?", options: ["Rumours are often wrong.", "Managers often change jobs.", "Yellow ties are unlucky."], answer: 0 }
    ]
  },

  listening: {
    title: "Have you heard the news?",
    dialogue: [
      { speaker: "A", name: "Chloe", text: "Have you heard the news about Marco and Elena?" },
      { speaker: "B", name: "Luca", text: "No, what happened? Tell me everything!" },
      { speaker: "A", name: "Chloe", text: "Well, Elena told me yesterday that they had got engaged." },
      { speaker: "B", name: "Luca", text: "Really? But last month Marco said he wasn't ready for a serious relationship." },
      { speaker: "A", name: "Chloe", text: "I know! Apparently he changed his mind. Elena said he had proposed in Paris." },
      { speaker: "B", name: "Luca", text: "How romantic! Did she say when the wedding is?" },
      { speaker: "A", name: "Chloe", text: "She said they would probably get married next summer." },
      { speaker: "B", name: "Luca", text: "Wow. And did she tell you where?" },
      { speaker: "A", name: "Chloe", text: "She said they were thinking of a small village in Tuscany." },
      { speaker: "B", name: "Luca", text: "Perfect. But wait, are we supposed to know this?" },
      { speaker: "A", name: "Chloe", text: "Oh no. She told me it was a secret until Saturday!" },
      { speaker: "B", name: "Luca", text: "Don't worry, I can keep a secret. I promise." }
    ],
    questions: [
      { q: "What did Elena tell Chloe?", options: ["She had broken up with Marco.", "She and Marco had got engaged.", "She was moving to Paris."], answer: 1 },
      { q: "What had Marco said last month?", options: ["He wasn't ready for a serious relationship.", "He wanted to get married in Tuscany.", "He was going to Paris."], answer: 0 },
      { q: "What problem does Chloe realise at the end?", options: ["She forgot the date of the wedding.", "The news was supposed to be a secret.", "Luca doesn't know Elena."], answer: 1 }
    ],
    dictation: [
      "Elena told me yesterday that they had got engaged.",
      "She said they would probably get married next summer.",
      "She told me it was a secret until Saturday."
    ]
  },

  speaking: {
    phrases: [
      "She told me she had found a new job.",
      "He said he would call me the next day.",
      "They said they couldn't come to the party.",
      "My brother admitted that he had broken my phone.",
      "Apparently, the news spread very quickly."
    ],
    prompt: "Racconta una notizia o un pettegolezzo che hai sentito di recente (anche inventato). Riferisci almeno tre frasi dette da altre persone usando said e told.",
    model: "Last week my friend Giorgia told me some incredible news. She said she had won a trip to Japan in a radio competition! At first I didn't believe her, but she told me she had already received the tickets. She said she was leaving the following month and that she would stay there for two weeks. She also said she would bring me a present, so I'm really happy for her."
  },

  conversation: {
    scenario: "Al bar, un collega inglese vuole sapere cosa si dice in ufficio. Riferisci ciò che hanno detto gli altri colleghi.",
    aiRole: "Ben, a chatty British colleague who loves office news and gossip",
    goal: "Riferisci almeno tre affermazioni usando say/tell e il backshift dei tempi.",
    offline: [
      { bot: "Hey! Any news from the meeting this morning?", expect: ["said", "told", "she", "he", "yes", "the boss"], hint: "Yes! The boss said that the company was opening a new office." },
      { bot: "No way! Did she say where the new office will be?", expect: ["said", "told", "it", "would", "was", "in"], hint: "She said it would be in Barcelona." },
      { bot: "Interesting. And what did Sarah tell you yesterday?", expect: ["told", "said", "she", "had", "was"], hint: "She told me she had found a new job." },
      { bot: "Really? Is she leaving then?", expect: ["said", "told", "she", "would", "leaving", "next"], hint: "She said she would leave the following month." },
      { bot: "Wow, lots of changes. Did anyone say anything about our team?", expect: ["said", "told", "nothing", "no", "would", "we"], hint: "Mark told us that our team would get two new people." },
      { bot: "Great. Can you keep all this a secret for now?", expect: ["yes", "of course", "sure", "promise", "keep"], hint: "Of course! I promise I won't tell anyone." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b1-08",
  level: "B1",
  order: 8,
  title: "Gerundio (-ing) e infinito (to)",
  subtitle: "Scelte, progetti e tempo libero",
  canDo: "Sai scegliere correttamente tra la forma in -ing e l'infinito con to dopo i verbi principali, le preposizioni e gli aggettivi.",
  grammar: {
    title: "Verb patterns: Gerund (-ing) vs Infinitive (to + verb)",
    explanation: [
      "Quando in inglese due verbi sono uno dopo l'altro (es. 'voglio andare', 'finisco di lavorare'), il secondo verbo può andare all'<b>infinito con to</b> (<i>to go</i>) oppure al <b>gerundio in -ing</b> (<i>working</i>) a seconda del primo verbo.",
      "Usiamo il <b>gerundio (-ing)</b>: <b>1)</b> Dopo i verbi di gradimento, inizio/fine o abitudine: <b>enjoy, mind, finish, avoid, suggest, keep, miss, fancy, can't stand, spend time</b> (<i>I enjoy cooking; Do you mind waiting?</i>); <b>2)</b> <b>Sempre dopo qualsiasi preposizione</b> (<i>interested in learning, good at swimming, before leaving, without saying, look forward to seeing</i>); <b>3)</b> Quando il verbo è il soggetto della frase (<i>Swimming is good for your back</i>).",
      "Usiamo l'<b>infinito (to + base)</b>: <b>1)</b> Dopo verbi di intenzione, decisione o futuro: <b>want, would like, decide, hope, plan, promise, offer, refuse, manage, afford, learn, seem, expect</b> (<i>We decided to leave; I can't afford to buy it</i>); <b>2)</b> Dopo gli aggettivi (<i>It's easy to understand; nice to meet you</i>); <b>3)</b> Per esprimere lo scopo ('per fare qualcosa': <i>I went to the shop to buy milk</i> — mai <i>for buy</i>!)."
    ],
    tables: [
      {
        caption: "Verbi seguiti da -ing vs Verbi seguiti da to + infinito",
        headers: ["Seguiti da -ing", "Seguiti da to + infinito", "Cambio di significato (-ing vs to)"],
        rows: [
          ["enjoy, mind, finish, avoid", "want, would like, decide, plan", "remember doing (ricordo di averlo fatto) vs remember to do (ricordati di farlo)"],
          ["suggest, keep, miss, practise", "hope, promise, offer, refuse", "stop doing (smettere un'abitudine) vs stop to do (fermarsi per fare)"],
          ["Dopo preposizioni (in, at, for, of, without, before, after, look forward to)", "manage, afford, learn, seem, expect + dopo aggettivi (happy to...)", "try doing (fare un esperimento) vs try to do (sforzarsi di fare)"]
        ]
      }
    ],
    examples: [
      { en: "Would you mind opening the window?", it: "Ti dispiacerebbe aprire la finestra?" },
      { en: "He suggested going to the new Thai restaurant.", it: "Ha suggerito di andare al nuovo ristorante thailandese." },
      { en: "After ten minutes of trying, we managed to open the door.", it: "Dopo dieci minuti di tentativi, siamo riusciti ad aprire la porta." },
      { en: "She left the party without saying goodbye.", it: "È andata via dalla festa senza salutare. (dopo preposizione → -ing)" },
      { en: "I'm really looking forward to meeting your family.", it: "Non vedo l'ora di conoscere la tua famiglia. (qui to è preposizione!)" },
      { en: "Please remember to lock the door when you go out.", it: "Per favore ricordati di chiudere a chiave la porta quando esci." }
    ],
    tips: [
      "Trappola numero 1 per gli italiani: per dire lo scopo ('Sono andato a Londra <b>per imparare</b> l'inglese') in inglese si usa <b>to + infinito</b>, mai <i>for</i>: <b>I went to London to learn English</b> ✅ (mai <i>for learn / for learning</i> ❌).",
      "Trappola numero 2: in <b>look forward to</b> ('non vedere l'ora di'), la parolina <i>to</i> è una <b>preposizione</b>! Quindi vuole <b>-ing</b>: <b>I look forward to hearing from you</b> ✅.",
      "Dopo <b>suggest</b> non si usa mai <i>to</i>: <b>He suggested going</b> oppure <b>He suggested that we go</b> ✅ (mai <i>He suggested me to go</i> ❌)."
    ]
  },
  vocabulary: [
    { en: "enjoy (+ -ing)", it: "divertirsi a / apprezzare", ex: "I really enjoy working with a team." },
    { en: "don't mind (+ -ing)", it: "non avere problemi a", ex: "I don't mind doing the washing-up." },
    { en: "can't stand (+ -ing)", it: "non sopportare", ex: "She can't stand waiting in queues." },
    { en: "avoid (+ -ing)", it: "evitare di", ex: "Try to avoid driving at rush hour." },
    { en: "suggest (+ -ing)", it: "suggerire di", ex: "Marco suggested taking a taxi." },
    { en: "keep (+ -ing)", it: "continuare a", ex: "Keep practising and you'll improve!" },
    { en: "look forward to (+ -ing)", it: "non vedere l'ora di", ex: "We look forward to seeing you." },
    { en: "manage (+ to)", it: "riuscire a (con impegno)", ex: "Did you manage to catch the train?" },
    { en: "afford (+ to)", it: "potersi permettere di", ex: "We can't afford to go on holiday twice." },
    { en: "refuse (+ to)", it: "rifiutarsi di", ex: "He refused to answer my question." },
    { en: "pretend (+ to)", it: "fingere di (non 'pretendere'!)", ex: "The child pretended to be asleep." },
    { en: "give up (+ -ing)", it: "smettere di / rinunciare a", ex: "My uncle gave up smoking five years ago." }
  ],
  exercises: [
    { type: "choice", q: "Do you mind ___ for me outside for five minutes?", options: ["to wait", "waiting", "wait"], answer: 1, explain: "<b>Mind</b> è sempre seguito dalla forma in <b>-ing</b>." },
    { type: "choice", q: "We finally managed ___ two tickets for the final.", options: ["getting", "to get", "get"], answer: 1, explain: "<b>Manage</b> ('riuscire a') vuole sempre <b>to + infinito</b>." },
    { type: "choice", q: "I'm really looking forward to ___ my holidays next week.", options: ["start", "starting", "to start"], answer: 1, explain: "In <b>look forward to</b>, <i>to</i> è preposizione → <b>starting</b>." },
    { type: "choice", q: "She went to the library ___ for her history exam.", options: ["for study", "for studying", "to study"], answer: 2, explain: "L'infinito di scopo ('per studiare') si rende con <b>to + verbo base</b>." },
    { type: "fill", q: "He left the restaurant without ___ for his coffee. (pay)", answer: ["paying"], explain: "Dopo una preposizione (<i>without</i>) il verbo va sempre in <b>-ing</b>." },
    { type: "fill", q: "What did you decide ___ for your birthday? (do)", answer: ["to do"], explain: "<b>Decide</b> è seguito da <b>to + infinito</b>." },
    { type: "order", words: ["He", "suggested", "meeting", "in", "front", "of", "the", "cinema"], answer: "He suggested meeting in front of the cinema", it: "Ha suggerito di incontrarci davanti al cinema." },
    { type: "order", words: ["Please", "remember", "to", "send", "that", "email", "today"], answer: "Please remember to send that email today", it: "Per favore ricordati di mandare quell'email oggi." },
    { type: "order", words: ["Learning", "a", "foreign", "language", "takes", "patience"], answer: "Learning a foreign language takes patience", it: "Imparare una lingua straniera richiede pazienza." },
    { type: "translate", it: "Non vedo l'ora di rivederti.", answer: ["I look forward to seeing you again", "I'm looking forward to seeing you again", "I am looking forward to seeing you again"], explain: "<b>look forward to seeing you</b>." },
    { type: "translate", it: "Siamo riusciti a trovare un parcheggio.", answer: ["We managed to find a parking space", "We managed to find a parking spot", "We managed to find a car park"], explain: "<i>Riuscire a</i> (in un'occasione specifica) = <b>manage to</b>." }
  ],
  reading: {
    title: "Finding time for a new hobby",
    text: "Last autumn, I realised that I was spending almost three hours every evening scrolling on my phone. I decided to change my routine and promised myself to learn something manual instead.\n\nAt first, my sister suggested joining a running club with her, but I can't stand running in the cold rain! Then I walked past a small pottery studio near my office. Through the window, I saw a group of people laughing and shaping bowls out of clay. Without thinking twice, I went inside to ask for information.\n\nNow I go there every Wednesday evening. At the beginning it wasn't easy to centre the clay on the wheel, and I kept making crooked cups! However, the teacher told me not to give up, and last week I finally managed to make a set of four coffee mugs. I'm already looking forward to painting them next Wednesday!",
    glossary: [
      { en: "scroll", it: "scorrere lo schermo" },
      { en: "pottery", it: "ceramica" },
      { en: "clay", it: "argilla / creta" },
      { en: "without thinking twice", it: "senza pensarci due volte" },
      { en: "wheel", it: "tornio (o ruota)" },
      { en: "crooked", it: "storto" }
    ],
    questions: [
      { q: "What did the writer decide to change last autumn?", options: ["His job", "Spending three hours every evening scrolling on his phone", "His flat"], answer: 1 },
      { q: "Why didn't he join the running club?", options: ["He can't stand running in the cold rain", "It was too expensive", "He broke his foot"], answer: 0 },
      { q: "What kept happening when he started pottery?", options: ["He kept arriving late", "He kept making crooked cups", "He kept breaking the wheel"], answer: 1 },
      { q: "What is he looking forward to doing next Wednesday?", options: ["Painting the four coffee mugs he made", "Buying a new phone", "Going for a run"], answer: 0 }
    ]
  },
  listening: {
    title: "Making weekend plans",
    dialogue: [
      { speaker: "A", name: "Clara", text: "Hi Ben! Have you finished writing your report for Monday?" },
      { speaker: "B", name: "Ben", text: "Yes, I finally managed to finish it ten minutes ago! I really need to get some fresh air now." },
      { speaker: "A", name: "Clara", text: "Me too. Do you fancy going for a walk by the river?" },
      { speaker: "B", name: "Ben", text: "I'd love to! Oh, before leaving, I promised to return these books to the library on High Street." },
      { speaker: "A", name: "Clara", text: "No problem, I don't mind walking past the library. And after that, I suggest stopping at the Italian bakery." },
      { speaker: "B", name: "Ben", text: "Great idea! Just remember to bring your umbrella — it looks like rain." }
    ],
    questions: [
      { q: "What has Ben just finished doing?", options: ["Writing his report for Monday", "Cleaning his kitchen", "Reading a novel"], answer: 0 },
      { q: "What did Ben promise to do before their walk?", options: ["Wash his car", "Return some books to the library", "Call his boss"], answer: 1 },
      { q: "Where does Clara suggest stopping afterwards?", options: ["At the Italian bakery", "At the supermarket", "At the gym"], answer: 0 }
    ],
    dictation: [
      "Have you finished writing your report?",
      "I don't mind walking past the library.",
      "Remember to bring your umbrella."
    ]
  },
  speaking: {
    phrases: [
      "I really enjoy cooking for my friends at the weekend.",
      "Do you mind closing the door, please?",
      "We finally managed to find a table at the restaurant.",
      "I'm looking forward to seeing you next month.",
      "She went to Dublin to improve her English."
    ],
    prompt: "Parla del tuo tempo libero usando: 1) una cosa che ti piace molto fare (enjoy + -ing); 2) una cosa che non sopporti (can't stand + -ing); 3) qualcosa che hai deciso di imparare o fare quest'anno (decide/plan/hope + to).",
    model: "In my free time, I really enjoy walking in the hills and taking photos. On the other hand, I can't stand doing the ironing or waiting in traffic! This year I've decided to improve my English, and I'm looking forward to using it on my next trip."
  },
  conversation: {
    scenario: "Chiacchieri con una collega inglese delle vostre passioni, di cosa non sopportate e dei progetti per il weekend.",
    aiRole: "Zoe, a friendly colleague talking about hobbies and weekend plans",
    goal: "Usa correttamente i verbi seguiti da -ing (enjoy, mind, can't stand, look forward to) e quelli seguiti da to + infinito (decide, want, hope, manage).",
    offline: [
      { bot: "Thank goodness it's Friday! What do you usually enjoy doing to relax at the weekend?", expect: ["enjoy", "like", "love", "ing", "walking", "cooking", "reading", "watching", "playing", "going", "meeting"], hint: "I really enjoy cooking a nice dinner and meeting my friends." },
      { bot: "Nice! And is there any household chore or activity you really can't stand doing?", expect: ["can't stand", "hate", "mind", "ing", "ironing", "cleaning", "washing", "waiting", "shopping"], hint: "I don't mind cleaning the kitchen, but I can't stand doing the ironing!" },
      { bot: "Haha, same here! Have you decided to learn or start anything new this year?", expect: ["decided", "want", "plan", "hope", "to", "learn", "start", "improve", "english", "sport"], hint: "Yes, I've decided to practise English every day and I hope to visit London soon." },
      { bot: "Why are you learning English — what do you want to use it for?", expect: ["to", "travel", "work", "talk", "speak", "understand", "watch", "people", "job"], hint: "I'm learning English to travel abroad easily and to talk to people from other countries." },
      { bot: "And what are you looking forward to doing this evening?", expect: ["looking forward to", "forward to", "ing", "having", "going", "watching", "eating", "relaxing", "sleeping"], hint: "I'm looking forward to having a pizza and watching a good film!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b1-09",
  level: "B1",
  order: 9,
  title: "Used to, be used to, get used to",
  subtitle: "Infanzia, abitudini passate e cambiamenti",
  canDo: "Sai confrontare come vivevi un tempo con il presente (used to) e dire a cosa sei abituato o ti stai abituando.",
  grammar: {
    title: "Used to + base, would (abitudini passate), be used to / get used to + -ing",
    explanation: [
      "Per parlare di <b>abitudini o stati del passato che oggi non esistono più</b> ('un tempo facevo / ero solito fare'), l'inglese usa <b>used to + verbo base</b>: <i>I used to play the violin when I was a child</i> (ora non lo suono più); <i>There used to be a cinema here</i> (ora non c'è più). Essendo un'espressione al passato, la negativa e la domanda si fanno con <b>didn't use to</b> e <b>Did you use to...?</b> (senza la <i>-d</i> finale!).",
      "Per le sole <i>azioni ripetute</i> nel passato (ma <b>non</b> con i verbi di stato come <i>be, live, have, like</i>) possiamo usare anche <b>would + verbo base</b> con valore nostalgico: <i>Every summer we would go to my grandparents' house by the sea</i>.",
      "Attenzione a non confondere <i>used to + base</i> con due strutture completamente diverse dove <i>used</i> significa 'abituato' e <i>to</i> è una preposizione (quindi seguita da un <b>nome</b> o da un verbo in <b>-ing</b>!): <b>be used to + nome/-ing</b> = 'essere abituato a' (<i>I'm used to waking up early</i>); <b>get used to + nome/-ing</b> = 'abituarsi a' (<i>It took me a month to get used to driving on the left</i>)."
    ],
    tables: [
      {
        caption: "Le tre strutture con 'used to' a confronto",
        headers: ["Struttura", "Significato in italiano", "Cosa segue 'to'", "Esempio"],
        rows: [
          ["used to + verbo base", "Facevo / ero solito (nel passato, ora non più)", "Verbo alla forma base", "She used to live in Paris."],
          ["didn't use to / Did you use to...?", "Negativa e domanda di used to", "Verbo alla forma base", "I didn't use to like olives."],
          ["be used to + nome / -ing", "Essere abituato a (è normale per me)", "Nome oppure verbo in -ing", "He is used to working at night."],
          ["get used to + nome / -ing", "Abituarsi a (diventare normale)", "Nome oppure verbo in -ing", "I'm getting used to the cold weather."]
        ]
      }
    ],
    examples: [
      { en: "I used to have long hair when I was twenty.", it: "Avevo i capelli lunghi quando avevo vent'anni (ora non più)." },
      { en: "Did you use to wear a school uniform?", it: "Portavi la divisa scolastica (da ragazzo)?" },
      { en: "I didn't use to drink coffee, but now I love it.", it: "Un tempo non bevevo caffè, ma ora lo adoro." },
      { en: "She's a nurse, so she's used to working long shifts.", it: "È un'infermiera, quindi è abituata a fare turni lunghi." },
      { en: "When I moved to London, I couldn't get used to having dinner at 6 p.m.", it: "Quando mi sono trasferito a Londra, non riuscivo ad abituarmi a cenare alle 18." }
    ],
    tips: [
      "Errore classico: per dire '<b>Oggi</b> di solito vado al lavoro in bici' NON puoi usare <i>I use to go</i> ❌! <i>Used to</i> esiste <b>solo al passato</b>. Al presente usa <b>I usually go</b> ✅.",
      "Guarda cosa c'è prima di <i>used to</i>: se c'è solo il soggetto (<i>I used to live</i>) significa 'vivevo un tempo' (+ base); se c'è <b>be</b> o <b>get</b> (<i>I am used to living</i>) significa 'sono abituato a' (+ <b>-ing</b>!).",
      "Dopo <i>didn't</i> e <i>Did...?</i> cade la <i>d</i>: <b>Did you use to...? / I didn't use to...</b> ✅."
    ]
  },
  vocabulary: [
    { en: "childhood", it: "infanzia", ex: "I spent my childhood in a small village." },
    { en: "grow up (grew, grown)", it: "crescere (diventare grandi)", ex: "Where did you grow up?" },
    { en: "used to", it: "ero solito / facevo un tempo", ex: "We used to play in the street." },
    { en: "be used to", it: "essere abituato a", ex: "Are you used to spicy food?" },
    { en: "get used to", it: "abituarsi a", ex: "You'll soon get used to your new glasses." },
    { en: "change of lifestyle", it: "cambiamento di stile di vita", ex: "Moving to the countryside was a big change of lifestyle." },
    { en: "commute", it: "fare il pendolare", ex: "I used to commute two hours a day." },
    { en: "homesick", it: "nostalgico di casa", ex: "At first she felt a bit homesick." },
    { en: "accent", it: "accento", ex: "It took me a while to get used to the Scottish accent." },
    { en: "shift work", it: "lavoro a turni", ex: "He isn't used to shift work yet." },
    { en: "nowadays", it: "al giorno d'oggi", ex: "Nowadays children spend more time indoors." },
    { en: "in the past", it: "in passato", ex: "In the past, people wrote more letters." }
  ],
  exercises: [
    { type: "choice", q: "My father ___ smoke, but he gave up ten years ago.", options: ["use to", "used to", "was used to"], answer: 1, explain: "Abitudine passata ormai conclusa → <b>used to</b> + verbo base." },
    { type: "choice", q: "I'm a baker, so I'm used to ___ up at four in the morning.", options: ["wake", "waking", "woke"], answer: 1, explain: "Con <b>be used to</b> ('essere abituato a'), <i>to</i> è preposizione → <b>waking</b>." },
    { type: "choice", q: "Did you ___ play football when you were at school?", options: ["used to", "use to", "using to"], answer: 1, explain: "Nelle domande con <b>Did</b> si scrive <b>use to</b> senza la <i>-d</i>." },
    { type: "choice", q: "Nowadays I ___ go to the gym twice a week.", options: ["use to", "usually", "used to"], answer: 1, explain: "Per le abitudini <b>presenti</b> si usa <b>usually</b>, mai <i>use to</i>." },
    { type: "fill", q: "There ___ to be an old factory here, but now it's a park.", answer: ["used"], explain: "<i>C'era un tempo</i> → <b>There used to be</b>." },
    { type: "fill", q: "Don't worry, you'll soon get used to ___ on the left! (drive)", answer: ["driving"], explain: "Dopo <b>get used to</b> il verbo va in <b>-ing</b>: <b>driving</b>." },
    { type: "order", words: ["I", "didn't", "use", "to", "like", "dark", "chocolate"], answer: "I didn't use to like dark chocolate", it: "Un tempo non mi piaceva il cioccolato fondente." },
    { type: "order", words: ["She", "is", "used", "to", "speaking", "in", "public"], answer: "She is used to speaking in public", it: "Lei è abituata a parlare in pubblico." },
    { type: "order", words: ["Where", "did", "you", "use", "to", "go", "on", "holiday"], answer: "Where did you use to go on holiday", it: "Dove andavi in vacanza un tempo?" },
    { type: "translate", it: "Quando ero bambino vivevo in campagna.", answer: ["When I was a child I used to live in the countryside", "When I was a child, I used to live in the countryside", "When I was a child I lived in the countryside"], explain: "<b>When I was a child, I used to live in the countryside</b>." },
    { type: "translate", it: "Non sono abituato a questo freddo.", answer: ["I am not used to this cold", "I'm not used to this cold", "I'm not used to this cold weather", "I am not used to this cold weather"], explain: "<b>I'm not used to + nome</b>." }
  ],
  reading: {
    title: "From Milan to a tiny Scottish island",
    text: "Three years ago, Federico and his wife Laura made a radical decision: they left their busy jobs in Milan and moved to the Isle of Skye, in Scotland, to run a small bed and breakfast.\n\n\"Our life used to be completely different,\" says Federico. \"In Milan, I used to spend two hours a day in traffic, and we never used to have time to cook dinner together during the week. At the beginning, moving here was a shock: we weren't used to the silence at night, and in winter it gets dark at half past three in the afternoon!\"\n\n\"It also took us a few months to get used to the Scottish accent and the changeable weather,\" adds Laura. \"Now we're completely used to wearing waterproof jackets even in July, and we wouldn't go back to our old routine for anything in the world.\"",
    glossary: [
      { en: "run (a business)", it: "gestire (un'attività)" },
      { en: "changeable", it: "variabile (meteo)" },
      { en: "waterproof", it: "impermeabile" },
      { en: "for anything in the world", it: "per nulla al mondo" }
    ],
    questions: [
      { q: "What did Federico's life in Milan use to be like?", options: ["Very quiet and slow", "He used to spend two hours a day in traffic", "He worked on a boat"], answer: 1 },
      { q: "What weren't they used to when they first arrived on the island?", options: ["The silence at night and the early winter darkness", "The crowded metro", "The hot weather"], answer: 0 },
      { q: "What did it take them a few months to get used to?", options: ["Speaking Italian", "The Scottish accent and changeable weather", "Cooking pasta"], answer: 1 },
      { q: "How do they feel about their new life now?", options: ["They want to return to Milan immediately", "They are happy and wouldn't go back", "They are bored"], answer: 1 }
    ]
  },
  listening: {
    title: "Looking at old school photos",
    dialogue: [
      { speaker: "A", name: "Alice", text: "Look at this photo from 2010! Is that really you, Davide?" },
      { speaker: "B", name: "Davide", text: "Haha, yes! I used to have curly hair down to my shoulders and I used to play bass in a rock band." },
      { speaker: "A", name: "Alice", text: "No way! You look so serious in your suit at the bank every day. Do you still play?" },
      { speaker: "B", name: "Davide", text: "No, I sold my bass years ago. What about you — what did you use to be like at school?" },
      { speaker: "A", name: "Alice", text: "I used to be terribly shy! I couldn't speak in front of the class without blushing." },
      { speaker: "B", name: "Davide", text: "And now you're a lawyer! How did you change?" },
      { speaker: "A", name: "Alice", text: "At university I joined a theatre group, so little by little I got used to speaking in front of people." }
    ],
    questions: [
      { q: "What did Davide use to look like in 2010?", options: ["He was bald", "He used to have long curly hair", "He wore a bank suit at school"], answer: 1 },
      { q: "What did Alice use to be like at school?", options: ["Very loud and bossy", "Terribly shy", "A rock singer"], answer: 1 },
      { q: "How did Alice get used to speaking in front of people?", options: ["She joined a theatre group at university", "She moved to Australia", "She read a book"], answer: 0 }
    ],
    dictation: [
      "I used to play bass in a rock band.",
      "What did you use to be like at school?",
      "I got used to speaking in front of people."
    ]
  },
  speaking: {
    phrases: [
      "When I was a child, I used to spend the summer at my grandparents' house.",
      "I didn't use to like coffee, but now I drink two cups a day.",
      "Did you use to play any sport at school?",
      "I'm used to waking up early every morning.",
      "It took me a few weeks to get used to my new job."
    ],
    prompt: "Racconta due cose che facevi quando eri bambino o ragazzo e che oggi non fai più (con used to), e una cosa a cui ti sei abituato di recente (con get/be used to).",
    model: "When I was a teenager, I used to play basketball four times a week, and I didn't use to care about cooking at all. Nowadays I cook every day! Recently I changed my working hours, and I've finally got used to starting work at eight in the morning."
  },
  conversation: {
    scenario: "Parli con un amico inglese di come siete cambiati rispetto a quando eravate bambini e delle nuove abitudini.",
    aiRole: "Sam, a nostalgic friend talking about childhood memories and life changes",
    goal: "Usa used to / didn't use to per il passato e be/get used to (+ nome o -ing) per i cambiamenti.",
    offline: [
      { bot: "We were talking about childhood memories earlier. Where did you use to spend your summer holidays when you were a kid?", expect: ["used to", "went", "would", "sea", "beach", "mountains", "grandparents", "countryside"], hint: "When I was a child, we used to go to the beach in Adriatic every August." },
      { bot: "Lovely! And what games or sports did you use to play?", expect: ["used to", "play", "football", "bike", "friends", "hide", "sport", "games"], hint: "I used to ride my bike with my friends and play volleyball." },
      { bot: "Is there any food you didn't use to like as a child, but you love now?", expect: ["didn't use to", "used to", "hate", "like", "vegetables", "cheese", "fish", "coffee", "olives", "now"], hint: "Yes! I didn't use to like mushrooms or olives, but now I love them." },
      { bot: "People really change! Think about a recent change in your life (a new job, city, or routine): was it easy to get used to it?", expect: ["used to", "got used", "get used", "easy", "hard", "took", "waking", "working", "living"], hint: "When I started my new job, it took me a month to get used to waking up at six." },
      { bot: "And are you completely used to it now?", expect: ["used to", "am", "i'm", "yes", "now", "normal", "routine"], hint: "Yes, now I'm completely used to it and I actually enjoy the morning quiet!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b1-10",
  level: "B1",
  order: 10,
  title: "Modali di deduzione e Phrasal Verbs",
  subtitle: "Ipotesi, misteri e inglese naturale",
  canDo: "Sai fare deduzioni logiche sul presente (must, might, can't) e usare i phrasal verbs più frequenti nella vita quotidiana.",
  grammar: {
    title: "Modals of deduction (present) e Phrasal verbs fondamentali",
    explanation: [
      "Oltre che per obbligo o abilità, i verbi modali si usano per fare <b>deduzioni o supposizioni logiche</b> sul presente: <b>1) must + verbo base</b> quando siamo <b>quasi sicuri (95%) che qualcosa sia vero</b> ('deve per forza essere...': <i>He has worked for twelve hours — he must be exhausted</i>); <b>2) might / may / could + verbo base</b> quando qualcosa è <b>possibile (50%)</b> ('potrebbe essere...': <i>She isn't answering; she might be in a meeting</i>); <b>3) can't + verbo base</b> quando siamo <b>sicuri che sia impossibile</b> ('non può essere...': <i>That can't be Marco, he's in Madrid today!</i>).",
      "Attenzione: per dire 'deve non essere / non può essere' nella deduzione negativa si usa <b>can't</b>, mai <i>mustn't</i> (che esprime solo un divieto!).",
      "I <b>phrasal verbs</b> sono verbi seguiti da una o due particelle (<i>up, out, on, off, after...</i>) che spesso cambiano completamente il significato del verbo (<i>look</i> = guardare → <i>look for</i> = cercare, <i>look after</i> = badare a, <i>look up</i> = cercare nel dizionario). Alcuni sono inseparabili, mentre quelli transitivi separabili accettano il pronome oggetto <b>solo in mezzo</b>: <i>Turn the TV off / Turn it off</i> ✅ (mai <i>Turn off it</i> ❌)."
    ],
    tables: [
      {
        caption: "Modali di deduzione al presente",
        headers: ["Grado di certezza", "Modale", "Esempio", "Traduzione"],
        rows: [
          ["Quasi certo che è SÌ (95%)", "must + base", "The lights are on: they must be at home.", "Devono essere a casa."],
          ["Possibile / forse (50%)", "might / may / could + base", "Take a coat: it might get cold later.", "Potrebbe fare freddo più tardi."],
          ["Quasi certo che è NO (95%)", "can't + base (MAI mustn't!)", "You've just eaten: you can't be hungry!", "Non puoi avere fame!"]
        ]
      },
      {
        caption: "10 Phrasal verbs essenziali per il livello B1",
        headers: ["Phrasal verb", "Significato", "Esempio"],
        rows: [
          ["find out / figure out", "scoprire / capire", "I need to find out what time the train leaves."],
          ["look after / look for", "prendersi cura di / cercare", "Can you look after my cat? I'm looking for my keys."],
          ["turn on / turn off / turn up / turn down", "accendere / spegnere / alzare / abbassare", "Can you turn down the music, please?"],
          ["run out of", "finire / esaurire (una scorta)", "We've run out of milk."],
          ["put off / call off", "rimandare / annullare", "Never put off until tomorrow what you can do today."],
          ["get on (well) with", "andare d'accordo con", "She gets on really well with her colleagues."]
        ]
      }
    ],
    examples: [
      { en: "Whose jacket is this? — It's very small, so it can't be Lorenzo's. It might be Sara's.", it: "Di chi è questa giacca? — È molto piccola, quindi non può essere di Lorenzo. Potrebbe essere di Sara." },
      { en: "You've been driving all night: you must be tired.", it: "Hai guidato tutta la notte: devi essere stanco." },
      { en: "Here are your shoes — put them on!", it: "Ecco le tue scarpe — mettitele! (pronome them in mezzo)" },
      { en: "My car broke down on the motorway yesterday.", it: "La mia auto si è guastata in autostrada ieri." },
      { en: "Don't worry, we'll pick you up at the airport.", it: "Non preoccuparti, ti verremo a prendere in aeroporto." }
    ],
    tips: [
      "Per dire '<b>Non può essere</b> vero / Deve non essere lui', usa <b>It can't be true / It can't be him</b> ✅ (mai <i>mustn't be</i> ❌).",
      "Coi phrasal verbs separabili (<i>turn off, put on, pick up, throw away, fill in</i>), se l'oggetto è un <b>pronome</b> (<i>it, them, me, him</i>) va <b>obbligatoriamente in mezzo</b>: <b>Pick it up / Turn them off</b> ✅.",
      "Non confondere <b>look after</b> (badare a), <b>look for</b> (cercare) e <b>look forward to</b> (non vedere l'ora di)."
    ]
  },
  vocabulary: [
    { en: "break down", it: "guastarsi (di macchina/motore)", ex: "The lift has broken down again." },
    { en: "pick up", it: "passare a prendere / raccogliere", ex: "I'll pick you up at eight." },
    { en: "put on / take off", it: "mettersi / togliersi (vestiti); decollare", ex: "Take off your wet coat." },
    { en: "find out", it: "scoprire (un'informazione)", ex: "Did you find out why he was angry?" },
    { en: "look up (a word)", it: "cercare (in un dizionario/elenco)", ex: "If you don't know a word, look it up." },
    { en: "put off", it: "rimandare / posticipare", ex: "They put off the meeting until Friday." },
    { en: "get on with", it: "andare d'accordo con", ex: "Do you get on well with your neighbours?" },
    { en: "carry on", it: "continuare", ex: "Sorry for interrupting, please carry on." },
    { en: "set off", it: "mettersi in viaggio / partire", ex: "We set off at dawn to avoid traffic." },
    { en: "turn up", it: "presentarsi / spuntare (o alzare il volume)", ex: "He turned up twenty minutes late." },
    { en: "clue", it: "indizio", ex: "The detective found an important clue." },
    { en: "exhausted", it: "esausto", ex: "You must be exhausted after that flight." }
  ],
  exercises: [
    { type: "choice", q: "Look at that diamond ring! It ___ cost a fortune!", options: ["can't", "must", "mustn't"], answer: 1, explain: "Deduzione quasi certa in positivo → <b>must</b> ('deve costare una fortuna')." },
    { type: "choice", q: "That man ___ be Dr Rossi — Dr Rossi is in Tokyo this week!", options: ["mustn't", "can't", "might"], answer: 1, explain: "Deduzione negativa ('non può essere') → <b>can't</b>." },
    { type: "choice", q: "The music is too loud. Can you ___?", options: ["turn down it", "turn it down", "it turn down"], answer: 1, explain: "Il pronome oggetto <b>it</b> va sempre tra il verbo e la particella: <b>turn it down</b>." },
    { type: "choice", q: "Who is going to ___ your dog while you're on holiday?", options: ["look for", "look after", "look up"], answer: 1, explain: "<i>Prendersi cura di / badare a</i> = <b>look after</b>." },
    { type: "fill", q: "I'm not sure where Anna is: she ___ be in the garden. (50% possibile)", answer: ["might", "may", "could"], explain: "Possibilità incerta → <b>might / may / could</b>." },
    { type: "fill", q: "We need to stop at a café because we've ___ out of water.", answer: ["run"], explain: "<b>run out of</b> = finire / esaurire." },
    { type: "order", words: ["You", "have", "worked", "all", "day", "you", "must", "be", "tired"], answer: "You have worked all day you must be tired", it: "Hai lavorato tutto il giorno, devi essere stanco." },
    { type: "order", words: ["That", "can't", "be", "true", "it's", "impossible"], answer: "That can't be true it's impossible", it: "Non può essere vero, è impossibile." },
    { type: "order", words: ["What", "time", "shall", "I", "pick", "you", "up"], answer: "What time shall I pick you up", it: "A che ora passo a prenderti?" },
    { type: "translate", it: "Deve essere molto difficile.", answer: ["It must be very difficult", "It must be very hard"], explain: "Deduzione logica affermativa: <b>It must be...</b>" },
    { type: "translate", it: "La mia macchina si è guastata ieri.", answer: ["My car broke down yesterday"], explain: "<i>Guastarsi</i> = <b>break down → broke down</b>." }
  ],
  reading: {
    title: "The mystery of the missing parcel",
    text: "When I got home from work yesterday evening, I found a delivery note in my letterbox. It said: \"Your parcel was left with your neighbour at number 14.\" The problem is that there isn't a number 14 in our street — the houses go from 12 directly to 16!\n\n\"It can't be at number 14,\" I thought, \"the courier must have written the wrong number.\" So I knocked on the door of number 12, where an elderly couple live, but the house was completely dark. They always spend February in Sicily, so I knew they couldn't be at home.\n\nNext, I tried number 16. A young man opened the door: he had just moved in and we didn't know each other yet. Before I could say a word, he smiled and said: \"You must be Lorenzo! I've been looking after a big box for you since this afternoon — and judging by the label, it must be a new coffee machine!\" That's how I found out I had a very friendly new neighbour.",
    glossary: [
      { en: "parcel", it: "pacco" },
      { en: "delivery note", it: "avviso di consegna" },
      { en: "letterbox", it: "cassetta della posta" },
      { en: "courier", it: "corriere" },
      { en: "move in", it: "traslocare (entrando in una nuova casa)" },
      { en: "judging by", it: "a giudicare da" }
    ],
    questions: [
      { q: "Why couldn't the parcel be at number 14?", options: ["Because number 14 doesn't exist in that street", "Because a dog lives there", "Because it's a police station"], answer: 0 },
      { q: "Why couldn't the neighbours at number 12 have the parcel?", options: ["They don't like parcels", "They always spend February in Sicily", "They were at the cinema"], answer: 1 },
      { q: "Who had been looking after the big box?", options: ["The new neighbour at number 16", "The postman", "Lorenzo's sister"], answer: 0 },
      { q: "How did the neighbour guess what was inside the box?", options: ["He opened it", "By looking at the label on the box", "He sent it himself"], answer: 1 }
    ]
  },
  listening: {
    title: "Whose keys are these?",
    dialogue: [
      { speaker: "A", name: "Receptionist", text: "Hey Mark, someone left this bunch of keys on the meeting room table." },
      { speaker: "B", name: "Mark", text: "Let me see... Well, there's a car key with a BMW logo, so they can't be mine — I ride a bicycle!" },
      { speaker: "A", name: "Receptionist", text: "Could they be Elena's? She was in the meeting room this morning." },
      { speaker: "B", name: "Mark", text: "No, they can't be hers either. She set off for the airport an hour ago, and she took a taxi." },
      { speaker: "A", name: "Receptionist", text: "Wait, look at this little keyring with a miniature guitar. Who plays the guitar in our office?" },
      { speaker: "B", name: "Mark", text: "Tom from marketing! And he drives a blue BMW! They must be his." },
      { speaker: "A", name: "Receptionist", text: "Brilliant! I'll call him right away so he can pick them up." }
    ],
    questions: [
      { q: "Why can't the keys be Mark's?", options: ["He doesn't work there", "There is a BMW car key and he rides a bicycle", "He already has them in his hand"], answer: 1 },
      { q: "Why can't they belong to Elena?", options: ["She left for the airport by taxi an hour ago", "She hates guitars", "She wasn't in the office this week"], answer: 0 },
      { q: "How do they figure out that the keys must be Tom's?", options: ["His name is written on them", "From the miniature guitar keyring and the BMW key", "Tom called the reception"], answer: 1 }
    ],
    dictation: [
      "They can't be mine — I ride a bicycle.",
      "Could they be Elena's?",
      "They must be his! I'll call him so he can pick them up."
    ]
  },
  speaking: {
    phrases: [
      "She hasn't slept all night — she must be exhausted.",
      "That can't be the right address; there's no restaurant here.",
      "Take an umbrella, it might rain later.",
      "Can you pick me up at the station at six?",
      "We've run out of coffee; I'll buy some on my way home."
    ],
    prompt: "Fai tre deduzioni (usando must, might e can't) su un amico che non risponde al telefono da stamattina, e usa almeno due phrasal verbs.",
    model: "My friend Luca isn't answering his phone today. He must be very busy at work, or his phone battery might be dead. He can't be asleep because it's three in the afternoon! I'll carry on working and try to find out where he is tonight."
  },
  conversation: {
    scenario: "Tu e una collega inglese cercate di capire perché il vostro collega Tom non è ancora arrivato alla riunione.",
    aiRole: "Katie, a colleague trying to figure out why Tom hasn't turned up for the meeting",
    goal: "Fai ipotesi con must, might/could e can't e usa qualche phrasal verb (turn up, break down, set off, put off, find out).",
    offline: [
      { bot: "It's 9:20 and Tom still hasn't turned up for our meeting! He's usually so punctual. Where do you think he is?", expect: ["must", "might", "could", "may", "traffic", "train", "car", "late", "stuck"], hint: "He might be stuck in traffic, or his train could be delayed." },
      { bot: "Maybe he's still asleep in bed?", expect: ["can't", "cannot", "no", "awake", "early", "already"], hint: "No, he can't be asleep! He always wakes up at six and goes running." },
      { bot: "True! And he sent me an email at 7:30, so he was definitely awake. What could have happened to his old car?", expect: ["broken down", "break down", "might", "must", "car", "problem", "run out"], hint: "His old car might have broken down on the way to the office!" },
      { bot: "Oh, look — my phone is ringing from an unknown number. Who do you think it is?", expect: ["must", "might", "could", "tom", "him", "calling", "battery"], hint: "That must be Tom calling from someone else's phone!" },
      { bot: "You were right, it was Tom! His car broke down, and he'll be here in an hour. Should we carry on without him or put off the meeting?", expect: ["put off", "carry on", "postpone", "wait", "afternoon", "later"], hint: "Let's put off the meeting until this afternoon so we can wait for him." }
    ]
  }
});
