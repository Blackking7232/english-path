window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

// ===================== B1-01 =====================
CURRICULUM_UNITS.push({
  id: "b1-01",
  level: "B1",
  order: 1,
  title: "Present perfect o past simple?",
  subtitle: "Lavoro e curriculum",
  canDo: "Sai parlare delle tue esperienze di lavoro, distinguendo ciò che hai fatto in un momento preciso da ciò che ha ancora un legame con il presente.",

  grammar: {
    title: "Present perfect vs past simple (for/since, just/already/yet)",
    explanation: [
      "In italiano usiamo quasi sempre il <b>passato prossimo</b> (<i>ho lavorato, sono andato</i>) per parlare del passato. In inglese, invece, ci sono <b>due tempi</b> diversi e la scelta non dipende da quanto tempo fa è successa l'azione, ma dal <b>legame con il presente</b>.",
      "Il <b>past simple</b> (<code>worked, went, did</code>) si usa per azioni <b>concluse in un momento passato preciso</b>, spesso indicato da espressioni come <i>yesterday, last year, in 2019, two months ago, when I was a student</i>. Il periodo è finito: <i>I worked in London in 2018</i> (non ci lavoro più).",
      "Il <b>present perfect</b> (<code>have/has + participio passato</code>) si usa quando il tempo <b>non è specificato</b> o il periodo <b>non è ancora finito</b>: esperienze nella vita (<i>I've worked in three countries</i>), azioni recenti con effetti sul presente (<i>I've lost my CV, I can't find it</i>), periodi aperti (<i>this week, today, this year</i>). Con <b>ever</b> e <b>never</b> si chiedono e si raccontano le esperienze: <i>Have you ever had a job interview in English?</i>",
      "Per una situazione che <b>è iniziata nel passato e continua ancora</b>, l'inglese usa il present perfect con <b>for</b> (durata: <i>for five years, for a long time</i>) o <b>since</b> (punto di inizio: <i>since 2020, since January, since I left school</i>). Attenzione: in italiano qui usiamo il <b>presente</b>: <i>Lavoro qui da tre anni</i> = <i>I've worked here for three years</i>, NON <i>I work here since three years</i>.",
      "Tre avverbi tipici del present perfect: <b>just</b> (= appena, prima del participio: <i>I've just sent my application</i>), <b>already</b> (= già, di solito prima del participio: <i>She has already signed the contract</i>) e <b>yet</b> (= ancora/già, solo in frasi <b>negative</b> e <b>interrogative</b>, a fine frase: <i>I haven't heard from them yet. Have you finished yet?</i>).",
      "Una conversazione tipica inizia spesso con il present perfect (esperienza generica) e poi passa al past simple per i dettagli: <i>Have you ever worked abroad? – Yes, I have. I worked in Dublin for a year. It was great!</i>"
    ],
    tables: [
      { caption: "Formazione del present perfect", headers: ["Forma", "Struttura", "Esempio"],
        rows: [
          ["Affermativa", "soggetto + have/has + participio", "I've worked / She's worked"],
          ["Negativa", "soggetto + haven't/hasn't + participio", "I haven't worked / He hasn't worked"],
          ["Interrogativa", "Have/Has + soggetto + participio?", "Have you worked? / Has she worked?"],
          ["Risposta breve", "Yes, I have. / No, she hasn't.", "Have you applied? – Yes, I have."]
        ] },
      { caption: "Quale tempo scegliere?", headers: ["Past simple", "Present perfect"],
        rows: [
          ["Tempo finito e preciso: yesterday, last week, in 2015, ago", "Tempo non specificato: ever, never, before"],
          ["Periodo concluso: I worked there for two years (ora non più)", "Periodo aperto: I've worked here for two years (ci lavoro ancora)"],
          ["When...? → When did you start?", "How long...? → How long have you worked here?"],
          ["Dettagli di un evento: Where did you study?", "Notizie e risultati recenti: I've just got the job!"]
        ] },
      { caption: "For e since", headers: ["For + durata", "Since + punto di inizio"],
        rows: [
          ["for six months", "since March"],
          ["for ten years", "since 2016"],
          ["for a long time", "since I was 20"],
          ["for ages", "since last summer"]
        ] }
    ],
    examples: [
      { en: "I've worked as a graphic designer for six years.", it: "Lavoro come grafico da sei anni." },
      { en: "I worked for a bank from 2015 to 2019.", it: "Ho lavorato per una banca dal 2015 al 2019." },
      { en: "Have you ever been to a job interview in English?", it: "Hai mai fatto un colloquio di lavoro in inglese?" },
      { en: "She has just updated her CV.", it: "Ha appena aggiornato il suo curriculum." },
      { en: "We've already interviewed ten candidates.", it: "Abbiamo già fatto il colloquio a dieci candidati." },
      { en: "They haven't called me back yet.", it: "Non mi hanno ancora richiamato." },
      { en: "He's been unemployed since January.", it: "È disoccupato da gennaio." },
      { en: "I got my first job two years ago.", it: "Ho trovato il mio primo lavoro due anni fa." },
      { en: "How long have you known your manager?", it: "Da quanto tempo conosci il tuo responsabile?" }
    ],
    tips: [
      "Errore tipico: <b>I work here since 2019</b> ❌ → <b>I've worked here since 2019</b> ✅. Il presente italiano con <i>da</i> diventa present perfect in inglese.",
      "Errore tipico: <b>I have finished university in 2020</b> ❌ → <b>I finished university in 2020</b> ✅. Con una data o un tempo preciso si usa sempre il past simple.",
      "<b>For</b> o <b>since</b>? Entrambi si traducono <i>da</i>. Chiediti: è una <b>durata</b> (for three years) o un <b>momento d'inizio</b> (since 2021)? Mai <b>since three years</b> ❌.",
      "<b>Yet</b> va a fine frase e solo in negative/domande: <b>I haven't signed the contract yet</b> ✅. Nelle affermative usa <b>already</b>: <b>I've already signed it</b> ✅."
    ]
  },

  vocabulary: [
    { en: "CV / résumé", it: "curriculum vitae", ex: "Please send your CV to our HR department." },
    { en: "to apply for a job", it: "candidarsi per un lavoro", ex: "I've applied for three jobs this week." },
    { en: "job interview", it: "colloquio di lavoro", ex: "I had a job interview yesterday morning." },
    { en: "experience", it: "esperienza", ex: "Have you got any experience in sales?" },
    { en: "skills", it: "competenze, abilità", ex: "Good communication skills are essential for this role." },
    { en: "to be in charge of", it: "essere responsabile di", ex: "She's been in charge of the marketing team since May." },
    { en: "to hire", it: "assumere", ex: "The company hired two new engineers last month." },
    { en: "to fire / to sack", it: "licenziare", ex: "He was fired because he was always late." },
    { en: "to quit", it: "licenziarsi, lasciare (un lavoro)", ex: "I quit my job in 2021 to start my own business." },
    { en: "salary", it: "stipendio", ex: "The salary is good, but the hours are long." },
    { en: "full-time / part-time", it: "a tempo pieno / part-time", ex: "I've worked part-time since I started university." },
    { en: "colleague", it: "collega", ex: "My colleagues have helped me a lot." },
    { en: "qualification", it: "titolo di studio, qualifica", ex: "What qualifications do you need for this job?" },
    { en: "to get promoted", it: "ottenere una promozione", ex: "She's just got promoted to team leader." },
    { en: "internship", it: "tirocinio, stage", ex: "I did a six-month internship in a law firm." },
    { en: "deadline", it: "scadenza", ex: "The deadline for applications is Friday." }
  ],

  exercises: [
    { type: "choice", q: "I ___ my degree in 2018.", options: ["have finished", "finished", "have been finishing"], answer: 1,
      explain: "C'è un tempo preciso e concluso (<b>in 2018</b>), quindi si usa il <b>past simple</b>." },
    { type: "choice", q: "She has worked for this company ___ 2020.", options: ["for", "since", "from"], answer: 1,
      explain: "<b>2020</b> è un punto di inizio, quindi <b>since</b>. <i>For</i> si usa con una durata (for three years)." },
    { type: "fill", q: "We have known each other ___ ten years.", answer: ["for"],
      explain: "<b>Ten years</b> è una durata: si usa <b>for</b>." },
    { type: "choice", q: "Have you sent your application ___?", options: ["already", "just", "yet"], answer: 2,
      explain: "Nelle domande, a fine frase, si usa <b>yet</b> (= già/ancora)." },
    { type: "fill", q: "I've ___ finished the report – here it is! (appena)", answer: ["just"],
      explain: "<b>Just</b> = appena; va tra <i>have</i> e il participio." },
    { type: "fill", q: "When ___ you start your current job? (do)", answer: ["did"],
      explain: "Le domande con <b>When</b> chiedono un momento preciso: si usa il <b>past simple</b> (did + base)." },
    { type: "choice", q: "Marco ___ in three different countries so far.", options: ["worked", "has worked", "works"], answer: 1,
      explain: "<b>So far</b> (finora) indica un periodo non concluso: <b>present perfect</b>." },
    { type: "order", words: ["never", "I", "have", "a", "had", "job", "interview", "English", "in"], answer: "I have never had a job interview in English",
      it: "Non ho mai fatto un colloquio di lavoro in inglese." },
    { type: "order", words: ["long", "How", "you", "have", "here", "worked"], answer: "How long have you worked here",
      it: "Da quanto tempo lavori qui?" },
    { type: "translate", it: "Lavoro in questa azienda da cinque anni.", answer: ["I have worked in this company for five years", "I've worked in this company for five years", "I have worked for this company for five years", "I've worked for this company for five years", "I have worked at this company for five years", "I've worked at this company for five years", "I have been working in this company for five years", "I've been working in this company for five years", "I have been working for this company for five years", "I've been working for this company for five years", "I have been working at this company for five years", "I've been working at this company for five years"],
      explain: "Il presente italiano con <i>da</i> + durata diventa <b>present perfect + for</b>." },
    { type: "translate", it: "Non mi hanno ancora risposto.", answer: ["They haven't answered me yet", "They have not answered me yet", "They haven't replied to me yet", "They have not replied to me yet", "They haven't replied yet", "They have not replied yet", "They haven't answered yet", "They have not answered yet", "They haven't got back to me yet", "They have not got back to me yet"],
      explain: "<i>Non... ancora</i> = <b>haven't + participio + yet</b>, con <i>yet</i> a fine frase." },
    { type: "translate", it: "Ho lasciato il mio ultimo lavoro due mesi fa.", answer: ["I left my last job two months ago", "I quit my last job two months ago", "I left my previous job two months ago", "I quit my previous job two months ago"],
      explain: "<b>Ago</b> indica un momento preciso nel passato: <b>past simple</b>, anche se in italiano usiamo il passato prossimo." }
  ],

  reading: {
    title: "From waitress to web developer",
    text: "My name is Giulia and I'm 31. I've had a lot of different jobs in my life, and I've learnt something from each of them.\n\nWhen I left school, I didn't know what I wanted to do. I worked as a waitress in a café in Bologna for three years. The salary was low, but I improved my communication skills and I met a lot of interesting people. In 2017 I moved to London and got a job in a hotel reception. It was hard at first because my English wasn't very good, but after a few months I felt much more confident.\n\nThen, in 2019, I did an online coding course in my free time and I fell in love with programming. I quit my job at the hotel and did a six-month internship at a small tech start-up. They hired me at the end of it, and I've worked there as a web developer since then.\n\nI've already been promoted once, and I've just started managing a small team of two junior developers. I haven't decided yet if I want to stay in London forever, but I've never regretted my choices. My advice? Don't be afraid to change direction. Every job you've done is part of your story.",
    glossary: [
      { en: "to improve", it: "migliorare" },
      { en: "confident", it: "sicuro di sé" },
      { en: "coding course", it: "corso di programmazione" },
      { en: "to fall in love with", it: "innamorarsi di" },
      { en: "start-up", it: "piccola azienda nascente" },
      { en: "to regret", it: "pentirsi di, rimpiangere" },
      { en: "to change direction", it: "cambiare strada" }
    ],
    questions: [
      { q: "What was Giulia's first job?", options: ["Hotel receptionist", "Waitress", "Web developer"], answer: 1 },
      { q: "When did she move to London?", options: ["In 2017", "In 2019", "Three years ago"], answer: 0 },
      { q: "How did she learn programming?", options: ["At university", "At the hotel", "With an online course"], answer: 2 },
      { q: "What has she just started doing?", options: ["Managing a small team", "Looking for a new job", "Studying English"], answer: 0 },
      { q: "Which sentence is true?", options: ["She regrets leaving Italy.", "She hasn't decided if she will stay in London.", "She left the start-up in 2020."], answer: 1 }
    ]
  },

  listening: {
    title: "A job interview",
    dialogue: [
      { speaker: "A", name: "Interviewer", text: "Good morning, Mr Ferri. Thanks for coming in. Please, have a seat." },
      { speaker: "B", name: "Luca", text: "Thank you. It's a pleasure to be here." },
      { speaker: "A", name: "Interviewer", text: "So, tell me about your experience. How long have you worked in marketing?" },
      { speaker: "B", name: "Luca", text: "I've worked in marketing for about seven years now." },
      { speaker: "A", name: "Interviewer", text: "And where did you start?" },
      { speaker: "B", name: "Luca", text: "I started at a small agency in Turin in 2017. I stayed there for three years." },
      { speaker: "A", name: "Interviewer", text: "I see. And what are you doing at the moment?" },
      { speaker: "B", name: "Luca", text: "I've been at an international fashion company since 2020. I'm in charge of social media campaigns." },
      { speaker: "A", name: "Interviewer", text: "Interesting. Have you ever managed a team?" },
      { speaker: "B", name: "Luca", text: "Yes, I have. Last year I managed a team of four people for a big product launch." },
      { speaker: "A", name: "Interviewer", text: "Great. Have you got any questions for us?" },
      { speaker: "B", name: "Luca", text: "Yes. When will you make a decision?" },
      { speaker: "A", name: "Interviewer", text: "We haven't finished the interviews yet, but we'll call you by Friday." }
    ],
    questions: [
      { q: "How long has Luca worked in marketing?", options: ["Three years", "About seven years", "Since last year"], answer: 1 },
      { q: "Where did he start his career?", options: ["At an agency in Turin", "At a fashion company", "In London"], answer: 0 },
      { q: "What did he do last year?", options: ["He changed job", "He managed a team for a product launch", "He moved to Turin"], answer: 1 },
      { q: "When will the company call him?", options: ["Today", "Next month", "By Friday"], answer: 2 }
    ],
    dictation: [
      "I've worked in marketing for about seven years now.",
      "I started at a small agency in Turin in 2017.",
      "We haven't finished the interviews yet."
    ]
  },

  speaking: {
    phrases: [
      "I've worked as an accountant for five years.",
      "I graduated from university in 2019.",
      "Have you ever worked abroad?",
      "I've just sent my CV to three companies.",
      "I haven't heard from them yet, but I'm hopeful."
    ],
    prompt: "Presenta il tuo percorso professionale come in un colloquio: che lavoro fai e da quanto tempo, quali lavori hai fatto in passato (con date precise) e qual è un risultato di cui sei orgoglioso.",
    model: "I'm a sales assistant and I've worked in a sports shop in Florence since 2021. Before that, I worked in a supermarket for two years while I was studying. I've learnt a lot about customer service, and last year I won the 'employee of the month' prize twice. I've never worked abroad, but I'd love to try."
  },

  conversation: {
    scenario: "Stai facendo un colloquio di lavoro in inglese per un posto in un'azienda internazionale.",
    aiRole: "Ms Clarke, a friendly but professional HR manager interviewing a candidate for a job",
    goal: "Descrivi la tua esperienza usando correttamente present perfect (for/since) e past simple (date precise).",
    offline: [
      { bot: "Good morning and welcome! Could you tell me what you do at the moment?", expect: ["i'm", "i am", "i work", "work", "job"], hint: "I'm an office administrator at a logistics company." },
      { bot: "And how long have you done that job?", expect: ["for", "since", "years", "months"], hint: "I've done this job for four years, since 2021." },
      { bot: "What did you do before that?", expect: ["worked", "was", "studied", "did", "before"], hint: "Before that, I worked as a receptionist in a hotel for two years." },
      { bot: "Have you ever worked in an international team?", expect: ["yes", "no", "have", "haven't", "never"], hint: "Yes, I have. I worked with colleagues from Spain and Germany last year." },
      { bot: "What skills have you developed in your career so far?", expect: ["skills", "learnt", "learned", "developed", "improved", "i've"], hint: "I've improved my organisation and communication skills a lot." },
      { bot: "Thank you. Have you got any questions for me?", expect: ["when", "what", "how", "yes", "no", "?"], hint: "Yes, when will you make a decision?" }
    ]
  }
});

// ===================== B1-02 =====================
CURRICULUM_UNITS.push({
  id: "b1-02",
  level: "B1",
  order: 2,
  title: "Present perfect continuous",
  subtitle: "Attività in corso e cambiamenti",
  canDo: "Sai dire da quanto tempo stai facendo qualcosa, spiegare segni visibili di attività recenti e distinguere il processo dal risultato.",

  grammar: {
    title: "Present perfect continuous vs present perfect simple",
    explanation: [
      "Il <b>present perfect continuous</b> si forma con <code>have/has + been + verbo-ing</code>: <i>I've been studying, she's been running</i>. Si usa per azioni <b>iniziate nel passato e ancora in corso</b> (o appena terminate), mettendo l'accento sulla <b>durata</b> e sul <b>processo</b>.",
      "In italiano, per un'azione che dura ancora, usiamo il <b>presente + da</b>: <i>Studio inglese da due anni</i>. In inglese diventa <b>I've been studying English for two years</b>. Come per il present perfect simple, si usano <b>for</b> (durata) e <b>since</b> (punto di inizio), e la domanda tipica è <b>How long have you been...?</b>",
      "Si usa anche per spiegare <b>segni visibili</b> di un'attività appena finita: <i>Your hands are dirty! – I've been gardening.</i> / <i>Why are you out of breath? – I've been running.</i> Qui conta l'attività, non il risultato.",
      "Il <b>present perfect simple</b>, invece, mette l'accento sul <b>risultato</b> o sulla <b>quantità</b> completata: <i>I've written three emails</i> (risultato: tre email). Confronta: <i>I've been writing emails all morning</i> (attività, durata). Quando c'è un numero o un <i>how many / how much</i>, si usa il simple: <i>How many pages have you read?</i>",
      "Attenzione ai <b>verbi di stato</b> (<i>know, like, love, want, believe, understand, own, be</i>): normalmente non si usano nella forma -ing. Quindi: <i>I've known her for ten years</i> ✅, non <i>I've been knowing her</i> ❌. Con verbi come <b>live, work, study</b> entrambe le forme sono possibili, con poca differenza di significato; la forma continua sottolinea che la situazione è temporanea o recente.",
      "Il present perfect continuous è perfetto per parlare di <b>cambiamenti</b> in corso nella propria vita: <i>I've been trying to eat more healthily lately. Prices have been going up recently.</i> Espressioni tipiche: <i>lately, recently, all day, all morning, for ages</i>."
    ],
    tables: [
      { caption: "Formazione del present perfect continuous", headers: ["Forma", "Struttura", "Esempio"],
        rows: [
          ["Affermativa", "soggetto + have/has + been + -ing", "I've been waiting / He's been working"],
          ["Negativa", "soggetto + haven't/hasn't + been + -ing", "We haven't been sleeping well"],
          ["Interrogativa", "Have/Has + soggetto + been + -ing?", "Have you been crying?"],
          ["Domanda con How long", "How long + have/has + soggetto + been + -ing?", "How long has she been learning Spanish?"]
        ] },
      { caption: "Simple o continuous?", headers: ["Present perfect continuous (processo)", "Present perfect simple (risultato)"],
        rows: [
          ["I've been painting the kitchen. (non so se è finita)", "I've painted the kitchen. (è finita)"],
          ["She's been reading all afternoon.", "She's read 100 pages."],
          ["How long have you been cooking?", "How many cakes have you made?"],
          ["Verbi d'azione: work, run, wait, play...", "Verbi di stato: know, have (possedere), like, be..."]
        ] }
    ],
    examples: [
      { en: "I've been learning English for three years.", it: "Studio inglese da tre anni." },
      { en: "It's been raining since this morning.", it: "Piove da stamattina." },
      { en: "You look tired. Have you been working late?", it: "Sembri stanco. Hai lavorato fino a tardi?" },
      { en: "She's been training for the marathon since January.", it: "Si allena per la maratona da gennaio." },
      { en: "I've been reading this book for weeks, but I haven't finished it.", it: "Sto leggendo questo libro da settimane, ma non l'ho finito." },
      { en: "We've been looking for a new flat lately.", it: "Ultimamente stiamo cercando un nuovo appartamento." },
      { en: "How long have you been waiting?", it: "Da quanto tempo aspetti?" },
      { en: "I've known Paolo since primary school.", it: "Conosco Paolo dalle elementari." },
      { en: "He's been sleeping badly recently.", it: "Ultimamente dorme male." }
    ],
    tips: [
      "Errore tipico: <b>I study English since two years</b> ❌ → <b>I've been studying English for two years</b> ✅. Presente + <i>da</i> in italiano = present perfect (continuous) in inglese.",
      "Errore tipico: <b>I've been knowing him for years</b> ❌ → <b>I've known him for years</b> ✅. I verbi di stato non vogliono la forma -ing.",
      "Con un numero o una quantità usa il simple: <b>I've been drinking three coffees today</b> ❌ → <b>I've drunk three coffees today</b> ✅.",
      "Nel parlato <b>have been</b> si contrae: <i>I've been, she's been</i>. Attenzione: <b>she's been</b> = <i>she has been</i>, non <i>she is been</i>."
    ]
  },

  vocabulary: [
    { en: "lately", it: "ultimamente", ex: "I've been feeling a bit stressed lately." },
    { en: "recently", it: "recentemente", ex: "Have you been doing any sport recently?" },
    { en: "to take up (a hobby)", it: "iniziare (un hobby)", ex: "I've taken up yoga and I've been practising every day." },
    { en: "to give up", it: "smettere, rinunciare a", ex: "He gave up smoking last year." },
    { en: "to get used to", it: "abituarsi a", ex: "I've been getting used to my new routine." },
    { en: "to move house", it: "traslocare", ex: "We've been very busy because we're moving house." },
    { en: "to save money", it: "risparmiare", ex: "I've been saving money for a new car." },
    { en: "to renovate", it: "ristrutturare", ex: "They've been renovating their flat for months." },
    { en: "to put on weight", it: "ingrassare", ex: "I've put on weight since I stopped going to the gym." },
    { en: "to lose weight", it: "dimagrire", ex: "She's been trying to lose weight for a while." },
    { en: "out of breath", it: "senza fiato", ex: "Why are you out of breath? Have you been running?" },
    { en: "exhausted", it: "esausto, sfinito", ex: "I'm exhausted. I've been working all day." },
    { en: "to keep (doing)", it: "continuare (a fare)", ex: "The phone has kept ringing all morning." },
    { en: "habit", it: "abitudine", ex: "Going to bed late is a bad habit." },
    { en: "for ages", it: "da un sacco di tempo", ex: "I've been waiting for ages!" }
  ],

  exercises: [
    { type: "choice", q: "I ___ for the bus for twenty minutes.", options: ["wait", "have been waiting", "am waiting"], answer: 1,
      explain: "Azione iniziata nel passato e ancora in corso, con durata (<b>for twenty minutes</b>): <b>present perfect continuous</b>." },
    { type: "choice", q: "I ___ Maria since we were children.", options: ["have known", "have been knowing", "know"], answer: 0,
      explain: "<b>Know</b> è un verbo di stato: non si usa nella forma -ing. Si usa il <b>present perfect simple</b>." },
    { type: "fill", q: "It has ___ raining all day. (be)", answer: ["been"],
      explain: "Present perfect continuous: <b>has + been + -ing</b>." },
    { type: "choice", q: "She ___ four chapters of her thesis so far.", options: ["has been writing", "has written", "writes"], answer: 1,
      explain: "C'è una quantità (<b>four chapters</b>): si usa il <b>simple</b>, che indica il risultato." },
    { type: "fill", q: "Your eyes are red. Have you been ___? (cry)", answer: ["crying"],
      explain: "Segno visibile di un'attività recente: <b>have been + -ing</b>." },
    { type: "choice", q: "How ___ have you been living in Milan?", options: ["much", "many", "long"], answer: 2,
      explain: "Per chiedere la durata si usa <b>How long</b>." },
    { type: "fill", q: "We've been renovating the house ___ March.", answer: ["since"],
      explain: "<b>March</b> è un punto di inizio: <b>since</b>." },
    { type: "order", words: ["been", "I've", "English", "for", "learning", "years", "two"], answer: "I've been learning English for two years",
      it: "Studio inglese da due anni." },
    { type: "order", words: ["long", "How", "you", "have", "been", "here", "waiting"], answer: "How long have you been waiting here",
      it: "Da quanto tempo aspetti qui?" },
    { type: "translate", it: "Piove da tre ore.", answer: ["It has been raining for three hours", "It's been raining for three hours"],
      explain: "Presente italiano + <i>da</i> + durata → <b>present perfect continuous + for</b>." },
    { type: "translate", it: "Ultimamente sto cercando di risparmiare.", answer: ["I have been trying to save money lately", "I've been trying to save money lately", "Lately I have been trying to save money", "Lately I've been trying to save money", "I have been trying to save lately", "I've been trying to save lately", "Lately I've been trying to save", "Lately I have been trying to save", "I've been trying to save money recently", "I have been trying to save money recently"],
      explain: "Cambiamento recente e in corso con <i>lately</i>: <b>present perfect continuous</b>." },
    { type: "translate", it: "Sono esausto: ho pulito casa tutta la mattina.", answer: ["I'm exhausted: I've been cleaning the house all morning", "I am exhausted: I have been cleaning the house all morning", "I'm exhausted. I've been cleaning the house all morning", "I am exhausted. I have been cleaning the house all morning", "I'm exhausted, I've been cleaning the house all morning", "I am exhausted, I have been cleaning the house all morning", "I'm exhausted because I've been cleaning the house all morning", "I am exhausted because I have been cleaning the house all morning"],
      explain: "L'attività (durata: <i>all morning</i>) spiega lo stato presente: <b>present perfect continuous</b>." }
  ],

  reading: {
    title: "A year of small changes",
    text: "Last January, Elena decided to change some of her habits. She didn't want to make big promises that she couldn't keep, so she chose a few small goals. Twelve months later, she wrote this post on her blog.\n\n\"It's been an amazing year. I've been getting up an hour earlier since February, and I've been using that time to go for a run in the park. At first it was really hard, but now I love it. I've run three half marathons so far, and I've been training for my first full marathon since September.\n\nI've also been trying to cook more. I've learnt about thirty new recipes, and I've stopped buying ready meals. My friends say I've become a great cook, but I think I still have a lot to learn!\n\nAnother change: I've been reading in English every evening instead of watching TV. I've finished six novels, and my vocabulary has improved a lot. I've also been saving money, because I'm planning a trip to Canada next summer.\n\nOf course, not everything has been easy. I haven't been sleeping very well lately, because I've been working a lot. But overall, I feel healthier and happier than ever.\"",
    glossary: [
      { en: "habit", it: "abitudine" },
      { en: "to keep a promise", it: "mantenere una promessa" },
      { en: "goal", it: "obiettivo" },
      { en: "half marathon", it: "mezza maratona" },
      { en: "ready meal", it: "piatto pronto" },
      { en: "instead of", it: "invece di" },
      { en: "overall", it: "nel complesso" }
    ],
    questions: [
      { q: "What has Elena been doing since February?", options: ["Getting up earlier", "Working at night", "Studying cooking at school"], answer: 0 },
      { q: "How many half marathons has she run?", options: ["One", "Three", "Six"], answer: 1 },
      { q: "What has she been doing every evening?", options: ["Watching TV", "Reading in English", "Cooking ready meals"], answer: 1 },
      { q: "Why has she been saving money?", options: ["To buy a car", "To move house", "To travel to Canada"], answer: 2 },
      { q: "What problem has she had lately?", options: ["She hasn't been sleeping well.", "She has put on weight.", "She has stopped running."], answer: 0 }
    ]
  },

  listening: {
    title: "Long time no see!",
    dialogue: [
      { speaker: "A", name: "Sara", text: "Davide! I haven't seen you for ages! How are you?" },
      { speaker: "B", name: "Davide", text: "Sara! I'm fine, thanks. A bit tired, actually. I've been working really hard lately." },
      { speaker: "A", name: "Sara", text: "Oh really? Are you still at the bank?" },
      { speaker: "B", name: "Davide", text: "No, I left last year. I've been working for a software company since October." },
      { speaker: "A", name: "Sara", text: "That's great! And you look different. Have you been going to the gym?" },
      { speaker: "B", name: "Davide", text: "Yes! I've been swimming three times a week. I've lost five kilos." },
      { speaker: "A", name: "Sara", text: "Well done! What about your flat? Have you finished the renovation?" },
      { speaker: "B", name: "Davide", text: "Not yet. We've been renovating it for six months and it's still a mess!" },
      { speaker: "A", name: "Sara", text: "Oh no! Where are you living, then?" },
      { speaker: "B", name: "Davide", text: "We've been staying with my parents. It's fine, but I can't wait to move." },
      { speaker: "A", name: "Sara", text: "I understand. Anyway, it's been really nice to see you!" },
      { speaker: "B", name: "Davide", text: "You too! Let's have dinner soon." }
    ],
    questions: [
      { q: "Where has Davide been working since October?", options: ["At a bank", "At a software company", "At a gym"], answer: 1 },
      { q: "What has Davide been doing to keep fit?", options: ["Running", "Cycling", "Swimming"], answer: 2 },
      { q: "How long have they been renovating the flat?", options: ["Six months", "Since October", "Five weeks"], answer: 0 },
      { q: "Where has Davide been staying?", options: ["In his new flat", "With his parents", "With Sara"], answer: 1 }
    ],
    dictation: [
      "I've been working really hard lately.",
      "We've been renovating it for six months.",
      "I haven't seen you for ages!"
    ]
  },

  speaking: {
    phrases: [
      "I've been learning English since I was at school.",
      "She's been working from home for two years.",
      "How long have you been living here?",
      "I'm out of breath because I've been running.",
      "We've been trying to eat more healthily lately."
    ],
    prompt: "Racconta tre cambiamenti nella tua vita dell'ultimo anno: cosa stai facendo da un po' di tempo (con for/since) e quali risultati hai ottenuto finora.",
    model: "I've been going to the gym since last spring, and I've lost about four kilos. I've also been studying English online for six months, so my listening has improved a lot. And recently I've been trying to spend less time on my phone. It's hard, but I've already read two books this month!"
  },

  conversation: {
    scenario: "Incontri per caso un vecchio amico inglese che non vedi da molto tempo.",
    aiRole: "Chris, an old British friend you haven't seen for two years, curious about your life",
    goal: "Racconta cosa hai fatto ultimamente usando il present perfect continuous e il simple per i risultati.",
    offline: [
      { bot: "Hey! I haven't seen you for ages! What have you been doing?", expect: ["been", "i've", "i have", "working", "studying"], hint: "I've been working a lot and I've been studying English too." },
      { bot: "Really? How long have you been studying English?", expect: ["for", "since", "years", "months"], hint: "I've been studying it for about a year." },
      { bot: "Your English is great! Have you been doing anything else new?", expect: ["been", "started", "taken up", "yes", "i've"], hint: "Yes, I've been doing yoga since January." },
      { bot: "Nice! And what about work? Are you still in the same job?", expect: ["yes", "no", "since", "for", "still", "changed"], hint: "No, I changed job last year. I've been working for a new company since March." },
      { bot: "How's it going? Have you met lots of new people?", expect: ["yes", "no", "met", "colleagues", "people"], hint: "Yes, I've met some really nice colleagues." },
      { bot: "You look tired, though. Have you been sleeping well?", expect: ["no", "yes", "been", "sleeping", "tired"], hint: "Not really. I haven't been sleeping well lately because I've been very busy." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b1-03",
  level: "B1",
  order: 3,
  title: "Zero e First Conditional",
  subtitle: "Ambiente, abitudini e conseguenze future",
  canDo: "Sai esprimere leggi generali di causa-effetto e parlare di condizioni reali nel futuro con if, unless, when e as soon as.",
  grammar: {
    title: "Zero Conditional, First Conditional e congiunzioni temporali",
    explanation: [
      "Un periodo ipotetico è composto da due parti: la proposizione subordinata con la condizione (<b>if-clause</b>) e la principale con la conseguenza (<b>main clause</b>). Nello <b>Zero Conditional</b> parliamo di verità scientifiche o fatti sempre veri: usiamo il <b>Present simple in entrambe le frasi</b> (<i>If you heat ice, it melts</i>).",
      "Nel <b>First Conditional</b> parliamo di una possibilità reale e concreta nel futuro. Qui gli italiani cadono spesso in trappola perché in italiano usiamo due futuri ('Se pioverà, resterò a casa'), mentre in inglese <b>dopo if non va mai will</b>! La regola è: <b>If + Present simple</b>, seguito da <b>will / won't + verbo base</b> nella principale (<i>If it rains tomorrow, I'll stay at home</i>).",
      "La stessa identica regola ('niente will nella subordinata!') vale dopo le congiunzioni di tempo futuro e condizione: <b>when</b> (quando), <b>as soon as</b> (non appena), <b>until</b> (finché non), <b>before / after</b> e <b>unless</b> ('a meno che non', che equivale a <i>if ... not</i> e vuole il verbo affermativo: <i>We'll go for a walk unless it rains</i>)."
    ],
    tables: [
      {
        caption: "Zero vs First Conditional e connettivi",
        headers: ["Tipo", "Struttura", "Quando si usa", "Esempio"],
        rows: [
          ["Zero Conditional", "If + Present simple, Present simple", "Leggi sempre vere, abitudini", "If I drink coffee at night, I can't sleep."],
          ["First Conditional", "If + Present simple, will + base", "Possibilità reale nel futuro", "If we leave now, we'll catch the train."],
          ["Unless (= if not)", "Unless + Present simple (afferm.), will + base", "'A meno che non'", "You won't pass unless you study."],
          ["When / As soon as", "When / As soon as + Present simple, will + base", "Momento futuro certo", "I'll call you as soon as I arrive."]
        ]
      }
    ],
    examples: [
      { en: "If plants don't get water, they die.", it: "Se le piante non ricevono acqua, muoiono. (Zero)" },
      { en: "If we reduce plastic waste, we will protect the oceans.", it: "Se ridurremo i rifiuti di plastica, proteggeremo gli oceani. (First)" },
      { en: "What will you do if you miss the last bus?", it: "Cosa farai se perderai l'ultimo autobus?" },
      { en: "I won't buy that coat unless it goes on sale.", it: "Non comprerò quel cappotto a meno che non vada in saldo." },
      { en: "She'll send us a message as soon as her plane lands.", it: "Ci manderà un messaggio non appena il suo aereo atterrerà." },
      { en: "Wait here until I come back.", it: "Aspetta qui finché non torno." }
    ],
    tips: [
      "Regola d'oro: <b>dopo if, when, as soon as, unless, until</b> riferiti al futuro si usa il <b>Present simple</b>, mai <i>will</i>! <b>When I will arrive</b> ❌ → <b>When I arrive</b> ✅.",
      "<b>Unless</b> contiene già la negazione ('if not'), quindi il verbo che lo segue deve essere affermativo: <b>unless you hurry</b> ✅ (non <i>unless you don't hurry</i> ❌).",
      "Se la frase inizia con <i>If...</i> o <i>When...</i> metti una virgola prima della principale; se la principale viene prima, la virgola non serve."
    ]
  },
  vocabulary: [
    { en: "unless", it: "a meno che non", ex: "I won't go unless you come with me." },
    { en: "as soon as", it: "non appena", ex: "Call me as soon as you finish." },
    { en: "environment", it: "ambiente", ex: "We must protect the environment." },
    { en: "climate change", it: "cambiamento climatico", ex: "Climate change affects everyone." },
    { en: "global warming", it: "riscaldamento globale", ex: "Global warming is melting the glaciers." },
    { en: "pollution / pollute", it: "inquinamento / inquinare", ex: "Air pollution is a serious problem in big cities." },
    { en: "recycle / waste", it: "riciclare / rifiuti (o sprecare)", ex: "Do you recycle paper and glass?" },
    { en: "renewable energy", it: "energia rinnovabile", ex: "Solar and wind power are renewable energy sources." },
    { en: "solar panel", it: "pannello solare", ex: "They installed solar panels on the roof." },
    { en: "melt", it: "sciogliersi", ex: "Snow melts in spring." },
    { en: "run out of", it: "esaurire / finire le scorte di", ex: "What will happen if we run out of water?" },
    { en: "save energy", it: "risparmiare energia", ex: "Turn off the lights to save energy." }
  ],
  exercises: [
    { type: "choice", q: "If it ___ tomorrow, we'll cancel the barbecue.", options: ["will rain", "rains", "rained"], answer: 1, explain: "Nel First Conditional, dopo <b>if</b> si usa il <b>Present simple</b>: <b>rains</b>." },
    { type: "choice", q: "I'll text you as soon as I ___ to the station.", options: ["will get", "get", "got"], answer: 1, explain: "Dopo <b>as soon as</b> riferito al futuro si usa il Present simple: <b>get</b>." },
    { type: "choice", q: "We'll be late for the concert ___ we leave right now.", options: ["if", "unless", "when"], answer: 1, explain: "'Saremo in ritardo <i>a meno che non</i> partiamo subito' → <b>unless</b>." },
    { type: "choice", q: "If you mix blue and yellow, you ___ green.", options: ["get", "will getting", "got"], answer: 0, explain: "Fatto sempre vero (Zero Conditional) → Present simple <b>get</b>." },
    { type: "fill", q: "If she studies hard, she ___ pass the exam easily. (will)", answer: ["will", "'ll"], explain: "Nella frase principale del First Conditional va <b>will</b>." },
    { type: "fill", q: "Wait in the car until the rain ___. (stop)", answer: ["stops"], explain: "Dopo <i>until</i> si usa il Present simple (3ª pers. <b>stops</b>)." },
    { type: "order", words: ["If", "you", "don't", "hurry", "you'll", "miss", "the", "train"], answer: "If you don't hurry you'll miss the train", it: "Se non ti sbrighi perderai il treno." },
    { type: "order", words: ["I'll", "call", "you", "as", "soon", "as", "I", "arrive"], answer: "I'll call you as soon as I arrive", it: "Ti chiamerò non appena arriverò." },
    { type: "order", words: ["They", "won't", "come", "unless", "we", "invite", "them"], answer: "They won't come unless we invite them", it: "Non verranno a meno che non li invitiamo." },
    { type: "translate", it: "Se farà bel tempo domani, andremo al mare.", answer: ["If the weather is nice tomorrow we will go to the beach", "If the weather is good tomorrow, we'll go to the sea", "If it is sunny tomorrow, we'll go to the beach", "If the weather is nice tomorrow, we'll go to the beach"], explain: "<b>If the weather is nice tomorrow, we'll go...</b> (Present simple dopo if!)." },
    { type: "translate", it: "Ti aiuterò quando finirò il mio lavoro.", answer: ["I will help you when I finish my work", "I'll help you when I finish my work"], explain: "<b>when I finish</b> (senza will!)." }
  ],
  reading: {
    title: "Small habits, big impact",
    text: "Many people think that protecting the environment is only a job for governments and big companies. Of course, if countries don't invest in renewable energy, we won't stop global warming. However, our daily choices at home also make a huge difference.\n\nThink about energy and water: if you turn off the tap while you brush your teeth, you save up to six litres of water a minute! And if a family replaces old light bulbs with LEDs and unplugs electronic devices at night, their electricity bill will drop by at least ten percent.\n\nTransport is another key area. Unless people use public transport or bicycles for short trips, air pollution in our cities will get worse every year. As soon as you start walking or cycling to work, you'll notice that you save money and feel healthier too.",
    glossary: [
      { en: "government", it: "governo" },
      { en: "tap", it: "rubinetto" },
      { en: "light bulb", it: "lampadina" },
      { en: "unplug", it: "staccare la spina" },
      { en: "electricity bill", it: "bolletta della luce" },
      { en: "drop", it: "scendere / calare" }
    ],
    questions: [
      { q: "What happens if you turn off the tap while brushing your teeth?", options: ["You save up to six litres of water a minute", "You waste more water", "Nothing changes"], answer: 0 },
      { q: "What will happen if a family uses LEDs and unplugs devices at night?", options: ["Their electricity bill will drop", "Their TV will break", "Their bill will double"], answer: 0 },
      { q: "What will happen unless people use public transport or bikes for short trips?", options: ["Air pollution will disappear", "Air pollution in cities will get worse", "Cars will become free"], answer: 1 },
      { q: "What are the two benefits of walking or cycling to work mentioned at the end?", options: ["Saving money and feeling healthier", "Getting to work faster than a plane", "Working fewer hours"], answer: 0 }
    ]
  },
  listening: {
    title: "Planning a hike in the mountains",
    dialogue: [
      { speaker: "A", name: "Marta", text: "Have you checked the weather forecast for our hike in the Dolomites tomorrow?" },
      { speaker: "B", name: "Paul", text: "Yes! It says it'll be sunny in the morning, but there might be a storm in the afternoon." },
      { speaker: "A", name: "Marta", text: "Okay, then if we start walking at seven in the morning, we'll reach the mountain hut before noon." },
      { speaker: "B", name: "Paul", text: "Good idea. And what will we do if it starts raining heavily while we're up there?" },
      { speaker: "A", name: "Marta", text: "If the weather turns bad, we'll stay inside the hut until the storm passes." },
      { speaker: "B", name: "Paul", text: "Deal! I'll pack our rain jackets right now, and I'll call you as soon as I wake up tomorrow." }
    ],
    questions: [
      { q: "What is the weather forecast for tomorrow?", options: ["Snow all day", "Sunny in the morning, possible storm in the afternoon", "Hot and dry until midnight"], answer: 1 },
      { q: "Why does Marta want to start walking at 7 a.m.?", options: ["To reach the mountain hut before noon", "Because she can't sleep", "To catch a train"], answer: 0 },
      { q: "What will they do if the weather turns bad?", options: ["Run down the mountain in the rain", "Stay inside the hut until the storm passes", "Call a helicopter"], answer: 1 }
    ],
    dictation: [
      "If we start at seven, we'll reach the hut before noon.",
      "What will we do if it starts raining?",
      "I'll call you as soon as I wake up."
    ]
  },
  speaking: {
    phrases: [
      "If the weather is nice this weekend, we'll go to the lake.",
      "I'll send you the document as soon as I get back to the office.",
      "We won't reduce pollution unless we use fewer cars.",
      "If I drink espresso after dinner, I can't fall asleep.",
      "What will you do if your train is cancelled?"
    ],
    prompt: "Spiega cosa farai questo weekend se ci sarà il sole e cosa farai invece se pioverà; aggiungi una frase con as soon as o unless.",
    model: "If it's sunny this weekend, I'll go for a long bike ride along the river and have lunch outside. On the other hand, if it rains, I'll stay at home and watch a film. Tonight I'll relax on the sofa as soon as I finish studying!"
  },
  conversation: {
    scenario: "Stai organizzando una gita fuori porta per domani con un'amica inglese, ma il meteo è incerto.",
    aiRole: "Rachel, a friend planning a day trip with you for tomorrow",
    goal: "Usa il First Conditional (if + present, will) e almeno una volta unless o as soon as.",
    offline: [
      { bot: "Hey! Are we still going to the coast tomorrow? What will we do if the weather is good?", expect: ["if", "will", "we'll", "beach", "swim", "walk", "lunch", "sea", "sun"], hint: "If it's sunny, we'll walk along the beach and have lunch by the sea." },
      { bot: "Lovely! But the forecast says it might rain in the afternoon. What's our plan B if it rains?", expect: ["if", "rains", "will", "we'll", "museum", "café", "indoor", "cinema", "home"], hint: "If it rains, we'll visit the maritime museum or sit in a cosy café." },
      { bot: "Good thinking. The train at 8:30 is always crowded. How can we make sure we get seats?", expect: ["if", "unless", "early", "arrive", "book", "reserve", "will", "we'll", "won't"], hint: "We won't get seats unless we arrive at the station twenty minutes early." },
      { bot: "Right! When will you let me know when you're leaving home tomorrow morning?", expect: ["as soon as", "when", "leave", "wake", "call", "text", "message", "i'll", "will"], hint: "I'll send you a message as soon as I leave home." },
      { bot: "Perfect! And what happens if one of us oversleeps?", expect: ["if", "call", "wake", "wait", "next", "train", "will", "we'll"], hint: "If you oversleep, I'll call your phone ten times until you wake up!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b1-04",
  level: "B1",
  order: 4,
  title: "Second Conditional",
  subtitle: "Sogni, ipotesi e consigli (If I were you)",
  canDo: "Sai parlare di situazioni immaginarie o poco probabili nel presente/futuro e dare consigli con 'If I were you'.",
  grammar: {
    title: "Second Conditional (If + Past simple, would + verbo base)",
    explanation: [
      "Usiamo il <b>Second Conditional</b> per parlare di situazioni <b>immaginarie, ipotetiche o improbabili</b> nel presente o nel futuro ('Se avessi più tempo, viaggerei di più' — ma in realtà oggi non ho tempo).",
      "La struttura è: <b>If + Past simple</b> (che qui funziona esattamente come il congiuntivo imperfetto italiano!), seguito da <b>would / wouldn't (contratto 'd) + verbo base</b> nella frase principale: <i>If I had a garden, I would get a dog</i>. Anche <b>could</b> ('potrei') e <b>might</b> ('forse farei') possono sostituire <i>would</i> nella principale.",
      "Con il verbo <i>to be</i>, nella frase con <i>if</i> si usa tradizionalmente <b>were</b> per tutte le persone, anche con <i>I, he, she, it</i> (nel parlato informale si sente anche <i>was</i>): l'espressione fissa <b>If I were you, I'd...</b> ('Se fossi in te, io...') è il modo più naturale per dare consigli."
    ],
    tables: [
      {
        caption: "Confronto First vs Second Conditional",
        headers: ["Tipo", "Struttura", "Significato", "Esempio"],
        rows: [
          ["First Conditional", "If + Present simple, will + base", "Possibile e concreto", "If I have time tonight, I'll call you. (è probabile)"],
          ["Second Conditional", "If + Past simple, would + base", "Immaginario / improbabile", "If I had more free time, I'd learn Chinese. (ma non ce l'ho)"],
          ["Consiglio", "If I were you, I would ('d)...", "'Se fossi in te...'", "If I were you, I'd apologize to her."]
        ]
      }
    ],
    examples: [
      { en: "If I won the lottery, I would travel around the world.", it: "Se vincessi alla lotteria, viaggerei intorno al mondo." },
      { en: "Where would you live if you could choose any country?", it: "Dove vivresti se potessi scegliere qualunque paese?" },
      { en: "If she knew his number, she would call him.", it: "Se sapesse il suo numero, lo chiamerebbe." },
      { en: "If I were you, I wouldn't buy that second-hand car.", it: "Se fossi in te, non comprerei quell'auto usata." },
      { en: "We would go to the beach if the weather weren't so cold.", it: "Andremmo in spiaggia se il tempo non fosse così freddo." },
      { en: "What would happen if the internet stopped working?", it: "Cosa succederebbe se internet smettesse di funzionare?" }
    ],
    tips: [
      "Non mettere mai <b>would</b> nella parte con <b>if</b>: <b>If I would have money</b> ❌ → <b>If I had money, I would...</b> ✅.",
      "In italiano usiamo il congiuntivo ('se avessi, se potessi'); in inglese quella stessa sfumatura è resa semplicemente dal <b>Past simple dopo if</b> (<i>if I had, if I could</i>).",
      "Per dire 'Se fossi in te' si dice <b>If I were you</b> ✅ (senza <i>in</i>!)."
    ]
  },
  vocabulary: [
    { en: "if I were you", it: "se fossi in te", ex: "If I were you, I'd accept the job." },
    { en: "win the lottery", it: "vincere alla lotteria", ex: "What would you do if you won the lottery?" },
    { en: "move abroad", it: "trasferirsi all'estero", ex: "Would you move abroad for love?" },
    { en: "charity", it: "beneficenza / ente benefico", ex: "She'd donate part of the money to charity." },
    { en: "afford", it: "permettersi (economicamente)", ex: "If we could afford it, we'd buy a house by the sea." },
    { en: "quit (a job)", it: "licenziarsi / lasciare un lavoro", ex: "He wouldn't quit his job even if he were rich." },
    { en: "start your own business", it: "mettersi in proprio / aprire un'attività", ex: "I'd love to start my own business." },
    { en: "change your mind", it: "cambiare idea", ex: "What if she changed her mind?" },
    { en: "in your shoes", it: "nei tuoi panni", ex: "What would you do in my shoes?" },
    { en: "imaginary / hypothetical", it: "immaginario / ipotetico", ex: "Let's imagine a hypothetical situation." },
    { en: "wish / dream", it: "desiderio / sogno", ex: "My dream would be to live on an island." },
    { en: "second-hand", it: "di seconda mano / usato", ex: "I bought a second-hand guitar." }
  ],
  exercises: [
    { type: "choice", q: "If I ___ more time, I would learn to play the cello.", options: ["have", "had", "would have"], answer: 1, explain: "Nella <i>if-clause</i> del Second Conditional va il <b>Past simple</b>: <b>had</b>." },
    { type: "choice", q: "If I ___ you, I'd talk to the manager immediately.", options: ["am", "were", "would be"], answer: 1, explain: "Espressione fissa per dare consigli: <b>If I were you</b>." },
    { type: "choice", q: "What ___ you do if you saw a bear in the woods?", options: ["will", "did", "would"], answer: 2, explain: "Situazione ipotetica (<i>saw</i> al passato) → <b>What would you do...?</b>" },
    { type: "choice", q: "She wouldn't be so tired if she ___ to bed earlier.", options: ["went", "goes", "would go"], answer: 0, explain: "Dopo <i>if</i> nel Second Conditional serve il Past simple: <b>went</b>." },
    { type: "fill", q: "If we lived in London, we ___ speak English every day. (will / would)", answer: ["would", "'d"], explain: "Con <i>lived</i> (ipotesi irreale) nella principale va <b>would</b>." },
    { type: "fill", q: "If he ___ the answer, he would tell us. (know)", answer: ["knew"], explain: "Il Past simple di <i>know</i> è <b>knew</b>." },
    { type: "order", words: ["If", "I", "were", "you", "I", "would", "wait"], answer: "If I were you I would wait", it: "Se fossi in te aspetterei." },
    { type: "order", words: ["Where", "would", "you", "go", "if", "you", "could", "fly"], answer: "Where would you go if you could fly", it: "Dove andresti se potessi volare?" },
    { type: "order", words: ["I", "would", "help", "you", "if", "I", "had", "time"], answer: "I would help you if I had time", it: "Ti aiuterei se avessi tempo." },
    { type: "translate", it: "Se fossi ricco, comprerei una barca a vela.", answer: ["If I were rich I would buy a sailboat", "If I were rich, I'd buy a sailing boat", "If I were rich, I would buy a sailing boat", "If I was rich, I would buy a sailboat"], explain: "<b>If I were rich, I would buy...</b>" },
    { type: "translate", it: "Se fossi in te, non lo farei.", answer: ["If I were you I wouldn't do it", "If I were you, I wouldn't do it", "If I were you, I would not do it", "If I were you, I wouldn't do that"], explain: "<b>If I were you, I wouldn't do it</b>." }
  ],
  reading: {
    title: "What would you do with a free year?",
    text: "Yesterday at lunch, my colleagues and I asked each other an interesting question: \"If someone gave you a full year's salary and twelve months of holiday, how would you spend the year?\"\n\nMarco, who works in accounting, answered immediately: \"If I didn't have to come to the office for a year, I wouldn't stay in the city for a single day! I'd buy an old camper van and drive from Portugal to Norway with my dog.\"\n\nElena had a completely different dream: \"If I had a whole free year, I'd rent a small cottage in the Tuscan hills and write the historical novel I've had in my head for ten years.\" As for me, if I had that chance, I'd spend six months in Kyoto learning Japanese cooking, and then I'd open a tiny ramen bar back home!",
    glossary: [
      { en: "salary", it: "stipendio" },
      { en: "accounting", it: "contabilità" },
      { en: "camper van", it: "camper" },
      { en: "cottage", it: "casetta di campagna" },
      { en: "chance", it: "occasione / opportunità" }
    ],
    questions: [
      { q: "What is the hypothetical question the colleagues discussed?", options: ["How to ask for a promotion", "How they would spend a paid free year", "Where to have dinner tonight"], answer: 1 },
      { q: "What would Marco do if he had a free year?", options: ["Buy a camper van and drive from Portugal to Norway", "Study accounting in London", "Stay in his flat"], answer: 0 },
      { q: "What would Elena do in the Tuscan hills?", options: ["Open a restaurant", "Write a historical novel", "Learn Japanese"], answer: 1 },
      { q: "Where would the writer spend six months?", options: ["In Norway", "In Kyoto", "In Portugal"], answer: 1 }
    ]
  },
  listening: {
    title: "Asking for career advice",
    dialogue: [
      { speaker: "A", name: "Luca", text: "Can I ask your advice, Sarah? A company in Dublin has offered me a job, and I don't know what to do." },
      { speaker: "B", name: "Sarah", text: "Wow, congratulations! Why are you hesitating?" },
      { speaker: "A", name: "Luca", text: "Well, the salary is higher and the role is exciting, but if I moved to Dublin, I'd be far from my family and friends." },
      { speaker: "B", name: "Sarah", text: "That's true, but Dublin is only a two-hour flight from Italy! If I were in your shoes, I'd accept the offer." },
      { speaker: "A", name: "Luca", text: "Really? You wouldn't be scared of starting from scratch in a new country?" },
      { speaker: "B", name: "Sarah", text: "A little, of course! But if you turned it down, you might regret it later. And if you didn't like it after a year, you could always come back!" }
    ],
    questions: [
      { q: "Where is the company that offered Luca a job?", options: ["In London", "In Dublin", "In Rome"], answer: 1 },
      { q: "Why is Luca hesitating?", options: ["The salary is too low", "He would be far from his family and friends", "He hates flying"], answer: 1 },
      { q: "What would Sarah do in Luca's shoes?", options: ["She would accept the offer", "She would refuse immediately", "She would ask for more money"], answer: 0 }
    ],
    dictation: [
      "If I moved to Dublin, I'd be far from my family.",
      "If I were in your shoes, I'd accept the offer.",
      "If you didn't like it, you could always come back."
    ]
  },
  speaking: {
    phrases: [
      "If I had more free time, I'd learn to paint.",
      "If I were you, I'd talk to her face to face.",
      "Where would you live if you could choose any city in the world?",
      "If we didn't have smartphones, life would be very different.",
      "He would help us if he knew how to fix it."
    ],
    prompt: "Rispondi a queste due domande ipotetiche usando il Second Conditional: 1) Dove vivresti se potessi scegliere qualsiasi posto al mondo? 2) Cosa faresti se avessi un anno intero libero?",
    model: "If I could live anywhere in the world, I'd live in a house by the sea in Sardinia or in a lively city like Madrid. And if I had a whole free year, I would travel across South America for six months and learn to play the piano."
  },
  conversation: {
    scenario: "Fai quattro chiacchiere con un amico inglese su sogni, ipotesi fantasiose e piccoli dilemmi.",
    aiRole: "Owen, an imaginative friend asking 'What would you do if...?' questions",
    goal: "Rispondi alle domande ipotetiche usando il Second Conditional (If + Past simple, I would / I'd...).",
    offline: [
      { bot: "Let's daydream for a minute! If you could live in any city or country in the world for a year, where would you go?", expect: ["if", "would", "i'd", "live", "go", "choose", "in", "to"], hint: "If I could choose any place, I'd live in Edinburgh or Tokyo for a year." },
      { bot: "Great choice! And if you didn't need to work for money, what would you do all day?", expect: ["if", "would", "i'd", "travel", "read", "study", "volunteer", "paint", "music", "cook"], hint: "If I didn't need to work, I'd travel, read lots of books and volunteer at an animal shelter." },
      { bot: "Imagine you could have dinner tonight with any person from history. Who would you invite and why?", expect: ["would", "i'd", "invite", "choose", "talk", "ask", "because"], hint: "I'd invite Leonardo da Vinci because I'd love to ask him about his inventions." },
      { bot: "Now a real dilemma: my neighbour plays loud music every night at midnight. What would you do if you were me?", expect: ["if i were you", "would", "i'd", "talk", "ask", "knock", "police", "note", "tell"], hint: "If I were you, I'd knock on his door politely first and ask him to turn it down." },
      { bot: "Good advice! Last one: if you could instantly speak another language fluently besides English, which one would it be?", expect: ["would", "i'd", "choose", "speak", "spanish", "french", "japanese", "german", "chinese", "arabic"], hint: "If I could speak another language instantly, I'd choose Spanish or Japanese!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b1-05",
  level: "B1",
  order: 5,
  title: "La forma passiva",
  subtitle: "Invenzioni, cultura e prodotti",
  canDo: "Sai usare il passivo al presente e al passato per parlare di invenzioni, opere d'arte, prodotti e processi.",
  grammar: {
    title: "Passive voice (Present simple & Past simple passive, by + agent)",
    explanation: [
      "Usiamo la <b>forma passiva</b> quando vogliamo mettere in primo piano l'oggetto o il risultato dell'azione, oppure quando chi compie l'azione è sconosciuto, ovvio o meno importante: <i>This cheese is made in Parma</i> (non importa quale singolo casaro lo faccia).",
      "Il passivo si costruisce sempre con il verbo <b>to be</b> coniugato nel tempo voluto + il <b>Past participle</b> (3ª colonna / <i>-ed</i>): al <b>Present simple passive</b> usiamo <b>am / is / are + past participle</b> (<i>English is spoken here</i>); al <b>Past simple passive</b> usiamo <b>was / were + past participle</b> (<i>The telephone was invented in 1876</i>).",
      "Se vogliamo specificare <i>da chi</i> è stata compiuta l'azione (il complemento d'agente), usiamo la preposizione <b>by</b> (mai <i>from</i>!): <i>Guernica was painted by Picasso</i>. Per indicare invece il materiale o lo strumento si usa <b>with</b> o <b>of</b> (<i>made of wood, written with a pen</i>)."
    ],
    tables: [
      {
        caption: "Attivo vs Passivo (Present e Past simple)",
        headers: ["Tempo", "Forma attiva", "Forma passiva (be + participio)"],
        rows: [
          ["Present simple", "Millions of people use this app.", "This app is used by millions of people."],
          ["Present simple (plur.)", "They grow lemons in Sicily.", "Lemons are grown in Sicily."],
          ["Past simple", "Fleming discovered penicillin in 1928.", "Penicillin was discovered by Fleming in 1928."],
          ["Past simple (plur.)", "The Romans built these bridges.", "These bridges were built by the Romans."]
        ]
      }
    ],
    examples: [
      { en: "Parmigiano Reggiano is produced in northern Italy.", it: "Il Parmigiano Reggiano viene prodotto nel nord Italia." },
      { en: "Where are these cars manufactured?", it: "Dove vengono fabbricate queste automobili?" },
      { en: "The Colosseum was built almost two thousand years ago.", it: "Il Colosseo fu costruito quasi duemila anni fa." },
      { en: "Romeo and Juliet was written by William Shakespeare.", it: "Romeo e Giulietta è stato scritto da William Shakespeare." },
      { en: "My bike was stolen outside the station yesterday.", it: "La mia bici è stata rubata fuori dalla stazione ieri." },
      { en: "Were you invited to Giulia's wedding?", it: "Sei stato invitato al matrimonio di Giulia?" }
    ],
    tips: [
      "In italiano usiamo spesso il <b>'si' passivante</b> ('Qui si parla inglese', 'Come si scrive?', 'Si produce in Italia'). In inglese non esiste il 'si': si traduce con il <b>passivo</b>! <b>English is spoken here</b> ✅ / <b>How is it spelled?</b> ✅",
      "Il complemento d'agente ('da qualcuno') nel passivo è sempre <b>by</b>, mai <i>from</i>: <b>painted by Leonardo</b> ✅ (non <i>from Leonardo</i> ❌).",
      "Ricorda che 'nascere' in inglese è sempre passivo al passato: <b>I was born in 1995</b> ✅ (mai <i>I born</i> o <i>I am born</i> ❌)."
    ]
  },
  vocabulary: [
    { en: "invent / invention", it: "inventare / invenzione", ex: "The light bulb was invented in the 19th century." },
    { en: "discover / discovery", it: "scoprire / scoperta", ex: "When was America discovered?" },
    { en: "design", it: "progettare / disegnare", ex: "The tower was designed by Gustave Eiffel." },
    { en: "build (built, built)", it: "costruire", ex: "These houses were built in the 1960s." },
    { en: "produce / manufacture", it: "produrre / fabbricare", ex: "Olive oil is produced in Puglia." },
    { en: "grow (grew, grown)", it: "coltivare / crescere", ex: "Coffee is grown in Brazil and Colombia." },
    { en: "export / import", it: "esportare / importare", ex: "Italian wine is exported all over the world." },
    { en: "direct (a film)", it: "dirigere (un film)", ex: "Who was this film directed by?" },
    { en: "translate (into)", it: "tradurre (in)", ex: "The book was translated into forty languages." },
    { en: "steal (stole, stolen)", it: "rubare", ex: "His wallet was stolen on the metro." },
    { en: "damage", it: "danneggiare", ex: "The roof was damaged by the storm." },
    { en: "be made of / from", it: "essere fatto di (materiale visibile / trasformato)", ex: "This table is made of oak wood; paper is made from trees." }
  ],
  exercises: [
    { type: "choice", q: "The Mona Lisa ___ by Leonardo da Vinci.", options: ["painted", "was painted", "is paint"], answer: 1, explain: "Passivo al passato singolare → <b>was painted</b>." },
    { type: "choice", q: "Millions of pizzas ___ in Italy every day.", options: ["are eaten", "is eaten", "eat"], answer: 0, explain: "Presente abituale + plurale (<i>Millions of pizzas</i>) → <b>are eaten</b>." },
    { type: "choice", q: "The radio was invented ___ Guglielmo Marconi.", options: ["from", "by", "of"], answer: 1, explain: "Il complemento d'agente nel passivo è sempre introdotto da <b>by</b>." },
    { type: "choice", q: "Where ___ your grandfather born?", options: ["did", "was", "is"], answer: 1, explain: "'Nascere' in inglese è passivo: <b>Where was ... born?</b>" },
    { type: "fill", q: "This castle was ___ in the fourteenth century. (build)", answer: ["built"], explain: "Il participio passato di <i>build</i> è <b>built</b>." },
    { type: "fill", q: "Portuguese is ___ in Brazil and Portugal. (speak)", answer: ["spoken"], explain: "Il participio passato di <i>speak</i> è <b>spoken</b>." },
    { type: "order", words: ["This", "film", "was", "directed", "by", "Christopher", "Nolan"], answer: "This film was directed by Christopher Nolan", it: "Questo film è stato diretto da Christopher Nolan." },
    { type: "order", words: ["How", "is", "this", "word", "pronounced", "in", "English"], answer: "How is this word pronounced in English", it: "Come si pronuncia questa parola in inglese?" },
    { type: "order", words: ["My", "car", "was", "repaired", "yesterday", "morning"], answer: "My car was repaired yesterday morning", it: "La mia auto è stata riparata ieri mattina." },
    { type: "translate", it: "Questo vino è prodotto in Toscana.", answer: ["This wine is produced in Tuscany", "This wine is made in Tuscany"], explain: "Present simple passive: <b>is produced / is made</b>." },
    { type: "translate", it: "Il ponte fu costruito nel 1890.", answer: ["The bridge was built in 1890"], explain: "Past simple passive: <b>was built</b>." }
  ],
  reading: {
    title: "The story behind everyday things",
    text: "Have you ever wondered how the everyday objects around us were created? Many famous inventions were actually discovered by accident!\n\nTake Post-it notes, for example. In 1968, a weak glue was developed by a scientist named Spencer Silver at 3M. At first, nobody knew what to do with a glue that didn't stick strongly. Six years later, the glue was used by his colleague Art Fry to keep bookmarks in his choir book without damaging the pages. Today, billions of Post-it notes are sold in offices and schools worldwide.\n\nAnd what about the microwave oven? In 1945, an American engineer named Percy Spencer was working with radar equipment when he noticed that a chocolate bar in his pocket had melted. The first commercial microwave oven was built two years later: it was almost two metres tall and weighed 340 kilograms!",
    glossary: [
      { en: "wonder", it: "chiedersi / domandarsi" },
      { en: "by accident", it: "per caso / accidentalmente" },
      { en: "glue", it: "colla" },
      { en: "stick", it: "incollare / aderire" },
      { en: "bookmark", it: "segnalibro" },
      { en: "microwave oven", it: "forno a microonde" }
    ],
    questions: [
      { q: "How were many famous inventions discovered?", options: ["By accident", "By ancient kings", "By school children"], answer: 0 },
      { q: "What did Spencer Silver develop in 1968?", options: ["A new kind of chocolate", "A weak glue", "A radar machine"], answer: 1 },
      { q: "What did Art Fry use the weak glue for?", options: ["To repair his car", "To keep bookmarks in his choir book", "To build a microwave"], answer: 1 },
      { q: "How did Percy Spencer get the idea for the microwave oven?", options: ["A chocolate bar melted in his pocket near radar equipment", "He read about it in an old book", "His wife told him"], answer: 0 }
    ]
  },
  listening: {
    title: "A guided tour of a historic villa",
    dialogue: [
      { speaker: "A", name: "Guide", text: "Welcome to Villa Serena, everyone! Please step inside the main hall." },
      { speaker: "B", name: "Visitor", text: "Excuse me, when was this villa built?" },
      { speaker: "A", name: "Guide", text: "It was built in 1580 for a wealthy Venetian merchant, and it was designed by a student of Palladio." },
      { speaker: "B", name: "Visitor", text: "The frescoes on the ceiling are breathtaking! Who were they painted by?" },
      { speaker: "A", name: "Guide", text: "They were painted by two local artists between 1585 and 1590. Fortunately, they weren't damaged during the war." },
      { speaker: "B", name: "Visitor", text: "Is the villa still lived in by a family today?" },
      { speaker: "A", name: "Guide", text: "No, today the building is owned by the municipality and the gardens are used for summer concerts." }
    ],
    questions: [
      { q: "When was Villa Serena built?", options: ["In 1492", "In 1580", "In 1880"], answer: 1 },
      { q: "What is on the ceiling of the main hall?", options: ["Modern lamps", "Frescoes painted between 1585 and 1590", "Solar panels"], answer: 1 },
      { q: "How is the villa used today?", options: ["A private family lives there", "It is owned by the municipality and used for concerts", "It is a factory"], answer: 1 }
    ],
    dictation: [
      "When was this villa built?",
      "Who were the frescoes painted by?",
      "The gardens are used for summer concerts."
    ]
  },
  speaking: {
    phrases: [
      "Parmigiano Reggiano is made in Italy and exported all over the world.",
      "The Divine Comedy was written by Dante Alighieri.",
      "How is this word spelled?",
      "These shoes were made by hand in Florence.",
      "My flight was delayed by two hours yesterday."
    ],
    prompt: "Descrivi un prodotto tipico della tua regione e un monumento o libro famoso usando almeno tre verbi alla forma passiva (is made / is produced / was built / was written by...).",
    model: "In my region, delicious olive oil is produced every autumn. The olives are picked by hand in November and the oil is sold all over Europe. In my city there is also an ancient castle: it was built in the fifteenth century and today it is visited by thousands of tourists."
  },
  conversation: {
    scenario: "Accompagni un ospite straniero a visitare la tua città e a provare i prodotti tipici locali.",
    aiRole: "Grace, a curious British visitor asking about Italian monuments and products",
    goal: "Rispondi usando il passivo al presente (is/are made, grown, used) e al passato (was/were built, painted, designed by).",
    offline: [
      { bot: "This historic centre is prachtige — I mean, gorgeous! Tell me about a famous monument or building in your town: when was it built?", expect: ["was", "were", "built", "designed", "century", "years", "by", "in"], hint: "The cathedral in our main square was built in the fourteenth century." },
      { bot: "Fascinating! And how is that building used today?", expect: ["is", "are", "used", "visited", "museum", "church", "concerts", "tourists", "open"], hint: "Today it is visited by thousands of tourists and sometimes it is used for classical concerts." },
      { bot: "Now let's talk about food! What traditional food or drink is produced in your area?", expect: ["is", "are", "produced", "made", "grown", "wine", "cheese", "oil", "pasta", "bread"], hint: "In my region, excellent red wine and olive oil are produced." },
      { bot: "How is it made, or what ingredients are used?", expect: ["is", "are", "made", "used", "grown", "from", "with", "milk", "grapes", "olives", "flour"], hint: "The wine is made from local grapes that are grown on the hills." },
      { bot: "Can I buy it in the UK, or is it only sold locally?", expect: ["is", "are", "sold", "exported", "found", "world", "abroad", "locally"], hint: "Yes! It is exported all over Europe and it is sold in many specialty shops." }
    ]
  }
});
