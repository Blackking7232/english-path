// English Path – Level A2, part 1 (units a2-01 … a2-05)
window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

/* ------------------------------------------------------------------ */
/* a2-01 – Past simple di to be                                        */
/* ------------------------------------------------------------------ */
CURRICULUM_UNITS.push({
  id: "a2-01",
  level: "A2",
  order: 1,
  title: "Was e were",
  subtitle: "Ricordi e infanzia",
  canDo: "Sai parlare di dove eri e com'eri nel passato, usando yesterday, last e ago.",

  grammar: {
    title: "Past simple di to be + espressioni di tempo",
    explanation: [
      "Il passato del verbo <b>to be</b> ha solo due forme: <b>was</b> e <b>were</b>. Corrisponde sia al nostro <i>ero / era</i> (imperfetto) sia a <i>sono stato / fui</i> (passato prossimo e remoto): <i>I was tired</i> = <i>ero stanco</i> oppure <i>sono stato stanco</i>, a seconda del contesto.",
      "Si usa <b>was</b> con <b>I, he, she, it</b> e <b>were</b> con <b>you, we, they</b>. Attenzione: <b>you</b> vuole sempre <b>were</b>, anche quando parli con una sola persona: <i>You were great!</i> = <i>Sei stato bravissimo!</i>",
      "La <b>negativa</b> si fa aggiungendo <b>not</b>: <b>was not → wasn't</b>, <b>were not → weren't</b>. Nelle <b>domande</b> si inverte soggetto e verbo, come al presente: <i>Were you at home?</i> – <i>Yes, I was. / No, I wasn't.</i> Nelle risposte brevi non si usa mai la forma contratta affermativa: <i>Yes, I was</i> ✅ (non <i>Yes, I'<b>s</b></i>).",
      "Per collocare un fatto nel passato si usano tre espressioni molto comuni. <b>Yesterday</b> = ieri (<i>yesterday morning, yesterday afternoon</i>, ma <b>last night</b> = ieri sera / stanotte). <b>Last</b> + periodo = scorso: <i>last week, last month, last year, last summer, last Monday</i>. <b>Ago</b> = fa, e va <b>dopo</b> l'espressione di tempo: <i>two days ago</i> = due giorni fa, <i>a long time ago</i> = tanto tempo fa.",
      "Attenzione all'ordine: in italiano diciamo <i>la settimana scorsa</i>, ma in inglese <b>last week</b> (senza <i>the</i>!). Di solito l'espressione di tempo va alla fine della frase (<i>I was in London last year</i>), ma può andare anche all'inizio (<i>Last year I was in London</i>).",
      "Per parlare di nascita si usa sempre il passato di to be: <b>I was born in 1995</b> = <i>sono nato nel 1995</i>. Non si dice mai <i>I am born</i>. Con le date si usa <b>in</b> per anni e mesi (<i>in 1995, in May</i>) e <b>on</b> per i giorni (<i>on 3rd May</i>)."
    ],
    tables: [
      { caption: "Was / were: le tre forme", headers: ["Soggetto", "Affermativa", "Negativa", "Domanda"],
        rows: [
          ["I", "I was", "I wasn't", "Was I...?"],
          ["you", "you were", "you weren't", "Were you...?"],
          ["he / she / it", "he was", "he wasn't", "Was he...?"],
          ["we", "we were", "we weren't", "Were we...?"],
          ["they", "they were", "they weren't", "Were they...?"]
        ] },
      { caption: "Espressioni di tempo passato", headers: ["Inglese", "Italiano", "Esempio"],
        rows: [
          ["yesterday", "ieri", "I was busy yesterday."],
          ["yesterday morning", "ieri mattina", "She was at work yesterday morning."],
          ["last night", "ieri sera / stanotte", "We were at a party last night."],
          ["last week / month / year", "la settimana / il mese / l'anno scorso", "They were in Spain last year."],
          ["three days ago", "tre giorni fa", "He was ill three days ago."],
          ["when I was a child", "quando ero bambino", "When I was a child, I was very shy."]
        ] }
    ],
    examples: [
      { en: "I was at home yesterday evening.", it: "Ieri sera ero a casa." },
      { en: "My grandparents were farmers.", it: "I miei nonni erano contadini." },
      { en: "The film wasn't very good.", it: "Il film non era molto bello." },
      { en: "Were you at school last Friday?", it: "Eri a scuola venerdì scorso?" },
      { en: "Yes, I was. / No, I wasn't.", it: "Sì. / No." },
      { en: "We were in Paris two years ago.", it: "Siamo stati a Parigi due anni fa." },
      { en: "Where were you last night?", it: "Dov'eri ieri sera?" },
      { en: "I was born in Naples in 1998.", it: "Sono nato a Napoli nel 1998." },
      { en: "When I was a child, my best friend was Marta.", it: "Quando ero bambino, la mia migliore amica era Marta." }
    ],
    tips: [
      "Errore tipico: <b>I am born in 1990</b> ❌ → <b>I was born in 1990</b> ✅ (nascere è sempre al passato).",
      "Errore tipico: <b>the last week</b> ❌ → <b>last week</b> ✅. Con last, next, yesterday e ago non si usa l'articolo.",
      "Errore tipico: <b>ago two days</b> ❌ → <b>two days ago</b> ✅. <i>Ago</i> va sempre DOPO il periodo di tempo.",
      "Errore tipico: <b>You was late</b> ❌ → <b>You were late</b> ✅. Con <i>you</i> si usa sempre <i>were</i>, anche al singolare."
    ]
  },

  vocabulary: [
    { en: "childhood", it: "infanzia", ex: "I had a happy childhood in a small village." },
    { en: "memory", it: "ricordo", ex: "This photo brings back good memories." },
    { en: "to remember", it: "ricordare", ex: "I remember my first day at school." },
    { en: "primary school", it: "scuola elementare", ex: "My primary school was near my house." },
    { en: "shy", it: "timido", ex: "I was very shy when I was young." },
    { en: "naughty", it: "birichino, monello", ex: "My brother was a naughty little boy." },
    { en: "best friend", it: "migliore amico/a", ex: "Giulia was my best friend at school." },
    { en: "teenager", it: "adolescente", ex: "When I was a teenager, I loved rock music." },
    { en: "to be born", it: "nascere", ex: "My daughter was born in July." },
    { en: "grandparents", it: "nonni", ex: "My grandparents were very kind to me." },
    { en: "neighbourhood", it: "quartiere", ex: "Our neighbourhood was quiet and safe." },
    { en: "toy", it: "giocattolo", ex: "My favourite toy was a red bicycle." },
    { en: "strict", it: "severo", ex: "Our maths teacher was very strict." },
    { en: "old-fashioned", it: "antiquato, all'antica", ex: "Our TV was old-fashioned and very big." },
    { en: "a long time ago", it: "tanto tempo fa", ex: "That was a long time ago!" }
  ],

  exercises: [
    { type: "choice", q: "I ___ very tired yesterday.", options: ["were", "was", "am"], answer: 1,
      explain: "Con <b>I</b> al passato si usa <b>was</b>; <i>yesterday</i> indica il passato." },
    { type: "choice", q: "You ___ late for the lesson this morning.", options: ["was", "were", "is"], answer: 1,
      explain: "Con <b>you</b> si usa sempre <b>were</b>, anche se parli a una sola persona." },
    { type: "fill", q: "My parents ___ at home last night. (be)", answer: ["were"],
      explain: "Soggetto plurale (<i>my parents = they</i>) → <b>were</b>." },
    { type: "choice", q: "We were in Rome three weeks ___.", options: ["last", "ago", "yesterday"], answer: 1,
      explain: "<b>Ago</b> va dopo un periodo di tempo: <i>three weeks ago</i> = tre settimane fa." },
    { type: "fill", q: "The museum ___ open on Monday, so we went on Tuesday. (be – negativa)", answer: ["wasn't", "was not"],
      explain: "<i>The museum = it</i> → negativa <b>wasn't</b> (was not)." },
    { type: "choice", q: "Where were you ___ Saturday?", options: ["the last", "last", "ago"], answer: 1,
      explain: "Si dice <b>last Saturday</b>, senza articolo." },
    { type: "order", words: ["you", "Were", "at", "the", "party", "last", "night"], answer: "Were you at the party last night",
      it: "Eri alla festa ieri sera?" },
    { type: "fill", q: "___ your teacher strict when you were at school? (be)", answer: ["Was", "was"],
      explain: "Domanda: verbo prima del soggetto. <i>Your teacher = he/she</i> → <b>Was</b>." },
    { type: "order", words: ["was", "born", "in", "My", "brother", "2005"], answer: "My brother was born in 2005",
      it: "Mio fratello è nato nel 2005." },
    { type: "translate", it: "Non eravamo a casa ieri.", answer: ["We weren't at home yesterday", "We were not at home yesterday", "Yesterday we weren't at home", "Yesterday we were not at home", "We weren't home yesterday", "We were not home yesterday"],
      explain: "<i>We</i> → <b>were</b>; negativa <b>weren't</b>. Nota: <i>at home</i> = a casa." },
    { type: "translate", it: "Dov'eri due ore fa?", answer: ["Where were you two hours ago", "Where were you 2 hours ago"],
      explain: "Domanda con <b>Where were you...?</b> e <b>ago</b> dopo il periodo di tempo." },
    { type: "translate", it: "Quando ero bambino ero molto timido.", answer: ["When I was a child I was very shy", "When I was a child, I was very shy", "I was very shy when I was a child", "When I was a kid I was very shy", "When I was a kid, I was very shy", "I was very shy when I was a kid", "When I was little I was very shy", "When I was little, I was very shy", "I was very shy when I was little"],
      explain: "<i>Ero</i> si traduce con <b>was</b>; <i>quando ero bambino</i> = <b>when I was a child</b>." }
  ],

  reading: {
    title: "My grandmother's old photos",
    text: "Last Sunday I was at my grandmother's house. It was a rainy afternoon, so we were inside all day. She has a big box of old photos, and we looked at them together.\n\nIn one photo, my grandmother was only seven years old. She was born in 1952 in a small village in the mountains. Her house was very simple: there wasn't a television and there weren't any cars in the street. \"Were you happy?\" I asked. \"Oh yes, I was,\" she said. \"Life was hard, but my brothers and I were always outside, and our neighbours were like a big family.\"\n\nIn another photo, she was at primary school with her classmates. The teacher was a tall man with glasses. \"Was he strict?\" I asked. \"Very strict!\" she laughed. \"But he was also kind.\"\n\nThe last photo was from fifty years ago: my grandparents' wedding. They were young and beautiful. It was a lovely afternoon full of memories.",
    glossary: [
      { en: "rainy", it: "piovoso" },
      { en: "inside", it: "dentro, al chiuso" },
      { en: "village", it: "paesino, villaggio" },
      { en: "classmates", it: "compagni di classe" },
      { en: "glasses", it: "occhiali" },
      { en: "wedding", it: "matrimonio" },
      { en: "hard", it: "duro, difficile" }
    ],
    questions: [
      { q: "Where was the writer last Sunday?", options: ["At school", "At his/her grandmother's house", "In the mountains"], answer: 1 },
      { q: "When was the grandmother born?", options: ["In 1952", "Fifty years ago", "In 1972"], answer: 0 },
      { q: "What wasn't in the grandmother's house?", options: ["A kitchen", "A television", "Photos"], answer: 1 },
      { q: "What was the teacher like?", options: ["Strict but kind", "Short and funny", "Young and shy"], answer: 0 },
      { q: "What was in the last photo?", options: ["A school class", "A village street", "A wedding"], answer: 2 }
    ]
  },

  listening: {
    title: "Where were you last night?",
    dialogue: [
      { speaker: "A", name: "Emma", text: "Hi, Luca! Where were you last night? You weren't at Sarah's party." },
      { speaker: "B", name: "Luca", text: "No, I wasn't. I was at home. I was really tired after work." },
      { speaker: "A", name: "Emma", text: "Oh, that's a shame. It was a great party!" },
      { speaker: "B", name: "Luca", text: "Really? Who was there?" },
      { speaker: "A", name: "Emma", text: "Lots of people. Tom and Anna were there, and Sarah's cousins were there too." },
      { speaker: "B", name: "Luca", text: "Was the music good?" },
      { speaker: "A", name: "Emma", text: "Yes, it was fantastic. There was a live band in the garden." },
      { speaker: "B", name: "Luca", text: "Wow. And the food?" },
      { speaker: "A", name: "Emma", text: "The pizza was delicious, but the cake wasn't very good." },
      { speaker: "B", name: "Luca", text: "Ha! Well, I was in bed at ten o'clock. I was so boring!" },
      { speaker: "A", name: "Emma", text: "Don't worry. There's another party next week!" }
    ],
    questions: [
      { q: "Why wasn't Luca at the party?", options: ["He was ill", "He was tired after work", "He was on holiday"], answer: 1 },
      { q: "Where was the band?", options: ["In the garden", "In the kitchen", "In the street"], answer: 0 },
      { q: "What wasn't very good?", options: ["The music", "The pizza", "The cake"], answer: 2 },
      { q: "What time was Luca in bed?", options: ["At nine o'clock", "At ten o'clock", "At eleven o'clock"], answer: 1 }
    ],
    dictation: [
      "Where were you last night?",
      "I was really tired after work.",
      "The pizza was delicious, but the cake wasn't very good."
    ]
  },

  speaking: {
    phrases: [
      "I was born in a small town near Florence.",
      "When I was a child, I was very shy.",
      "Where were you last weekend?",
      "We weren't at home two days ago.",
      "My teachers were strict, but they were kind."
    ],
    prompt: "Racconta la tua infanzia: dove sei nato, com'eri da bambino, chi era il tuo migliore amico e com'era la tua scuola. Usa was e were.",
    model: "I was born in Bologna in 1994. When I was a child, I was quite naughty but very happy. My best friend was Paolo; he was my neighbour. My primary school was small and my teacher was strict but kind. Those were great years!"
  },

  conversation: {
    scenario: "Un amico inglese ti chiede della tua infanzia e di cosa hai fatto di recente.",
    aiRole: "Olivia, a friendly English colleague who is curious about your childhood and your past",
    goal: "Parla del tuo passato usando was/were e almeno due espressioni di tempo (yesterday, last, ago).",
    offline: [
      { bot: "Hi! Where were you born?", expect: ["born", "was", "in"], hint: "I was born in Verona, in the north of Italy." },
      { bot: "Nice! What were you like as a child?", expect: ["was", "i was", "shy", "naughty", "quiet", "happy"], hint: "I was quite shy, but I was very curious." },
      { bot: "Who was your best friend at school?", expect: ["was", "friend", "name"], hint: "My best friend was Chiara. She was very funny." },
      { bot: "Were your teachers strict?", expect: ["was", "were", "yes", "no", "strict", "kind"], hint: "Yes, they were. My maths teacher was very strict." },
      { bot: "And where were you last weekend?", expect: ["was", "were", "at", "in"], hint: "I was at the seaside with my family." },
      { bot: "Sounds lovely! Was the weather good?", expect: ["was", "wasn't", "yes", "no", "sunny", "weather"], hint: "Yes, it was. It was sunny and warm." }
    ]
  }
});

/* ------------------------------------------------------------------ */
/* a2-02 – Past simple dei verbi regolari                              */
/* ------------------------------------------------------------------ */
CURRICULUM_UNITS.push({
  id: "a2-02",
  level: "A2",
  order: 2,
  title: "Past simple: verbi regolari",
  subtitle: "Il weekend",
  canDo: "Sai raccontare cosa hai fatto nel weekend e fare domande sul passato con did.",

  grammar: {
    title: "Past simple dei verbi regolari: -ed e did",
    explanation: [
      "Il <b>past simple</b> si usa per azioni <b>concluse</b> in un momento preciso del passato: <i>I watched a film last night</i>. In italiano corrisponde di solito al <b>passato prossimo</b> (<i>ho guardato</i>) e a volte all'imperfetto o al passato remoto. Buona notizia: la forma è <b>uguale per tutte le persone</b> (I, you, he, she, we, they): <i>I played, she played, they played</i>.",
      "Per i verbi regolari si aggiunge <b>-ed</b> alla forma base: <i>work → worked, visit → visited</i>. Regole di ortografia: se il verbo finisce in <b>-e</b> si aggiunge solo <b>-d</b> (<i>like → liked, dance → danced</i>); consonante + <b>-y</b> diventa <b>-ied</b> (<i>study → studied, try → tried</i>), ma vocale + y resta (<i>play → played, stay → stayed</i>); nei verbi brevi che finiscono in consonante-vocale-consonante, l'ultima consonante si raddoppia (<i>stop → stopped, plan → planned, chat → chatted</i>).",
      "<b>Pronuncia di -ed</b>: è il punto più difficile per gli italiani, che tendono a pronunciare sempre una sillaba in più (<i>work-ed</i> ❌). Ci sono tre suoni: <b>/t/</b> dopo suoni sordi come p, k, s, sh, ch, f (<i>worked</i> = /wɜːkt/, <i>stopped, watched, laughed</i>); <b>/d/</b> dopo suoni sonori e vocali (<i>played, cleaned, lived, stayed</i>); <b>/ɪd/</b>, cioè una sillaba in più, <b>solo</b> dopo <b>t</b> e <b>d</b> (<i>wanted, visited, needed, decided</i>).",
      "Nella <b>negativa</b> si usa l'ausiliare <b>did not (didn't)</b> + <b>forma base</b> del verbo: <i>I didn't watch TV</i>. Il passato è già indicato da <i>did</i>, quindi il verbo principale NON prende -ed: <i>She didn't worked</i> ❌ → <i>She didn't work</i> ✅.",
      "Nelle <b>domande</b> si mette <b>Did</b> prima del soggetto, poi la forma base: <i>Did you enjoy the film?</i> – <i>Yes, I did. / No, I didn't.</i> Con le parole interrogative: <i>What did you do? Where did they stay? When did she arrive?</i> In italiano basta l'intonazione (<i>Hai guardato la partita?</i>), in inglese serve sempre <b>did</b>.",
      "Attenzione: con <b>was/were</b> NON si usa did. <i>Did you be tired?</i> ❌ → <i>Were you tired?</i> ✅."
    ],
    tables: [
      { caption: "Le tre forme del past simple", headers: ["Forma", "Struttura", "Esempio"],
        rows: [
          ["Affermativa", "soggetto + verbo-ed", "We watched a film."],
          ["Negativa", "soggetto + didn't + forma base", "We didn't watch a film."],
          ["Domanda", "Did + soggetto + forma base?", "Did you watch a film?"],
          ["Domanda con wh-", "Wh- + did + soggetto + forma base?", "What did you watch?"],
          ["Risposte brevi", "Yes, + soggetto + did / No, + soggetto + didn't", "Yes, I did. / No, I didn't."]
        ] },
      { caption: "Pronuncia della desinenza -ed", headers: ["Suono", "Quando", "Esempi"],
        rows: [
          ["/t/", "dopo p, k, s, sh, ch, f, x", "stopped, cooked, kissed, washed, watched, laughed"],
          ["/d/", "dopo vocali e suoni sonori (b, g, l, m, n, r, v, z)", "played, cleaned, called, lived, tidied, listened"],
          ["/ɪd/", "solo dopo t e d (una sillaba in più)", "wanted, visited, started, needed, decided, ended"]
        ] }
    ],
    examples: [
      { en: "I cleaned my flat on Saturday morning.", it: "Sabato mattina ho pulito il mio appartamento." },
      { en: "We stayed at home and watched a series.", it: "Siamo rimasti a casa e abbiamo guardato una serie." },
      { en: "She visited her cousins in Bari.", it: "Ha fatto visita ai suoi cugini a Bari." },
      { en: "They didn't play tennis because it rained.", it: "Non hanno giocato a tennis perché pioveva." },
      { en: "Did you enjoy the concert?", it: "Ti è piaciuto il concerto?" },
      { en: "No, I didn't. The music was too loud.", it: "No. La musica era troppo alta." },
      { en: "What did you do last weekend?", it: "Cosa hai fatto lo scorso weekend?" },
      { en: "He studied all Sunday afternoon.", it: "Ha studiato tutta la domenica pomeriggio." },
      { en: "Where did you stay in London?", it: "Dove hai alloggiato a Londra?" }
    ],
    tips: [
      "Errore tipico: <b>I didn't watched</b> ❌ → <b>I didn't watch</b> ✅. Dopo did/didn't il verbo torna alla forma base.",
      "Errore di pronuncia: <b>work-ed</b>, <b>play-ed</b> ❌ → <b>/wɜːkt/</b>, <b>/pleɪd/</b> ✅. La sillaba in più /ɪd/ si sente solo dopo t e d: <i>want-ed, need-ed</i>.",
      "Errore tipico: <b>You watched the match?</b> ❌ → <b>Did you watch the match?</b> ✅. Le domande richiedono sempre l'ausiliare did.",
      "Errore tipico: <b>The last weekend I relaxed</b> ❌ → <b>Last weekend I relaxed</b> ✅. Nessun articolo prima di last."
    ]
  },

  vocabulary: [
    { en: "weekend", it: "fine settimana", ex: "What did you do at the weekend?" },
    { en: "to relax", it: "rilassarsi", ex: "I relaxed on the sofa all Sunday." },
    { en: "to tidy (up)", it: "riordinare", ex: "I tidied my room on Saturday morning." },
    { en: "to do the shopping", it: "fare la spesa", ex: "We did the shopping at the supermarket." },
    { en: "to stay in", it: "restare a casa", ex: "It rained, so we stayed in." },
    { en: "to chat", it: "chiacchierare", ex: "I chatted with my sister on the phone." },
    { en: "to walk the dog", it: "portare a spasso il cane", ex: "He walked the dog in the park." },
    { en: "to cook dinner", it: "preparare la cena", ex: "My partner cooked dinner for my friends." },
    { en: "to visit", it: "andare a trovare, visitare", ex: "We visited my aunt in Turin." },
    { en: "to watch a series", it: "guardare una serie", ex: "I watched a new series on Netflix." },
    { en: "to invite", it: "invitare", ex: "Marco invited us to his birthday party." },
    { en: "to enjoy", it: "godersi, piacere", ex: "Did you enjoy the barbecue?" },
    { en: "to lie in", it: "restare a letto fino a tardi", ex: "On Sunday I lay in until eleven." },
    { en: "a barbecue", it: "una grigliata", ex: "We had a barbecue in the garden." },
    { en: "to be exhausted", it: "essere distrutto, esausto", ex: "I was exhausted after the football match." }
  ],

  exercises: [
    { type: "choice", q: "Last Saturday we ___ the house.", options: ["clean", "cleaned", "cleanned"], answer: 1,
      explain: "Verbo regolare: <b>clean + -ed = cleaned</b>. Non si raddoppia la n perché prima ci sono due vocali." },
    { type: "choice", q: "Which verb ends with the sound /ɪd/?", options: ["played", "watched", "wanted"], answer: 2,
      explain: "La sillaba in più /ɪd/ si pronuncia solo dopo <b>t</b> e <b>d</b>: <i>want-ed</i>. <i>Played</i> = /d/, <i>watched</i> = /t/." },
    { type: "fill", q: "She ___ for her exam all Sunday. (study)", answer: ["studied"],
      explain: "Consonante + y → <b>-ied</b>: <i>study → studied</i>." },
    { type: "fill", q: "The bus ___ in front of the cinema. (stop)", answer: ["stopped"],
      explain: "Verbo breve consonante-vocale-consonante: si raddoppia la consonante → <b>stopped</b>." },
    { type: "choice", q: "I didn't ___ TV yesterday.", options: ["watch", "watched", "watching"], answer: 0,
      explain: "Dopo <b>didn't</b> si usa la <b>forma base</b>: <i>didn't watch</i>." },
    { type: "fill", q: "___ you enjoy the party on Friday?", answer: ["Did", "did"],
      explain: "Domanda al past simple: <b>Did</b> + soggetto + forma base." },
    { type: "choice", q: "What ___ at the weekend?", options: ["did you do", "you did", "did you did"], answer: 0,
      explain: "Wh- + <b>did</b> + soggetto + forma base: <i>What did you do?</i>" },
    { type: "order", words: ["didn't", "We", "tennis", "because", "it", "rained", "play"], answer: "We didn't play tennis because it rained",
      it: "Non abbiamo giocato a tennis perché pioveva." },
    { type: "order", words: ["did", "Where", "stay", "you", "in", "Florence"], answer: "Where did you stay in Florence",
      it: "Dove hai alloggiato a Firenze?" },
    { type: "translate", it: "Ieri ho cucinato la cena per i miei amici.", answer: ["Yesterday I cooked dinner for my friends", "I cooked dinner for my friends yesterday", "Yesterday I cooked the dinner for my friends", "I cooked the dinner for my friends yesterday"],
      explain: "Verbo regolare: <b>cook → cooked</b> (pronuncia /kʊkt/)." },
    { type: "translate", it: "Hai telefonato a tua madre?", answer: ["Did you call your mother", "Did you phone your mother", "Did you call your mum", "Did you phone your mum", "Did you call your mom", "Did you ring your mother", "Did you ring your mum"],
      explain: "Domanda con <b>Did</b> + forma base (<i>call / phone</i>)." },
    { type: "translate", it: "Non hanno invitato Paolo alla festa.", answer: ["They didn't invite Paolo to the party", "They did not invite Paolo to the party"],
      explain: "Negativa: <b>didn't + invite</b> (forma base, senza -ed)." }
  ],

  reading: {
    title: "A lazy weekend",
    text: "Last weekend was very relaxing. On Friday evening I was exhausted after a long week at work, so I stayed in. I ordered a pizza and watched two episodes of my favourite series.\n\nOn Saturday I lay in until ten. Then I tidied the flat and walked the dog in the park. In the afternoon my friend Chiara called me. She invited me to a barbecue at her house. Her husband cooked burgers and sausages, and we chatted in the garden until late. I really enjoyed it.\n\nOn Sunday the weather changed. It rained all day, so I didn't go out. I phoned my parents, cleaned the kitchen and baked a chocolate cake. In the evening I started a new book.\n\nDid I study English? Yes, I did, but only for twenty minutes. I wanted a real rest!",
    glossary: [
      { en: "lazy", it: "pigro" },
      { en: "to order", it: "ordinare" },
      { en: "episode", it: "puntata, episodio" },
      { en: "sausages", it: "salsicce" },
      { en: "until late", it: "fino a tardi" },
      { en: "to bake", it: "cuocere al forno" },
      { en: "rest", it: "riposo" }
    ],
    questions: [
      { q: "What did the writer do on Friday evening?", options: ["Went to a party", "Stayed in and watched TV", "Walked the dog"], answer: 1 },
      { q: "Who cooked at the barbecue?", options: ["Chiara's husband", "Chiara", "The writer"], answer: 0 },
      { q: "Why didn't the writer go out on Sunday?", options: ["He/she was ill", "It rained", "He/she was at work"], answer: 1 },
      { q: "What did the writer bake?", options: ["Bread", "A pizza", "A chocolate cake"], answer: 2 },
      { q: "How long did the writer study English?", options: ["Twenty minutes", "Two hours", "All day"], answer: 0 }
    ]
  },

  listening: {
    title: "Monday morning at the office",
    dialogue: [
      { speaker: "A", name: "Jack", text: "Morning, Giulia! Did you have a good weekend?" },
      { speaker: "B", name: "Giulia", text: "Yes, thanks! I visited my sister in Brighton." },
      { speaker: "A", name: "Jack", text: "Oh, lovely. What did you do there?" },
      { speaker: "B", name: "Giulia", text: "On Saturday we walked along the beach and we tried a new fish restaurant." },
      { speaker: "A", name: "Jack", text: "Did you like it?" },
      { speaker: "B", name: "Giulia", text: "Yes, I did. The fish was amazing. What about you?" },
      { speaker: "A", name: "Jack", text: "Nothing special. I stayed in and painted the kitchen." },
      { speaker: "B", name: "Giulia", text: "Wow! Did you finish it?" },
      { speaker: "A", name: "Jack", text: "No, I didn't. I started on Saturday, but on Sunday my friends invited me to watch the football." },
      { speaker: "B", name: "Giulia", text: "And did your team win?" },
      { speaker: "A", name: "Jack", text: "No, they lost! So I painted a bit more in the evening to forget about it." }
    ],
    questions: [
      { q: "Where did Giulia go?", options: ["To Brighton", "To London", "To Bristol"], answer: 0 },
      { q: "What did Giulia and her sister try?", options: ["A new café", "A new fish restaurant", "A new beach"], answer: 1 },
      { q: "What did Jack paint?", options: ["His bedroom", "His kitchen", "His garden fence"], answer: 1 },
      { q: "Why didn't Jack finish the job?", options: ["He watched football with friends", "He was ill", "He visited his sister"], answer: 0 }
    ],
    dictation: [
      "Did you have a good weekend?",
      "We walked along the beach.",
      "I stayed in and painted the kitchen."
    ]
  },

  speaking: {
    phrases: [
      "I worked late on Friday and I stayed in.",
      "We played cards and laughed a lot.",
      "She wanted to visit the museum, but it rained.",
      "Did you enjoy the barbecue? Yes, I did.",
      "I didn't watch TV. I listened to music instead."
    ],
    prompt: "Racconta il tuo ultimo weekend: cosa hai fatto venerdì sera, sabato e domenica. Usa almeno sei verbi regolari al past simple e una frase negativa con didn't.",
    model: "On Friday evening I stayed in and watched a film. On Saturday morning I cleaned the house and then I walked to the market. In the afternoon I visited my grandparents and we chatted for hours. On Sunday I cooked lunch for my friends. I didn't study, but I really relaxed!"
  },

  conversation: {
    scenario: "È lunedì e un collega inglese ti chiede com'è andato il tuo weekend.",
    aiRole: "Ben, a chatty British colleague asking about your weekend on Monday morning",
    goal: "Racconta almeno tre cose che hai fatto e chiedi al collega del suo weekend usando did.",
    offline: [
      { bot: "Morning! Did you have a nice weekend?", expect: ["yes", "no", "did", "didn't", "it was"], hint: "Yes, I did, thanks! It was very relaxing." },
      { bot: "Great! What did you do on Saturday?", expect: ["ed", "i ", "visited", "played", "stayed", "watched", "cleaned", "walked"], hint: "I visited my parents and we cooked lunch together." },
      { bot: "Sounds nice. Did you go out on Saturday night?", expect: ["yes", "no", "did", "didn't", "stayed"], hint: "No, I didn't. I stayed in and watched a film." },
      { bot: "And what about Sunday?", expect: ["ed", "i ", "relaxed", "walked", "played", "tidied", "studied"], hint: "I relaxed in the morning and played tennis in the afternoon." },
      { bot: "You were busy! Did you enjoy it?", expect: ["yes", "no", "did", "didn't", "enjoyed"], hint: "Yes, I really enjoyed it. What did you do?" },
      { bot: "Oh, I just painted my bedroom. Not very exciting!", expect: ["did", "what", "colour", "color", "finish", "nice", "oh"], hint: "Did you finish it? What colour did you choose?" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a2-03",
  level: "A2",
  order: 3,
  title: "Past simple: verbi irregolari",
  subtitle: "Viaggi e vacanze",
  canDo: "Sai raccontare un viaggio o un'esperienza passata usando i principali verbi irregolari al passato.",
  grammar: {
    title: "Past simple dei verbi irregolari",
    explanation: [
      "Molti dei verbi più comuni in inglese non aggiungono <i>-ed</i> al passato, ma hanno una <b>forma irregolare propria</b> che è uguale per tutte le persone (<i>I went, she went, they went</i>).",
      "La buona notizia è che questa forma irregolare si usa <b>solo nelle frasi affermative</b>! Nelle frasi negative e nelle domande torna l'ausiliare <b>did / didn't</b> seguito dalla <b>forma base</b> (infinito senza <i>to</i>): <i>I went to Spain → I didn't go to Spain → Did you go to Spain?</i>",
      "Imparare i 25–30 verbi irregolari più frequenti ti permette di raccontare quasi qualunque storia quotidiana."
    ],
    tables: [
      {
        caption: "I verbi irregolari più importanti da sapere subito",
        headers: ["Forma base", "Past simple", "Traduzione"],
        rows: [
          ["go / come / leave", "went / came / left", "andare / venire / partire-lasciare"],
          ["have / make / do", "had / made / did", "avere / fare (creare) / fare"],
          ["take / get / give", "took / got / gave", "prendere / ottenere-arrivare / dare"],
          ["see / meet / eat / drink", "saw / met / ate / drank", "vedere / incontrare / mangiare / bere"],
          ["buy / spend / find / lose", "bought / spent / found / lost", "comprare / spendere-trascorrere / trovare / perdere"],
          ["write / read / speak / know", "wrote / read (pron. /red/) / spoke / knew", "scrivere / leggere / parlare / sapere"]
        ]
      }
    ],
    examples: [
      { en: "Last summer we went to Greece and had a wonderful time.", it: "L'estate scorsa siamo andati in Grecia e ci siamo divertiti moltissimo." },
      { en: "She bought a souvenir, but she lost her sunglasses.", it: "Ha comprato un souvenir, ma ha perso gli occhiali da sole." },
      { en: "We took a flight from Rome and got to Lisbon at noon.", it: "Abbiamo preso un volo da Roma e siamo arrivati a Lisbona a mezzogiorno." },
      { en: "I didn't see Mark at the airport.", it: "Non ho visto Mark in aeroporto. (dopo didn't → forma base see!)" },
      { en: "Where did you eat last night? — We ate at a seafood restaurant.", it: "Dove avete mangiato ieri sera? — Abbiamo mangiato in un ristorante di pesce." },
      { en: "He read the guidebook on the train.", it: "Ha letto la guida sul treno. (scritto read, pronunciato /red/)" }
    ],
    tips: [
      "Attenzione al doppio passato: <b>I didn't went</b> ❌ / <b>Did you saw?</b> ❌ → L'ausiliare <i>did</i> porta già il passato, quindi il verbo torna base: <b>I didn't go</b> ✅ / <b>Did you see?</b> ✅",
      "Il passato di <b>read</b> si scrive uguale (<i>read</i>) ma si pronuncia come il colore rosso: <b>/red/</b>.",
      "Per dire 'divertirsi / passare dei bei momenti' usa <b>have a good time → We had a great time!</b>"
    ]
  },
  vocabulary: [
    { en: "flight", it: "volo", ex: "Our flight left on time." },
    { en: "luggage / suitcase", it: "bagaglio / valigia", ex: "The airline lost my suitcase." },
    { en: "passport", it: "passaporto", ex: "Did you bring your passport?" },
    { en: "boarding pass", it: "carta d'imbarco", ex: "I showed my boarding pass at the gate." },
    { en: "book (a hotel / ticket)", it: "prenotare", ex: "We booked a small hotel by the sea." },
    { en: "go sightseeing", it: "visitare i luoghi turistici", ex: "We went sightseeing all morning." },
    { en: "take photos", it: "fare fotografie", ex: "She took hundreds of photos." },
    { en: "buy souvenirs", it: "comprare souvenir", ex: "I bought a magnet for my mum." },
    { en: "hire / rent a car", it: "noleggiare un'auto", ex: "They hired a car at the airport." },
    { en: "spend (time / money)", it: "trascorrere (tempo) / spendere (soldi)", ex: "We spent five days in Dublin." },
    { en: "miss a train / flight", it: "perdere un treno / volo", ex: "He woke up late and missed his flight." },
    { en: "abroad", it: "all'estero", ex: "Did you go abroad last summer?" }
  ],
  exercises: [
    { type: "choice", q: "We ___ to London two months ago.", options: ["goed", "went", "gone"], answer: 1, explain: "Il Past simple irregolare di <i>go</i> è <b>went</b>." },
    { type: "choice", q: "I didn't ___ anything at the duty-free shop.", options: ["bought", "buy", "buying"], answer: 1, explain: "Dopo <b>didn't</b> il verbo va sempre alla forma base: <b>buy</b>." },
    { type: "choice", q: "Where did you ___ your keys? — On the beach!", options: ["found", "find", "finding"], answer: 1, explain: "Domanda con <b>did</b> → forma base <b>find</b>." },
    { type: "fill", q: "She ___ a lot of photos during the trip. (take)", answer: ["took"], explain: "Il passato di <i>take</i> è <b>took</b>." },
    { type: "fill", q: "They ___ five days in Barcelona last spring. (spend)", answer: ["spent"], explain: "Il passato di <i>spend</i> è <b>spent</b>." },
    { type: "fill", q: "We ___ some wonderful local food in Sicily. (eat)", answer: ["ate"], explain: "Il passato di <i>eat</i> è <b>ate</b>." },
    { type: "order", words: ["Did", "you", "have", "a", "good", "time", "in", "Paris"], answer: "Did you have a good time in Paris", it: "Ti sei divertito a Parigi?" },
    { type: "order", words: ["We", "left", "the", "hotel", "early", "in", "the", "morning"], answer: "We left the hotel early in the morning", it: "Siamo partiti dall'hotel presto la mattina." },
    { type: "order", words: ["He", "didn't", "see", "my", "message", "yesterday"], answer: "He didn't see my message yesterday", it: "Non ha visto il mio messaggio ieri." },
    { type: "translate", it: "Ho comprato questo biglietto ieri.", answer: ["I bought this ticket yesterday"], explain: "Passato di <i>buy</i> → <b>bought</b>." },
    { type: "translate", it: "A che ora siete arrivati in hotel?", answer: ["What time did you get to the hotel", "What time did you arrive at the hotel"], explain: "<b>What time did you get to / arrive at the hotel?</b>" }
  ],
  reading: {
    title: "An unforgettable trip to Lisbon",
    text: "Last April, my best friend Lorenzo and I went to Lisbon for a long weekend. We took an early flight from Bergamo on Friday morning and got to our guesthouse in the Alfama district before lunch.\n\nOn the first day, we walked up and down the steep hills, rode the famous yellow tram 28 and saw the sunset from a panoramic terrace. In the evening, we ate grilled sardines in a tiny restaurant and heard traditional fado music for the first time.\n\nOn Sunday, we took a train to Sintra and visited a colourful palace in the mountains. Lorenzo lost his cap on the bus, but he bought a new one at the market. We came back home tired, but we had an unforgettable time!",
    glossary: [
      { en: "unforgettable", it: "indimenticabile" },
      { en: "guesthouse", it: "pensione / B&B" },
      { en: "steep", it: "ripido" },
      { en: "sunset", it: "tramonto" },
      { en: "tiny", it: "minuscolo" }
    ],
    questions: [
      { q: "When did the writer and Lorenzo go to Lisbon?", options: ["Last August", "Last April", "Two weeks ago"], answer: 1 },
      { q: "What did they do on the first evening?", options: ["They stayed in the hotel", "They ate sardines and heard fado music", "They visited Sintra"], answer: 1 },
      { q: "How did they travel to Sintra on Sunday?", options: ["By train", "By plane", "By boat"], answer: 0 },
      { q: "What happened to Lorenzo's cap?", options: ["He left it in Bergamo", "He lost it on the bus", "Someone stole it"], answer: 1 }
    ]
  },
  listening: {
    title: "Welcome back!",
    dialogue: [
      { speaker: "A", name: "Emma", text: "Welcome back, Giulia! How was your holiday in Scotland?" },
      { speaker: "B", name: "Giulia", text: "It was fantastic, thanks! We spent a week in the Highlands." },
      { speaker: "A", name: "Emma", text: "Did you rent a car?" },
      { speaker: "B", name: "Giulia", text: "Yes, we drove on the left for the first time! At first I was scared, but then it was easy." },
      { speaker: "A", name: "Emma", text: "What did you see?" },
      { speaker: "B", name: "Giulia", text: "We saw ancient castles, green valleys and Loch Ness. And we met lots of friendly people." },
      { speaker: "A", name: "Emma", text: "Did you buy anything typical?" },
      { speaker: "B", name: "Giulia", text: "I bought a warm wool scarf for winter and some shortbread biscuits for the office!" }
    ],
    questions: [
      { q: "How long did Giulia spend in Scotland?", options: ["Three days", "A week", "Two weeks"], answer: 1 },
      { q: "How did they travel around the Highlands?", options: ["By rented car", "By coach tour", "By bicycle"], answer: 0 },
      { q: "What did Giulia bring back for the office?", options: ["A wool scarf", "Shortbread biscuits", "Postcards"], answer: 1 }
    ],
    dictation: [
      "We spent a week in the Highlands.",
      "We saw ancient castles and green valleys.",
      "I bought a warm wool scarf for winter."
    ]
  },
  speaking: {
    phrases: [
      "Last summer we went to Spain and had a great time.",
      "I took hundreds of photos and bought some souvenirs.",
      "We ate delicious seafood at a small restaurant.",
      "Did you see the museum when you were in Madrid?",
      "He woke up late, so he missed his train."
    ],
    prompt: "Racconta l'ultimo viaggio o l'ultima gita che hai fatto: dove sei andato, con chi, cosa hai visto, cosa hai mangiato e comprato.",
    model: "Last summer I went to Puglia with my family. We drove there by car and spent a week near the sea. Every day we swam in the crystal-clear water and ate fresh fish and focaccia. We also visited Alberobello and took lots of photos."
  },
  conversation: {
    scenario: "Sei appena tornato da una vacanza e un amico inglese ti chiede com'è andata.",
    aiRole: "Ryan, a friend eager to hear all about your last trip",
    goal: "Racconta il tuo viaggio usando almeno 4 verbi irregolari al Past simple (went, saw, ate, bought, took, had...).",
    offline: [
      { bot: "Hey! Good to see you! Where did you go on your last holiday?", expect: ["went", "visited", "stayed", "to", "in"], hint: "I went to Barcelona for four days." },
      { bot: "Awesome! Who did you go with, and how did you get there?", expect: ["took", "flew", "drove", "went", "with", "flight", "train", "car", "friend", "family", "partner"], hint: "I went with my girlfriend and we took a flight from Milan." },
      { bot: "What did you see and do while you were there?", expect: ["saw", "visited", "walked", "took", "went", "beach", "museum", "city"], hint: "We saw the Sagrada Familia, walked around the old town and took lots of photos." },
      { bot: "Did you try any local food or buy any souvenirs?", expect: ["ate", "drank", "tried", "bought", "had", "food", "yes"], hint: "Yes, we ate delicious tapas and I bought a T-shirt." },
      { bot: "Sounds like a wonderful trip! Did everything go smoothly?", expect: ["had", "was", "yes", "great", "good", "time", "lost", "missed"], hint: "Yes, everything went well and we had a fantastic time!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a2-04",
  level: "A2",
  order: 4,
  title: "Comparativi e superlativi",
  subtitle: "Shopping, città e confronti",
  canDo: "Sai confrontare due o più oggetti, prezzi o luoghi e dire qual è il migliore o il più adatto.",
  grammar: {
    title: "Aggettivi comparativi, superlativi e as...as",
    explanation: [
      "Per confrontare due cose (<b>comparativo di maggioranza</b> + <b>than</b>): gli aggettivi brevi (1 sillaba, o 2 sillabe in <i>-y</i>) aggiungono <b>-er</b> (<i>cheap → cheaper than, big → bigger than, easy → easier than</i>); gli aggettivi lunghi (2 o più sillabe) usano <b>more + aggettivo</b> (<i>more expensive than, more modern than</i>).",
      "Per dire il grado massimo in un gruppo (<b>superlativo relativo</b>, preceduto da <b>the</b>): gli aggettivi brevi aggiungono <b>-est</b> (<i>the cheapest, the biggest, the easiest</i>); gli aggettivi lunghi usano <b>the most + aggettivo</b> (<i>the most expensive, the most comfortable</i>).",
      "Tre aggettivi fondamentali sono <b>irregolari</b>: <b>good → better → the best</b>; <b>bad → worse → the worst</b>; <b>far → further/farther → the furthest/farthest</b>. Per il comparativo di uguaglianza ('tanto... quanto') usiamo <b>as + aggettivo + as</b> (<i>This phone is as good as that one; It isn't as expensive as...</i>)."
    ],
    tables: [
      {
        caption: "Riepilogo comparativi e superlativi",
        headers: ["Tipo", "Aggettivo", "Comparativo (+ than)", "Superlativo (the ...)"],
        rows: [
          ["1 sillaba", "fast / nice", "faster / nicer", "the fastest / the nicest"],
          ["1 vocale + 1 cons.", "big / hot", "bigger / hotter", "the biggest / the hottest"],
          ["Finisce in -y", "easy / happy / busy", "easier / happier / busier", "the easiest / the happiest / the busiest"],
          ["Lungo (2+ sillabe)", "expensive / comfortable", "more expensive", "the most expensive"],
          ["Irregolari", "good / bad / far", "better / worse / further", "the best / the worst / the furthest"]
        ]
      }
    ],
    examples: [
      { en: "Train tickets are cheaper than plane tickets.", it: "I biglietti del treno sono più economici dei biglietti aerei." },
      { en: "Milan is bigger and busier than Florence.", it: "Milano è più grande e più trafficata di Firenze." },
      { en: "This armchair is more comfortable than the sofa.", it: "Questa poltrona è più comoda del divano." },
      { en: "What is the best pizzeria in Naples?", it: "Qual è la migliore pizzeria di Napoli?" },
      { en: "Yesterday was the hottest day of the year.", it: "Ieri è stato il giorno più caldo dell'anno." },
      { en: "The blue jacket isn't as warm as the black coat.", it: "La giacca blu non è calda quanto il cappotto nero." }
    ],
    tips: [
      "Il secondo termine di paragone in inglese è introdotto da <b>than</b> (non <i>of</i> o <i>that</i>!): <b>She is taller than me</b> ✅.",
      "Dopo un superlativo, quando indichi un luogo o un gruppo, si usa <b>in</b> (non <i>of</i>): <b>the tallest building in the world</b> ✅, <b>the best student in the class</b> ✅.",
      "Non dire mai <i>more better</i> o <i>more faster</i> ❌: <b>better</b> e <b>faster</b> sono già comparativi (per dire 'molto più...' usa <b>much better / much faster</b> ✅)."
    ]
  },
  vocabulary: [
    { en: "cheap / expensive", it: "economico / costoso", ex: "Online shopping is often cheaper." },
    { en: "light / heavy", it: "leggero / pesante", ex: "This laptop is lighter than my old one." },
    { en: "wide / narrow", it: "ampio-largo / stretto", ex: "Venice has very narrow streets." },
    { en: "quiet / noisy", it: "tranquillo-silenzioso / rumoroso", ex: "The countryside is quieter than the city." },
    { en: "safe / dangerous", it: "sicuro / pericoloso", ex: "Is this neighbourhood safe at night?" },
    { en: "crowded", it: "affollato", ex: "The metro is more crowded in the morning." },
    { en: "comfortable", it: "comodo", ex: "These trainers are the most comfortable shoes I have." },
    { en: "size", it: "taglia / misura", ex: "Do you have this shirt in a larger size?" },
    { en: "try on", it: "provare (un vestito)", ex: "Can I try on these jeans?" },
    { en: "fitting room", it: "camerino", ex: "The fitting rooms are over there." },
    { en: "discount / on sale", it: "sconto / in saldo", ex: "This coat is on sale: 30% off!" },
    { en: "receipt", it: "scontrino (la p è muta: /rɪˈsiːt/)", ex: "Keep the receipt if you want to change it." }
  ],
  exercises: [
    { type: "choice", q: "Summer in Sicily is ___ than in England.", options: ["hoter", "hotter", "more hot"], answer: 1, explain: "<i>Hot</i> (1 vocale + 1 consonante) raddoppia la <i>t</i>: <b>hotter</b>." },
    { type: "choice", q: "This is the ___ hotel in the town.", options: ["goodest", "better", "best"], answer: 2, explain: "Il superlativo irregolare di <i>good</i> è <b>the best</b>." },
    { type: "choice", q: "Health is more important ___ money.", options: ["of", "than", "that"], answer: 1, explain: "Dopo il comparativo si usa sempre <b>than</b>." },
    { type: "choice", q: "Everest is the highest mountain ___ the world.", options: ["of", "in", "at"], answer: 1, explain: "Coi luoghi dopo il superlativo si usa <b>in</b>: <i>in the world</i>." },
    { type: "fill", q: "Today the traffic is ___ than yesterday. (bad)", answer: ["worse"], explain: "Il comparativo irregolare di <i>bad</i> è <b>worse</b>." },
    { type: "fill", q: "English grammar is ___ than German grammar. (easy)", answer: ["easier"], explain: "<i>Easy</i> (consonante + y) → <b>easier</b>." },
    { type: "order", words: ["This", "phone", "is", "more", "expensive", "than", "mine"], answer: "This phone is more expensive than mine", it: "Questo telefono è più costoso del mio." },
    { type: "order", words: ["She", "is", "the", "tallest", "girl", "in", "our", "class"], answer: "She is the tallest girl in our class", it: "È la ragazza più alta della nostra classe." },
    { type: "order", words: ["The", "train", "is", "as", "fast", "as", "the", "car"], answer: "The train is as fast as the car", it: "Il treno è veloce quanto l'auto." },
    { type: "translate", it: "Questo libro è molto migliore del film.", answer: ["This book is much better than the film", "This book is much better than the movie"], explain: "<b>much better than</b>." },
    { type: "translate", it: "Qual è il mese più freddo dell'anno?", answer: ["What is the coldest month of the year", "Which is the coldest month of the year"], explain: "Superlativo di <i>cold</i> → <b>the coldest</b>." }
  ],
  reading: {
    title: "Which laptop should I buy?",
    text: "Elena needs a new laptop for university, so she is comparing three different models in an electronics shop.\n\nThe first one, the SilverBook 13, is the lightest and thinnest of the three: it weighs only one kilogram, so it's very easy to carry in a backpack. However, it's also the most expensive — it costs 1,200 euros.\n\nThe second model, the ProMax 15, has a bigger screen and a faster processor than the SilverBook, but it's much heavier. Finally, there is the StudyMate 14: it isn't as fast as the ProMax, and it isn't as thin as the SilverBook, but at 650 euros it's the cheapest and has the longest battery life. In the end, Elena chooses the StudyMate because it's the best value for money.",
    glossary: [
      { en: "compare", it: "confrontare" },
      { en: "thin", it: "sottile" },
      { en: "weigh", it: "pesare" },
      { en: "battery life", it: "durata della batteria" },
      { en: "value for money", it: "rapporto qualità-prezzo" }
    ],
    questions: [
      { q: "Which laptop is the lightest and most expensive?", options: ["The ProMax 15", "The SilverBook 13", "The StudyMate 14"], answer: 1 },
      { q: "What is a disadvantage of the ProMax 15?", options: ["Its screen is too small", "It is much heavier", "It is the slowest"], answer: 1 },
      { q: "Which laptop has the longest battery life?", options: ["The StudyMate 14", "The SilverBook 13", "The ProMax 15"], answer: 0 },
      { q: "Why does Elena choose the StudyMate?", options: ["Because it costs 1,200 euros", "Because it's the best value for money", "Because of its colour"], answer: 1 }
    ]
  },
  listening: {
    title: "In a clothes shop",
    dialogue: [
      { speaker: "A", name: "Shop assistant", text: "Hello! Can I help you find anything?" },
      { speaker: "B", name: "Customer", text: "Yes, I'm looking for a winter coat. I like this grey one, but it's a bit small." },
      { speaker: "A", name: "Shop assistant", text: "Let me check... Here is a larger size. Or we have this dark blue coat." },
      { speaker: "B", name: "Customer", text: "Hmm, the blue one feels softer and warmer than the grey one." },
      { speaker: "A", name: "Shop assistant", text: "Yes, it's 100% wool. It's the warmest coat in the shop." },
      { speaker: "B", name: "Customer", text: "Is it more expensive than the grey one?" },
      { speaker: "A", name: "Shop assistant", text: "Actually, no! It's on sale today, so it's twenty euros cheaper." },
      { speaker: "B", name: "Customer", text: "Fantastic! Where are the fitting rooms? I'd like to try it on." }
    ],
    questions: [
      { q: "What is the customer looking for?", options: ["Summer shoes", "A winter coat", "A pair of jeans"], answer: 1 },
      { q: "How is the dark blue coat compared to the grey one?", options: ["Softer, warmer and cheaper", "Smaller and more expensive", "Heavier and uglier"], answer: 0 },
      { q: "Why is the blue coat cheaper today?", options: ["Because it is damaged", "Because it is on sale", "Because it is made of plastic"], answer: 1 }
    ],
    dictation: [
      "Do you have this in a larger size?",
      "It's the warmest coat in the shop.",
      "It's twenty euros cheaper than the grey one."
    ]
  },
  speaking: {
    phrases: [
      "The train is faster and more comfortable than the bus.",
      "This is the best coffee in the neighbourhood.",
      "Do you have these shoes in a smaller size?",
      "Living in Rome is more expensive than living in Bari.",
      "Today isn't as cold as yesterday."
    ],
    prompt: "Confronta due città che conosci (o due oggetti, come due telefoni o mezzi di trasporto) usando almeno tre comparativi e un superlativo.",
    model: "I know both Milan and Bologna very well. Milan is bigger and more modern than Bologna, and public transport is faster. However, Bologna is quieter, cheaper and more relaxing than Milan. In my opinion, Bologna has the best food in Italy!"
  },
  conversation: {
    scenario: "Sei in un negozio a Londra per comprare un regalo e chiedi consiglio al commesso confrontando i prodotti.",
    aiRole: "Sam, a helpful shop assistant in a London department store",
    goal: "Fai confronti tra i prodotti usando comparativi (-er / more ... than) e superlativi (the -est / the most...).",
    offline: [
      { bot: "Hi there! Welcome to our store. What kind of gift are you looking for today?", expect: ["looking", "for", "bag", "watch", "jacket", "headphones", "gift", "present", "like"], hint: "I'm looking for a backpack or a bag for my sister." },
      { bot: "We have two great models: a leather bag for £90 and a canvas backpack for £55. Which one do you prefer?", expect: ["cheaper", "more", "nicer", "better", "lighter", "bigger", "leather", "canvas", "than"], hint: "The leather bag looks nicer, but the canvas backpack is cheaper and lighter." },
      { bot: "True! The canvas one is also bigger inside. What is the most important thing for your sister: style or comfort?", expect: ["most", "more", "comfort", "comfortable", "style", "practical", "important", "best"], hint: "Comfort is the most important thing because she travels a lot." },
      { bot: "Then the backpack is definitely the best choice! Which colour is better for her, dark green or navy blue?", expect: ["better", "nicer", "green", "blue", "best", "prefer", "think"], hint: "I think dark green is better than blue for her." },
      { bot: "Great choice! Would you like a gift receipt with that?", expect: ["yes", "please", "thank", "thanks", "receipt"], hint: "Yes, please! Thank you very much for your help." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a2-05",
  level: "A2",
  order: 5,
  title: "Il futuro: going to vs will",
  subtitle: "Progetti, intenzioni e previsioni",
  canDo: "Sai parlare dei tuoi progetti futuri, fare previsioni e prendere decisioni sul momento.",
  grammar: {
    title: "Be going to vs Will",
    explanation: [
      "In inglese non esiste un solo 'futuro': scegliamo la forma in base a ciò che vogliamo comunicare. Usiamo <b>be going to + verbo base</b> (<i>I'm going to buy, She's going to study</i>) in due casi: <b>1) Piani e intenzioni già decisi</b> prima di parlare (<i>Next year I'm going to change job</i>); <b>2) Previsioni basate su un'evidenza visibile adesso</b> (<i>Look at those black clouds! It's going to rain</i>).",
      "Usiamo invece <b>will + verbo base</b> (contratto <b>'ll</b>, negativo <b>won't</b>) per: <b>1) Decisioni prese sul momento</b> mentre parliamo (<i>The phone is ringing — I'll answer it!</i>); <b>2) Offerte e promesse</b> (<i>I'll help you; I won't tell anyone</i>); <b>3) Previsioni basate su opinioni personali</b>, spesso dopo <i>I think, I'm sure, probably, maybe</i> (<i>I think Italy will win</i>).",
      "Ricorda che <b>will</b> è un modale: è uguale per tutte le persone e seguito dal verbo base senza <i>to</i>."
    ],
    tables: [
      {
        caption: "Quando usare be going to e quando usare will",
        headers: ["Situazione", "Forma da usare", "Esempio"],
        rows: [
          ["Intenzione già decisa prima", "be going to", "I'm going to start a gym course next month."],
          ["Decisione presa in questo istante", "will ('ll)", "I'm thirsty. — Wait, I'll get you some water."],
          ["Previsione con prova evidente ora", "be going to", "Careful! You're going to drop those plates!"],
          ["Previsione / opinione (I think, probably)", "will / won't", "I think people will live longer in the future."],
          ["Promessa o offerta spontanea", "will / won't", "Don't worry, I'll carry your bag."]
        ]
      }
    ],
    examples: [
      { en: "What are you going to do after university?", it: "Cosa hai intenzione di fare dopo l'università?" },
      { en: "We're going to paint the kitchen this weekend.", it: "Dipingeremo (abbiamo programmato di dipingere) la cucina questo weekend." },
      { en: "Oh no, it's 8:55! We're going to miss the train!", it: "Oh no, sono le 8:55! Perderemo il treno! (evidenza presente)" },
      { en: "This bag is heavy. — I'll carry it for you.", it: "Questa borsa è pesante. — Te la porto io. (offerta sul momento)" },
      { en: "I'm sure you'll pass the exam.", it: "Sono sicuro che passerai l'esame." },
      { en: "I promise I won't be late tomorrow.", it: "Prometto che domani non farò tardi." }
    ],
    tips: [
      "Al ristorante, quando decidi cosa prendere, gli inglesi usano sempre <b>I'll have...</b> (decisione sul momento): <b>I'll have the lasagne, please</b> ✅.",
      "Attenzione alla posizione di <b>probably</b>: va dopo <i>will</i> ma prima di <i>won't</i>: <b>It will probably rain</b> / <b>It probably won't rain</b>.",
      "Non dimenticare il verbo <b>be</b> prima di <i>going to</i>: <b>I going to call him</b> ❌ → <b>I'm going to call him</b> ✅."
    ]
  },
  vocabulary: [
    { en: "plan / intention", it: "piano / intenzione", ex: "What are your plans for the summer?" },
    { en: "goal", it: "obiettivo", ex: "My goal is to speak fluent English." },
    { en: "move (house / abroad)", it: "trasferirsi (casa / all'estero)", ex: "They're going to move to a bigger flat." },
    { en: "graduate", it: "laurearsi / diplomarsi", ex: "She's going to graduate in July." },
    { en: "save money", it: "risparmiare soldi", ex: "I'm going to save money for a new car." },
    { en: "learn to drive", it: "imparare a guidare", ex: "He's going to learn to drive this year." },
    { en: "give up", it: "smettere (un'abitudine) / arrendersi", ex: "I'm going to give up smoking." },
    { en: "promise", it: "promettere", ex: "I promise I'll call you tonight." },
    { en: "probably / maybe", it: "probabilmente / forse", ex: "Maybe we'll stay at home." },
    { en: "soon", it: "presto / tra poco", ex: "Don't worry, the bus will arrive soon." },
    { en: "in the future", it: "in futuro", ex: "Will robots replace doctors in the future?" },
    { en: "next week / month / year", it: "la prossima settimana / mese / anno", ex: "Next month I'm going to visit Dublin." }
  ],
  exercises: [
    { type: "choice", q: "The phone is ringing! — Don't get up, I ___ answer it.", options: ["am going to", "will", "going to"], answer: 1, explain: "Decisione presa sul momento / offerta spontanea → <b>will</b>." },
    { type: "choice", q: "Why did you buy all this paint? — Because I ___ paint my bedroom tomorrow.", options: ["will", "am going to", "go to"], answer: 1, explain: "Intenzione già decisa prima (hai già comprato la vernice!) → <b>am going to</b>." },
    { type: "choice", q: "Look at that boy on the wall! He ___ fall!", options: ["will", "is going to", "goes to"], answer: 1, explain: "Previsione basata su ciò che vedi adesso → <b>is going to</b>." },
    { type: "choice", q: "I'm sure Sara ___ love your present.", options: ["will", "is going", "shall"], answer: 0, explain: "Con <i>I'm sure / I think</i> si usa <b>will</b>." },
    { type: "fill", q: "Don't worry, I ___ tell anyone your secret. (not / will)", answer: ["won't", "will not"], explain: "Promessa negativa: <b>won't (will not)</b>." },
    { type: "fill", q: "What ___ you going to do tonight?", answer: ["are"], explain: "Con <i>you</i> si usa <b>are going to</b>." },
    { type: "order", words: ["We", "are", "going", "to", "buy", "a", "new", "car"], answer: "We are going to buy a new car", it: "Abbiamo intenzione di comprare un'auto nuova." },
    { type: "order", words: ["I", "think", "it", "will", "snow", "tomorrow"], answer: "I think it will snow tomorrow", it: "Penso che domani nevicherà." },
    { type: "order", words: ["Wait", "here", "and", "I'll", "bring", "you", "some", "coffee"], answer: "Wait here and I'll bring you some coffee", it: "Aspetta qui e ti porto del caffè." },
    { type: "translate", it: "Prometto che non farò tardi.", answer: ["I promise I won't be late", "I promise I will not be late", "I promise that I won't be late"], explain: "Promessa: <b>I promise I won't be late</b>." },
    { type: "translate", it: "Cosa hai intenzione di fare quest'estate?", answer: ["What are you going to do this summer"], explain: "Intenzione: <b>What are you going to do...?</b>" }
  ],
  reading: {
    title: "New Year's resolutions",
    text: "It's the first of January, and three friends in Manchester are talking about their plans and predictions for the new year.\n\n\"This year I'm going to change my lifestyle,\" says Liam. \"I've already bought a pair of running shoes because I'm going to run in the park three times a week. And I'm going to save money to visit Japan in October!\"\n\n\"Good luck!\" laughs Maya. \"I think you'll run for two weeks and then you'll stop because it's too cold! As for me, I'm going to learn Spanish and I'm going to cook more at home instead of ordering takeaway.\"\n\nThen their friend Noah looks at the empty coffee pot and says: \"Those are great plans for the year, guys, but right now I'll make some fresh coffee for everyone!\"",
    glossary: [
      { en: "New Year's resolution", it: "buon proposito per l'anno nuovo" },
      { en: "lifestyle", it: "stile di vita" },
      { en: "instead of", it: "invece di" },
      { en: "takeaway", it: "cibo d'asporto" },
      { en: "coffee pot", it: "caffettiera" }
    ],
    questions: [
      { q: "Why did Liam buy running shoes?", options: ["Because he's going to run three times a week", "Because his old shoes broke today", "For a trip to Spain"], answer: 0 },
      { q: "Where is Liam going to travel in October?", options: ["To Spain", "To Japan", "To Italy"], answer: 1 },
      { q: "What does Maya predict about Liam's running?", options: ["He will win a marathon", "He will stop after two weeks", "He will run every day"], answer: 1 },
      { q: "Why does Noah use 'I'll make' at the end?", options: ["It's a spontaneous decision/offer right now", "He planned it last year", "He is talking about the past"], answer: 0 }
    ]
  },
  listening: {
    title: "Preparing for a picnic",
    dialogue: [
      { speaker: "A", name: "Chloe", text: "Are we ready for our picnic by the lake?" },
      { speaker: "B", name: "Sam", text: "Almost! I'm going to make the sandwiches now. Oh, wait — there isn't any bread!" },
      { speaker: "A", name: "Chloe", text: "No problem, I'll run to the bakery on the corner and buy some." },
      { speaker: "B", name: "Sam", text: "Thanks! Hey, look outside the window at those dark grey clouds." },
      { speaker: "A", name: "Chloe", text: "Oh dear, it's definitely going to rain soon." },
      { speaker: "B", name: "Sam", text: "What shall we do? Cancel the picnic?" },
      { speaker: "A", name: "Chloe", text: "Don't worry! I think the rain will stop in an hour. I'll take two umbrellas just in case!" }
    ],
    questions: [
      { q: "What did Sam plan to make?", options: ["A cake", "Sandwiches", "Hot soup"], answer: 1 },
      { q: "What does Chloe offer to do on the spot?", options: ["Go to the bakery to buy bread", "Clean the car", "Call a restaurant"], answer: 0 },
      { q: "Why does Chloe say 'It's going to rain'?", options: ["She read it in a book", "They can see dark grey clouds right now", "It always rains on Sundays"], answer: 1 }
    ],
    dictation: [
      "I'm going to make the sandwiches now.",
      "I'll run to the bakery and buy some bread.",
      "Look at those clouds! It's going to rain."
    ]
  },
  speaking: {
    phrases: [
      "Next year I'm going to improve my English.",
      "Look at the traffic! We're going to be late.",
      "Don't worry, I'll help you with your luggage.",
      "I think she'll really like this book.",
      "I promise I won't forget your birthday."
    ],
    prompt: "Racconta due progetti che hai intenzione di realizzare nei prossimi mesi (con going to) e fai una previsione sul futuro (con I think ... will).",
    model: "This summer I'm going to travel to Ireland with my friends, and next month I'm going to start a photography course. In the future, I think more and more people will work from home and electric cars will become cheaper."
  },
  conversation: {
    scenario: "Parli con un'amica inglese dei tuoi buoni propositi e organizzate una cena insieme.",
    aiRole: "Lucy, a friend chatting about future plans and organizing dinner tonight",
    goal: "Usa be going to per i tuoi piani già decisi e will ('ll) per decisioni/offerte prese sul momento.",
    offline: [
      { bot: "Hey! Do you have any big plans or intentions for the next few months?", expect: ["going to", "plan", "travel", "study", "start", "buy", "learn", "work"], hint: "Yes! I'm going to travel to London in June and I'm going to study English every day." },
      { bot: "That sounds great! I'm sure you'll do really well. What about tonight — are we still having dinner at my place?", expect: ["yes", "sure", "course", "tonight", "dinner", "going", "will", "i'll"], hint: "Yes, of course! What are you going to cook?" },
      { bot: "I'm going to make roast chicken, but I forgot to buy wine and dessert!", expect: ["i'll", "will", "bring", "buy", "get", "worry"], hint: "Don't worry, I'll buy a bottle of red wine and a cake on my way!" },
      { bot: "Oh, thank you! Look at the time, it's already 7:15. What time will you get here?", expect: ["will", "i'll", "be", "arrive", "get", "eight", "seven", "minutes", "soon"], hint: "I think I'll be at your house at eight o'clock." },
      { bot: "Perfect! Promise you won't get lost like last time!", expect: ["promise", "won't", "will not", "map", "see you"], hint: "I promise I won't get lost this time! See you soon." }
    ]
  }
});
