window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

/* ===================== B2 – Unit 5 ===================== */
CURRICULUM_UNITS.push({
  id: "b2-05",
  level: "B2",
  order: 5,
  title: "Reported speech avanzato",
  subtitle: "Interviste e colloqui di lavoro",
  canDo: "Sai riferire domande, ordini e consigli e usare verbi come suggest, advise, deny e admit per raccontare un colloquio o un'intervista.",

  grammar: {
    title: "Domande, ordini e reporting verbs",
    explanation: [
      "Nel discorso indiretto non basta spostare i tempi indietro (<i>backshift</i>): a livello B2 devi saper riferire anche <b>domande</b>, <b>ordini</b>, <b>richieste</b> e scegliere il <b>reporting verb</b> giusto. Invece di ripetere sempre <i>said</i> e <i>told</i>, un parlante esperto usa verbi che riassumono l'intenzione: <i>suggest</i>, <i>advise</i>, <i>deny</i>, <i>admit</i>, <i>warn</i>, <i>promise</i>, <i>refuse</i>...",
      "<b>Domande indirette.</b> Nelle domande riferite l'ordine delle parole torna quello di una frase affermativa (soggetto + verbo) e <b>sparisce l'ausiliare do/does/did</b>. Con le domande <i>yes/no</i> si usa <b>if</b> o <b>whether</b>; con le <i>wh-questions</i> si ripete la parola interrogativa. Niente punto di domanda alla fine.<br><code>\"Where do you live?\"</code> → <code>She asked me where I lived.</code><br><code>\"Have you got any experience?\"</code> → <code>He asked if/whether I had any experience.</code>",
      "<b>Ordini e richieste.</b> Si usano <b>tell / ask / order + persona + (not) to + infinito</b>. In italiano diciamo <i>mi ha detto di aspettare</i>; in inglese la struttura è identica nella logica ma serve sempre la persona dopo <i>tell</i>: <code>\"Wait here.\"</code> → <code>She told me to wait there.</code> / <code>\"Don't be late.\"</code> → <code>He told us not to be late.</code> Attenzione: la negazione va <b>prima</b> di <i>to</i>: <i>not to be</i>, non <i>to not be</i> (quest'ultima forma esiste nel parlato, ma è meno corretta negli esami).",
      "<b>Reporting verbs: i pattern.</b> Ogni verbo ha la sua costruzione e va imparato insieme ad essa:<br>• verbo + <b>to</b> + infinito: <i>agree, offer, promise, refuse, threaten</i><br>• verbo + persona + <b>to</b> + infinito: <i>advise, ask, encourage, remind, warn, invite, persuade</i><br>• verbo + <b>-ing</b>: <i>admit, deny, suggest, recommend</i><br>• verbo + preposizione + <b>-ing</b>: <i>apologise for, insist on, accuse sb of, blame sb for, congratulate sb on</i><br>• verbo + <b>that</b> + frase: quasi tutti (<i>admit that, explain that, suggest that...</i>).",
      "<b>Suggest</b> è la trappola più famosa per gli italiani: <b>non</b> regge mai persona + to. Si dice <code>She suggested going out</code> oppure <code>She suggested (that) we (should) go out</code>, ma <b>mai</b> <i>She suggested me to go out</i>. Lo stesso vale per <b>explain</b> (<i>explain something to someone</i>, non <i>explain me</i>).",
      "Ricorda infine che il <i>backshift</i> è facoltativo quando quello che si riferisce è ancora vero o il verbo introduttivo è al presente: <code>He says he is busy.</code> / <code>She told me she lives in Rome</code> (se ci vive ancora). Anche i riferimenti di tempo e luogo cambiano: <i>today → that day</i>, <i>tomorrow → the next day / the following day</i>, <i>yesterday → the day before</i>, <i>here → there</i>, <i>ago → before</i>."
    ],
    tables: [
      { caption: "Domande e ordini: diretto → indiretto",
        headers: ["Discorso diretto", "Discorso indiretto"],
        rows: [
          ["\"Why do you want this job?\"", "She asked me why I wanted that job."],
          ["\"Can you start on Monday?\"", "He asked if I could start on Monday."],
          ["\"Did you finish your degree?\"", "They asked whether I had finished my degree."],
          ["\"Send me your CV.\"", "She told me to send her my CV."],
          ["\"Please don't interrupt.\"", "He asked us not to interrupt."]
        ] },
      { caption: "Reporting verbs e loro struttura",
        headers: ["Verbo", "Struttura", "Esempio"],
        rows: [
          ["suggest", "+ -ing / + that", "He suggested meeting again next week."],
          ["advise", "+ persona + to", "She advised me to update my CV."],
          ["warn", "+ persona + (not) to", "They warned us not to be late."],
          ["deny", "+ -ing / + that", "He denied lying on his application."],
          ["admit", "+ -ing / + that", "She admitted making a mistake."],
          ["refuse / offer / promise", "+ to + infinito", "He refused to answer the question."],
          ["apologise", "+ for + -ing", "I apologised for arriving late."],
          ["accuse", "+ persona + of + -ing", "They accused him of copying."]
        ] }
    ],
    examples: [
      { en: "The interviewer asked me what my greatest weakness was.", it: "L'intervistatore mi ha chiesto quale fosse il mio più grande punto debole." },
      { en: "She asked whether I was willing to relocate.", it: "Mi ha chiesto se fossi disposto a trasferirmi." },
      { en: "They told me to wait in the reception area.", it: "Mi hanno detto di aspettare nella sala d'attesa." },
      { en: "My tutor advised me to research the company before the interview.", it: "Il mio tutor mi ha consigliato di informarmi sull'azienda prima del colloquio." },
      { en: "He suggested sending a thank-you email afterwards.", it: "Ha suggerito di mandare un'email di ringraziamento dopo." },
      { en: "The politician denied knowing anything about the scandal.", it: "Il politico ha negato di sapere qualcosa dello scandalo." },
      { en: "She admitted that she had never used the software before.", it: "Ha ammesso di non aver mai usato quel software prima." },
      { en: "The manager warned us not to discuss salaries with colleagues.", it: "Il responsabile ci ha avvertito di non parlare degli stipendi con i colleghi." },
      { en: "He apologised for keeping me waiting.", it: "Si è scusato per avermi fatto aspettare." }
    ],
    tips: [
      "Errore tipico: <b>She suggested me to apply</b> ❌ → <b>She suggested applying</b> / <b>She suggested that I (should) apply</b> ✅",
      "Errore tipico: <b>He asked me where did I work</b> ❌ → <b>He asked me where I worked</b> ✅ (nelle domande indirette niente inversione e niente <i>did</i>)",
      "Errore tipico: <b>He denied to steal the money</b> ❌ → <b>He denied stealing the money</b> ✅ (deny e admit vogliono la forma in -ing, come <i>negare di</i> → <i>deny + -ing</i>)",
      "Errore tipico: <b>She said me to wait</b> ❌ → <b>She told me to wait</b> ✅ (<i>say</i> non regge direttamente la persona; con gli ordini usa <i>tell/ask + persona + to</i>)"
    ]
  },

  vocabulary: [
    { en: "job interview", it: "colloquio di lavoro", ex: "I've got a job interview at a law firm on Thursday." },
    { en: "interviewer", it: "intervistatore / selezionatore", ex: "The interviewer asked me about my last job." },
    { en: "candidate / applicant", it: "candidato", ex: "There were over fifty applicants for the position." },
    { en: "to shortlist", it: "selezionare per la rosa finale", ex: "Only five candidates were shortlisted for the second round." },
    { en: "strengths and weaknesses", it: "punti di forza e di debolezza", ex: "Be ready to talk about your strengths and weaknesses." },
    { en: "background", it: "formazione / percorso (professionale)", ex: "She has a strong background in marketing." },
    { en: "to be willing to", it: "essere disposto a", ex: "Are you willing to travel for work?" },
    { en: "to relocate", it: "trasferirsi (per lavoro)", ex: "The company asked if I could relocate to Dublin." },
    { en: "salary expectations", it: "aspettative di retribuzione (RAL)", ex: "They asked me about my salary expectations." },
    { en: "to follow up", it: "ricontattare / dare seguito", ex: "I followed up with an email two days later." },
    { en: "to turn down", it: "rifiutare (un'offerta)", ex: "He turned down the offer because the pay was too low." },
    { en: "to get back to someone", it: "far sapere / ricontattare qualcuno", ex: "We'll get back to you by the end of the week." },
    { en: "a tough question", it: "una domanda difficile", ex: "The last question was a really tough one." },
    { en: "off the record", it: "in via ufficiosa / non per la pubblicazione", ex: "The minister admitted, off the record, that the plan had failed." },
    { en: "to hire", it: "assumere", ex: "They're hiring three new developers this year." }
  ],

  exercises: [
    { type: "choice", q: "She asked me where ___.", options: ["did I live", "I lived", "do I live"], answer: 1,
      explain: "Nelle domande indirette l'ordine è <b>soggetto + verbo</b>, senza <i>did</i>: <i>where I lived</i>." },
    { type: "choice", q: "The interviewer asked ___ I had a driving licence.", options: ["that", "whether", "what"], answer: 1,
      explain: "Le domande <i>yes/no</i> si riferiscono con <b>if</b> o <b>whether</b>." },
    { type: "fill", q: "\"Don't touch the screen.\" → He told us ___ touch the screen.", answer: ["not to"],
      explain: "Ordine negativo: <b>tell + persona + not to + infinito</b>." },
    { type: "choice", q: "My friend suggested ___ for the job together.", options: ["us to apply", "applying", "to apply"], answer: 1,
      explain: "<b>Suggest</b> regge la forma in <b>-ing</b> (o <i>that</i> + frase), mai persona + to." },
    { type: "fill", q: "\"I didn't take the money!\" → He denied ___ the money. (take)", answer: ["taking", "having taken"],
      explain: "<b>Deny</b> + forma in <b>-ing</b> (anche <i>having taken</i> per sottolineare l'anteriorità)." },
    { type: "order", words: ["She", "advised", "me", "to", "prepare", "some", "questions"], answer: "She advised me to prepare some questions",
      it: "Mi ha consigliato di preparare qualche domanda." },
    { type: "choice", q: "\"I'll call you tomorrow.\" → She promised ___ me the next day.", options: ["calling", "to call", "that call"], answer: 1,
      explain: "<b>Promise</b> + <b>to</b> + infinito." },
    { type: "fill", q: "\"I'm sorry I'm late.\" → He apologised ___ late.", answer: ["for being", "for arriving", "for coming"],
      explain: "<b>Apologise for</b> + forma in -ing." },
    { type: "order", words: ["They", "asked", "me", "why", "I", "had", "left", "my", "last", "job"], answer: "They asked me why I had left my last job",
      it: "Mi hanno chiesto perché avessi lasciato il mio ultimo lavoro." },
    { type: "translate", it: "Mi ha chiesto se fossi disposto a trasferirmi.", answer: ["He asked me if I was willing to relocate", "She asked me if I was willing to relocate", "He asked me whether I was willing to relocate", "She asked me whether I was willing to relocate", "He asked if I was willing to relocate", "She asked if I was willing to relocate", "He asked whether I was willing to relocate", "She asked whether I was willing to relocate", "He asked me if I was willing to move", "She asked me if I was willing to move"],
      explain: "Domanda <i>yes/no</i> riferita: <b>ask (me) if/whether</b> + soggetto + verbo al passato." },
    { type: "translate", it: "Ha ammesso di aver commesso un errore.", answer: ["He admitted making a mistake", "She admitted making a mistake", "He admitted having made a mistake", "She admitted having made a mistake", "He admitted that he had made a mistake", "She admitted that she had made a mistake", "He admitted he had made a mistake", "She admitted she had made a mistake", "He admitted to making a mistake", "She admitted to making a mistake"],
      explain: "<b>Admit</b> + -ing (o <i>having</i> + participio, o <i>that</i> + past perfect). Attenzione: <i>commettere un errore</i> = <b>make a mistake</b>, non <i>do</i>." },
    { type: "translate", it: "Ci hanno avvertito di non firmare niente.", answer: ["They warned us not to sign anything", "They warned us not to sign anything at all"],
      explain: "<b>Warn + persona + not to</b> + infinito. In frase negativa: <i>anything</i>, non <i>nothing</i>." }
  ],

  reading: {
    title: "The interview that went wrong (and then right)",
    text: "Last spring, Giulia, a 27-year-old engineer from Bologna, applied for a position at a renewable energy company in Manchester. After a short phone call, the HR team invited her to an interview at their head office.\n\nThe first ten minutes went smoothly. The interviewer, a friendly woman called Helen, asked Giulia why she had chosen engineering and what she knew about the company. Then came the tough part. Helen asked whether Giulia had ever managed a team. Giulia admitted that she had only supervised two interns, but she explained that she had learnt a lot from the experience. Helen nodded and asked her to describe a situation in which she had made a serious mistake.\n\nGiulia panicked. Instead of answering honestly, she denied ever having made a serious mistake at work. Helen smiled politely and moved on, but Giulia knew she had given the wrong answer. At the end, Helen told her they would get back to her within a week.\n\nOn the train home, Giulia called her former tutor, Marco. He listened carefully and then advised her to send a follow-up email. He suggested explaining what she would have said if she had been less nervous. He warned her not to sound desperate, but encouraged her to be honest.\n\nThat evening, Giulia wrote to Helen. She apologised for giving such a weak answer and described a real error she had made in a project, and what she had changed as a result. Five days later, Helen phoned. She said that the email had impressed the whole team and offered Giulia the job. \"We don't expect perfect people,\" Helen added. \"We hire people who learn.\"",
    glossary: [
      { en: "head office", it: "sede centrale" },
      { en: "smoothly", it: "senza intoppi" },
      { en: "to supervise", it: "supervisionare" },
      { en: "intern", it: "stagista / tirocinante" },
      { en: "to nod", it: "annuire" },
      { en: "former", it: "ex / precedente" },
      { en: "desperate", it: "disperato / troppo insistente" },
      { en: "as a result", it: "di conseguenza" }
    ],
    questions: [
      { q: "What did Giulia admit during the interview?", options: ["That she had never worked abroad", "That she had only supervised two interns", "That she had lied on her CV"], answer: 1 },
      { q: "How did Giulia answer the question about mistakes?", options: ["She denied ever making a serious mistake", "She described a mistake in detail", "She refused to answer"], answer: 0 },
      { q: "What did Marco suggest?", options: ["Calling Helen immediately", "Applying for a different job", "Writing a follow-up email"], answer: 2 },
      { q: "What did Marco warn Giulia about?", options: ["Not to sound desperate", "Not to mention her tutor", "Not to be too honest"], answer: 0 },
      { q: "Why did the company offer Giulia the job?", options: ["Because she had more experience than the others", "Because her email showed she could learn from mistakes", "Because she accepted a lower salary"], answer: 1 }
    ]
  },

  listening: {
    title: "Telling a friend about an interview",
    dialogue: [
      { speaker: "A", name: "Sara", text: "So, how did the interview go? Tell me everything!" },
      { speaker: "B", name: "Luca", text: "Well, it started badly. The receptionist told me to wait, and I sat there for forty minutes." },
      { speaker: "A", name: "Sara", text: "Forty minutes? Did anyone apologise?" },
      { speaker: "B", name: "Luca", text: "Yes, the manager apologised for keeping me waiting. He said there had been an emergency." },
      { speaker: "A", name: "Sara", text: "Okay. And what kind of questions did he ask?" },
      { speaker: "B", name: "Luca", text: "He asked me why I wanted to leave my current job and whether I was willing to work weekends." },
      { speaker: "A", name: "Sara", text: "And are you? You always say weekends are sacred!" },
      { speaker: "B", name: "Luca", text: "I admitted that I wasn't very keen, but I offered to do one Saturday a month." },
      { speaker: "A", name: "Sara", text: "That sounds like a fair compromise. Did he mention the salary?" },
      { speaker: "B", name: "Luca", text: "Not really. He suggested discussing it at the second interview, if there is one." },
      { speaker: "A", name: "Sara", text: "When will they let you know?" },
      { speaker: "B", name: "Luca", text: "He promised to get back to me by Friday. He also warned me that there were twelve other candidates." },
      { speaker: "A", name: "Sara", text: "Don't worry. I'm sure you made a good impression." }
    ],
    questions: [
      { q: "Why did Luca have to wait?", options: ["He arrived too early", "There had been an emergency", "The manager forgot about him"], answer: 1 },
      { q: "What did Luca offer to do?", options: ["Work one Saturday a month", "Work every weekend", "Accept a lower salary"], answer: 0 },
      { q: "What did the manager suggest about the salary?", options: ["Discussing it by email", "Discussing it at the second interview", "Not discussing it at all"], answer: 1 },
      { q: "What did the manager warn Luca about?", options: ["The long working hours", "The number of other candidates", "The low salary"], answer: 1 }
    ],
    dictation: [
      "The manager apologised for keeping me waiting.",
      "He asked me whether I was willing to work weekends.",
      "He promised to get back to me by Friday."
    ]
  },

  speaking: {
    phrases: [
      "She asked me why I wanted to work for their company.",
      "He suggested meeting again the following week.",
      "My tutor advised me not to talk too much about money.",
      "The candidate denied having lied on his application.",
      "They warned us that the second interview would be much harder."
    ],
    prompt: "Racconta un colloquio di lavoro o un'intervista (reale o immaginaria): riferisci almeno due domande che ti hanno fatto e usa almeno tre reporting verbs diversi (ad es. suggest, advise, admit, promise, warn).",
    model: "A couple of years ago I had an interview for a marketing job in Milan. The interviewer asked me why I had left my previous job and whether I could speak any other languages. I admitted that my German was a bit rusty, but I promised to take a course if they hired me. At the end she suggested sending her some examples of my work, and she warned me that the decision might take a few weeks. In the end, they offered me the job!"
  },

  conversation: {
    scenario: "Hai appena fatto un colloquio di lavoro e un collega curioso ti chiede com'è andata.",
    aiRole: "Chris, a curious British colleague who wants to know every detail about your job interview",
    goal: "Riferisci le domande del selezionatore e usa almeno due reporting verbs (suggest, advise, admit, promise...).",
    offline: [
      { bot: "Hey! You had that interview this morning, didn't you? How did it go?", expect: ["went", "good", "well", "badly", "ok", "fine", "great"], hint: "It went quite well, thanks, although I was a bit nervous at the beginning." },
      { bot: "What sort of questions did they ask you?", expect: ["asked", "ask", "why", "whether", "if"], hint: "They asked me why I wanted to change jobs and whether I had any experience with clients." },
      { bot: "That's a tricky one. What did you tell them about your experience?", expect: ["admitted", "admit", "explained", "told", "said"], hint: "I admitted that I didn't have much experience, but I explained that I learn very fast." },
      { bot: "Fair enough. Did they say anything about the salary?", expect: ["suggested", "suggest", "salary", "said", "told", "no", "didn't"], hint: "Not really. The manager suggested discussing it at the second interview." },
      { bot: "And when will you hear from them?", expect: ["promised", "promise", "get back", "week", "friday", "monday", "soon"], hint: "She promised to get back to me by the end of next week." },
      { bot: "Did anyone give you any advice before the interview?", expect: ["advised", "advise", "told", "suggested", "warned"], hint: "Yes, my sister advised me to research the company and warned me not to arrive late." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b2-06",
  level: "B2",
  order: 6,
  title: "Future continuous e Future perfect",
  subtitle: "Il mondo di domani e i traguardi futuri",
  canDo: "Sai descrivere cosa starai facendo in un momento preciso del futuro e cosa avrai già completato entro una certa data.",
  grammar: {
    title: "Future continuous (will be -ing), Future perfect (will have done) e be about to / due to",
    explanation: [
      "Il <b>Future continuous (will be + -ing)</b> proietta un'azione in corso di svolgimento in un momento specifico del futuro ('Domani a quest'ora starò volando verso New York'): <i>This time tomorrow, I'll be sitting on the beach</i>. Si usa anche per chiedere in modo molto cortese e non invadente i programmi di qualcuno: <i>Will you be using the car tonight?</i>",
      "Il <b>Future perfect (will have + participio passato)</b> corrisponde al futuro anteriore italiano ('avrò finito') e indica un'azione che sarà <b>già completata entro un momento futuro</b>, quasi sempre introdotto da <b>by</b> ('entro': <i>by Friday, by 2035, by the time you arrive</i>): <i>By the end of this year, we will have saved enough money for a deposit</i>. Se invece vogliamo enfatizzare per quanto tempo un'azione sarà in corso fino a quel punto futuro, usiamo il <b>Future perfect continuous (will have been + -ing)</b>: <i>In June, I will have been working here for ten years</i>.",
      "Altre due espressioni utilissime per il futuro ravvicinato o ufficiale: <b>be about to + base</b> = 'stare per fare qualcosa da un momento all'altro' (<i>Hurry up, the film is about to start!</i>); <b>be due to + base</b> = 'essere previsto da orario/programma ufficiale' (<i>The train is due to arrive at 18:40</i>)."
    ],
    tables: [
      {
        caption: "Le forme avanzate del futuro",
        headers: ["Forma", "Struttura", "Parole chiave", "Esempio"],
        rows: [
          ["Future continuous", "will be + -ing", "this time tomorrow, at 5 p.m. next Monday", "Don't call at 8 — I'll be having dinner."],
          ["Future perfect", "will have + participio", "by + data/ora, by the time + Present simple", "I'll have finished the report by five."],
          ["Future perf. continuous", "will have been + -ing", "by... + for (durata)", "By May, we'll have been living here for a year."],
          ["Futuro imminente / orario", "be about to / be due to + base", "right now / according to schedule", "The plane is about to take off."]
        ]
      }
    ],
    examples: [
      { en: "This time next week, we'll be skiing in the Alps.", it: "La settimana prossima a quest'ora staremo sciando sulle Alpi." },
      { en: "By 2035, most car manufacturers will have stopped making petrol cars.", it: "Entro il 2035, la maggior parte delle case automobilistiche avrà smesso di produrre auto a benzina." },
      { en: "When you get home tonight, I'll already have gone to bed.", it: "Quando tornerai a casa stasera, sarò già andato a letto." },
      { en: "Can I call you back? We're just about to sit down for lunch.", it: "Posso richiamarti? Stiamo proprio per sederci a tavola." },
      { en: "The Prime Minister is due to give a speech at noon.", it: "È previsto che il Primo Ministro tenga un discorso a mezzogiorno." }
    ],
    tips: [
      "Per dire '<b>Entro</b> venerdì / <b>Entro</b> le cinque' con una scadenza puntuale usa <b>by Friday / by five o'clock</b> ✅ (<i>until</i> significa 'fino a' continuato; <i>within</i> si usa per una durata come <i>within two days</i> = nel giro di due giorni).",
      "Nella subordinata introdotta da <b>by the time</b> ('per quando...'), il verbo va al <b>Present simple</b>, non al futuro: <b>By the time you arrive, the film will have started</b> ✅.",
      "Non dire <i>I am for leaving</i> per 'Sto per uscire' ❌ → usa <b>I'm about to leave</b> ✅."
    ]
  },
  vocabulary: [
    { en: "by (Friday / 2030)", it: "entro (un termine temporale)", ex: "Please reply by Tuesday." },
    { en: "by the time", it: "per il momento in cui / per quando", ex: "By the time he got there, the shop had closed." },
    { en: "this time tomorrow / next week", it: "domani / la settimana prossima a quest'ora", ex: "This time tomorrow I'll be flying to Lisbon." },
    { en: "be about to", it: "stare per (imminente)", ex: "Shh! The concert is about to begin." },
    { en: "be due to", it: "essere previsto (da programma/orario)", ex: "Her baby is due to be born in March." },
    { en: "in the long run", it: "a lungo andare", ex: "Solar panels save money in the long run." },
    { en: "artificial intelligence (AI)", it: "intelligenza artificiale", ex: "AI will have transformed many jobs by 2035." },
    { en: "retire / retirement", it: "andare in pensione / pensionamento", ex: "He will have retired by the time he is sixty-seven." },
    { en: "pay off (a mortgage / debt)", it: "estinguere / finire di pagare (un mutuo)", ex: "By 2032, we'll have paid off our mortgage." },
    { en: "milestone", it: "traguardo / tappa fondamentale", ex: "Graduating will be a major milestone." },
    { en: "decade", it: "decennio", ex: "Over the next decade, cities will change rapidly." },
    { en: "forecast / predict", it: "prevedere", ex: "Economists predict inflation will fall." }
  ],
  exercises: [
    { type: "choice", q: "Don't phone me between 7 and 8 tonight: I ___ my yoga class.", options: ["will do", "will be doing", "will have done"], answer: 1, explain: "Azione in corso in una fascia oraria futura → <b>will be doing</b>." },
    { type: "choice", q: "By the end of this month, I ___ all my exams!", options: ["will finish", "will be finishing", "will have finished"], answer: 2, explain: "Azione completata <b>by</b> (entro) una data futura → <b>will have finished</b>." },
    { type: "choice", q: "Hurry up! The train is ___ leave!", options: ["about to", "for to", "due"], answer: 0, explain: "<i>Stare per</i> (da un istante all'altro) = <b>be about to</b>." },
    { type: "choice", q: "By the time you ___ this letter, I'll be in Brazil.", options: ["will read", "read", "have readed"], answer: 1, explain: "Dopo <b>by the time</b> si usa il <b>Present simple</b>: <b>read</b>." },
    { type: "fill", q: "This time next Saturday, we will ___ lying on a beach in Sardinia! (be)", answer: ["be"], explain: "Future continuous: <b>will be lying</b>." },
    { type: "fill", q: "Do you think humans will ___ landed on Mars by 2050?", answer: ["have"], explain: "Future perfect: <b>will have landed</b>." },
    { type: "order", words: ["I", "will", "have", "finished", "this", "report", "by", "five"], answer: "I will have finished this report by five", it: "Avrò finito questo report entro le cinque." },
    { type: "order", words: ["This", "time", "tomorrow", "we", "will", "be", "flying", "to", "Tokyo"], answer: "This time tomorrow we will be flying to Tokyo", it: "Domani a quest'ora staremo volando verso Tokyo." },
    { type: "order", words: ["The", "meeting", "is", "about", "to", "start", "right", "now"], answer: "The meeting is about to start right now", it: "La riunione sta per iniziare proprio adesso." },
    { type: "translate", it: "Entro venerdì avrò finito il libro.", answer: ["By Friday I will have finished the book", "By Friday, I'll have finished the book", "I will have finished the book by Friday", "I'll have finished the book by Friday"], explain: "<b>By Friday + will have finished</b>." },
    { type: "translate", it: "Domani a quest'ora starò lavorando.", answer: ["This time tomorrow I will be working", "This time tomorrow, I'll be working"], explain: "<b>This time tomorrow, I'll be working</b>." }
  ],
  reading: {
    title: "What will city life look like in 2045?",
    text: "Urban planners and engineers are already designing the cities of 2045, and if their predictions are accurate, our daily routine will look remarkably different twenty years from now.\n\nFirst of all, by 2045 most major European cities will have banned private petrol and diesel cars from their historic centres. Instead of sitting in traffic jams, commuters will be travelling in autonomous electric shuttles or cycling along tree-lined 'green corridors'. As a result, urban noise and air pollution will have dropped dramatically.\n\nBuildings will have changed too. By the middle of the century, architects will have transformed thousands of grey office roofs into vertical farms and solar gardens. When you buy strawberries at your local supermarket in 2045, they probably won't have travelled a thousand kilometres by lorry — they'll have been picked that very morning on the roof of the building opposite your flat!",
    glossary: [
      { en: "urban planner", it: "urbanista" },
      { en: "ban", it: "vietare / mettere al bando" },
      { en: "traffic jam", it: "ingorgo stradale" },
      { en: "autonomous shuttle", it: "navetta a guida autonoma" },
      { en: "tree-lined", it: "alberato" },
      { en: "lorry", it: "camion" }
    ],
    questions: [
      { q: "What will most major European cities have done by 2045?", options: ["Banned bicycles", "Banned private petrol and diesel cars from historic centres", "Closed all parks"], answer: 1 },
      { q: "How will commuters be travelling in 2045?", options: ["In autonomous electric shuttles or along green cycling corridors", "By steam train", "By private helicopter"], answer: 0 },
      { q: "What will architects have transformed office roofs into?", options: ["Car parks", "Vertical farms and solar gardens", "Swimming pools"], answer: 1 },
      { q: "Where will local supermarket strawberries have been picked?", options: ["In another continent", "On the roof of a nearby building that same morning", "In a desert"], answer: 1 }
    ]
  },
  listening: {
    title: "Before a big move",
    dialogue: [
      { speaker: "A", name: "Liam", text: "Can you believe it, Sofia? This time next week we'll be unpacking boxes in our new house in Bristol!" },
      { speaker: "B", name: "Sofia", text: "I know! Though looking at this living room right now, I wonder if we'll have packed everything by Friday evening." },
      { speaker: "A", name: "Liam", text: "Don't panic! By tonight I'll have emptied all the kitchen cupboards, and the removal van is due to arrive at 8 a.m. on Saturday." },
      { speaker: "B", name: "Sofia", text: "Great. And by the time the van arrives, I'll have cleaned the bedrooms and taken the cat to my sister's." },
      { speaker: "A", name: "Liam", text: "Wait — the estate agent is calling me right now. She's about to hand over the keys!" },
      { speaker: "B", name: "Sofia", text: "Amazing! By Sunday night we'll finally be eating pizza on the floor of our new living room!" }
    ],
    questions: [
      { q: "What will Liam and Sofia be doing this time next week?", options: ["Unpacking boxes in their new house in Bristol", "Looking for a flat", "Going on holiday to Spain"], answer: 0 },
      { q: "When is the removal van due to arrive?", options: ["At 8 a.m. on Saturday", "On Monday afternoon", "Next month"], answer: 0 },
      { q: "Why is the estate agent calling Liam right now?", options: ["To cancel the contract", "Because she is about to hand over the keys", "To ask for the cat"], answer: 1 }
    ],
    dictation: [
      "This time next week we'll be unpacking boxes.",
      "Will we have packed everything by Friday?",
      "The removal van is due to arrive at eight."
    ]
  },
  speaking: {
    phrases: [
      "This time tomorrow, I'll be travelling on the high-speed train.",
      "By the end of this course, you will have improved your English a lot.",
      "I can't talk right now — I'm just about to go into a meeting.",
      "By the time you get home, I'll have cooked dinner.",
      "In October, we will have been living in this house for five years."
    ],
    prompt: "Racconta: 1) cosa starai facendo domani a quest'ora (will be -ing); 2) un traguardo che avrai raggiunto entro la fine di quest'anno o entro 5 anni (by ... I will have + participio).",
    model: "This time tomorrow, I'll probably be working at my desk and drinking my morning coffee. By the end of this year, I will have completed all the levels of this English course, and within five years I hope I'll have visited at least three new countries!"
  },
  conversation: {
    scenario: "Parli con un amico inglese dei vostri programmi per i prossimi giorni e di come vi vedete tra qualche anno.",
    aiRole: "Marcus, a forward-looking friend talking about schedules and future milestones",
    goal: "Usa il Future continuous (will be -ing), il Future perfect (by ... will have + participio) e be about to / be due to.",
    offline: [
      { bot: "Let's look ahead a little! What will you be doing this time tomorrow?", expect: ["will be", "i'll be", "ing", "working", "studying", "travelling", "having", "sitting", "sleeping"], hint: "This time tomorrow, I'll be sitting in the office and having my morning coffee." },
      { bot: "And what about this weekend — will you be doing anything special on Sunday afternoon?", expect: ["will be", "i'll be", "ing", "visiting", "watching", "walking", "relaxing", "having", "meeting"], hint: "On Sunday afternoon I'll be having lunch with my family in the countryside." },
      { bot: "Now think about the end of this year: what is one thing you will have achieved or finished by December?", expect: ["by", "will have", "i'll have", "finished", "completed", "saved", "learnt", "learned", "read", "done"], hint: "By December, I will have finished this English course and read at least ten books." },
      { bot: "Impressive! And what about the world in general: what do you think will have changed by 2040?", expect: ["will have", "by", "cars", "ai", "work", "climate", "energy", "changed", "stopped", "replaced"], hint: "By 2040, I think electric cars will have replaced most petrol cars in city centres." },
      { bot: "I think so too! Oh, I don't want to keep you — what are you about to do right now?", expect: ["about to", "going to", "start", "have", "go", "cook", "work", "eat"], hint: "I'm just about to make a cup of tea and continue my day!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b2-07",
  level: "B2",
  order: 7,
  title: "Modali al passato",
  subtitle: "Deduzioni, critiche e cose non necessarie",
  canDo: "Sai fare deduzioni su ciò che è successo nel passato (must/might/can't have done) ed esprimere critiche o rimpianti (should/could/needn't have done).",
  grammar: {
    title: "Past Modals: must / might / can't / should / could / needn't + have + past participle",
    explanation: [
      "Per riferire un verbo modale al <b>passato</b>, l'inglese usa la formula universale <b>Modale + have + participio passato</b> (senza mai cambiare <i>have</i> in <i>had</i> o <i>has</i>!). Per le <b>deduzioni sul passato</b> usiamo: <b>must have done</b> = siamo quasi certi che sia successo ('deve aver fatto': <i>The grass is wet — it must have rained last night</i>); <b>might / may / could have done</b> = forse è successo (<i>He might have forgotten our appointment</i>); <b>can't / couldn't have done</b> = è impossibile che sia successo ('non può aver fatto': <i>She can't have written this — it isn't her handwriting!</i>).",
      "Per esprimere <b>critiche, rimpianti o occasioni mancate</b> nel passato usiamo: <b>should have / shouldn't have done</b> = 'avresti dovuto / non avresti dovuto fare' (<i>You should have told me earlier; I shouldn't have said that</i>); <b>could have done</b> = 'avresti potuto fare (ma non l'hai fatto)' (<i>We could have stayed at a nicer hotel</i>).",
      "Infine, nota la sottile ma celebre differenza tra <b>didn't need to do</b> e <b>needn't have done</b>: con <b>didn't need to (o didn't have to)</b> sapevo che non era necessario e quindi <i>non l'ho fatto</i> (<i>It was Sunday, so I didn't need to wake up early</i>); con <b>needn't have + participio</b> invece <i>l'ho fatto</i>, scoprendo poi che era inutile ('non occorreva che lo facessi': <i>You needn't have brought an umbrella — it was sunny all day!</i>)."
    ],
    tables: [
      {
        caption: "Mappa completa dei modali al passato (Modal + have + participio)",
        headers: ["Forma", "Significato", "Esempio"],
        rows: [
          ["must have + part.", "Deve per forza essere successo (certezza +)", "You must have been terrified!"],
          ["might / may / could have + part.", "Forse è successo (ipotesi)", "I might have left my keys in the car."],
          ["can't / couldn't have + part.", "Non può essere successo (certezza -)", "He can't have seen us; it was too dark."],
          ["should / shouldn't have + part.", "Avrei dovuto / Non avrei dovuto (rimpianto/critica)", "We should have booked a table."],
          ["could have + part.", "Avrebbe potuto (possibilità non sfruttata)", "Why did you walk? You could have taken my bike!"],
          ["needn't have + part.", "L'hai fatto ma non serviva!", "You needn't have cooked so much food!"]
        ]
      }
    ],
    examples: [
      { en: "Nobody answered the door. They must have gone out.", it: "Nessuno ha aperto la porta. Devono essere usciti." },
      { en: "That can't have been easy for you.", it: "Non può essere stato facile per te." },
      { en: "You should have called me — I was worried!", it: "Avresti dovuto chiamarmi — ero preoccupato!" },
      { en: "I shouldn't have drunk that second espresso at 9 p.m.", it: "Non avrei dovuto bere quel secondo caffè alle 21." },
      { en: "Be careful! You could have hurt yourself!", it: "Fai attenzione! Avresti potuto farti male!" },
      { en: "I washed the car yesterday, and an hour later it rained — I needn't have bothered!", it: "Ho lavato l'auto ieri e un'ora dopo è piovuto — potevo risparmiarmi la fatica!" }
    ],
    tips: [
      "Nel parlato veloce <b>have</b> dopo i modali si pronuncia debole /əv/ (spesso contratto in <i>must've, should've, could've</i>). Non scriverlo mai <i>must of / should of</i> ❌: è sempre <b>must have / should have</b> ✅!",
      "Ricorda: per la deduzione negativa al passato ('non può essere andato') si usa <b>can't have gone</b> ✅, mai <i>mustn't have gone</i> ❌.",
      "Se una cosa non serviva e <i>non</i> l'hai fatta usa <b>didn't need to</b>; se invece l'hai fatta inutilmente usa <b>needn't have + participio</b>."
    ]
  },
  vocabulary: [
    { en: "oversleep", it: "non sentire la sveglia / dormire troppo", ex: "He's late — he must have overslept." },
    { en: "misunderstand", it: "fraintendere / capire male", ex: "She must have misunderstood my instructions." },
    { en: "leave behind", it: "dimenticare / lasciare indietro", ex: "I might have left my charger behind at the hotel." },
    { en: "in vain / for nothing", it: "invano / per niente", ex: "We waited for two hours in vain." },
    { en: "bother", it: "disturbarsi / darsi pena", ex: "You needn't have bothered wrapping it!" },
    { en: "warn", it: "avvertire", ex: "You should have warned me about the dog." },
    { en: "double-check", it: "ricontrollare due volte", ex: "I should have double-checked the departure time." },
    { en: "jump to conclusions", it: "saltare alle conclusioni", ex: "We shouldn't have jumped to conclusions." },
    { en: "relief", it: "sollievo", ex: "What a relief! It could have been much worse." },
    { en: "slip your mind", it: "passare di mente", ex: "Sorry! Your birthday must have slipped my mind." },
    { en: "handwriting", it: "calligrafia / grafia", ex: "This can't have been written by a child." },
    { en: "fault", it: "colpa", ex: "It wasn't your fault." }
  ],
  exercises: [
    { type: "choice", q: "My bike isn't outside the station anymore! Someone ___ stolen it.", options: ["must have", "should have", "can't have"], answer: 0, explain: "Deduzione quasi certa sul passato → <b>must have stolen</b>." },
    { type: "choice", q: "Why didn't you ask me for a lift? I ___ driven you to the airport!", options: ["must have", "could have", "can't have"], answer: 1, explain: "Possibilità nel passato che non si è realizzata ('avrei potuto portarti') → <b>could have driven</b>." },
    { type: "choice", q: "Julie ___ seen us at the concert: she wasn't even in town last night!", options: ["mustn't have", "can't have", "shouldn't have"], answer: 1, explain: "Impossibilità logica nel passato ('non può averci visto') → <b>can't have seen</b>." },
    { type: "choice", q: "I bought three loaves of bread, but my husband had already bought some, so I ___ bought any!", options: ["didn't need to", "needn't have", "mustn't have"], answer: 1, explain: "L'ha comprato scoprendo poi che non serviva → <b>needn't have bought</b>." },
    { type: "fill", q: "I feel sick now — I shouldn't have ___ all that fried food. (eat)", answer: ["eaten"], explain: "<i>Shouldn't have</i> + participio passato di <i>eat</i>: <b>eaten</b>." },
    { type: "fill", q: "I'm not sure why he didn't reply; he ___ not have seen your email yet.", answer: ["might", "may"], explain: "Ipotesi incerta negativa al passato: <b>might / may not have seen</b>." },
    { type: "order", words: ["You", "should", "have", "told", "me", "the", "truth", "earlier"], answer: "You should have told me the truth earlier", it: "Avresti dovuto dirmi la verità prima." },
    { type: "order", words: ["They", "must", "have", "missed", "the", "last", "train"], answer: "They must have missed the last train", it: "Devono aver perso l'ultimo treno." },
    { type: "order", words: ["He", "can't", "have", "finished", "the", "exam", "already"], answer: "He can't have finished the exam already", it: "Non può aver già finito l'esame." },
    { type: "translate", it: "Avresti dovuto chiamarmi ieri sera.", answer: ["You should have called me last night", "You should have phoned me last night"], explain: "<b>You should have called me last night</b>." },
    { type: "translate", it: "Deve aver dimenticato il nostro appuntamento.", answer: ["He must have forgotten our appointment", "She must have forgotten our appointment"], explain: "<b>He/She must have forgotten our appointment</b>." }
  ],
  reading: {
    title: "A comedy of errors at the airport",
    text: "Last Saturday, my brother-in-law Stefano had a morning he will never forget. He was flying from Milan Malpensa to Madrid for a wedding that started at four in the afternoon.\n\nEverything went wrong from the start. He set his alarm for 5 a.m., but he must have set it for 5 p.m. by mistake because it didn't go off! When he woke up at seven, he panicked. He should have called a taxi immediately, but instead he decided to drive his own car to the airport to save money.\n\nHalfway there, he hit a huge traffic jam on the motorway. \"An accident must have happened ahead,\" he thought. By the time he parked and ran to the check-in desk, he was sweating and out of breath — only to discover that his flight had been delayed by two hours due to fog in Madrid! He needn't have run through the terminal like a marathon runner after all.",
    glossary: [
      { en: "brother-in-law", it: "cognato" },
      { en: "by mistake", it: "per sbaglio" },
      { en: "go off (alarm)", it: "suonare (della sveglia)" },
      { en: "panic", it: "farsi prendere dal panico" },
      { en: "sweat", it: "sudare" }
    ],
    questions: [
      { q: "Why didn't Stefano's alarm go off at 5 a.m.?", options: ["The battery was dead", "He must have set it for 5 p.m. by mistake", "He didn't have a phone"], answer: 1 },
      { q: "What should he have done when he woke up late?", options: ["Called a taxi immediately", "Gone back to sleep", "Walked to Madrid"], answer: 0 },
      { q: "What did he deduce when he hit the traffic jam?", options: ["That an accident must have happened ahead", "That the motorway was closed forever", "That it was Sunday"], answer: 0 },
      { q: "Why needn't he have run through the terminal?", options: ["Because the wedding was cancelled", "Because his flight had been delayed by two hours", "Because he was at the wrong airport"], answer: 1 }
    ]
  },
  listening: {
    title: "Where did the cake go?",
    dialogue: [
      { speaker: "A", name: "Mum", text: "Wait a second... Who ate the chocolate cake I left on the kitchen counter last night?" },
      { speaker: "B", name: "Dad", text: "Don't look at me! It can't have been me — you know I'm on a strict diet this month." },
      { speaker: "A", name: "Mum", text: "Could Leo have eaten it when he came back from football practice?" },
      { speaker: "B", name: "Dad", text: "Well, he might have taken a small slice, but he can't have eaten a whole cake by himself!" },
      { speaker: "A", name: "Mum", text: "Look on the floor near the garden door... There are chocolate crumbs and paw prints!" },
      { speaker: "B", name: "Dad", text: "Oh no, Barnaby! The dog must have jumped up on the chair and pulled the plate down!" },
      { speaker: "A", name: "Mum", text: "I knew it! We really should have put the cake inside the cupboard before going to bed." }
    ],
    questions: [
      { q: "Why does Dad say it can't have been him?", options: ["He wasn't at home", "He is on a strict diet this month", "He hates chocolate"], answer: 1 },
      { q: "What clues does Mum find on the floor?", options: ["A note from Leo", "Chocolate crumbs and paw prints", "A broken window"], answer: 1 },
      { q: "What does Mum say they should have done before going to bed?", options: ["Put the cake inside the cupboard", "Locked the dog outside", "Eaten the whole cake"], answer: 0 }
    ],
    dictation: [
      "It can't have been me!",
      "He might have taken a small slice.",
      "We should have put the cake inside the cupboard."
    ]
  },
  speaking: {
    phrases: [
      "You should have told me you were coming — I would have met you at the station.",
      "She isn't here yet; she must have missed her connection.",
      "He can't have written this report in ten minutes!",
      "I shouldn't have stayed up so late last night.",
      "You needn't have bought me flowers, but thank you so much!"
    ],
    prompt: "Racconta un piccolo errore o malinteso del passato usando almeno una volta 'should/shouldn't have + participio' e una deduzione al passato ('must/might/can't have + participio').",
    model: "Last week I went to a restaurant with my friends without booking, and we had to wait outside for forty minutes. I definitely should have booked a table in advance! The restaurant was packed — someone famous must have reviewed it on social media recently."
  },
  conversation: {
    scenario: "Commenti con un amico inglese una serata andata un po' storta (un ritardo, un oggetto smarrito, una spesa inutile).",
    aiRole: "Toby, a sympathetic friend helping you reconstruct what went wrong yesterday",
    goal: "Usa i modali al passato: must have, might/could have, can't have, should/shouldn't have, needn't have + participio.",
    offline: [
      { bot: "You look a bit stressed today! What happened yesterday evening — did something go wrong?", expect: ["lost", "missed", "late", "forgot", "should have", "shouldn't have", "must have", "went"], hint: "Yesterday evening I lost my umbrella and arrived late for dinner with my friends." },
      { bot: "Oh dear! Where do you think you left the umbrella? Make a deduction!", expect: ["must have", "might have", "could have", "may have", "left", "forgotten", "dropped", "train", "café", "shop"], hint: "I must have left it on the train, or I might have forgotten it at the coffee shop." },
      { bot: "Could someone have stolen it from your bag?", expect: ["can't have", "couldn't have", "might have", "no", "big", "bag"], hint: "No, nobody can't — I mean, nobody could have taken it from my bag because it was too big to fit inside!" },
      { bot: "And why did you arrive late for dinner? What should you have done differently?", expect: ["should have", "shouldn't have", "could have", "taken", "left", "checked", "booked", "earlier"], hint: "I shouldn't have taken the bus at rush hour; I should have taken the metro instead!" },
      { bot: "Did you do anything yesterday that turned out to be completely unnecessary?", expect: ["needn't have", "didn't need", "bought", "brought", "cooked", "dressed", "hurried", "run"], hint: "Yes! I ran the last kilometre in the rain, and I needn't have hurried because my friends were twenty minutes late too!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b2-08",
  level: "B2",
  order: 8,
  title: "Connettivi e Discourse Markers",
  subtitle: "Argomentare, contrastare ed esprimere opinioni",
  canDo: "Sai strutturare un discorso o un testo complesso collegando idee con although, despite, however, whereas, therefore e moreover.",
  grammar: {
    title: "Linkers of contrast, reason, result and addition",
    explanation: [
      "Per passare da un inglese frammentato a un inglese fluido di livello B2, è fondamentale padroneggiare i <b>connettivi (linking words)</b> e la loro grammatica. Il punto più delicato è esprimere il <b>contrasto ('anche se / nonostante')</b>: <b>although / even though / though</b> sono congiunzioni e devono essere seguite da una <b>frase completa (soggetto + verbo)</b>: <i>Although it was raining, we went out</i>. Al contrario, <b>despite</b> e <b>in spite of</b> sono preposizioni e devono essere seguite da un <b>sostantivo, un pronome o un verbo in -ing</b> (mai direttamente da soggetto + verbo!): <i>Despite the rain / Despite raining, we went out</i>. Se vuoi mettere soggetto + verbo dopo <i>despite / in spite of</i>, usa il trucco <b>despite the fact that + frase</b>!",
      "Altri connettivi di contrasto: <b>however / nevertheless</b> ('tuttavia') aprono una nuova frase seguiti da una virgola (<i>The hotel was expensive. However, the view was stunning</i>); <b>whereas / while</b> ('mentre invece') mettono a confronto due fatti opposti nella stessa frase (<i>She loves city life, whereas her brother prefers the countryside</i>).",
      "Per <b>causa, effetto e aggiunta</b>: <b>because / as / since</b> + frase vs <b>because of / due to / owing to</b> + nome (<i>due to heavy traffic</i>); <b>therefore / as a result / consequently</b> ('pertanto / di conseguenza'); <b>moreover / furthermore / in addition / besides</b> ('inoltre') + <b>as well as</b> + nome/-ing ('oltre a')."
    ],
    tables: [
      {
        caption: "La regola d'oro dei connettivi: seguiti da Frase vs seguiti da Nome/-ing",
        headers: ["Funzione", "+ Soggetto + Verbo (Frase)", "+ Nome / Pronome / -ing", "Avverbio ad inizio frase (+ virgola)"],
        rows: [
          ["Concessione (nonostante)", "although, even though, though", "despite, in spite of (+ the fact that...)", "However, / Nevertheless, / Still,"],
          ["Contrasto diretto (mentre)", "whereas, while", "unlike / in contrast to (+ nome)", "On the other hand, / By contrast,"],
          ["Causa (perché / a causa di)", "because, since, as", "because of, due to, owing to, thanks to", "—"],
          ["Risultato / Aggiunta", "so ... that", "as well as, in addition to", "Therefore, / As a result, / Moreover, / Furthermore,"]
        ]
      }
    ],
    examples: [
      { en: "Although she had very little experience, she got the job.", it: "Anche se aveva pochissima esperienza, ha ottenuto il lavoro." },
      { en: "Despite having very little experience, she got the job.", it: "Pur avendo (nonostante avesse) pochissima esperienza, ha ottenuto il lavoro." },
      { en: "In spite of the heavy snow, the airport remained open.", it: "Nonostante la forte nevicata, l'aeroporto è rimasto aperto." },
      { en: "The match was cancelled due to the bad weather.", it: "La partita è stata annullata a causa del maltempo." },
      { en: "Working from home saves commuting time; moreover, it reduces stress.", it: "Lavorare da casa fa risparmiare tempo di viaggio; inoltre riduce lo stress." },
      { en: "Northern Italy is quite industrial, whereas the South relies more on tourism and agriculture.", it: "Il Nord Italia è piuttosto industriale, mentre invece il Sud punta più su turismo e agricoltura." }
    ],
    tips: [
      "Errore classico: <b>despite of</b> ❌ → <b>Despite</b> si usa <b>sempre senza of</b>! (<i>despite the rain</i> ✅ oppure <i>in spite of the rain</i> ✅).",
      "Non mettere mai soggetto + verbo subito dopo <i>despite</i>: <i>Despite I was tired</i> ❌ → <b>Although I was tired</b> ✅ / <b>Despite being tired</b> ✅ / <b>Despite the fact that I was tired</b> ✅.",
      "Quando usi <i>though</i> nel parlato informale, puoi anche metterlo a fine frase col significato di 'però': <i>It's expensive. It's really good quality, though!</i>"
    ]
  },
  vocabulary: [
    { en: "although / even though", it: "sebbene / anche se (+ frase)", ex: "Even though I was tired, I couldn't sleep." },
    { en: "despite / in spite of", it: "nonostante / malgrado (+ nome/-ing)", ex: "They enjoyed the trip despite the rain." },
    { en: "however / nevertheless", it: "tuttavia / ciononostante", ex: "The plan is risky. However, it might work." },
    { en: "whereas", it: "mentre invece (contrasto)", ex: "I prefer tea, whereas my wife loves coffee." },
    { en: "on the one hand ... on the other hand", it: "da un lato ... dall'altro", ex: "On the one hand it's cheap; on the other hand it's far." },
    { en: "due to / owing to", it: "a causa di (+ nome)", ex: "The train was delayed due to a strike." },
    { en: "therefore / consequently", it: "pertanto / di conseguenza", ex: "Demand has risen; therefore, prices are higher." },
    { en: "moreover / furthermore", it: "inoltre / per di più", ex: "The flat is bright; moreover, it has a terrace." },
    { en: "as well as", it: "oltre a (+ nome/-ing)", ex: "As well as speaking French, he knows German." },
    { en: "pros and cons", it: "pro e contro", ex: "Let's weigh up the pros and cons." },
    { en: "drawback / downside", it: "svantaggio / lato negativo", ex: "The main drawback is the cost." },
    { en: "overall / all in all", it: "nel complesso / tutto sommato", ex: "Overall, the conference was a success." }
  ],
  exercises: [
    { type: "choice", q: "___ the traffic was terrible, we arrived at the theatre on time.", options: ["Despite", "In spite of", "Although"], answer: 2, explain: "Seguito da una frase (<i>the traffic was terrible</i>) → <b>Although</b>." },
    { type: "choice", q: "She went to work ___ feeling quite unwell.", options: ["although", "despite", "despite of"], answer: 1, explain: "Seguito da <i>-ing</i> (<i>feeling</i>) e senza <i>of</i> → <b>despite</b>." },
    { type: "choice", q: "The concert was cancelled ___ the singer's illness.", options: ["because", "due to", "since"], answer: 1, explain: "Seguito da un sostantivo (<i>the singer's illness</i>) → <b>due to</b>." },
    { type: "choice", q: "My brother loves noisy beach resorts, ___ I prefer quiet mountain villages.", options: ["whereas", "despite", "moreover"], answer: 0, explain: "Contrasto simmetrico tra due preferenze ('mentre invece') → <b>whereas</b>." },
    { type: "fill", q: "In ___ of the high price, the phones sold out in an hour.", answer: ["spite"], explain: "Locuzione fissa: <b>in spite of</b>." },
    { type: "fill", q: "The restaurant has great food; ___, the service is remarkably friendly. (inoltre)", answer: ["moreover", "furthermore", "besides"], explain: "Connettivo di aggiunta formale: <b>moreover / furthermore</b>." },
    { type: "order", words: ["Despite", "the", "cold", "weather", "we", "went", "for", "a", "swim"], answer: "Despite the cold weather we went for a swim", it: "Nonostante il tempo freddo siamo andati a fare una nuotata." },
    { type: "order", words: ["Although", "it", "was", "late", "nobody", "wanted", "to", "leave"], answer: "Although it was late nobody wanted to leave", it: "Anche se era tardi, nessuno voleva andarsene." },
    { type: "order", words: ["The", "flight", "was", "delayed", "due", "to", "heavy", "fog"], answer: "The flight was delayed due to heavy fog", it: "Il volo è stato ritardato a causa della fitta nebbia." },
    { type: "translate", it: "Nonostante la pioggia, abbiamo fatto una passeggiata.", answer: ["Despite the rain we went for a walk", "Despite the rain, we went for a walk", "In spite of the rain, we went for a walk", "In spite of the rain we went for a walk"], explain: "<b>Despite / In spite of the rain</b> + frase." },
    { type: "translate", it: "Anche se era stanco, ha finito il lavoro.", answer: ["Although he was tired he finished the work", "Although he was tired, he finished the work", "Even though he was tired, he finished the work", "Although he was tired, he finished his work"], explain: "<b>Although / Even though he was tired...</b>" }
  ],
  reading: {
    title: "The four-day working week: a balanced view",
    text: "Over the past few years, several companies in Europe have tested a four-day working week without reducing employees' salaries. Although the idea initially sounded unrealistic to many traditional managers, the results of the trials have sparked a serious debate.\n\nOn the one hand, supporters point out that shorter working hours lead to a much better work-life balance. In spite of working fewer hours, employees in most trials maintained — or even increased — their productivity because they were more rested and focused. Moreover, companies reported a sharp drop in sick leave and staff turnover.\n\nOn the other hand, critics argue that a four-day week cannot be applied to every sector. Whereas office workers can often compress their tasks into four days, hospitals, schools and factories need continuous staffing; therefore, reducing hours there would require hiring more personnel and increasing costs. All in all, despite these practical challenges, flexible working models are clearly here to stay.",
    glossary: [
      { en: "trial", it: "sperimentazione / prova" },
      { en: "spark a debate", it: "accendere un dibattito" },
      { en: "work-life balance", it: "equilibrio tra lavoro e vita privata" },
      { en: "sick leave", it: "assenze per malattia" },
      { en: "staff turnover", it: "ricambio del personale" },
      { en: "compress", it: "comprimere / concentrare" }
    ],
    questions: [
      { q: "What happened to productivity in most trials despite employees working fewer hours?", options: ["It collapsed completely", "It was maintained or even increased", "Nobody measured it"], answer: 1 },
      { q: "What additional benefit did companies report?", options: ["Lower rent", "A sharp drop in sick leave and staff turnover", "Free electricity"], answer: 1 },
      { q: "Why is a four-day week harder for hospitals and schools than for offices?", options: ["Because they need continuous staffing, so it would require hiring more people", "Because doctors don't like weekends", "Because schools are only open on Mondays"], answer: 0 },
      { q: "What is the writer's overall conclusion?", options: ["Flexible working models will disappear tomorrow", "Despite practical challenges, flexible models are here to stay", "Everyone should work seven days a week"], answer: 1 }
    ]
  },
  listening: {
    title: "Debating city centre vs suburbs",
    dialogue: [
      { speaker: "A", name: "Clara", text: "So, Davide, have you and Sara decided whether to buy the flat in the city centre or the house in the suburbs?" },
      { speaker: "B", name: "Davide", text: "We're still weighing up the pros and cons! On the one hand, the flat in the centre is walking distance from our offices; therefore, we wouldn't need a second car." },
      { speaker: "A", name: "Clara", text: "That's a huge advantage. What's the downside?" },
      { speaker: "B", name: "Davide", text: "Although the location is unbeatable, the flat is on the first floor and has no garden. By contrast, the house in the suburbs has a big garden and three bedrooms." },
      { speaker: "A", name: "Clara", text: "What about the commute from the suburbs?" },
      { speaker: "B", name: "Davide", text: "Despite being fifteen kilometres away, there's a fast train every twenty minutes. All in all, we're leaning towards the house!" }
    ],
    questions: [
      { q: "What is the main advantage of the flat in the city centre?", options: ["It has a huge garden", "It is walking distance from their offices, so they wouldn't need a second car", "It is free"], answer: 1 },
      { q: "How does the house in the suburbs contrast with the city flat?", options: ["It has a big garden and three bedrooms", "It has no windows", "It is on the tenth floor"], answer: 0 },
      { q: "Why isn't the distance of the suburban house a big problem?", options: ["Despite being 15 km away, there's a fast train every 20 minutes", "Davide has a helicopter", "They don't work"], answer: 0 }
    ],
    dictation: [
      "We're still weighing up the pros and cons.",
      "Although the location is unbeatable, it has no garden.",
      "Despite being fifteen kilometres away, there's a fast train."
    ]
  },
  speaking: {
    phrases: [
      "Although working from home is convenient, it can sometimes feel isolating.",
      "Despite the high cost of living, Milan offers great career opportunities.",
      "On the one hand, cars give you freedom; on the other hand, they cause pollution.",
      "Online shopping is fast, whereas local shops offer personal advice.",
      "The train was cancelled due to a strike; therefore, we took a bus."
    ],
    prompt: "Esprimi la tua opinione su un tema a scelta (es. lavorare da casa vs in ufficio, oppure vivere in città vs in campagna) usando almeno tre connettivi: although/despite, whereas/on the other hand, e therefore/moreover.",
    model: "In my view, working from home has both pros and cons. On the one hand, you save a lot of time and money because you don't have to commute; moreover, it's easier to concentrate on complex tasks. On the other hand, despite having video calls, you miss spontaneous chats with colleagues. Therefore, I think a hybrid model is the best solution."
  },
  conversation: {
    scenario: "Discuti con una collega inglese dei pro e contro dello smart working, della vita in città e della tecnologia.",
    aiRole: "Eleanor, an articulate colleague who enjoys structured debates on modern life",
    goal: "Argomenta le tue opinioni usando although / even though, despite / in spite of, whereas, however, therefore e moreover.",
    offline: [
      { bot: "I'd love to hear your take on remote working vs office working. What are the main pros and cons in your opinion?", expect: ["although", "despite", "on the one hand", "on the other hand", "whereas", "however", "moreover", "commute", "home", "office"], hint: "On the one hand, working from home saves commuting time; on the other hand, working in an office is better for teamwork." },
      { bot: "Well put! Now try using 'despite' or 'in spite of': why do many people still love living in big cities despite the drawbacks?", expect: ["despite", "in spite of", "cost", "traffic", "noise", "expensive", "being", "having", "opportunities", "culture"], hint: "Despite the high cost of living and the traffic, big cities offer great cultural events and job opportunities." },
      { bot: "And how would you contrast online shopping with shopping in traditional local stores using 'whereas' or 'while'?", expect: ["whereas", "while", "online", "local", "shops", "convenient", "cheaper", "try", "advice"], hint: "Online shopping is faster and often cheaper, whereas local shops allow you to try things on and talk to real people." },
      { bot: "What about smartphones and social media? Give me an argument with 'moreover', 'furthermore' or 'therefore'.", expect: ["moreover", "furthermore", "therefore", "as a result", "consequently", "besides", "connect", "distract", "time"], hint: "Smartphones allow us to work from anywhere; moreover, they help us stay in touch with friends abroad." },
      { bot: "All in all, if you had to sum up your ideal work-life balance, what would you choose?", expect: ["overall", "all in all", "although", "despite", "balance", "hybrid", "prefer", "therefore"], hint: "All in all, although I enjoy technology, I think we should disconnect in the evening to protect our free time." }
    ]
  }
});
