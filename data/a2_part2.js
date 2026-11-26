window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

// ===================== A2 – Unit 6 =====================
CURRICULUM_UNITS.push({
  id: "a2-06",
  level: "A2",
  order: 6,
  title: "Present continuous per il futuro",
  subtitle: "Appuntamenti e inviti",
  canDo: "Sai parlare dei tuoi appuntamenti e programmi già fissati, invitare qualcuno e accettare o rifiutare un invito.",

  grammar: {
    title: "Present continuous con valore di futuro",
    explanation: [
      "Conosci già il <b>present continuous</b> (<code>am/is/are + verbo-ing</code>) per le azioni in corso adesso: <i>I'm reading</i> = sto leggendo. In inglese però questo tempo si usa moltissimo anche per parlare del <b>futuro</b>, quando si tratta di <b>appuntamenti e programmi già fissati</b>: hai già deciso, hai già organizzato, magari hai già prenotato o messo in agenda.",
      "Esempio: <b>I'm meeting Sara tomorrow.</b> = Vedo Sara domani (ci siamo già messi d'accordo). <b>We're flying to London on Friday.</b> = Venerdì voliamo a Londra (i biglietti sono già comprati). In italiano usiamo semplicemente il <b>presente</b> (<i>vedo, voliamo, parto</i>); in inglese invece il present simple in questi casi suona sbagliato: si usa il present continuous.",
      "Poiché la forma è la stessa del presente, è <b>l'espressione di tempo</b> a far capire che si parla di futuro: <i>tonight, tomorrow, this weekend, next week, on Monday, at 8 o'clock, in two days</i>. Senza indicazione di tempo, <i>I'm playing tennis</i> significa \"sto giocando adesso\"; con <i>I'm playing tennis on Saturday</i> diventa un programma futuro.",
      "Attenzione alle <b>preposizioni di tempo</b>: <b>at</b> con le ore (<i>at 7:30, at noon</i>); <b>on</b> con i giorni e le date (<i>on Friday, on 12th May, on Saturday evening</i>); <b>in</b> con mesi, anni e parti del giorno (<i>in June, in the morning</i>) e anche per dire <i>tra quanto tempo</i> (<i>in two hours</i> = tra due ore). <b>Nessuna preposizione</b> con <i>tomorrow, tonight, next, this, every</i>: si dice <i>next Monday</i>, non <i>on next Monday</i>.",
      "Per <b>invitare</b> si usano spesso domande al present continuous: <b>What are you doing on Saturday?</b> (Che fai sabato?), seguita da <b>Would you like to come...?</b> o <b>Do you want to...?</b> Per accettare: <i>I'd love to! / Sounds great!</i> Per rifiutare con gentilezza: <i>Sorry, I can't. I'm working late.</i> – di solito si spiega il motivo proprio con un altro present continuous."
    ],
    tables: [
      {
        caption: "Forme del present continuous (futuro)",
        headers: ["Forma", "Struttura", "Esempio"],
        rows: [
          ["Affermativa", "soggetto + am/is/are + -ing", "I'm seeing the dentist on Monday."],
          ["Negativa", "soggetto + am/is/are + not + -ing", "She isn't coming to the party tonight."],
          ["Domanda", "Am/Is/Are + soggetto + -ing?", "Are you doing anything this weekend?"],
          ["Domanda con wh-", "Wh- + am/is/are + soggetto + -ing?", "What time are we meeting?"]
        ]
      },
      {
        caption: "Preposizioni ed espressioni di tempo futuro",
        headers: ["Preposizione", "Quando si usa", "Esempi"],
        rows: [
          ["at", "ore, momenti precisi", "at 6 o'clock, at lunchtime, at the weekend (UK)"],
          ["on", "giorni, date", "on Friday, on 3rd June, on Sunday morning"],
          ["in", "mesi, anni, parti del giorno; \"tra\" (tempo)", "in July, in the evening, in ten minutes"],
          ["—", "nessuna preposizione", "tonight, tomorrow, next week, this Saturday"]
        ]
      }
    ],
    examples: [
      { en: "I'm meeting my friends at the pub tonight.", it: "Stasera vedo i miei amici al pub." },
      { en: "We're having dinner with my parents on Sunday.", it: "Domenica ceniamo con i miei genitori." },
      { en: "She's seeing the doctor at 4:30 tomorrow.", it: "Domani alle 4:30 va dal medico." },
      { en: "They aren't coming to the wedding next month.", it: "Il mese prossimo non vengono al matrimonio." },
      { en: "What are you doing this weekend?", it: "Cosa fai questo fine settimana?" },
      { en: "Are you working on Saturday?", it: "Lavori sabato?" },
      { en: "My train is leaving in twenty minutes.", it: "Il mio treno parte tra venti minuti." },
      { en: "Sorry, I can't come. I'm visiting my grandmother.", it: "Scusa, non posso venire. Vado a trovare mia nonna." }
    ],
    tips: [
      "Errore tipico: <b>Tomorrow I meet Paolo</b> ❌ → <b>I'm meeting Paolo tomorrow</b> ✅. Il presente italiano per il futuro si traduce con il present continuous, non con il present simple.",
      "Errore tipico: <b>on next Friday</b> ❌ → <b>next Friday</b> ✅. Con <i>next, this, tomorrow, tonight</i> non serve preposizione.",
      "<b>Tra due giorni</b> = <b>in two days</b> ✅, non <i>between two days</i> ❌ né <i>after two days</i> ❌.",
      "Per un'agenda condivisa (orari di treni, film, lezioni) si usa il present simple: <i>The film starts at 9.</i> Per i tuoi programmi personali: <i>I'm watching a film at 9.</i>"
    ]
  },

  vocabulary: [
    { en: "appointment", it: "appuntamento (medico, ufficio, lavoro)", ex: "I have a dentist appointment on Tuesday." },
    { en: "date", it: "appuntamento romantico; data", ex: "Luca is going on a date tonight." },
    { en: "to arrange", it: "organizzare, fissare", ex: "We're arranging a meeting for next week." },
    { en: "to invite", it: "invitare", ex: "She's inviting all her friends to her birthday party." },
    { en: "invitation", it: "invito", ex: "Thanks for the invitation!" },
    { en: "to accept", it: "accettare", ex: "I'm happy to accept your invitation." },
    { en: "to turn down", it: "rifiutare (un invito, un'offerta)", ex: "He turned down the invitation because he was busy." },
    { en: "to be free", it: "essere libero", ex: "Are you free on Thursday evening?" },
    { en: "to be busy", it: "essere impegnato", ex: "Sorry, I'm busy this weekend." },
    { en: "diary / calendar", it: "agenda", ex: "Let me check my diary." },
    { en: "to cancel", it: "annullare, disdire", ex: "I'm sorry, I have to cancel our meeting." },
    { en: "to put off / to postpone", it: "rimandare, posticipare", ex: "Can we put off the dinner until next week?" },
    { en: "to pick someone up", it: "passare a prendere qualcuno", ex: "I'm picking you up at eight." },
    { en: "I'd love to", it: "mi piacerebbe molto, volentieri", ex: "A picnic on Sunday? I'd love to!" },
    { en: "How about...?", it: "che ne dici di...?", ex: "How about Friday at seven?" },
    { en: "the day after tomorrow", it: "dopodomani", ex: "We're leaving the day after tomorrow." }
  ],

  exercises: [
    { type: "choice", q: "I ___ my cousin at the airport tomorrow morning.", options: ["meet", "am meeting", "meets"], answer: 1,
      explain: "Programma già fissato per il futuro: present continuous <b>am meeting</b>." },
    { type: "choice", q: "The concert is ___ Saturday evening.", options: ["in", "at", "on"], answer: 2,
      explain: "Con i giorni (anche con la parte del giorno: <i>Saturday evening</i>) si usa <b>on</b>." },
    { type: "choice", q: "We're going to the cinema ___ .", options: ["next Friday", "on next Friday", "at next Friday"], answer: 0,
      explain: "Con <b>next</b> non si usa nessuna preposizione." },
    { type: "fill", q: "Sorry, I can't come to your party. I ___ late on Friday. (work)", answer: ["am working", "'m working"],
      explain: "Impegno già fissato: <b>I'm working</b>." },
    { type: "fill", q: "What ___ you doing tonight?", answer: ["are"],
      explain: "Domanda al present continuous con <i>you</i>: <b>are</b> + soggetto + -ing." },
    { type: "fill", q: "Hurry up! The bus leaves ___ five minutes.", answer: ["in"],
      explain: "<b>in</b> + periodo di tempo = <i>tra</i> (tra cinque minuti)." },
    { type: "order", words: ["seeing", "I'm", "dentist", "the", "on", "Monday"], answer: "I'm seeing the dentist on Monday",
      it: "Lunedì vado dal dentista." },
    { type: "order", words: ["Are", "you", "anything", "doing", "this", "weekend"], answer: "Are you doing anything this weekend",
      it: "Fai qualcosa questo fine settimana?" },
    { type: "translate", it: "Stasera ceno con Marco.", answer: ["I'm having dinner with Marco tonight", "I am having dinner with Marco tonight", "Tonight I'm having dinner with Marco", "Tonight I am having dinner with Marco", "I'm eating with Marco tonight", "I am eating with Marco tonight"],
      explain: "Programma fissato: present continuous. <i>Cenare</i> = <b>have dinner</b>." },
    { type: "translate", it: "Lei non viene alla riunione domani.", answer: ["She isn't coming to the meeting tomorrow", "She's not coming to the meeting tomorrow", "She is not coming to the meeting tomorrow", "Tomorrow she isn't coming to the meeting", "Tomorrow she's not coming to the meeting"],
      explain: "Negativa: <b>isn't</b> + <i>coming</i>. Nessuna preposizione con <i>tomorrow</i>." },
    { type: "translate", it: "Partiamo dopodomani alle sei.", answer: ["We're leaving the day after tomorrow at six", "We are leaving the day after tomorrow at six", "We're leaving at six the day after tomorrow", "We are leaving at six the day after tomorrow", "We're leaving the day after tomorrow at 6", "We are leaving the day after tomorrow at 6"],
      explain: "Present continuous per il programma; <b>at</b> con l'ora; <i>the day after tomorrow</i> senza preposizione." }
  ],

  reading: {
    title: "A busy week for Giulia",
    text: "Giulia is a student in Bologna, and next week is going to be very busy. On Monday morning she's seeing the dentist at nine, and in the afternoon she's meeting her study group at the library.\n\nOn Wednesday her friend Emma is arriving from Dublin. Giulia is picking her up at the station at half past six, and they're having dinner at a small restaurant near the university. Emma is staying with Giulia until Sunday.\n\nOn Friday evening Giulia's flatmate is having a birthday party, and she's inviting about twenty people. Giulia is cooking a big lasagne for everybody. On Saturday the two friends are taking the train to Florence for the day.\n\nThe only problem is Thursday: Giulia has an exam at ten o'clock, and she isn't studying enough. \"I need to cancel something,\" she says, \"but what?\"",
    glossary: [
      { en: "busy", it: "impegnato, pieno di impegni" },
      { en: "study group", it: "gruppo di studio" },
      { en: "to pick up", it: "passare a prendere" },
      { en: "flatmate", it: "coinquilino/a" },
      { en: "to stay with", it: "stare da, essere ospite di" },
      { en: "enough", it: "abbastanza" },
      { en: "to cancel", it: "annullare, disdire" }
    ],
    questions: [
      { q: "What is Giulia doing on Monday morning?", options: ["Meeting her study group", "Seeing the dentist", "Taking an exam"], answer: 1 },
      { q: "Where is Giulia meeting Emma on Wednesday?", options: ["At the station", "At the airport", "At the library"], answer: 0 },
      { q: "Who is having a party on Friday?", options: ["Emma", "Giulia", "Giulia's flatmate"], answer: 2 },
      { q: "Where are the two friends going on Saturday?", options: ["To Dublin", "To Florence", "To a restaurant"], answer: 1 },
      { q: "What is Giulia's problem?", options: ["She has no free time to study for her exam", "Emma is cancelling her visit", "She doesn't like lasagne"], answer: 0 }
    ]
  },

  listening: {
    title: "An invitation",
    dialogue: [
      { speaker: "A", name: "Tom", text: "Hi Chiara! What are you doing on Saturday?" },
      { speaker: "B", name: "Chiara", text: "Saturday? In the morning I'm playing tennis with my sister. Why?" },
      { speaker: "A", name: "Tom", text: "Some friends and I are having a barbecue in the park. Would you like to come?" },
      { speaker: "B", name: "Chiara", text: "I'd love to! What time are you meeting?" },
      { speaker: "A", name: "Tom", text: "At one o'clock, near the lake." },
      { speaker: "B", name: "Chiara", text: "Hmm, my tennis lesson finishes at twelve thirty. Can I come a bit later?" },
      { speaker: "A", name: "Tom", text: "Of course. Are you coming by bike?" },
      { speaker: "B", name: "Chiara", text: "No, I'm not. My bike is broken. I'm taking the bus." },
      { speaker: "A", name: "Tom", text: "Don't worry, I'm driving there. I can pick you up at the tennis club." },
      { speaker: "B", name: "Chiara", text: "That's very kind of you! Should I bring something?" },
      { speaker: "A", name: "Tom", text: "Maybe some drinks. Everybody is bringing something." },
      { speaker: "B", name: "Chiara", text: "Perfect. See you on Saturday, then!" }
    ],
    questions: [
      { q: "What is Chiara doing on Saturday morning?", options: ["Having a barbecue", "Playing tennis", "Working"], answer: 1 },
      { q: "What time is the barbecue starting?", options: ["At twelve thirty", "At one o'clock", "At two o'clock"], answer: 1 },
      { q: "How is Chiara getting to the park?", options: ["Tom is picking her up", "By bike", "By bus"], answer: 0 },
      { q: "What is Chiara bringing?", options: ["Some food", "Some drinks", "Nothing"], answer: 1 }
    ],
    dictation: [
      "What are you doing on Saturday?",
      "Some friends and I are having a barbecue in the park.",
      "I can pick you up at the tennis club."
    ]
  },

  speaking: {
    phrases: [
      "What are you doing this weekend?",
      "I'm meeting my friends at the café on Friday evening.",
      "Would you like to come to my party next Saturday?",
      "Sorry, I can't. I'm working late on Thursday.",
      "We're leaving for Rome in two days."
    ],
    prompt: "Descrivi i tuoi programmi per il prossimo fine settimana (almeno quattro impegni con giorno e ora), poi invita un amico a fare qualcosa con te.",
    model: "This weekend is quite busy. On Friday evening I'm having dinner with my colleagues at a Japanese restaurant. On Saturday morning I'm going to the gym at ten, and in the afternoon I'm helping my brother with his new flat. On Sunday I'm visiting my parents for lunch. But I'm free on Saturday evening! Would you like to go to the cinema with me? There's a good film at nine."
  },

  conversation: {
    scenario: "Un collega inglese ti chiede dei tuoi programmi e vuole organizzare un'uscita insieme.",
    aiRole: "Jack, a friendly English colleague who wants to arrange an evening out",
    goal: "Racconta i tuoi impegni usando il present continuous e fissa giorno, ora e luogo per uscire insieme.",
    offline: [
      { bot: "Hey! Are you doing anything special this weekend?", expect: ["i'm", "i am", "going", "-ing", "ing"], hint: "Yes, I'm visiting my sister in Milan on Saturday." },
      { bot: "Nice! And what are you doing on Friday evening?", expect: ["i'm", "i am", "free", "nothing", "ing"], hint: "Nothing special. I'm free on Friday evening." },
      { bot: "Great! Would you like to go out for a pizza with me and some friends?", expect: ["love", "yes", "great", "sure", "ok", "sorry"], hint: "I'd love to! Thanks for the invitation." },
      { bot: "What time is good for you? We're meeting after work.", expect: ["at", "o'clock", "half", "seven", "eight", "six"], hint: "How about at seven thirty?" },
      { bot: "Perfect. Do you know Luigi's, the pizzeria near the station?", expect: ["yes", "no", "know", "where"], hint: "Yes, I know it. See you there!" },
      { bot: "Cool. Are you coming by car or by bus?", expect: ["bus", "car", "walk", "bike", "train", "i'm", "i am"], hint: "I'm taking the bus. My car is at the mechanic's." }
    ]
  }
});

// ===================== A2 – Unit 7 =====================
CURRICULUM_UNITS.push({
  id: "a2-07",
  level: "A2",
  order: 7,
  title: "Have to, must, should",
  subtitle: "Regole e consigli: salute, scuola, lavoro",
  canDo: "Sai spiegare regole e obblighi, dire cosa non è necessario o è vietato e dare consigli su salute, studio e lavoro.",

  grammar: {
    title: "Obbligo, divieto, assenza di obbligo e consiglio",
    explanation: [
      "In italiano usiamo quasi sempre <i>dovere</i> (o <i>bisogna</i>) per esprimere un obbligo e <i>non dovere</i> per un divieto. L'inglese è più preciso e distingue quattro idee diverse: <b>obbligo</b> (have to / must), <b>divieto</b> (mustn't), <b>assenza di obbligo</b> (don't have to) e <b>consiglio</b> (should).",
      "<b>Have to</b> esprime un obbligo che viene dall'esterno: regole, leggi, orari, il capo. <i>I have to wear a uniform at work.</i> Si coniuga come un verbo normale: <b>he/she/it has to</b>, negativa con <b>don't/doesn't have to</b>, domanda con <b>Do/Does... have to?</b> Al passato diventa <b>had to</b>: <i>I had to work late yesterday.</i>",
      "<b>Must</b> è un verbo modale: è uguale per tutte le persone (<i>he must</i>, mai <i>he musts</i>), è seguito dal verbo base senza <i>to</i> (<i>you must stop</i>, mai <i>you must to stop</i>). Spesso esprime un obbligo che sente chi parla (<i>I must call my mum!</i>) oppure si trova in regolamenti e cartelli scritti (<i>Passengers must show their tickets.</i>).",
      "La trappola più grande: <b>mustn't</b> e <b>don't have to</b> hanno significati completamente diversi! <b>You mustn't smoke here</b> = è vietato, non devi fumare. <b>You don't have to come</b> = non è necessario che tu venga, sei libero di scegliere (in italiano: <i>non sei obbligato, non c'è bisogno</i>).",
      "<b>Should</b> serve per dare un <b>consiglio</b> o un'opinione su cosa è giusto fare: corrisponde al nostro condizionale <i>dovresti</i>. <i>You should drink more water.</i> = Dovresti bere più acqua. Negativa: <b>shouldn't</b>. Domanda: <b>Should I...?</b> (<i>Should I call the doctor?</i> = Dovrei chiamare il medico?). Anche should è un modale: niente <i>to</i>, niente <i>-s</i>."
    ],
    tables: [
      {
        caption: "Significato a confronto",
        headers: ["Forma", "Significato", "Esempio", "Traduzione"],
        rows: [
          ["have to / has to", "obbligo (regola esterna)", "Nurses have to work at night.", "Gli infermieri devono lavorare di notte."],
          ["must", "obbligo (sentito o scritto)", "I must study more.", "Devo studiare di più."],
          ["mustn't", "divieto", "You mustn't use your phone in the exam.", "Non devi usare il telefono all'esame."],
          ["don't have to", "non è necessario", "You don't have to pay. It's free.", "Non devi pagare. È gratis."],
          ["should / shouldn't", "consiglio", "You shouldn't eat so much sugar.", "Non dovresti mangiare così tanto zucchero."]
        ]
      },
      {
        caption: "Have to: forme",
        headers: ["Forma", "I / you / we / they", "he / she / it"],
        rows: [
          ["Affermativa", "I have to go.", "She has to go."],
          ["Negativa", "I don't have to go.", "She doesn't have to go."],
          ["Domanda", "Do you have to go?", "Does she have to go?"],
          ["Passato", "I had to go.", "She had to go."]
        ]
      }
    ],
    examples: [
      { en: "Students have to arrive before 8:30.", it: "Gli studenti devono arrivare prima delle 8:30." },
      { en: "My brother has to take his medicine twice a day.", it: "Mio fratello deve prendere la medicina due volte al giorno." },
      { en: "You mustn't run near the swimming pool.", it: "Non si deve correre vicino alla piscina." },
      { en: "We don't have to wear a tie at the office.", it: "In ufficio non siamo obbligati a portare la cravatta." },
      { en: "You should go to bed earlier.", it: "Dovresti andare a letto prima." },
      { en: "Do I have to bring my passport?", it: "Devo portare il passaporto?" },
      { en: "You shouldn't work so hard.", it: "Non dovresti lavorare così tanto." },
      { en: "I had to stay at home because I was ill.", it: "Sono dovuto restare a casa perché ero malato." },
      { en: "Drivers must stop at a red light.", it: "Gli automobilisti devono fermarsi al semaforo rosso." }
    ],
    tips: [
      "Errore tipico: <b>You don't have to smoke here</b> ❌ (= non sei obbligato a fumare!) → <b>You mustn't smoke here</b> ✅ (è vietato).",
      "Errore tipico: <b>She must to go</b> / <b>She musts go</b> ❌ → <b>She must go</b> ✅. Dopo must e should il verbo è sempre base, senza <i>to</i>.",
      "Errore tipico: <b>He have to work</b> ❌ → <b>He has to work</b> ✅. Have to segue le regole del present simple.",
      "<b>Must</b> non ha il passato: per <i>ho dovuto / dovevo</i> si usa <b>had to</b>. <i>I had to wait an hour.</i> ✅"
    ]
  },

  vocabulary: [
    { en: "rule", it: "regola", ex: "The school has very strict rules." },
    { en: "to be allowed to", it: "avere il permesso di, potere", ex: "We aren't allowed to use phones in class." },
    { en: "uniform", it: "divisa, uniforme", ex: "Pilots have to wear a uniform." },
    { en: "homework", it: "compiti (per casa)", ex: "We have to do our homework every day." },
    { en: "deadline", it: "scadenza", ex: "The deadline for the project is Friday." },
    { en: "to be on time", it: "essere puntuale", ex: "You must be on time for the interview." },
    { en: "advice", it: "consiglio, consigli (non numerabile)", ex: "Can you give me some advice?" },
    { en: "to take medicine", it: "prendere una medicina", ex: "You should take this medicine after meals." },
    { en: "prescription", it: "ricetta medica", ex: "You need a prescription for these pills." },
    { en: "to get some rest", it: "riposarsi", ex: "You look tired. You should get some rest." },
    { en: "to keep fit", it: "mantenersi in forma", ex: "To keep fit, you should walk every day." },
    { en: "junk food", it: "cibo spazzatura", ex: "You shouldn't eat so much junk food." },
    { en: "to quit smoking", it: "smettere di fumare", ex: "My doctor says I must quit smoking." },
    { en: "to wear a seatbelt", it: "allacciare/indossare la cintura", ex: "In a car you have to wear a seatbelt." },
    { en: "to fill in a form", it: "compilare un modulo", ex: "You have to fill in this form first." },
    { en: "compulsory", it: "obbligatorio", ex: "English is compulsory at this school." }
  ],

  exercises: [
    { type: "choice", q: "My sister is a nurse. She ___ work at night sometimes.", options: ["have to", "has to", "must to"], answer: 1,
      explain: "Con <i>she</i> si usa <b>has to</b>. <i>Must to</i> non esiste." },
    { type: "choice", q: "It's a free museum. You ___ pay.", options: ["mustn't", "don't have to", "shouldn't"], answer: 1,
      explain: "Non è necessario pagare: <b>don't have to</b>. <i>Mustn't</i> vorrebbe dire che è vietato." },
    { type: "choice", q: "You ___ use your phone during the exam. It's against the rules.", options: ["mustn't", "don't have to", "should"], answer: 0,
      explain: "È vietato dal regolamento: <b>mustn't</b>." },
    { type: "choice", q: "You've got a bad cold. You ___ stay in bed today.", options: ["should", "shouldn't", "don't have to"], answer: 0,
      explain: "Consiglio: <b>should</b> + verbo base." },
    { type: "fill", q: "___ you have to wear a uniform at your school?", answer: ["Do", "do"],
      explain: "Domanda con have to: <b>Do</b> + soggetto + have to." },
    { type: "fill", q: "Yesterday I ___ to get up at 5 a.m. to catch my flight. (have)", answer: ["had"],
      explain: "Il passato di have to è <b>had to</b>." },
    { type: "fill", q: "You look very tired. You ___ work so late. (consiglio negativo)", answer: ["shouldn't", "should not"],
      explain: "Consiglio negativo: <b>shouldn't</b>." },
    { type: "order", words: ["doesn't", "He", "have", "to", "work", "on", "Saturdays"], answer: "He doesn't have to work on Saturdays",
      it: "Lui non deve lavorare il sabato." },
    { type: "order", words: ["should", "I", "What", "do", "about", "my", "headache"], answer: "What should I do about my headache",
      it: "Cosa dovrei fare per il mio mal di testa?" },
    { type: "translate", it: "Dovresti bere più acqua.", answer: ["You should drink more water"],
      explain: "Consiglio: <b>should</b> + verbo base." },
    { type: "translate", it: "Non si deve parlare in biblioteca.", answer: ["You mustn't talk in the library", "You must not talk in the library", "You mustn't speak in the library", "You must not speak in the library", "We mustn't talk in the library", "We mustn't speak in the library"],
      explain: "Divieto: <b>mustn't</b>. Il <i>si</i> impersonale italiano si rende spesso con <i>you</i>." },
    { type: "translate", it: "Lei deve prendere il treno alle sette.", answer: ["She has to take the train at seven", "She has to catch the train at seven", "She must take the train at seven", "She must catch the train at seven", "She has to take the train at 7", "She has to catch the train at 7"],
      explain: "Obbligo: <b>has to</b> (o <i>must</i>). <i>Prendere il treno</i> = take/catch the train." }
  ],

  reading: {
    title: "Rules at a language school",
    text: "Welcome to the Oxford Street Language School! We hope you enjoy your course. Please read these rules carefully.\n\nClasses start at 9:00, and you have to be on time. If you are more than fifteen minutes late, you have to wait for the break before you go in. You must switch off your phone during lessons, and you mustn't eat in the classrooms. You can have snacks and drinks in the student café.\n\nYou don't have to buy the books: we give them to you on the first day. But you have to bring a notebook and a pen. Homework is compulsory, and teachers check it every Monday.\n\nHere is some advice from our past students: you should speak English all the time, even with other Italians! You should also join our evening activities. They are free, so you don't have to pay anything, and they are a great way to make new friends.",
    glossary: [
      { en: "carefully", it: "attentamente" },
      { en: "on time", it: "in orario, puntuale" },
      { en: "break", it: "pausa, intervallo" },
      { en: "to switch off", it: "spegnere" },
      { en: "snack", it: "spuntino" },
      { en: "compulsory", it: "obbligatorio" },
      { en: "to join", it: "partecipare a, unirsi a" }
    ],
    questions: [
      { q: "What happens if you are twenty minutes late?", options: ["You have to go home", "You have to wait for the break", "You have to pay"], answer: 1 },
      { q: "Where can students eat?", options: ["In the classrooms", "In the student café", "Nowhere in the school"], answer: 1 },
      { q: "Do students have to buy the books?", options: ["Yes, on the first day", "No, the school gives them", "Only the notebook"], answer: 1 },
      { q: "What do past students advise?", options: ["Speaking English all the time", "Doing less homework", "Staying at home in the evening"], answer: 0 },
      { q: "How much do the evening activities cost?", options: ["Nothing", "Fifteen pounds", "It isn't mentioned"], answer: 0 }
    ]
  },

  listening: {
    title: "At the doctor's",
    dialogue: [
      { speaker: "A", name: "Doctor", text: "Good morning. What seems to be the problem?" },
      { speaker: "B", name: "Paolo", text: "I've got a terrible backache. I work at a computer all day." },
      { speaker: "A", name: "Doctor", text: "I see. How many hours do you sit at your desk?" },
      { speaker: "B", name: "Paolo", text: "About nine hours. And I have to finish a big project this week." },
      { speaker: "A", name: "Doctor", text: "Well, you should take a short break every hour. Stand up and walk a little." },
      { speaker: "B", name: "Paolo", text: "Do I have to stop going to the gym?" },
      { speaker: "A", name: "Doctor", text: "No, you don't have to stop, but you mustn't lift heavy weights for two weeks." },
      { speaker: "B", name: "Paolo", text: "OK. Should I take any medicine?" },
      { speaker: "A", name: "Doctor", text: "Take these painkillers twice a day, after meals. You mustn't take them on an empty stomach." },
      { speaker: "B", name: "Paolo", text: "Twice a day, after meals. Anything else?" },
      { speaker: "A", name: "Doctor", text: "Yes. You should buy a better chair for your office!" },
      { speaker: "B", name: "Paolo", text: "Good idea. Thank you, doctor." }
    ],
    questions: [
      { q: "Why has Paolo got backache?", options: ["He lifts heavy weights", "He sits at a computer all day", "He walks too much"], answer: 1 },
      { q: "What does the doctor say about the gym?", options: ["He has to stop going", "He can go but mustn't lift heavy weights", "He should go every day"], answer: 1 },
      { q: "When should Paolo take the painkillers?", options: ["Before meals", "On an empty stomach", "After meals"], answer: 2 },
      { q: "What is the doctor's last piece of advice?", options: ["Buy a better chair", "Change job", "Sleep more"], answer: 0 }
    ],
    dictation: [
      "You should take a short break every hour.",
      "You don't have to stop going to the gym.",
      "You mustn't take them on an empty stomach."
    ]
  },

  speaking: {
    phrases: [
      "I have to get up at six every morning.",
      "You mustn't park your car here.",
      "We don't have to wear a uniform at work.",
      "You should eat more fruit and vegetables.",
      "Does she have to work at the weekend?"
    ],
    prompt: "Parla delle regole del tuo lavoro o della tua scuola: cosa devi fare, cosa non è necessario, cosa è vietato. Poi dai due consigli a un nuovo collega o compagno.",
    model: "I work in a hotel in Venice. I have to start at seven, and I have to wear a uniform. I don't have to work every weekend, only two Saturdays a month. We mustn't use our phones at the reception desk, and we mustn't be rude to guests, of course. My advice for a new colleague? You should learn some basic German, because we have a lot of German guests. And you should always smile!"
  },

  conversation: {
    scenario: "Un amico inglese vuole rimettersi in forma e ti chiede consigli.",
    aiRole: "Ben, an English friend who feels unfit and stressed and asks for health advice",
    goal: "Dai almeno tre consigli con should/shouldn't e spiega cosa deve o non deve fare.",
    offline: [
      { bot: "I feel so tired and unfit these days. What should I do?", expect: ["should", "must", "have to", "try"], hint: "You should do some exercise, like walking or swimming." },
      { bot: "But I don't have much time. I work ten hours a day!", expect: ["should", "don't have to", "can", "minutes"], hint: "You don't have to go to the gym. You can walk to work." },
      { bot: "Good idea. And what about food? I eat a lot of pizza and crisps.", expect: ["shouldn't", "should", "junk", "fruit", "vegetables"], hint: "You shouldn't eat so much junk food. You should eat more vegetables." },
      { bot: "I also sleep only five hours a night.", expect: ["should", "sleep", "bed", "rest", "earlier"], hint: "That's not enough. You should go to bed earlier." },
      { bot: "My doctor says I mustn't drink so much coffee. Is that right?", expect: ["yes", "right", "mustn't", "shouldn't", "agree", "true"], hint: "Yes, he's right. You shouldn't drink more than two coffees a day." },
      { bot: "Thanks for the advice! Do you have to do anything special to stay healthy?", expect: ["i", "have to", "walk", "eat", "sleep", "try"], hint: "Not really, but I try to walk every day and I don't eat much sugar." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a2-08",
  level: "A2",
  order: 8,
  title: "Present perfect: esperienze",
  subtitle: "Cose fatte nella vita (ever / never)",
  canDo: "Sai parlare delle tue esperienze di vita senza specificare quando sono avvenute e chiedere 'Sei mai stato / Hai mai fatto...?'.",
  grammar: {
    title: "Present perfect (have/has + past participle) con ever, never, been e gone",
    explanation: [
      "Il <b>Present perfect</b> si forma con <b>have / has</b> + il <b>participio passato</b> (<i>past participle</i>: per i verbi regolari finisce in <b>-ed</b>, per gli irregolari è la <b>terza colonna</b> del paradigma, es. <i>go – went – gone, see – saw – seen, eat – ate – eaten</i>).",
      "Mentre in italiano usiamo il passato prossimo per tutto ('Ieri ho visto Luca' / 'Ho visto quel film tre volte'), in inglese il <b>Present perfect</b> si usa quando parliamo di <b>esperienze nella vita fino a oggi</b>, <b>senza dire quando</b>: <i>I have visited London twice</i>. Appena specifichi il momento passato (<i>yesterday, in 2022, last week</i>) devi passare al <b>Past simple</b>: <i>I visited London in 2022</i>.",
      "Usiamo <b>ever</b> ('mai') nelle domande (<i>Have you ever tried sushi?</i>) e <b>never</b> ('non... mai', col verbo affermativo!) nelle risposte negative (<i>I have never tried sushi</i>). Nota la differenza tra <b>been</b> e <b>gone</b>: <i>She has been to Paris</i> = è stata a Parigi (ed è tornata); <i>She has gone to Paris</i> = è andata a Parigi (ed è ancora là adesso)."
    ],
    tables: [
      {
        caption: "Participi passati irregolari fondamentali (3ª colonna)",
        headers: ["Base", "Past simple", "Past participle", "Significato"],
        rows: [
          ["be", "was / were", "been", "essere / stato"],
          ["go", "went", "gone / been (to)", "andato / stato (in un luogo)"],
          ["see / do / eat", "saw / did / ate", "seen / done / eaten", "visto / fatto / mangiato"],
          ["write / speak / break", "wrote / spoke / broke", "written / spoken / broken", "scritto / parlato / rotto"],
          ["meet / read / buy", "met / read / bought", "met / read / bought", "incontrato / letto / comprato"],
          ["fly / ride / win / lose", "flew / rode / won / lost", "flown / ridden / won / lost", "volato / cavalcato / vinto / perso"]
        ]
      }
    ],
    examples: [
      { en: "Have you ever been to New York?", it: "Sei mai stato a New York?" },
      { en: "No, I've never been to the USA, but I've been to Canada.", it: "No, non sono mai stato negli USA, ma sono stato in Canada." },
      { en: "She has seen this film three times!", it: "Ha visto questo film tre volte!" },
      { en: "Where's Dad? — He's gone to the supermarket.", it: "Dov'è papà? — È andato al supermercato (è ancora là)." },
      { en: "Have you ever eaten Mexican food? — Yes, I have. I tried it last month.", it: "Hai mai mangiato messicano? — Sì (esperienza). L'ho provato il mese scorso (dettaglio con quando → Past simple)." }
    ],
    tips: [
      "Con <b>never</b> il verbo inglese deve essere <b>affermativo</b> (mai doppia negazione!): <b>I have never seen it</b> ✅ (non <i>I haven't never seen it</i> ❌).",
      "Per dire 'Sono stato a Londra' usa la preposizione <b>to</b> (non <i>in</i>!): <b>I have been to London</b> ✅.",
      "Regola d'oro: domanda generale sull'esperienza → <b>Have you ever...?</b> (Present perfect); domanda sui dettagli (<i>When? Where? How was it?</i>) → <b>Past simple</b>!"
    ]
  },
  vocabulary: [
    { en: "once / twice / three times", it: "una volta / due volte / tre volte", ex: "I've been to Ireland twice." },
    { en: "several times", it: "diverse volte", ex: "We've met several times." },
    { en: "ever / never", it: "mai (in domanda) / non... mai", ex: "Have you ever flown in a helicopter?" },
    { en: "try (food / a sport)", it: "provare / assaggiare", ex: "Have you ever tried Thai food?" },
    { en: "climb a mountain", it: "scalare una montagna", ex: "He has climbed Mont Blanc." },
    { en: "sleep in a tent", it: "dormire in tenda", ex: "I've never slept in a tent." },
    { en: "lose your keys / phone", it: "perdere le chiavi / il telefono", ex: "She has lost her keys again!" },
    { en: "break a bone", it: "rompersi un osso", ex: "Have you ever broken an arm?" },
    { en: "win a prize", it: "vincere un premio", ex: "They have won first prize." },
    { en: "speak in public", it: "parlare in pubblico", ex: "I've spoken in public only once." },
    { en: "miss a flight", it: "perdere un volo", ex: "Thankfully, I've never missed a flight." },
    { en: "experience", it: "esperienza", ex: "It was an amazing experience." }
  ],
  exercises: [
    { type: "choice", q: "Have you ___ ridden a horse?", options: ["never", "ever", "did"], answer: 1, explain: "Nelle domande sulle esperienze di vita si usa <b>ever</b>." },
    { type: "choice", q: "I have ___ been to Australia, but I'd love to go.", options: ["ever", "not never", "never"], answer: 2, explain: "Verbo affermativo (<i>have</i>) + <b>never</b>." },
    { type: "choice", q: "Anna isn't at home right now: she's ___ to the gym.", options: ["been", "gone", "went"], answer: 1, explain: "È andata ed è ancora là → <b>has gone</b>." },
    { type: "choice", q: "I've been ___ Madrid twice.", options: ["in", "at", "to"], answer: 2, explain: "Si dice sempre <b>have been to</b> + città/paese." },
    { type: "fill", q: "She has ___ three books in English this year. (read)", answer: ["read"], explain: "Il participio passato di <i>read</i> è <b>read</b>." },
    { type: "fill", q: "Have you ever ___ a famous person? (meet)", answer: ["met"], explain: "Il participio passato di <i>meet</i> è <b>met</b>." },
    { type: "order", words: ["Have", "you", "ever", "eaten", "Japanese", "food"], answer: "Have you ever eaten Japanese food", it: "Hai mai mangiato cibo giapponese?" },
    { type: "order", words: ["He", "has", "never", "flown", "in", "a", "plane"], answer: "He has never flown in a plane", it: "Non ha mai volato in aereo." },
    { type: "order", words: ["We", "have", "visited", "Rome", "three", "times"], answer: "We have visited Rome three times", it: "Abbiamo visitato Roma tre volte." },
    { type: "translate", it: "Sei mai stato a Londra?", answer: ["Have you ever been to London"], explain: "<b>Have you ever been to London?</b>" },
    { type: "translate", it: "Non ho mai visto questo film.", answer: ["I have never seen this film", "I've never seen this film", "I have never seen this movie", "I've never seen this movie"], explain: "<b>I've never seen this film</b>." }
  ],
  reading: {
    title: "Thebucket list of an adventurous grandmother",
    text: "My grandmother Carla is seventy-two years old, and she has lived a more adventurous life than anyone I know! She was a geography teacher for forty years, and since she retired, she has travelled all over the world.\n\nShe has been to more than thirty countries. She has walked along the Great Wall of China, she has ridden a camel in the Sahara Desert, and she has swum in the ocean in Costa Rica. Two years ago, for her seventieth birthday, she even jumped with a parachute!\n\nIs there anything she hasn't done? \"Well,\" she always says with a smile, \"I've never seen the Northern Lights in Norway, and I've never learnt to play the drums... yet!\"",
    glossary: [
      { en: "bucket list", it: "lista delle cose da fare nella vita" },
      { en: "retire", it: "andare in pensione" },
      { en: "all over the world", it: "in tutto il mondo" },
      { en: "parachute", it: "paracadute" },
      { en: "Northern Lights", it: "aurora boreale" }
    ],
    questions: [
      { q: "What was Grandmother Carla's job?", options: ["A pilot", "A geography teacher", "A musician"], answer: 1 },
      { q: "How many countries has she been to?", options: ["More than thirty", "Exactly ten", "Seventy-two"], answer: 0 },
      { q: "Why does the text use 'jumped' (Past simple) for the parachute jump?", options: ["Because it specifies when: 'Two years ago'", "Because she didn't do it", "Because it's in the future"], answer: 0 },
      { q: "What has Carla never seen?", options: ["The Sahara Desert", "The Great Wall of China", "The Northern Lights"], answer: 2 }
    ]
  },
  listening: {
    title: "Have you ever...?",
    dialogue: [
      { speaker: "A", name: "Jack", text: "Let's play 'Have you ever'! First question: have you ever slept in a tent?" },
      { speaker: "B", name: "Sofia", text: "Yes, I have! I went camping in Sardinia three years ago. What about you?" },
      { speaker: "A", name: "Jack", text: "No, I've never slept in a tent. I prefer a warm bed! Next one: have you ever lost your passport?" },
      { speaker: "B", name: "Sofia", text: "Thank goodness, no! I've never lost my passport, but I've lost my wallet twice." },
      { speaker: "A", name: "Jack", text: "Oh no! Have you ever met anyone famous?" },
      { speaker: "B", name: "Sofia", text: "Yes, I have! I saw an Italian actor on a train from Rome to Milan and we talked for ten minutes." }
    ],
    questions: [
      { q: "Where did Sofia go camping three years ago?", options: ["In Norway", "In Sardinia", "In Scotland"], answer: 1 },
      { q: "What has Sofia lost twice?", options: ["Her passport", "Her wallet", "Her tent"], answer: 1 },
      { q: "Where did Sofia meet a famous Italian actor?", options: ["On a train", "At the cinema", "In a supermarket"], answer: 0 }
    ],
    dictation: [
      "Have you ever slept in a tent?",
      "I've never lost my passport.",
      "Have you ever met anyone famous?"
    ]
  },
  speaking: {
    phrases: [
      "Have you ever been to the United States?",
      "I've visited London twice, and I'd love to go back.",
      "She has never eaten Indian food.",
      "Where is Marco? — He's gone to the bank.",
      "That's the best concert I've ever seen!"
    ],
    prompt: "Racconta tre esperienze interessanti che hai fatto nella tua vita (usando I have / I've + participio passato) e due cose che non hai mai fatto (I've never...).",
    model: "I've been to five foreign countries and I've swum in the Atlantic Ocean. I've also sung in a choir in front of two hundred people! On the other hand, I've never ridden a horse and I've never been to Asia."
  },
  conversation: {
    scenario: "Durante una cena tra amici fate il gioco delle esperienze di vita ('Have you ever...?').",
    aiRole: "Nina, an enthusiastic friend asking about your life experiences",
    goal: "Rispondi usando il Present perfect (Yes, I have / I've... / I've never...) e aggiungi dettagli al Past simple.",
    offline: [
      { bot: "Let's talk about travel experiences! What is the most interesting place you have ever been to?", expect: ["been", "visited", "went", "i've", "have", "to"], hint: "I've been to Lisbon and Prague. Prague is the most magical city I've ever seen." },
      { bot: "Have you ever tried any unusual or exotic food?", expect: ["have", "i've", "never", "tried", "eaten", "yes", "no", "sushi", "mexican", "indian", "thai"], hint: "Yes, I have! I've eaten sushi many times and last year I tried Thai food." },
      { bot: "What about adventure — have you ever slept in a tent or climbed a mountain?", expect: ["have", "i've", "never", "slept", "climbed", "yes", "no", "tent", "mountain"], hint: "I've climbed a mountain in the Dolomites, but I've never slept in a tent." },
      { bot: "Have you ever lost something really important while travelling?", expect: ["have", "i've", "never", "lost", "phone", "keys", "wallet", "luggage", "no", "yes"], hint: "Thankfully, I've never lost my passport, but once I lost my sunglasses on a boat." },
      { bot: "And what is one thing you have never done, but you'd love to do in the future?", expect: ["never", "i've", "have", "would", "like", "love", "visit", "see", "learn"], hint: "I've never been to New York, and I'd love to go there one day!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a2-09",
  level: "A2",
  order: 9,
  title: "Pronomi oggetto, avverbi e too/enough",
  subtitle: "Sport, forma fisica e vita quotidiana",
  canDo: "Sai usare i pronomi complemento, descrivere come si svolge un'azione con gli avverbi di modo ed esprimere 'troppo' o 'abbastanza'.",
  grammar: {
    title: "Object pronouns, adverbs of manner (-ly) e too / enough",
    explanation: [
      "I <b>pronomi personali complemento (object pronouns)</b> vanno dopo il verbo o dopo una preposizione (<i>for, to, with, at</i>): <b>me, you, him, her, it, us, them</b> (<i>Call me tonight; I'm going with them; Do you know her?</i>).",
      "Mentre gli aggettivi descrivono un nome (<i>a slow runner</i>), gli <b>avverbi di modo</b> descrivono <i>come</i> avviene un'azione e si formano di solito aggiungendo <b>-ly</b> all'aggettivo: <i>slow → slowly, quick → quickly, careful → carefully, easy → easily</i>. Attenzione ai 4 avverbi irregolari fondamentali: <b>good → well</b> (bene), <b>fast → fast</b>, <b>hard → hard</b> (duramente; <i>hardly</i> vuol dire 'quasi per niente'!), <b>late → late</b>.",
      "Per dire 'troppo' e 'abbastanza': <b>too</b> va <b>prima</b> di aggettivi/avverbi (<i>too cold, too slowly</i>); <b>too much</b> + uncountable (<i>too much sugar</i>); <b>too many</b> + plurale (<i>too many cars</i>). <b>Enough</b> ('abbastanza') va invece <b>dopo</b> gli aggettivi/avverbi (<i>warm enough, fast enough</i>) ma <b>prima</b> dei nomi (<i>enough time, enough money</i>)."
    ],
    tables: [
      {
        caption: "Pronomi soggetto vs Pronomi oggetto",
        headers: ["Soggetto (prima del verbo)", "Oggetto (dopo verbo / preposizione)", "Esempio"],
        rows: [
          ["I / you", "me / you", "Can you help me? I'm listening to you."],
          ["he / she / it", "him / her / it", "Tell him the truth. I love it!"],
          ["we / they", "us / them", "Come with us! I saw them yesterday."]
        ]
      },
      {
        caption: "Posizione di too ed enough",
        headers: ["Struttura", "Regola", "Esempio"],
        rows: [
          ["too + aggettivo/avverbio", "Prima dell'aggettivo", "This coffee is too hot."],
          ["too much / too many + nome", "Prima del nome (unc. / plur.)", "Too much salt / Too many people."],
          ["aggettivo/avverbio + enough", "DOPO l'aggettivo!", "He isn't old enough to drive."],
          ["enough + nome", "Prima del nome", "We don't have enough chairs."]
        ]
      }
    ],
    examples: [
      { en: "Where are my glasses? I can't find them.", it: "Dove sono i miei occhiali? Non li trovo." },
      { en: "Please drive carefully: the road is icy.", it: "Per favore guida con prudenza: la strada è ghiacciata." },
      { en: "She speaks English very well and works hard.", it: "Parla inglese molto bene e lavora sodo." },
      { en: "These shoes are too small; they aren't big enough for me.", it: "Queste scarpe sono troppo piccole; non sono abbastanza grandi per me." },
      { en: "I didn't buy the jacket because I didn't have enough money.", it: "Non ho comprato la giacca perché non avevo abbastanza soldi." },
      { en: "Don't eat too much chocolate before dinner!", it: "Non mangiare troppa cioccolata prima di cena!" }
    ],
    tips: [
      "Errore classico degli italiani con <b>enough</b>: <i>enough big</i> ❌ → con gli aggettivi va <b>dopo</b>: <b>big enough</b> ✅ (<i>Is the water warm enough?</i>).",
      "Non usare <b>too</b> per dire 'molto' in senso positivo! <i>Too</i> significa sempre 'troppo, più del dovuto' (spesso un problema). Per dire 'molto bello' usa <b>very nice / really nice</b> ✅.",
      "Attenzione a <b>hard</b> vs <b>hardly</b>: <i>He works hard</i> = lavora duramente; <i>He hardly works</i> = non lavora quasi mai!"
    ]
  },
  vocabulary: [
    { en: "slowly / quickly", it: "lentamente / velocemente", ex: "Please speak slowly." },
    { en: "quietly / loudly", it: "sottovoce / ad alta voce", ex: "Talk quietly in the library." },
    { en: "carefully", it: "con attenzione / prudenza", ex: "Read the instructions carefully." },
    { en: "easily", it: "facilmente", ex: "We found the station easily." },
    { en: "well / badly", it: "bene / male", ex: "Did you sleep well last night?" },
    { en: "hard / fast", it: "duramente / velocemente", ex: "She trains hard and runs fast." },
    { en: "keep fit / work out", it: "tenersi in forma / allenarsi", ex: "I work out three times a week." },
    { en: "warm up / stretch", it: "riscaldarsi / fare stretching", ex: "Always warm up before running." },
    { en: "lift weights", it: "sollevare pesi", ex: "Don't lift weights that are too heavy." },
    { en: "tired / exhausted", it: "stanco / esausto", ex: "I'm too tired to go out tonight." },
    { en: "strong / weak", it: "forte / debole", ex: "Is this rope strong enough?" },
    { en: "patient / impatient", it: "paziente / impaziente", ex: "He waited patiently for an hour." }
  ],
  exercises: [
    { type: "choice", q: "This soup isn't ___! Can you heat it up?", options: ["enough hot", "hot enough", "too much hot"], answer: 1, explain: "<b>Enough</b> va sempre <b>dopo</b> gli aggettivi: <b>hot enough</b>." },
    { type: "choice", q: "Your brother plays the guitar really ___.", options: ["good", "well", "goodly"], answer: 1, explain: "Con un verbo (<i>plays</i>) serve l'avverbio di <i>good</i>, che è <b>well</b>." },
    { type: "choice", q: "There are ___ people on this bus; I can't breathe!", options: ["too much", "too many", "too"], answer: 1, explain: "<i>People</i> è plurale numerabile → <b>too many people</b>." },
    { type: "choice", q: "Sara is coming with ___ to the concert.", options: ["we", "our", "us"], answer: 2, explain: "Dopo una preposizione (<i>with</i>) serve il pronome oggetto: <b>us</b>." },
    { type: "fill", q: "Listen ___ to what the teacher says. (careful)", answer: ["carefully"], explain: "Avverbio di modo: <i>careful + ly</i> → <b>carefully</b>." },
    { type: "fill", q: "She studies very ___ for her exams. (hard)", answer: ["hard"], explain: "L'avverbio di <i>hard</i> è <b>hard</b> (non <i>hardly</i>!)." },
    { type: "order", words: ["This", "box", "is", "too", "heavy", "for", "me"], answer: "This box is too heavy for me", it: "Questa scatola è troppo pesante per me." },
    { type: "order", words: ["We", "don't", "have", "enough", "time", "for", "breakfast"], answer: "We don't have enough time for breakfast", it: "Non abbiamo abbastanza tempo per fare colazione." },
    { type: "order", words: ["Is", "the", "room", "warm", "enough", "for", "you"], answer: "Is the room warm enough for you", it: "La stanza è abbastanza calda per te?" },
    { type: "translate", it: "Lei parla inglese molto bene.", answer: ["She speaks English very well"], explain: "Avverbio di <i>good</i> → <b>well</b>." },
    { type: "translate", it: "Non è abbastanza grande.", answer: ["It isn't big enough", "It is not big enough", "He isn't big enough", "She isn't big enough"], explain: "Aggettivo + enough: <b>big enough</b>." }
  ],
  reading: {
    title: "Starting to run",
    text: "Six months ago, Davide decided to start running because he sat at a computer all day and didn't get enough exercise. On his first day, he made a classic mistake: he didn't warm up properly and he ran too fast.\n\nAfter only ten minutes, his legs hurt badly and he was completely out of breath. \"Running is too hard for me!\" he thought.\n\nFortunately, his friend Marta — who runs marathons — gave him some good advice: \"Don't run so quickly at the beginning! Start slowly, breathe regularly, and buy a pair of trainers that are comfortable enough.\" Davide listened to her carefully. Now he runs five kilometres easily three times a week, and he sleeps much better at night.",
    glossary: [
      { en: "properly", it: "in modo adeguato / bene" },
      { en: "out of breath", it: "senza fiato" },
      { en: "fortunately", it: "fortunatamente" },
      { en: "at the beginning", it: "all'inizio" },
      { en: "regularly", it: "regolarmente" }
    ],
    questions: [
      { q: "Why did Davide decide to start running?", options: ["Because he didn't get enough exercise", "To win an Olympic medal", "Because he lost his car"], answer: 0 },
      { q: "What mistake did he make on his first day?", options: ["He ran too slowly", "He didn't warm up properly and ran too fast", "He ran at midnight"], answer: 1 },
      { q: "What did Marta advise him to do?", options: ["Stop running forever", "Start slowly and buy shoes that are comfortable enough", "Run twenty kilometres every day"], answer: 1 },
      { q: "How does Davide run five kilometres now?", options: ["Easily", "Badly", "Never"], answer: 0 }
    ]
  },
  listening: {
    title: "At the gym with a trainer",
    dialogue: [
      { speaker: "A", name: "Trainer", text: "Welcome to your first gym session, Marco! How do you feel today?" },
      { speaker: "B", name: "Marco", text: "A bit nervous, to be honest. I haven't done enough sport this year." },
      { speaker: "A", name: "Trainer", text: "Don't worry, we'll start slowly. Try lifting these weights. Are they too heavy for you?" },
      { speaker: "B", name: "Marco", text: "Yes, they're definitely too heavy! My arms aren't strong enough yet." },
      { speaker: "A", name: "Trainer", text: "Take these lighter ones instead, and move your arms slowly and carefully. Watch me!" },
      { speaker: "B", name: "Marco", text: "Like this? Oh, that's much better. I can do this easily." },
      { speaker: "A", name: "Trainer", text: "You're doing really well! Just remember to drink enough water during the workout." }
    ],
    questions: [
      { q: "Why is Marco a bit nervous?", options: ["He hasn't done enough sport this year", "He forgot his trainers", "The gym is closing"], answer: 0 },
      { q: "What is the problem with the first weights?", options: ["They are too light", "They are too heavy for him", "They are broken"], answer: 1 },
      { q: "How does the trainer tell Marco to move his arms?", options: ["As fast as possible", "Slowly and carefully", "With one hand"], answer: 1 }
    ],
    dictation: [
      "I haven't done enough sport this year.",
      "Are these weights too heavy for you?",
      "Move your arms slowly and carefully."
    ]
  },
  speaking: {
    phrases: [
      "Can you speak more slowly, please? You're talking too fast.",
      "This jacket isn't warm enough for January.",
      "She plays tennis very well because she trains hard.",
      "There's too much traffic in the city centre today.",
      "We don't have enough time to catch the bus."
    ],
    prompt: "Parla del tuo rapporto con lo sport o con le abitudini salutari usando almeno due avverbi di modo (well, slowly, hard, easily...) e too / enough.",
    model: "I try to keep fit, but sometimes I work too much and I don't have enough free time during the week. On Saturdays I go swimming: I don't swim very fast, but I swim regularly and it helps me relax easily."
  },
  conversation: {
    scenario: "Un amico inglese vuole rimettersi in forma ma si lamenta di tutto: dagli qualche consiglio.",
    aiRole: "Toby, a friend complaining about being tired and out of shape",
    goal: "Usa too / too much / too many, enough e gli avverbi di modo (slowly, well, hard, easily).",
    offline: [
      { bot: "Ugh, I feel exhausted every day! I drink five cups of coffee and go to bed at 1 a.m. What am I doing wrong?", expect: ["too much", "too", "enough", "sleep", "coffee", "late"], hint: "You drink too much coffee and you don't get enough sleep!" },
      { bot: "You're right... I tried to go running yesterday, but after five minutes I stopped because it was too hard!", expect: ["too fast", "slowly", "warm up", "start", "easily", "hard"], hint: "You probably ran too fast! You should start slowly and warm up carefully." },
      { bot: "What about my shoes? I ran in my old street shoes and now my feet hurt.", expect: ["enough", "comfortable", "good", "trainers", "shoes", "them"], hint: "Old street shoes aren't comfortable enough for running. Buy a good pair of trainers!" },
      { bot: "Do you do any sport? How well do you do it?", expect: ["well", "fast", "slowly", "regularly", "hard", "swim", "walk", "run", "gym", "play"], hint: "I go to the gym twice a week. I don't lift heavy weights, but I train regularly." },
      { bot: "Would you come with me to the park on Saturday morning so I don't give up?", expect: ["with you", "sure", "course", "yes", "saturday", "slowly", "together"], hint: "Of course I'll come with you! We can walk and jog slowly together." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "a2-10",
  level: "A2",
  order: 10,
  title: "Past continuous vs Past simple",
  subtitle: "Raccontare storie e imprevisti",
  canDo: "Sai raccontare un episodio del passato descrivendo cosa stavi facendo quando è successo qualcos'altro.",
  grammar: {
    title: "Past continuous (was/were + -ing) e contrasto col Past simple (when / while)",
    explanation: [
      "Il <b>Past continuous</b> si forma con il passato di <i>to be</i> (<b>was / were</b>) + il verbo in <b>-ing</b> (<i>I was sleeping, They were talking, Were you working?</i>). Corrisponde all'imperfetto progressivo italiano ('stavo dormendo, stavano parlando').",
      "Lo usiamo per descrivere un'<b>azione lunga in corso di svolgimento</b> in un momento specifico del passato (<i>At 8 p.m. yesterday I was having dinner</i>) o per creare lo sfondo di un racconto (<i>The sun was shining and the birds were singing</i>).",
      "Quando raccontiamo una storia, combiniamo spesso i due tempi: il <b>Past continuous</b> per l'azione lunga di sfondo ('cosa stava succedendo') e il <b>Past simple</b> per l'azione breve che la interrompe ('cosa è successo all'improvviso'): <i>While I was walking home, it started to rain</i>. Di solito usiamo <b>while</b> ('mentre') prima del Past continuous, e <b>when</b> ('quando') prima del Past simple."
    ],
    tables: [
      {
        caption: "Past continuous vs Past simple nella stessa frase",
        headers: ["Ruolo nella storia", "Tempo verbale", "Connettore tipico", "Esempio"],
        rows: [
          ["Azione lunga in corso (sfondo)", "Past continuous (was/were + -ing)", "while / as", "While I was cooking dinner..."],
          ["Azione breve che interrompe", "Past simple (-ed / 2ª colonna)", "when", "...the lights went out."],
          ["Due azioni lunghe simultanee", "Past continuous + Past continuous", "while", "While I was cooking, Anna was setting the table."]
        ]
      }
    ],
    examples: [
      { en: "What were you doing at ten o'clock last night?", it: "Cosa stavi facendo ieri sera alle dieci?" },
      { en: "I was having a shower when the doorbell rang.", it: "Stavo facendo la doccia quando ha suonato il campanello." },
      { en: "While we were waiting for the bus, we saw an old friend.", it: "Mentre aspettavamo l'autobus, abbiamo visto un vecchio amico." },
      { en: "He broke his leg while he was skiing in Cortina.", it: "Si è rotto la gamba mentre sciava a Cortina." },
      { en: "She wasn't listening when the teacher explained the rule.", it: "Non stava ascoltando quando l'insegnante ha spiegato la regola." },
      { en: "When I woke up this morning, it was snowing.", it: "Quando mi sono svegliato stamattina, stava nevicando." }
    ],
    tips: [
      "Ricorda l'abbinamento più naturale: <b>While + Past continuous</b> (<i>While I was driving</i>) vs <b>When + Past simple</b> (<i>when my phone rang</i>).",
      "Se due azioni avvengono <b>una dopo l'altra</b> in sequenza (non una dentro l'altra), usa due <b>Past simple</b>: <i>When the alarm rang, I got up</i> (= prima è suonata la sveglia, poi mi sono alzato).",
      "I verbi di stato (<i>know, want, like, believe, belong</i>) non si usano al Past continuous: <b>I wanted to go</b> ✅ (mai <i>I was wanting</i> ❌)."
    ]
  },
  vocabulary: [
    { en: "while", it: "mentre", ex: "Don't use your phone while you're driving." },
    { en: "suddenly", it: "all'improvviso", ex: "Suddenly, we heard a loud noise." },
    { en: "fortunately / unfortunately", it: "fortunatamente / sfortunatamente", ex: "Fortunately, nobody was hurt." },
    { en: "in the end", it: "alla fine", ex: "In the end, we found our way back." },
    { en: "fall (fell) down / off", it: "cadere a terra / giù da", ex: "He fell off his bike." },
    { en: "drop", it: "far cadere (di mano)", ex: "I dropped my cup while I was washing up." },
    { en: "spill", it: "versare / rovesciare (un liquido)", ex: "She spilled coffee on her keyboard." },
    { en: "hurt (hurt)", it: "farsi male / ferire", ex: "Did you hurt your ankle?" },
    { en: "knock on the door", it: "bussare alla porta", ex: "Someone knocked on the door." },
    { en: "the lights went out", it: "è andata via la luce", ex: "We were watching a film when the lights went out." },
    { en: "realise", it: "rendersi conto", ex: "I realised I didn't have my wallet." },
    { en: "laugh", it: "ridere", ex: "Everyone started laughing." }
  ],
  exercises: [
    { type: "choice", q: "I ___ TV when you called me last night.", options: ["watched", "was watching", "were watching"], answer: 1, explain: "Azione lunga in corso con <i>I</i> → <b>was watching</b>." },
    { type: "choice", q: "While they were walking in the forest, they ___ a deer.", options: ["were seeing", "saw", "seed"], answer: 1, explain: "L'evento improvviso che accade durante la passeggiata va al Past simple: <b>saw</b>." },
    { type: "choice", q: "What ___ you doing when the storm started?", options: ["was", "were", "did"], answer: 1, explain: "Con <i>you</i> al Past continuous si usa <b>were</b>." },
    { type: "choice", q: "He fell asleep ___ he was reading on the sofa.", options: ["while", "during", "then"], answer: 0, explain: "Prima di una frase (soggetto + verbo) si usa <b>while</b> (<i>during</i> si usa solo prima di un nome: <i>during the film</i>)." },
    { type: "fill", q: "She ___ her phone while she was running for the bus. (drop)", answer: ["dropped"], explain: "Azione breve che interrompe → Past simple di <i>drop</i>: <b>dropped</b> (raddoppia la p)." },
    { type: "fill", q: "At 7 a.m. yesterday I was still ___. (sleep)", answer: ["sleeping"], explain: "<i>Was + -ing</i> → <b>sleeping</b>." },
    { type: "order", words: ["It", "was", "raining", "when", "we", "left", "the", "restaurant"], answer: "It was raining when we left the restaurant", it: "Stava piovendo quando siamo usciti dal ristorante." },
    { type: "order", words: ["While", "I", "was", "cooking", "the", "lights", "went", "out"], answer: "While I was cooking the lights went out", it: "Mentre cucinavo è andata via la luce." },
    { type: "order", words: ["What", "were", "they", "talking", "about", "when", "you", "arrived"], answer: "What were they talking about when you arrived", it: "Di cosa stavano parlando quando sei arrivato?" },
    { type: "translate", it: "Stavo dormendo quando è suonato il telefono.", answer: ["I was sleeping when the phone rang", "I was sleeping when the telephone rang"], explain: "<b>I was sleeping</b> (in corso) + <b>when the phone rang</b> (evento)." },
    { type: "translate", it: "Mentre camminavo verso casa, ho incontrato Sara.", answer: ["While I was walking home I met Sara", "While I was walking home, I met Sara"], explain: "<b>While I was walking home, I met Sara</b>." }
  ],
  reading: {
    title: "How my parents met",
    text: "Everyone in my family loves the story of how my parents met in Florence in 1998. It was a rainy Tuesday morning in November. My mother, Elena, was studying architecture at university, and that morning she was running down Via Cavour because she was late for an exam.\n\nAt the same time, my father, Stefano, was coming out of a small bakery with a warm bag of pastries. Neither of them was looking where they were going! While Elena was turning the corner, she bumped straight into Stefano. His pastries flew into the air and landed in a puddle, and Elena dropped all her drawings on the wet pavement.\n\nStefano immediately apologised and helped her pick up her papers. After the exam, he was still waiting outside the university with a fresh cappuccino and a dry croissant for her!",
    glossary: [
      { en: "pastry", it: "pasticcino / brioche" },
      { en: "neither of them", it: "nessuno dei due" },
      { en: "bump into", it: "scontrarsi con / imbattersi in" },
      { en: "puddle", it: "pozzanghera" },
      { en: "pavement", it: "marciapiede" },
      { en: "apologise", it: "chiedere scusa" }
    ],
    questions: [
      { q: "Why was Elena running down Via Cavour?", options: ["She was training for a race", "She was late for a university exam", "She was chasing a bus"], answer: 1 },
      { q: "What was Stefano doing when Elena bumped into him?", options: ["Coming out of a bakery with pastries", "Driving a taxi", "Reading a newspaper"], answer: 0 },
      { q: "What happened to the pastries?", options: ["A dog ate them", "They landed in a puddle", "Elena ate them all"], answer: 1 },
      { q: "What was Stefano doing after Elena's exam?", options: ["He was waiting outside with a cappuccino and a croissant", "He was sleeping at home", "He was complaining to the police"], answer: 0 }
    ]
  },
  listening: {
    title: "A funny blackout",
    dialogue: [
      { speaker: "A", name: "Liam", text: "Did you experience the power cut in our street last night around eight?" },
      { speaker: "B", name: "Clara", text: "Oh yes! All the lights went out suddenly. What were you doing when it happened?" },
      { speaker: "A", name: "Liam", text: "I was washing my hair in the shower! Suddenly everything went pitch black and the water turned cold." },
      { speaker: "B", name: "Clara", text: "Oh no! That's terrible. I was baking a chocolate cake for my sister's birthday." },
      { speaker: "A", name: "Liam", text: "Did the electric oven stop working?" },
      { speaker: "B", name: "Clara", text: "Yes, while the cake was rising! Luckily, the power came back after fifteen minutes, so the cake was fine in the end." }
    ],
    questions: [
      { q: "What happened in the street last night around eight?", options: ["There was a power cut", "There was a street party", "It snowed heavily"], answer: 0 },
      { q: "What was Liam doing when the lights went out?", options: ["Watching football", "Washing his hair in the shower", "Walking his dog"], answer: 1 },
      { q: "What was Clara doing?", options: ["Baking a chocolate cake", "Doing her homework", "Ironing a shirt"], answer: 0 }
    ],
    dictation: [
      "What were you doing when it happened?",
      "I was washing my hair in the shower.",
      "All the lights went out suddenly."
    ]
  },
  speaking: {
    phrases: [
      "I was walking to work when it suddenly started to rain.",
      "What were you doing at nine o'clock last night?",
      "While I was making coffee, I dropped my favourite mug.",
      "She met her husband while she was living in Dublin.",
      "Luckily, nobody was driving fast when the tree fell."
    ],
    prompt: "Racconta un piccolo imprevisto o episodio curioso che ti è capitato (es. hai perso qualcosa, è andata via la luce, hai incontrato qualcuno per caso) usando Past continuous e Past simple.",
    model: "Last month a funny thing happened to me. While I was waiting for the train at the station, I was listening to music with my headphones. Suddenly, someone tapped my shoulder: it was my old school friend Marco! He was travelling to the same city as me, so we sat together on the train."
  },
  conversation: {
    scenario: "Racconti a un amico inglese un piccolo incidente o imprevisto successo ieri sera.",
    aiRole: "Hannah, a curious friend asking what happened to you last night",
    goal: "Combina il Past continuous (I was -ing) per lo sfondo e il Past simple per cosa è successo all'improvviso.",
    offline: [
      { bot: "Hi! I tried to call you around 8:30 last night, but your phone was off. What were you doing?", expect: ["was", "were", "ing", "cooking", "watching", "walking", "driving", "sleeping", "having"], hint: "At 8:30 I was cooking dinner in the kitchen." },
      { bot: "And why was your phone off? Did something happen?", expect: ["while", "when", "dropped", "went out", "fell", "rang", "broke", "battery", "happened"], hint: "While I was checking a recipe on my phone, I accidentally dropped it in the sink!" },
      { bot: "Oh no! What did you do immediately after that?", expect: ["took", "turned", "dried", "put", "rice", "tried", "checked"], hint: "I took it out immediately, turned it off and dried it with a towel." },
      { bot: "Was anyone else at home with you while all this was happening?", expect: ["was", "were", "my", "watching", "sleeping", "working", "alone", "nobody"], hint: "My flatmate was watching TV in the living room, and he started laughing when I told him." },
      { bot: "Does your phone work now, in the end?", expect: ["works", "fine", "yes", "fortunately", "luckily", "end", "morning"], hint: "Fortunately, when I turned it on this morning, it worked perfectly!" }
    ]
  }
});
