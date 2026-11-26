window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

// ===================== A1 – Unit 6 =====================
CURRICULUM_UNITS.push({
  id: "a1-06",
  level: "A1",
  order: 6,
  title: "Present simple: negative e domande",
  subtitle: "Gusti e hobby",
  canDo: "Sai dire cosa ti piace e non ti piace, fare domande sugli hobby degli altri e rispondere in modo breve.",

  grammar: {
    title: "Do / does: negativa, domande e risposte brevi",
    explanation: [
      "Nel present simple l'inglese usa un verbo ausiliare, <b>do</b>, per formare la <b>negativa</b> e le <b>domande</b>. In italiano basta aggiungere <i>non</i> o cambiare l'intonazione (<i>Ti piace il calcio?</i>), in inglese invece serve sempre l'ausiliare: <b>Do you like football?</b>",
      "<b>Negativa</b>: soggetto + <b>don't</b> (do not) / <b>doesn't</b> (does not) + verbo <b>base</b>. Con <b>he / she / it</b> si usa <b>doesn't</b>, con tutti gli altri soggetti <b>don't</b>. Esempio: <i>I don't like coffee. She doesn't watch TV.</i>",
      "Attenzione: la <b>-s</b> della terza persona passa all'ausiliare (<b>does</b>) e il verbo principale torna alla forma base. Quindi <b>She doesn't play</b> ✅, mai <i>She doesn't plays</i> ❌. La stessa regola vale per le domande: <b>Does he play?</b> ✅, mai <i>Does he plays?</i> ❌",
      "<b>Domande sì/no</b>: <b>Do / Does</b> + soggetto + verbo base? <i>Do you play tennis? Does your sister like music?</i> <b>Domande con parola interrogativa</b>: parola interrogativa + do/does + soggetto + verbo: <i>What do you do at the weekend? Where does he live?</i>",
      "<b>Risposte brevi</b>: in inglese non si risponde solo <i>Yes</i> o <i>No</i>, ma si ripete l'ausiliare: <b>Yes, I do. / No, I don't. Yes, she does. / No, she doesn't.</b> Non si ripete il verbo principale: <i>Yes, I like</i> ❌.",
      "Per parlare di gusti si usano <b>like / love / enjoy / hate</b> + nome oppure + verbo in <b>-ing</b>: <i>I love reading. He hates cooking. Do you enjoy dancing?</i> Ricorda che in inglese il soggetto è la persona: <b>I like pizza</b> = <i>mi piace la pizza</i>."
    ],
    tables: [
      { caption: "Forma negativa", headers: ["Soggetto", "Forma piena", "Contratta"],
        rows: [
          ["I / you / we / they", "I do not like tea.", "I don't like tea."],
          ["he / she / it", "She does not like tea.", "She doesn't like tea."]
        ] },
      { caption: "Domande e risposte brevi", headers: ["Domanda", "Sì", "No"],
        rows: [
          ["Do you like jazz?", "Yes, I do.", "No, I don't."],
          ["Does he play chess?", "Yes, he does.", "No, he doesn't."],
          ["Do they go swimming?", "Yes, they do.", "No, they don't."],
          ["Does it work?", "Yes, it does.", "No, it doesn't."]
        ] },
      { caption: "Domande con parola interrogativa", headers: ["Parola", "Ausiliare", "Soggetto + verbo"],
        rows: [
          ["What", "do", "you do in your free time?"],
          ["Where", "does", "she play tennis?"],
          ["When", "do", "they go to the gym?"],
          ["How often", "does", "he read?"]
        ] }
    ],
    examples: [
      { en: "I don't like horror films.", it: "Non mi piacciono i film horror." },
      { en: "My brother doesn't play football.", it: "Mio fratello non gioca a calcio." },
      { en: "Do you like cooking?", it: "Ti piace cucinare?" },
      { en: "Yes, I do. I love it!", it: "Sì. Mi piace tantissimo!" },
      { en: "Does Anna play the guitar?", it: "Anna suona la chitarra?" },
      { en: "No, she doesn't. She plays the piano.", it: "No. Suona il pianoforte." },
      { en: "What do you do at the weekend?", it: "Cosa fai nel fine settimana?" },
      { en: "Where does your dad go running?", it: "Dove va a correre tuo padre?" },
      { en: "We don't watch TV in the evening.", it: "Non guardiamo la TV la sera." }
    ],
    tips: [
      "Errore tipico: <b>She doesn't likes music</b> ❌ → <b>She doesn't like music</b> ✅ (la -s va solo su <i>does</i>).",
      "Errore tipico: <b>You like pizza?</b> ❌ → <b>Do you like pizza?</b> ✅ In inglese l'intonazione da sola non basta: serve <i>do/does</i>.",
      "Errore tipico: <b>I not like it</b> ❌ / <b>I no like it</b> ❌ → <b>I don't like it</b> ✅",
      "Ricorda: <b>What do you do?</b> = <i>Che lavoro fai?</i> / <i>Cosa fai?</i> Il primo <i>do</i> è l'ausiliare, il secondo è il verbo <i>fare</i>."
    ]
  },

  vocabulary: [
    { en: "hobby", it: "hobby, passatempo", ex: "My favourite hobby is photography." },
    { en: "free time", it: "tempo libero", ex: "What do you do in your free time?" },
    { en: "to enjoy", it: "piacere, godersi", ex: "I enjoy reading in bed." },
    { en: "to hate", it: "odiare, detestare", ex: "She hates getting up early." },
    { en: "to play the guitar", it: "suonare la chitarra", ex: "Does your brother play the guitar?" },
    { en: "to go swimming", it: "andare a nuotare", ex: "We go swimming on Saturdays." },
    { en: "to go running", it: "andare a correre", ex: "He doesn't go running in winter." },
    { en: "to draw", it: "disegnare", ex: "My daughter loves drawing animals." },
    { en: "to paint", it: "dipingere", ex: "I don't paint, but I like art." },
    { en: "board games", it: "giochi da tavolo", ex: "Do you like board games?" },
    { en: "video games", it: "videogiochi", ex: "My son plays video games every day." },
    { en: "to go to the gym", it: "andare in palestra", ex: "Do you go to the gym?" },
    { en: "gardening", it: "giardinaggio", ex: "My grandma enjoys gardening." },
    { en: "to listen to music", it: "ascoltare musica", ex: "I listen to music on the bus." },
    { en: "boring", it: "noioso", ex: "I don't watch golf. It's boring!" },
    { en: "favourite", it: "preferito", ex: "What's your favourite sport?" }
  ],

  exercises: [
    { type: "choice", q: "I ___ like coffee.", options: ["doesn't", "don't", "not"], answer: 1,
      explain: "Con <b>I</b> la negativa si fa con <b>don't</b> + verbo base." },
    { type: "choice", q: "Paolo ___ play tennis.", options: ["doesn't", "don't", "isn't"], answer: 0,
      explain: "Con he/she/it (Paolo = he) si usa <b>doesn't</b>." },
    { type: "choice", q: "___ your sister like dancing?", options: ["Do", "Is", "Does"], answer: 2,
      explain: "<i>Your sister</i> = she, quindi la domanda inizia con <b>Does</b>." },
    { type: "choice", q: "\"Do you play chess?\" \"Yes, I ___.\"", options: ["play", "do", "am"], answer: 1,
      explain: "Nella risposta breve si ripete l'ausiliare: <b>Yes, I do.</b>" },
    { type: "fill", q: "She doesn't ___ video games. (play)", answer: ["play"],
      explain: "Dopo <b>doesn't</b> il verbo resta alla forma base: <b>play</b>, non <i>plays</i>." },
    { type: "fill", q: "Where ___ they go swimming?", answer: ["do"],
      explain: "Con <b>they</b> l'ausiliare è <b>do</b>." },
    { type: "fill", q: "\"Does Tom like jazz?\" \"No, he ___.\"", answer: ["doesn't", "does not"],
      explain: "Risposta breve negativa con he: <b>No, he doesn't.</b>" },
    { type: "order", words: ["you", "Do", "board", "like", "games"], answer: "Do you like board games",
      it: "Ti piacciono i giochi da tavolo?" },
    { type: "order", words: ["doesn't", "My", "to", "go", "dad", "the", "gym"], answer: "My dad doesn't go to the gym",
      it: "Mio padre non va in palestra." },
    { type: "order", words: ["do", "What", "do", "in", "you", "free", "your", "time"], answer: "What do you do in your free time",
      it: "Cosa fai nel tempo libero?" },
    { type: "translate", it: "Non mi piace cucinare.", answer: ["I don't like cooking", "I do not like cooking", "I don't like to cook", "I do not like to cook"],
      explain: "Negativa con <b>don't</b> + <i>like</i> + verbo in -ing (o <i>to</i> + verbo)." },
    { type: "translate", it: "Tua madre suona il pianoforte?", answer: ["Does your mother play the piano", "Does your mum play the piano", "Does your mom play the piano"],
      explain: "Domanda con <b>Does</b> + soggetto + verbo base. Con gli strumenti si usa <i>the</i>: <i>play the piano</i>." }
  ],

  reading: {
    title: "Different hobbies",
    text: "My name is Giulia and I live in Bologna with my husband, Marco. We love each other, but we don't have the same hobbies!\n\nI love reading and painting. In the evening I paint in the kitchen. Marco doesn't paint and he doesn't read books. He thinks they are boring. He loves sport. He goes running every morning and he plays football on Saturdays.\n\nDo we have a hobby together? Yes, we do! We both enjoy cooking. On Sundays we cook lunch for our friends. Marco makes pasta and I make dessert. Our friends don't cook, but they really enjoy eating!",
    glossary: [
      { en: "husband", it: "marito" },
      { en: "each other", it: "l'un l'altro, a vicenda" },
      { en: "the same", it: "lo stesso, gli stessi" },
      { en: "boring", it: "noioso" },
      { en: "together", it: "insieme" },
      { en: "both", it: "entrambi" },
      { en: "dessert", it: "dolce, dessert" }
    ],
    questions: [
      { q: "What does Giulia love?", options: ["Running and football", "Reading and painting", "Watching TV"], answer: 1 },
      { q: "Does Marco read books?", options: ["Yes, he does.", "No, he doesn't.", "Only on Sundays."], answer: 1 },
      { q: "When does Marco play football?", options: ["Every morning", "On Sundays", "On Saturdays"], answer: 2 },
      { q: "What hobby do Giulia and Marco have together?", options: ["Cooking", "Painting", "Running"], answer: 0 },
      { q: "What do their friends do on Sundays?", options: ["They cook pasta.", "They make dessert.", "They enjoy eating."], answer: 2 }
    ]
  },

  listening: {
    title: "A new friend at the language course",
    dialogue: [
      { speaker: "A", name: "Emma", text: "Hi, Luca! So, what do you do in your free time?" },
      { speaker: "B", name: "Luca", text: "I play the guitar and I go swimming. What about you?" },
      { speaker: "A", name: "Emma", text: "I don't swim, but I love music! Do you play in a band?" },
      { speaker: "B", name: "Luca", text: "Yes, I do. We play in a small pub on Fridays." },
      { speaker: "A", name: "Emma", text: "Cool! Does your band play rock?" },
      { speaker: "B", name: "Luca", text: "No, it doesn't. We play jazz. Do you like jazz?" },
      { speaker: "A", name: "Emma", text: "Yes, I do! My dad listens to jazz all the time." },
      { speaker: "B", name: "Luca", text: "Great! Do you play an instrument?" },
      { speaker: "A", name: "Emma", text: "No, I don't. I sing, but only in the shower!" },
      { speaker: "B", name: "Luca", text: "Ha ha! Come to the pub on Friday, then." }
    ],
    questions: [
      { q: "What instrument does Luca play?", options: ["The piano", "The guitar", "The drums"], answer: 1 },
      { q: "Does Emma swim?", options: ["Yes, she does.", "No, she doesn't.", "Only on Fridays."], answer: 1 },
      { q: "What music does Luca's band play?", options: ["Rock", "Pop", "Jazz"], answer: 2 },
      { q: "Where does Emma sing?", options: ["In a band", "In the shower", "In a pub"], answer: 1 }
    ],
    dictation: [
      "What do you do in your free time?",
      "I don't swim, but I love music.",
      "No, it doesn't. We play jazz."
    ]
  },

  speaking: {
    phrases: [
      "What do you do in your free time?",
      "I don't like football, but I love tennis.",
      "Does your sister play the piano?",
      "Yes, she does. She plays every day.",
      "We don't watch TV, we play board games."
    ],
    prompt: "Parla dei tuoi hobby: dì due cose che ti piacciono, una che non ti piace e una cosa che una persona della tua famiglia fa (o non fa) nel tempo libero.",
    model: "In my free time I love reading and I enjoy going to the gym. I don't like video games, they're boring for me. My husband doesn't read, but he plays the guitar every evening."
  },

  conversation: {
    scenario: "Sei a un corso di inglese e durante la pausa parli di hobby con un compagno di classe.",
    aiRole: "Alex, a friendly classmate at an English course who loves sport and music",
    goal: "Parla dei tuoi gusti usando like / don't like e fai almeno due domande con Do you...?",
    offline: [
      { bot: "Hi! What do you do in your free time?", expect: ["i ", "like", "love", "play", "go", "enjoy"], hint: "I play tennis and I love reading." },
      { bot: "Nice! Do you like football?", expect: ["yes", "no", "do", "don't"], hint: "No, I don't. I think it's boring." },
      { bot: "I love it! I play every Saturday. Do you play an instrument?", expect: ["yes", "no", "do", "don't", "play"], hint: "Yes, I do. I play the piano." },
      { bot: "Cool! Does anyone in your family have a hobby?", expect: ["my", "does", "doesn't", "he", "she"], hint: "Yes, my sister paints. She loves art." },
      { bot: "Interesting! Now ask me a question about my hobbies.", expect: ["do you", "does", "what", "?"], hint: "Do you like cooking?" },
      { bot: "Yes, I do! I cook every Sunday. Do you enjoy cooking too?", expect: ["yes", "no", "do", "don't", "cook"], hint: "No, I don't. I only cook pasta!" }
    ]
  }
});

// ===================== A1 – Unit 7 =====================
CURRICULUM_UNITS.push({
  id: "a1-07",
  level: "A1",
  order: 7,
  title: "Frequenza, ora e at/on/in",
  subtitle: "La mia settimana",
  canDo: "Sai dire che ore sono, descrivere la tua settimana e dire con che frequenza fai le cose.",

  grammar: {
    title: "Avverbi di frequenza, l'ora e le preposizioni di tempo",
    explanation: [
      "Gli <b>avverbi di frequenza</b> dicono quanto spesso facciamo qualcosa: <b>always</b> (sempre, 100%), <b>usually</b> (di solito), <b>often</b> (spesso), <b>sometimes</b> (a volte), <b>rarely</b> (raramente), <b>never</b> (mai, 0%).",
      "<b>Posizione</b>: l'avverbio va <b>prima del verbo principale</b> (<i>I <b>usually</b> get up at 7.</i>) ma <b>dopo il verbo to be</b> (<i>She is <b>always</b> late.</i>). In italiano lo mettiamo spesso dopo il verbo (<i>mi alzo sempre presto</i>), in inglese no: <b>I always get up early</b> ✅. <b>Never</b> ha già valore negativo: <i>I never drink coffee</i> (non si dice <i>I don't never</i>).",
      "Per chiedere la frequenza si usa <b>How often...?</b> (<i>Quanto spesso...?</i>). Si risponde anche con espressioni come <b>every day</b> (ogni giorno), <b>once a week</b> (una volta a settimana), <b>twice a month</b> (due volte al mese), <b>three times a year</b>, che di solito vanno alla <b>fine</b> della frase.",
      "<b>L'ora</b>: <i>What time is it?</i> / <i>What's the time?</i> Si risponde <b>It's</b> + ora. <b>o'clock</b> per l'ora esatta (<i>It's 5 o'clock</i>), <b>past</b> per i minuti dopo (<i>quarter past 5</i> = 5:15, <i>half past 5</i> = 5:30), <b>to</b> per i minuti prima dell'ora successiva (<i>quarter to 6</i> = 5:45, <i>ten to 6</i> = 5:50). Si può anche dire semplicemente <i>five fifteen, five thirty</i>. Attenzione: <b>half past five</b> = 5:30, non 4:30!",
      "<b>Preposizioni di tempo</b>: <b>at</b> con le ore e alcune espressioni (<i>at 8 o'clock, at night, at the weekend</i>); <b>on</b> con i giorni e le date (<i>on Monday, on Friday evening, on 3rd May</i>); <b>in</b> con le parti del giorno, i mesi, le stagioni e gli anni (<i>in the morning, in July, in summer, in 2024</i>).",
      "I <b>giorni della settimana</b> e i <b>mesi</b> in inglese si scrivono sempre con la <b>lettera maiuscola</b>: <i>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</i>. Per dire <i>il lunedì</i> (abitudine) si usa <b>on Mondays</b>, senza articolo."
    ],
    tables: [
      { caption: "Avverbi di frequenza", headers: ["Avverbio", "Italiano", "Esempio"],
        rows: [
          ["always (100%)", "sempre", "I always have breakfast."],
          ["usually", "di solito", "We usually eat at 8."],
          ["often", "spesso", "She often goes to the cinema."],
          ["sometimes", "a volte", "I sometimes work on Saturdays."],
          ["rarely", "raramente", "He rarely cooks."],
          ["never (0%)", "mai", "They never watch TV."]
        ] },
      { caption: "At / on / in", headers: ["Preposizione", "Con...", "Esempi"],
        rows: [
          ["at", "ore, night, the weekend", "at 7:30, at midnight, at night, at the weekend"],
          ["on", "giorni, date", "on Monday, on Sunday morning, on 25th December"],
          ["in", "parti del giorno, mesi, stagioni, anni", "in the morning, in the evening, in March, in winter, in 1998"]
        ] },
      { caption: "Dire l'ora", headers: ["Ora", "Modo tradizionale", "Modo digitale"],
        rows: [
          ["7:00", "seven o'clock", "seven"],
          ["7:15", "quarter past seven", "seven fifteen"],
          ["7:30", "half past seven", "seven thirty"],
          ["7:45", "quarter to eight", "seven forty-five"],
          ["7:50", "ten to eight", "seven fifty"]
        ] }
    ],
    examples: [
      { en: "I always get up at seven o'clock.", it: "Mi alzo sempre alle sette." },
      { en: "She is never late for work.", it: "Non è mai in ritardo al lavoro." },
      { en: "We usually go shopping on Saturdays.", it: "Di solito facciamo la spesa il sabato." },
      { en: "How often do you go to the gym?", it: "Quanto spesso vai in palestra?" },
      { en: "Twice a week, on Tuesdays and Thursdays.", it: "Due volte a settimana, il martedì e il giovedì." },
      { en: "What time is it? It's half past four.", it: "Che ore sono? Sono le quattro e mezza." },
      { en: "My lesson starts at quarter to nine.", it: "La mia lezione inizia alle nove meno un quarto." },
      { en: "I read in the evening and I sleep well at night.", it: "Leggo la sera e di notte dormo bene." },
      { en: "My birthday is in June.", it: "Il mio compleanno è a giugno." }
    ],
    tips: [
      "Errore tipico: <b>I go always to work by bus</b> ❌ → <b>I always go to work by bus</b> ✅ (avverbio prima del verbo principale).",
      "Errore tipico: <b>in Monday</b> ❌ / <b>the Monday</b> ❌ → <b>on Monday</b> ✅ — e per le abitudini <b>on Mondays</b>.",
      "Errore tipico: <b>at the morning</b> ❌ → <b>in the morning</b> ✅, ma <b>at night</b> ✅ (eccezione da memorizzare).",
      "Errore tipico: <b>I don't never eat meat</b> ❌ → <b>I never eat meat</b> ✅ (in inglese una sola negazione)."
    ]
  },

  vocabulary: [
    { en: "Monday", it: "lunedì", ex: "I start work early on Monday." },
    { en: "Wednesday", it: "mercoledì", ex: "We have English on Wednesday evening." },
    { en: "Thursday", it: "giovedì", ex: "My yoga class is on Thursday." },
    { en: "weekend", it: "fine settimana", ex: "I relax at the weekend." },
    { en: "to get up", it: "alzarsi", ex: "I usually get up at half past six." },
    { en: "to have breakfast", it: "fare colazione", ex: "We always have breakfast together." },
    { en: "to have lunch", it: "pranzare", ex: "I have lunch at one o'clock." },
    { en: "to have dinner", it: "cenare", ex: "They have dinner at eight." },
    { en: "to go to bed", it: "andare a letto", ex: "I never go to bed before midnight." },
    { en: "to start / to finish", it: "iniziare / finire", ex: "Work starts at nine and finishes at five." },
    { en: "to do the housework", it: "fare i lavori di casa", ex: "We do the housework on Saturday morning." },
    { en: "once a week", it: "una volta a settimana", ex: "I call my grandma once a week." },
    { en: "twice a day", it: "due volte al giorno", ex: "I brush my teeth twice a day." },
    { en: "midnight / midday", it: "mezzanotte / mezzogiorno", ex: "The shop closes at midnight." },
    { en: "early / late", it: "presto / tardi", ex: "I'm sometimes late on Mondays." },
    { en: "busy", it: "impegnato, indaffarato", ex: "Tuesday is always a busy day for me." }
  ],

  exercises: [
    { type: "choice", q: "My English class is ___ Tuesday.", options: ["in", "on", "at"], answer: 1,
      explain: "Con i giorni della settimana si usa <b>on</b>." },
    { type: "choice", q: "I go to bed ___ eleven o'clock.", options: ["at", "in", "on"], answer: 0,
      explain: "Con le ore si usa <b>at</b>." },
    { type: "choice", q: "Which sentence is correct?", options: ["She goes often to the cinema.", "She often goes to the cinema.", "Often she go to the cinema."], answer: 1,
      explain: "L'avverbio di frequenza va <b>prima del verbo principale</b>: <i>She often goes</i>." },
    { type: "choice", q: "8:30 = It's ___", options: ["half past eight", "half past seven", "half to nine"], answer: 0,
      explain: "<b>Half past eight</b> = le otto e mezza (mezz'ora <i>dopo</i> le otto)." },
    { type: "choice", q: "Which sentence is correct?", options: ["He always is tired.", "He is tired always.", "He is always tired."], answer: 2,
      explain: "Con il verbo <b>to be</b> l'avverbio va <b>dopo</b>: <i>He is always tired</i>." },
    { type: "fill", q: "We go to the beach ___ summer.", answer: ["in"],
      explain: "Con le stagioni si usa <b>in</b>: <i>in summer, in winter</i>." },
    { type: "fill", q: "I sleep eight hours ___ night.", answer: ["at"],
      explain: "Espressione fissa: <b>at night</b> (ma <i>in the morning, in the evening</i>)." },
    { type: "fill", q: "How ___ do you go swimming? – Once a week.", answer: ["often"],
      explain: "Per chiedere la frequenza: <b>How often...?</b>" },
    { type: "order", words: ["usually", "I", "up", "get", "at", "seven"], answer: "I usually get up at seven",
      it: "Di solito mi alzo alle sette." },
    { type: "order", words: ["never", "She", "coffee", "drinks", "the", "in", "evening"], answer: "She never drinks coffee in the evening",
      it: "Lei non beve mai caffè la sera." },
    { type: "translate", it: "Che ore sono? Sono le sei meno un quarto.", answer: ["What time is it? It's quarter to six", "What time is it? It's a quarter to six", "What time is it? It is quarter to six", "What time is it? It is a quarter to six", "What's the time? It's quarter to six", "What's the time? It's a quarter to six", "What time is it? It's five forty-five", "What time is it? It's five forty five"],
      explain: "5:45 = <b>quarter to six</b> (un quarto <i>prima</i> delle sei) oppure <i>five forty-five</i>." },
    { type: "translate", it: "Il sabato non lavoro mai.", answer: ["I never work on Saturdays", "I never work on Saturday", "On Saturdays I never work", "On Saturday I never work"],
      explain: "<b>Never</b> va prima del verbo e non vuole altre negazioni; i giorni vogliono <b>on</b>." }
  ],

  reading: {
    title: "Tom's busy week",
    text: "Tom is a nurse in London. His week is always very busy. From Monday to Thursday he works at the hospital. He gets up at half past five and starts work at seven o'clock.\n\nOn Tuesday and Thursday evenings he goes to the gym. He usually finishes at eight and has dinner at home. He never goes to bed late on weekdays.\n\nOn Fridays Tom doesn't work. He often meets his friends for lunch. At the weekend he sometimes plays football in the park on Saturday morning, and on Sunday he always visits his parents. In summer he goes to the sea with them.",
    glossary: [
      { en: "nurse", it: "infermiere" },
      { en: "from... to...", it: "da... a..." },
      { en: "weekdays", it: "giorni feriali" },
      { en: "to meet", it: "incontrare, vedersi con" },
      { en: "to visit", it: "andare a trovare" },
      { en: "the sea", it: "il mare" }
    ],
    questions: [
      { q: "What time does Tom start work?", options: ["At half past five", "At seven o'clock", "At eight o'clock"], answer: 1 },
      { q: "How often does Tom go to the gym?", options: ["Twice a week", "Every day", "Once a week"], answer: 0 },
      { q: "What does Tom often do on Fridays?", options: ["He works at the hospital.", "He visits his parents.", "He meets his friends for lunch."], answer: 2 },
      { q: "When does Tom visit his parents?", options: ["On Saturday", "On Sunday", "On Friday"], answer: 1 },
      { q: "Does Tom go to bed late on weekdays?", options: ["Yes, always.", "Sometimes.", "No, never."], answer: 2 }
    ]
  },

  listening: {
    title: "Making plans for the week",
    dialogue: [
      { speaker: "A", name: "Sara", text: "Hi, Ben! Do you want to go for a pizza this week?" },
      { speaker: "B", name: "Ben", text: "Sure! But I'm very busy. What about Monday?" },
      { speaker: "A", name: "Sara", text: "Sorry, I have Spanish lessons on Monday evening." },
      { speaker: "B", name: "Ben", text: "OK. I usually play basketball on Wednesdays. Is Thursday good for you?" },
      { speaker: "A", name: "Sara", text: "Yes, Thursday is perfect. What time?" },
      { speaker: "B", name: "Ben", text: "I finish work at half past six. Is seven o'clock OK?" },
      { speaker: "A", name: "Sara", text: "Hmm, I'm never ready at seven. Quarter past seven?" },
      { speaker: "B", name: "Ben", text: "No problem. Where do we meet?" },
      { speaker: "A", name: "Sara", text: "At Luigi's, near the station. I often go there." },
      { speaker: "B", name: "Ben", text: "Great. See you on Thursday at quarter past seven!" }
    ],
    questions: [
      { q: "Why can't Sara meet on Monday?", options: ["She plays basketball.", "She has Spanish lessons.", "She works late."], answer: 1 },
      { q: "What does Ben usually do on Wednesdays?", options: ["He plays basketball.", "He goes to Luigi's.", "He studies Spanish."], answer: 0 },
      { q: "What time do they meet?", options: ["At 6:30", "At 7:00", "At 7:15"], answer: 2 },
      { q: "Where is Luigi's?", options: ["Near the station", "Near Ben's office", "In the city centre"], answer: 0 }
    ],
    dictation: [
      "I have Spanish lessons on Monday evening.",
      "I usually play basketball on Wednesdays.",
      "See you on Thursday at quarter past seven!"
    ]
  },

  speaking: {
    phrases: [
      "I usually get up at quarter past seven.",
      "I always have breakfast in the morning.",
      "On Wednesdays I go to the gym after work.",
      "I sometimes watch a film at the weekend.",
      "I never go to bed before midnight on Saturdays."
    ],
    prompt: "Descrivi la tua settimana tipo: a che ora ti alzi, cosa fai nei diversi giorni e con che frequenza fai almeno tre attività (usa always, usually, sometimes, never).",
    model: "I usually get up at seven o'clock and I start work at nine. On Mondays and Wednesdays I go to the gym in the evening. I sometimes go to the cinema on Fridays. At the weekend I always visit my parents, and I never work on Sundays."
  },

  conversation: {
    scenario: "Un nuovo collega ti chiede com'è organizzata la tua settimana per fissare una riunione.",
    aiRole: "Jamie, a new colleague who wants to know your weekly routine to plan a meeting",
    goal: "Descrivi la tua routine usando l'ora, at/on/in e gli avverbi di frequenza, e fissa un appuntamento.",
    offline: [
      { bot: "Hi! What time do you usually start work?", expect: ["at", "o'clock", "half", "quarter", "start", "usually"], hint: "I usually start at nine o'clock." },
      { bot: "And what time do you finish?", expect: ["at", "finish", "o'clock", "half", "past"], hint: "I finish at half past five." },
      { bot: "Are you free on Monday afternoon?", expect: ["yes", "no", "on", "monday", "i'm", "busy"], hint: "No, I'm not. I always have a meeting on Monday afternoon." },
      { bot: "OK. How often do you work from home?", expect: ["once", "twice", "never", "sometimes", "often", "every", "always"], hint: "Twice a week, on Tuesdays and Fridays." },
      { bot: "So is Wednesday morning good for you?", expect: ["yes", "no", "wednesday", "ok", "good"], hint: "Yes, Wednesday morning is perfect." },
      { bot: "Great! What time on Wednesday?", expect: ["at", "o'clock", "half", "quarter", "past", "to"], hint: "At half past ten?" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a1-08",
  level: "A1",
  order: 8,
  title: "Il verbo modale can / can't",
  subtitle: "Abilità, permessi e richieste",
  canDo: "Sai dire cosa sai o non sai fare, chiedere il permesso e fare richieste cortesi.",
  grammar: {
    title: "Can / can't (abilità, possibilità e richieste)",
    explanation: [
      "<b>Can</b> (potere / saper fare) è un <b>verbo modale</b>: è uguale per tutte le persone (niente <i>-s</i> alla terza persona!) ed è seguito direttamente dal verbo alla forma base senza <i>to</i>: <i>She can swim</i> (non <i>She cans swim</i> né <i>She can to swim</i>).",
      "La forma negativa è <b>can't</b> (o <b>cannot</b>, scritto tutto attaccato, più formale): <i>I can't drive</i>. Le domande si fanno invertendo <b>can</b> e il soggetto, senza <i>do/does</i>: <i>Can you speak Spanish? — Yes, I can. / No, I can't.</i>",
      "Usiamo <b>can</b> per: <b>1) Abilità</b> (<i>I can play the piano</i> = so suonare il piano); <b>2) Permesso / possibilità</b> (<i>You can park here</i>); <b>3) Richieste cortesi</b> (<i>Can you help me?</i> / <i>Can I have the bill?</i>; con <b>Could you...?</b> diventa ancora più gentile)."
    ],
    tables: [
      {
        caption: "Coniugazione di can (uguale per tutti i soggetti)",
        headers: ["Forma", "Struttura", "Esempio"],
        rows: [
          ["Affermativa", "Soggetto + can + verbo base", "He can speak three languages."],
          ["Negativa", "Soggetto + can't (cannot) + verbo base", "I can't hear you."],
          ["Domanda", "Can + soggetto + verbo base?", "Can she come tomorrow?"],
          ["Risposta breve", "Yes, ... can. / No, ... can't.", "Yes, she can. / No, she can't."]
        ]
      }
    ],
    examples: [
      { en: "I can swim well, but I can't ski.", it: "So nuotare bene, ma non so sciare." },
      { en: "My grandmother can use a smartphone.", it: "Mia nonna sa usare lo smartphone." },
      { en: "Can you speak more slowly, please?", it: "Puoi parlare più lentamente, per favore?" },
      { en: "You can't smoke inside the building.", it: "Non si può fumare dentro l'edificio." },
      { en: "Can I pay by card?", it: "Posso pagare con la carta?" },
      { en: "Could you repeat that, please?", it: "Potrebbe ripetere, per favore?" }
    ],
    tips: [
      "In italiano diciamo '<b>So</b> nuotare / <b>So</b> parlare inglese'. In inglese per le abilità pratiche non si usa <i>know</i>, ma <b>can</b>: <b>I can swim</b> ✅ (mai <i>I know swim</i> ❌).",
      "Dopo <b>can</b> non mettere mai <b>to</b>: <b>I can help you</b> ✅ (non <i>I can to help you</i> ❌).",
      "Nella pronuncia britannica <b>can</b> (/kən/) ha una vocale debole, mentre <b>can't</b> (/kɑːnt/) ha una <i>a</i> lunga e chiara."
    ]
  },
  vocabulary: [
    { en: "swim", it: "nuotare", ex: "Can you swim in the sea?" },
    { en: "drive a car", it: "guidare l'auto", ex: "She can drive very well." },
    { en: "ride a bike / horse", it: "andare in bici / a cavallo", ex: "All my children can ride a bike." },
    { en: "play the guitar", it: "suonare la chitarra", ex: "He can play the guitar and sing." },
    { en: "ski", it: "sciare", ex: "We can ski in the Alps." },
    { en: "draw / paint", it: "disegnare / dipingere", ex: "My sister can draw portraits." },
    { en: "fix / repair", it: "riparare / aggiustare", ex: "Can you fix my computer?" },
    { en: "borrow", it: "prendere in prestito", ex: "Can I borrow your pen?" },
    { en: "lend", it: "prestare", ex: "Can you lend me ten euros?" },
    { en: "spell", it: "fare lo spelling", ex: "How do you spell your surname?" },
    { en: "speak slowly", it: "parlare lentamente", ex: "Can you speak slowly, please?" },
    { en: "pay by card / cash", it: "pagare con carta / in contanti", ex: "You can pay by card here." },
    { en: "park", it: "parcheggiare", ex: "You can't park in front of the gate." }
  ],
  exercises: [
    { type: "choice", q: "Laura can ___ French and German.", options: ["speaks", "to speak", "speak"], answer: 2, explain: "Dopo <b>can</b> il verbo va sempre alla forma base senza <i>to</i> e senza <i>-s</i>." },
    { type: "choice", q: "___ you help me with this heavy bag?", options: ["Do can", "Can", "Are"], answer: 1, explain: "Con i modali la domanda si fa direttamente con <b>Can + soggetto</b>." },
    { type: "choice", q: "Sorry, I ___ come to your party tonight.", options: ["don't can", "can't", "no can"], answer: 1, explain: "La forma negativa di <i>can</i> è <b>can't</b> (o <i>cannot</i>)." },
    { type: "fill", q: "Excuse me, can I ___ by credit card? (pay)", answer: ["pay"], explain: "Dopo <i>can I</i> va la forma base: <b>pay</b>." },
    { type: "fill", q: "Can your brother cook? — Yes, he ___.", answer: ["can"], explain: "Risposta breve affermativa: <b>Yes, he can</b>." },
    { type: "fill", q: "You ___ park here: it's for ambulances only.", answer: ["can't", "cannot"], explain: "Divieto: <b>can't / cannot</b>." },
    { type: "order", words: ["Can", "you", "repeat", "that", "more", "slowly", "please"], answer: "Can you repeat that more slowly please", it: "Puoi ripeterlo più lentamente, per favore?" },
    { type: "order", words: ["My", "father", "can", "cook", "very", "well"], answer: "My father can cook very well", it: "Mio padre sa cucinare molto bene." },
    { type: "order", words: ["I", "can't", "find", "my", "glasses", "anywhere"], answer: "I can't find my glasses anywhere", it: "Non riesco a trovare i miei occhiali da nessuna parte." },
    { type: "translate", it: "Sai suonare il pianoforte?", answer: ["Can you play the piano"], explain: "<i>Sapere</i> (abilità) si rende con <b>Can you...</b>" },
    { type: "translate", it: "Non so nuotare.", answer: ["I can't swim", "I cannot swim"], explain: "Negativa: <b>I can't swim</b>." }
  ],
  reading: {
    title: "Talents in our office",
    text: "In our small software company in Milan, everyone can do something special outside work. Our manager, Roberto, can speak four languages: Italian, English, Spanish and Japanese! When Japanese clients call, he can talk to them without an interpreter.\n\nGiulia, from the design team, can play the violin and sing jazz. She can't read music very fast, but she has a wonderful ear. And then there is Lorenzo: he can't sing a single note and he can't dance at all, but he can cook amazing Sicilian cakes for everyone's birthday!",
    glossary: [
      { en: "outside work", it: "fuori dal lavoro" },
      { en: "client", it: "cliente" },
      { en: "without", it: "senza" },
      { en: "have a good ear", it: "avere un buon orecchio" },
      { en: "a single note", it: "una sola nota" },
      { en: "at all", it: "affatto / per niente" }
    ],
    questions: [
      { q: "How many languages can Roberto speak?", options: ["Two", "Three", "Four"], answer: 2 },
      { q: "What instrument can Giulia play?", options: ["The piano", "The violin", "The drums"], answer: 1 },
      { q: "What can Lorenzo do very well?", options: ["Sing jazz", "Speak Japanese", "Cook Sicilian cakes"], answer: 2 },
      { q: "Which thing can't Lorenzo do?", options: ["Use a computer", "Sing or dance", "Eat cake"], answer: 1 }
    ]
  },
  listening: {
    title: "At the hotel desk",
    dialogue: [
      { speaker: "A", name: "Guest", text: "Good evening. Can I check in, please? My name is Bianchi." },
      { speaker: "B", name: "Receptionist", text: "Of course, Mr Bianchi. Can you spell your first name for me?" },
      { speaker: "A", name: "Guest", text: "Yes, it's Filippo: F-I-L-I-P-P-O." },
      { speaker: "B", name: "Receptionist", text: "Thank you. Here is your key: room 304. You can take the lift on the right." },
      { speaker: "A", name: "Guest", text: "Great. Can we have breakfast in the hotel tomorrow morning?" },
      { speaker: "B", name: "Receptionist", text: "Yes, you can have breakfast from seven to ten on the first floor." },
      { speaker: "A", name: "Guest", text: "And can I park my car in front of the hotel?" },
      { speaker: "B", name: "Receptionist", text: "Sorry, you can't park in front, but you can use our garage behind the building." }
    ],
    questions: [
      { q: "What is the guest's room number?", options: ["Room 104", "Room 304", "Room 403"], answer: 1 },
      { q: "When can guests have breakfast?", options: ["From 6 to 9", "From 7 to 10", "After 10:30"], answer: 1 },
      { q: "Where can Filippo park his car?", options: ["In front of the hotel", "In the garage behind the building", "Nowhere near the hotel"], answer: 1 }
    ],
    dictation: [
      "Can you spell your first name for me?",
      "You can take the lift on the right.",
      "You can't park in front of the hotel."
    ]
  },
  speaking: {
    phrases: [
      "I can cook Italian food, but I can't bake bread.",
      "Can you speak a little more slowly, please?",
      "Can I pay by credit card?",
      "My sister can play the guitar and sing.",
      "Sorry, I can't come to the meeting tomorrow."
    ],
    prompt: "Dì tre cose che sai fare bene e due cose che non sai fare.",
    model: "I can drive a car and I can swim well. I can also cook great pasta! However, I can't play any musical instrument and I can't ski at all."
  },
  conversation: {
    scenario: "Partecipi a un colloquio informale per un campo estivo internazionale: l'organizzatrice vuole sapere cosa sai fare.",
    aiRole: "Claire, a summer camp coordinator interviewing you about your skills",
    goal: "Parla delle tue abilità con can e can't e fai almeno una domanda con Can I...?",
    offline: [
      { bot: "Hi! Welcome. First of all, what languages can you speak?", expect: ["can", "italian", "english", "spanish", "french", "speak"], hint: "I can speak Italian and some English." },
      { bot: "Good! Can you play any sports or swim?", expect: ["can", "can't", "swim", "play", "football", "tennis", "run", "yes", "no"], hint: "Yes, I can swim well and I can play volleyball." },
      { bot: "What about music or art — can you play an instrument or draw?", expect: ["can", "can't", "play", "guitar", "piano", "draw", "sing", "no", "yes"], hint: "I can't play an instrument, but I can draw quite well." },
      { bot: "Can you drive a car or a minibus?", expect: ["can", "can't", "drive", "car", "yes", "no", "licence"], hint: "Yes, I can drive a car, but I can't drive a minibus." },
      { bot: "Do you have any questions for me about the camp?", expect: ["can i", "can we", "where", "when", "what", "how"], hint: "Yes, can I stay in a room at the camp?" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a1-09",
  level: "A1",
  order: 9,
  title: "Countable, some/any e ordinare",
  subtitle: "Cibo, spesa e ristorante",
  canDo: "Sai fare la spesa, parlare di quantità e ordinare da mangiare e da bere al bar o al ristorante.",
  grammar: {
    title: "Countable / Uncountable, some / any, how much / how many, I'd like",
    explanation: [
      "I sostantivi inglesi si dividono in <b>countable</b> (numerabili, hanno singolare e plurale: <i>an egg, three eggs</i>) e <b>uncountable</b> (non numerabili, non si contano a unità e usano sempre il verbo al singolare: <i>water, milk, bread, pasta, rice, cheese, money, information</i>).",
      "Per indicare una quantità indefinita ('del/della/dei/alcuni') usiamo <b>some</b> nelle frasi affermative (<i>some water, some apples</i>) e nelle offerte o richieste cortesi (<i>Would you like some coffee? Can I have some water?</i>). Usiamo invece <b>any</b> nelle frasi negative e nelle domande normali (<i>There isn't any milk. Are there any eggs?</i>).",
      "Per chiedere 'quanto/quanti' usiamo <b>How much...?</b> con gli uncountable e per il prezzo (<i>How much sugar? How much is it?</i>), e <b>How many...?</b> con i plurali countable (<i>How many bottles?</i>). Al ristorante, per ordinare in modo educato si dice <b>I'd like... (I would like)</b> = 'vorrei', non <i>I want</i>."
    ],
    tables: [
      {
        caption: "Scelta tra a/an, some, any, how much, how many",
        headers: ["Tipo di nome", "Affermativa", "Negativa / Domanda", "Quanto / Quanti?"],
        rows: [
          ["Countable singolare", "There is a lemon.", "There isn't a lemon. / Is there a lemon?", "—"],
          ["Countable plurale", "There are some lemons.", "There aren't any lemons. / Are there any lemons?", "How many lemons?"],
          ["Uncountable", "There is some milk.", "There isn't any milk. / Is there any milk?", "How much milk?"]
        ]
      }
    ],
    examples: [
      { en: "There is some cheese in the fridge, but there isn't any butter.", it: "C'è del formaggio in frigo, ma non c'è burro." },
      { en: "Are there any tomatoes for the salad?", it: "Ci sono dei pomodori per l'insalata?" },
      { en: "Would you like some tea?", it: "Vuoi (gradiresti) del tè? (offerta → some)" },
      { en: "How much water do you drink every day?", it: "Quanta acqua bevi ogni giorno?" },
      { en: "How many people are at the table?", it: "Quante persone ci sono al tavolo?" },
      { en: "I'd like a roast beef sandwich and a glass of water, please.", it: "Vorrei un panino col roast beef e un bicchiere d'acqua, per favore." }
    ],
    tips: [
      "Attenzione ai falsi amici numerabili: in inglese <b>bread, pasta, advice, information, luggage, money</b> sono tutti <b>uncountable</b>! Non si dice <i>a bread</i> ❌ ma <b>some bread / a loaf of bread / a piece of bread</b> ✅.",
      "Al ristorante evita <i>I want a coffee</i> (suona brusco): usa <b>I'd like a coffee, please</b> oppure <b>Can I have a coffee, please?</b> ✅",
      "Non confondere <b>I like</b> (mi piace, in generale) con <b>I'd like</b> (vorrei, adesso)!"
    ]
  },
  vocabulary: [
    { en: "bread", it: "pane (uncountable)", ex: "Can you buy some bread?" },
    { en: "butter", it: "burro", ex: "Is there any butter left?" },
    { en: "cheese", it: "formaggio", ex: "I'd like some Italian cheese." },
    { en: "meat / chicken / fish", it: "carne / pollo / pesce", ex: "I don't eat meat, I prefer fish." },
    { en: "vegetables", it: "verdure", ex: "Eat fresh fruit and vegetables." },
    { en: "egg", it: "uovo", ex: "How many eggs do we need for the cake?" },
    { en: "bottle / glass / cup", it: "bottiglia / bicchiere / tazza", ex: "A bottle of sparkling water, please." },
    { en: "still / sparkling water", it: "acqua naturale / frizzante", ex: "Still or sparkling water?" },
    { en: "starter", it: "antipasto", ex: "Soup is a nice starter." },
    { en: "main course", it: "piatto principale", ex: "For the main course, I'd like grilled salmon." },
    { en: "side dish", it: "contorno", ex: "Salad or chips as a side dish?" },
    { en: "dessert", it: "dolce / dessert", ex: "Would you like any dessert?" },
    { en: "the bill", it: "il conto (al ristorante)", ex: "Could we have the bill, please?" },
    { en: "fridge", it: "frigorifero", ex: "Put the milk in the fridge." }
  ],
  exercises: [
    { type: "choice", q: "There isn't ___ milk in the fridge.", options: ["some", "any", "a"], answer: 1, explain: "Frase negativa con nome uncountable → <b>any</b>." },
    { type: "choice", q: "How ___ eggs do you need for this recipe?", options: ["much", "many", "some"], answer: 1, explain: "<i>Eggs</i> è plurale numerabile → <b>How many</b>." },
    { type: "choice", q: "Would you like ___ coffee after lunch?", options: ["any", "some", "an"], answer: 1, explain: "Nelle offerte con <i>Would you like...?</i> si usa <b>some</b>." },
    { type: "choice", q: "___ a table for two near the window, please.", options: ["I like", "I'd like", "I'm like"], answer: 1, explain: "<i>Vorrei</i> = <b>I'd like</b> (<i>I would like</i>)." },
    { type: "fill", q: "How ___ is this sandwich? — It's five pounds.", answer: ["much"], explain: "Per chiedere il prezzo si usa <b>How much...?</b>" },
    { type: "fill", q: "We need ___ bread and two tomatoes for lunch.", answer: ["some"], explain: "Affermativa + uncountable (<i>bread</i>) → <b>some</b>." },
    { type: "order", words: ["Can", "I", "have", "a", "glass", "of", "still", "water"], answer: "Can I have a glass of still water", it: "Posso avere un bicchiere d'acqua naturale?" },
    { type: "order", words: ["Are", "there", "any", "apples", "on", "the", "table"], answer: "Are there any apples on the table", it: "Ci sono delle mele sul tavolo?" },
    { type: "order", words: ["Could", "we", "have", "the", "bill", "please"], answer: "Could we have the bill please", it: "Potremmo avere il conto, per favore?" },
    { type: "translate", it: "Vorrei una tazza di tè, per favore.", answer: ["I'd like a cup of tea please", "I would like a cup of tea please"], explain: "<b>I'd like a cup of tea, please</b>." },
    { type: "translate", it: "Quanta acqua bevi?", answer: ["How much water do you drink"], explain: "<i>Water</i> è uncountable → <b>How much water</b>." }
  ],
  reading: {
    title: "Making Sunday lunch",
    text: "It's Sunday morning and Marco wants to cook a special lunch for his girlfriend, Sophie. He opens the fridge to check what they have.\n\nThere is some fresh pasta, a bottle of white wine and some Parmesan cheese. However, there aren't any tomatoes for the sauce and there isn't any basil! For dessert, he wants to make tiramisu: there is some mascarpone and some coffee, but how many eggs are there? Only one!\n\nSo Marco writes a quick shopping list and goes to the little market in the square to buy six eggs, some ripe tomatoes and some fresh basil.",
    glossary: [
      { en: "check", it: "controllare" },
      { en: "sauce", it: "sugo / salsa" },
      { en: "shopping list", it: "lista della spesa" },
      { en: "ripe", it: "maturo" }
    ],
    questions: [
      { q: "What is already in the fridge?", options: ["Tomatoes and basil", "Fresh pasta and Parmesan cheese", "Six eggs"], answer: 1 },
      { q: "Why can't Marco make the tomato sauce yet?", options: ["There isn't any pasta", "There aren't any tomatoes or basil", "The fridge is broken"], answer: 1 },
      { q: "How many eggs are in the fridge at first?", options: ["None", "Only one", "Six"], answer: 1 },
      { q: "Where does Marco go to buy the missing ingredients?", options: ["To the market in the square", "To a restaurant", "To his mother's house"], answer: 0 }
    ]
  },
  listening: {
    title: "Ordering at a London pub",
    dialogue: [
      { speaker: "A", name: "Waiter", text: "Hello! Are you ready to order?" },
      { speaker: "B", name: "Customer", text: "Yes, please. For the main course, I'd like the fish and chips." },
      { speaker: "A", name: "Waiter", text: "Good choice. Would you like any side salad with that?" },
      { speaker: "B", name: "Customer", text: "No, thank you. Just the chips." },
      { speaker: "A", name: "Waiter", text: "And what would you like to drink?" },
      { speaker: "B", name: "Customer", text: "Can I have a bottle of sparkling water and an apple juice, please?" },
      { speaker: "A", name: "Waiter", text: "Certainly. Anything else?" },
      { speaker: "B", name: "Customer", text: "That's all for now, thank you." }
    ],
    questions: [
      { q: "What does the customer order to eat?", options: ["A burger and salad", "Fish and chips", "Chicken soup"], answer: 1 },
      { q: "Does the customer want a side salad?", options: ["Yes, a big one", "No, thank you", "Only tomatoes"], answer: 1 },
      { q: "What does the customer order to drink?", options: ["Still water and beer", "Sparkling water and apple juice", "Tea and milk"], answer: 1 }
    ],
    dictation: [
      "Are you ready to order?",
      "I'd like the fish and chips.",
      "Can I have a bottle of sparkling water?"
    ]
  },
  speaking: {
    phrases: [
      "I'd like a table for two, please.",
      "Can I have a bottle of still water?",
      "There isn't any milk left in the fridge.",
      "How much is the chicken salad?",
      "Could we have the bill, please?"
    ],
    prompt: "Immagina di essere al ristorante: ordina un piatto principale, qualcosa da bere e chiedi il conto usando I'd like e Can/Could I have...",
    model: "Hello! For the main course, I'd like the grilled chicken with vegetables, please. To drink, can I have a glass of red wine and a bottle of still water? And later, could I have the bill, please?"
  },
  conversation: {
    scenario: "Sei seduto in un ristorante a Londra e il cameriere viene a prendere la tua ordinazione.",
    aiRole: "Oliver, a polite waiter at a cosy London restaurant",
    goal: "Ordina da mangiare e da bere in modo cortese (I'd like / Can I have) e alla fine chiedi il conto.",
    offline: [
      { bot: "Good evening! Welcome to The Green Oak. Are you ready to order, or do you need a few minutes?", expect: ["ready", "order", "yes", "please", "like"], hint: "Yes, I'm ready to order, thank you." },
      { bot: "Wonderful. Would you like a starter before your main course?", expect: ["starter", "soup", "salad", "no", "yes", "like", "have"], hint: "Yes, I'd like the tomato soup as a starter, please." },
      { bot: "And what would you like for your main course?", expect: ["like", "have", "chicken", "fish", "pasta", "steak", "salmon", "burger"], hint: "For the main course, I'd like the grilled salmon with potatoes." },
      { bot: "Great choice! What can I get you to drink?", expect: ["water", "wine", "beer", "juice", "still", "sparkling", "glass", "bottle", "like", "have"], hint: "Can I have a bottle of still water, please?" },
      { bot: "Here is your meal... Was everything good? Would you like any dessert or coffee, or just the bill?", expect: ["bill", "coffee", "dessert", "please", "could", "can", "like"], hint: "Everything was delicious! Could I just have the bill, please?" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a1-10",
  level: "A1",
  order: 10,
  title: "Present continuous vs simple",
  subtitle: "Azioni in corso, meteo e vestiti",
  canDo: "Sai dire cosa stai facendo in questo preciso momento, parlare del tempo che fa e descrivere come è vestita una persona.",
  grammar: {
    title: "Present continuous e contrasto con il Present simple",
    explanation: [
      "Il <b>Present continuous</b> si forma con il presente di <b>to be (am / is / are)</b> + il verbo in <b>-ing</b> (gerundio): <i>I am working</i>, <i>She is reading</i>, <i>They aren't listening</i>, <i>What are you doing?</i>",
      "Lo usiamo per azioni che stanno accadendo <b>proprio adesso</b> (con espressioni come <i>now, right now, at the moment, look!, listen!</i>) o in questo periodo temporaneo (<i>this week, these days</i>), e per dire cosa indossa qualcuno (<i>She's wearing a blue coat</i>).",
      "Attenzione alla differenza fondamentale: il <b>Present simple</b> indica un'abitudine (<i>I usually work in an office</i>), mentre il <b>Present continuous</b> indica cosa succede adesso (<i>Today I'm working from home</i>). Alcuni verbi di stato (<i>know, like, love, want, need, understand</i>) non usano quasi mai la forma in <i>-ing</i>."
    ],
    tables: [
      {
        caption: "Present simple vs Present continuous",
        headers: ["Tempo", "Quando si usa", "Parole spia", "Esempio"],
        rows: [
          ["Present simple", "Abitudini, routine, fatti", "always, usually, often, every day, on Mondays", "He wears a suit every day."],
          ["Present continuous", "In corso ora / temporaneo", "now, right now, at the moment, today, look!", "Today he's wearing jeans."]
        ]
      },
      {
        caption: "Ortografia della forma in -ing",
        headers: ["Regola", "Base", "Forma -ing"],
        rows: [
          ["Regolare: +ing", "work / read", "working / reading"],
          ["Finisce in -e muta: cade la -e", "make / write / have", "making / writing / having"],
          ["1 vocale + 1 consonante (monosillabo): raddoppia", "sit / run / swim / shop", "sitting / running / swimming / shopping"]
        ]
      }
    ],
    examples: [
      { en: "Look! It's raining outside.", it: "Guarda! Sta piovendo fuori." },
      { en: "Be quiet, the baby is sleeping.", it: "Fai piano, il bimbo sta dormendo." },
      { en: "What are you cooking? It smells great!", it: "Cosa stai cucinando? Ha un profumo ottimo!" },
      { en: "I usually drink coffee, but now I'm drinking green tea.", it: "Di solito bevo caffè, ma ora sto bevendo tè verde." },
      { en: "She is wearing a red dress and black boots.", it: "Indossa un vestito rosso e stivali neri." },
      { en: "Are they waiting for the bus? — Yes, they are.", it: "Stanno aspettando l'autobus? — Sì." }
    ],
    tips: [
      "In italiano diciamo 'Cosa fai?' o 'Piove!' col presente semplice anche per questo momento. In inglese per un'azione in corso adesso devi usare il continuous: <b>What are you doing?</b> ✅ / <b>It's raining!</b> ✅",
      "Per dire 'indossa / ha addosso' in inglese si usa sempre il continuous: <b>He is wearing a hat</b> ✅ (<i>He wears a hat</i> significa che lo porta per abitudine).",
      "Non dimenticare mai il verbo <b>to be</b> prima di <i>-ing</i>: <b>I studying</b> ❌ → <b>I am studying</b> ✅."
    ]
  },
  vocabulary: [
    { en: "wear", it: "indossare", ex: "Why are you wearing sunglasses inside?" },
    { en: "coat / jacket", it: "cappotto / giacca", ex: "Put on your coat, it's cold." },
    { en: "jumper / sweater", it: "maglione", ex: "He's wearing a warm wool jumper." },
    { en: "shirt / T-shirt", it: "camicia / maglietta", ex: "A white shirt and blue jeans." },
    { en: "trousers / jeans", it: "pantaloni / jeans", ex: "These trousers are too long." },
    { en: "skirt / dress", it: "gonna / vestito intero", ex: "She's wearing a summer dress." },
    { en: "trainers / boots", it: "scarpe da ginnastica / stivali", ex: "I'm wearing comfortable trainers." },
    { en: "it's sunny / cloudy", it: "c'è il sole / è nuvoloso", ex: "It's sunny and warm today." },
    { en: "it's raining / snowing", it: "sta piovendo / nevicando", ex: "Take an umbrella, it's raining." },
    { en: "windy / foggy", it: "ventoso / nebbioso", ex: "It's very foggy in the valley." },
    { en: "hot / warm / cool / cold", it: "molto caldo / tiepido / fresco / freddo", ex: "It's hot in August and cold in January." },
    { en: "right now / at the moment", it: "proprio ora / al momento", ex: "She's talking on the phone at the moment." }
  ],
  exercises: [
    { type: "choice", q: "Listen! Someone ___ the piano upstairs.", options: ["plays", "is playing", "playing"], answer: 1, explain: "<i>Listen!</i> indica che sta succedendo proprio adesso → <b>is playing</b>." },
    { type: "choice", q: "My brother usually ___ to work by bus, but today he's walking.", options: ["is going", "goes", "go"], answer: 1, explain: "<i>Usually</i> indica abitudine → Present simple <b>goes</b>." },
    { type: "choice", q: "What ___ you ___ right now?", options: ["do / do", "are / doing", "is / doing"], answer: 1, explain: "<i>Right now</i> richiede il Present continuous: <b>What are you doing?</b>" },
    { type: "choice", q: "I ___ this exercise now, thanks!", options: ["am understanding", "understand", "understanding"], answer: 1, explain: "<i>Understand</i> è un verbo di stato e non si usa alla forma in <i>-ing</i>." },
    { type: "fill", q: "Look at Tom! He is ___ in the pool. (swim)", answer: ["swimming"], explain: "<i>Swim</i> raddoppia la <i>m</i>: <b>swimming</b>." },
    { type: "fill", q: "We are ___ lunch in the garden today. (have)", answer: ["having"], explain: "<i>Have</i> perde la <i>-e</i> finale: <b>having</b>." },
    { type: "order", words: ["is", "wearing", "She", "a", "blue", "jacket", "today"], answer: "She is wearing a blue jacket today", it: "Oggi lei indossa una giacca blu." },
    { type: "order", words: ["Isn't", "it", "raining", "at", "the", "moment"], answer: "Isn't it raining at the moment", it: "Non sta piovendo al momento?" },
    { type: "order", words: ["are", "What", "the", "children", "doing", "in", "the", "kitchen"], answer: "What are the children doing in the kitchen", it: "Cosa stanno facendo i bambini in cucina?" },
    { type: "translate", it: "Sta nevicando adesso.", answer: ["It is snowing now", "It's snowing now", "It is snowing right now", "It's snowing right now"], explain: "<b>It's snowing now</b>." },
    { type: "translate", it: "Di solito lavoro in ufficio, ma oggi sto lavorando da casa.", answer: ["I usually work in an office but today I am working from home", "I usually work in an office, but today I'm working from home", "I usually work in the office, but today I'm working from home"], explain: "Contrasto abitudine (<i>I usually work</i>) vs oggi (<i>I'm working</i>)." }
  ],
  reading: {
    title: "A video call from Edinburgh",
    text: "Hi Mum! I'm calling you from a cosy café in the centre of Edinburgh. Can you see me on the screen? Outside the window, the weather is typical Scottish weather: it's raining and it's quite windy, so everybody in the street is carrying an umbrella and wearing warm coats.\n\nRight now I'm sitting near the fireplace and I'm drinking a big cup of hot chocolate. My friend Emma isn't here with me at the moment — she's buying two tickets for the castle museum next door. We usually wake up late on holiday, but today we are visiting three different places!",
    glossary: [
      { en: "cosy", it: "accogliente / calduccio" },
      { en: "screen", it: "schermo" },
      { en: "carry", it: "portare (in mano)" },
      { en: "fireplace", it: "camino" },
      { en: "next door", it: "della porta accanto / qui accanto" }
    ],
    questions: [
      { q: "What is the weather like in Edinburgh right now?", options: ["Sunny and hot", "Raining and windy", "Snowing heavily"], answer: 1 },
      { q: "What is the writer doing in the café?", options: ["Having lunch with Emma", "Drinking hot chocolate near the fireplace", "Working on a laptop"], answer: 1 },
      { q: "Where is Emma at the moment?", options: ["Sleeping at the hotel", "Buying museum tickets next door", "At the airport"], answer: 1 },
      { q: "What do they usually do on holiday?", options: ["They wake up at 6 a.m.", "They wake up late", "They stay at home"], answer: 1 }
    ]
  },
  listening: {
    title: "Where are you?",
    dialogue: [
      { speaker: "A", name: "Alice", text: "Hi Leo! Where are you? The film starts in ten minutes!" },
      { speaker: "B", name: "Leo", text: "Hi Alice! I'm already in front of the cinema. I'm waiting for you!" },
      { speaker: "A", name: "Alice", text: "Really? There are lots of people here. What are you wearing?" },
      { speaker: "B", name: "Leo", text: "I'm wearing a green jacket, dark jeans and white trainers." },
      { speaker: "A", name: "Alice", text: "Are you standing near the ticket office?" },
      { speaker: "B", name: "Leo", text: "No, I'm standing opposite the entrance, under the big tree, because it's starting to rain." },
      { speaker: "A", name: "Alice", text: "Oh, I see you now! You're waving your hand!" },
      { speaker: "B", name: "Leo", text: "Yes! Come on, let's go inside." }
    ],
    questions: [
      { q: "Where are Alice and Leo meeting?", options: ["At a train station", "In front of the cinema", "In a supermarket"], answer: 1 },
      { q: "What is Leo wearing?", options: ["A black suit", "A green jacket and white trainers", "A red T-shirt and shorts"], answer: 1 },
      { q: "Why is Leo standing under the big tree?", options: ["Because it's very hot", "Because it's starting to rain", "Because he's eating an ice cream"], answer: 1 }
    ],
    dictation: [
      "What are you wearing?",
      "I'm wearing a green jacket and dark jeans.",
      "I'm waiting for you in front of the cinema."
    ]
  },
  speaking: {
    phrases: [
      "Look! It's raining and I don't have an umbrella.",
      "What are you doing at the moment?",
      "I'm wearing a warm jumper because it's cold today.",
      "She usually works in Rome, but this week she's working in Milan.",
      "The children are playing in the garden right now."
    ],
    prompt: "Descrivi cosa stai facendo adesso, che tempo fa fuori e cosa stai indossando oggi.",
    model: "Right now I'm sitting at my desk and I'm practising English on my phone. Outside it's sunny and quite warm. Today I'm wearing a blue T-shirt, grey trousers and white trainers."
  },
  conversation: {
    scenario: "Un amico inglese ti chiama al telefono mentre sei in giro: vuole sapere dove sei, cosa stai facendo e che tempo fa.",
    aiRole: "Dan, a friend calling you on the phone to see what you're up to right now",
    goal: "Rispondi usando il Present continuous (I'm + -ing) per azioni in corso, meteo e abbigliamento.",
    offline: [
      { bot: "Hey! I'm calling to say hi. Where are you and what are you doing right now?", expect: ["am", "i'm", "ing", "at", "in", "home", "park", "walking", "sitting", "studying", "working"], hint: "Hi Dan! I'm at home and I'm studying English right now." },
      { bot: "Nice! What's the weather like there today? Is it raining?", expect: ["sunny", "rain", "raining", "cold", "warm", "hot", "cloudy", "windy", "it's", "it is"], hint: "No, it isn't raining. It's sunny and quite warm today." },
      { bot: "Lucky you! Here in Manchester it's pouring. What are you wearing today?", expect: ["wearing", "shirt", "jeans", "jumper", "jacket", "trousers", "dress", "shoes", "trainers"], hint: "I'm wearing a light jumper, blue jeans and trainers." },
      { bot: "Is anyone else with you at the moment? What are they doing?", expect: ["is", "are", "ing", "working", "cooking", "watching", "sleeping", "alone", "nobody"], hint: "My brother is in the living room. He's watching a football match." },
      { bot: "Sounds relaxing! Talk to you soon, have a great afternoon!", expect: ["bye", "thanks", "you too", "see you", "talk", "soon"], hint: "Thanks, you too! Talk to you soon, bye!" }
    ]
  }
});
