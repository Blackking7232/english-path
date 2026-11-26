window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

// ===================== C1-05 =====================
CURRICULUM_UNITS.push({
  id: "c1-05",
  level: "C1",
  order: 5,
  title: "Congiuntivo e strutture formali",
  subtitle: "Contesti formali e professionali",
  canDo: "Sai formulare raccomandazioni, richieste e ipotesi in modo formale usando il congiuntivo inglese e strutture come It's high time, as if e were it not for.",

  grammar: {
    title: "Il congiuntivo inglese (subjunctive) e le strutture formali",
    explanation: [
      "In italiano il congiuntivo è vivissimo (<i>Suggerisco che lui <b>vada</b></i>). In inglese esiste ancora, ma è quasi invisibile: il <b>present subjunctive</b> coincide con la <b>forma base del verbo</b> (senza <i>to</i>), per <b>tutte le persone</b>. Quindi: <code>I suggest that he <b>be</b> present</code>, <code>We recommend that she <b>take</b> the exam</code> – niente <i>-s</i> alla terza persona, e <b>be</b> invece di <i>is/are</i>.",
      "Il congiuntivo si usa dopo <b>verbi di richiesta, proposta o insistenza</b>: <i>suggest, recommend, insist, demand, request, propose, require, ask</i> (formale) e dopo <b>aggettivi di necessità o importanza</b>: <i>It is essential / vital / crucial / imperative / important / necessary that...</i>. La forma negativa si fa con <b>not + forma base</b>, senza <i>do</i>: <code>We insist that he <b>not be</b> informed</code>, <code>It's vital that she <b>not miss</b> the deadline</code>.",
      "Nell'inglese britannico è molto comune l'alternativa con <b>should</b>: <code>I suggest that he <b>should</b> attend</code>. Nel registro informale si usa anche l'indicativo (<i>I suggest he attends</i>), ma a livello C1, nei testi formali, il congiuntivo puro è la scelta più elegante. Attenzione: <b>suggest</b> non regge mai <i>to + infinito</i>: <i>I suggest him to go</i> ❌.",
      "<b>It's (high/about) time + past simple</b>: esprime che qualcosa avrebbe già dovuto succedere, con una sfumatura di critica o urgenza. Il verbo va al <b>passato</b> ma il significato è <b>presente</b>: <code>It's high time we <b>updated</b> our policy</code> (<i>Sarebbe ora che aggiornassimo...</i>). Con <i>It's time + to + infinito</i> si dice semplicemente che è il momento giusto: <i>It's time to leave</i>.",
      "<b>As if / as though</b> (<i>come se</i>): con situazioni irreali si usa il <b>past simple</b> (o <b>were</b> per tutte le persone, nello stile formale) per il presente, e il <b>past perfect</b> per il passato: <code>He talks as if he <b>were</b> the CEO</code>; <code>She looked as though she <b>had seen</b> a ghost</code>. Se la situazione è probabile, si può usare il presente: <i>It looks as if it's going to rain</i>.",
      "<b>Were it not for / Had it not been for</b> sono condizionali con <b>inversione</b>, tipiche del registro formale, equivalenti a <i>If it weren't for / If it hadn't been for</i> (<i>se non fosse per / se non fosse stato per</i>). Allo stesso modo: <code><b>Were</b> we to accept...</code> = <i>If we were to accept...</i>; <code><b>Should</b> you require assistance...</code> = <i>If you should require...</i>; <code><b>Had</b> I known...</code> = <i>If I had known...</i>. Con l'inversione non si usa mai <i>if</i>."
    ],
    tables: [
      { caption: "Congiuntivo presente: forma base per tutte le persone",
        headers: ["Struttura", "Esempio formale", "Alternativa (UK / informale)"],
        rows: [
          ["suggest that + base", "I suggest that he be informed.", "I suggest that he should be informed."],
          ["insist that + base", "They insisted that she leave.", "They insisted that she should leave."],
          ["It's essential that + base", "It's essential that every member attend.", "It's essential that every member attends."],
          ["Negativa: not + base", "We recommend that he not sign.", "We recommend that he shouldn't sign."]
        ] },
      { caption: "Strutture formali con significato irreale",
        headers: ["Struttura", "Tempo verbale", "Esempio"],
        rows: [
          ["It's high time + soggetto", "past simple", "It's high time we hired more staff."],
          ["as if / as though (presente irreale)", "past simple / were", "He acts as if he owned the place."],
          ["as if / as though (passato irreale)", "past perfect", "She spoke as though nothing had happened."],
          ["Were it not for + nome", "= If it weren't for", "Were it not for the grant, we'd close."],
          ["Had it not been for + nome", "= If it hadn't been for", "Had it not been for you, I'd have failed."],
          ["Should + soggetto + base", "= If ... should", "Should you need help, call us."]
        ] }
    ],
    examples: [
      { en: "The board recommends that the proposal be approved without delay.", it: "Il consiglio raccomanda che la proposta venga approvata senza indugio." },
      { en: "It is imperative that all staff complete the safety training.", it: "È indispensabile che tutto il personale completi la formazione sulla sicurezza." },
      { en: "The client insisted that the contract not be signed until Monday.", it: "Il cliente ha insistito affinché il contratto non venisse firmato prima di lunedì." },
      { en: "It's high time the company invested in renewable energy.", it: "Sarebbe ora che l'azienda investisse nelle energie rinnovabili." },
      { en: "He behaves as if he were in charge of the whole department.", it: "Si comporta come se fosse il responsabile dell'intero reparto." },
      { en: "She looked as though she hadn't slept for days.", it: "Sembrava che non dormisse da giorni." },
      { en: "Were it not for your support, the project would have collapsed.", it: "Se non fosse per il tuo sostegno, il progetto sarebbe crollato." },
      { en: "Should you have any further questions, please do not hesitate to contact me.", it: "Qualora avesse ulteriori domande, non esiti a contattarmi." },
      { en: "Had we known about the delay, we would have rescheduled the meeting.", it: "Se avessimo saputo del ritardo, avremmo spostato la riunione." }
    ],
    tips: [
      "Errore tipico: <b>I suggest him to apply</b> ❌ → <b>I suggest (that) he apply</b> / <b>I suggest he should apply</b> / <b>I suggest applying</b> ✅. <i>Suggest</i> non regge mai oggetto + <i>to</i>.",
      "Errore tipico: <b>It's essential that she is there</b> (accettabile solo nel parlato) → nel registro formale: <b>It's essential that she be there</b> ✅. Ricorda: niente <i>-s</i>, niente <i>is</i>.",
      "Errore tipico: <b>It's high time we update</b> ❌ → <b>It's high time we updated</b> ✅. Come in italiano (<i>è ora che aggiornassimo</i>), il verbo 'arretra' nel tempo anche se il senso è presente.",
      "Errore tipico: <b>If were it not for...</b> ❌ → <b>Were it not for...</b> ✅ oppure <b>If it weren't for...</b> ✅. L'inversione sostituisce <i>if</i>: non si possono usare insieme."
    ]
  },

  vocabulary: [
    { en: "to stipulate", it: "stabilire, prescrivere (in un contratto)", ex: "The contract stipulates that payment be made within 30 days." },
    { en: "to comply with", it: "conformarsi a, rispettare", ex: "All suppliers must comply with the new regulations." },
    { en: "mandatory", it: "obbligatorio", ex: "Attendance at the induction session is mandatory." },
    { en: "imperative", it: "indispensabile, assolutamente necessario", ex: "It is imperative that the data remain confidential." },
    { en: "to waive", it: "rinunciare a, esonerare da", ex: "The bank agreed to waive the fee." },
    { en: "to put forward", it: "avanzare, proporre (un'idea)", ex: "She put forward a proposal to restructure the team." },
    { en: "a provision", it: "una clausola, una disposizione", ex: "The agreement includes a provision for early termination." },
    { en: "to be in breach of", it: "violare, essere inadempiente", ex: "The supplier was in breach of contract." },
    { en: "to oversee", it: "supervisionare", ex: "A senior manager will oversee the transition." },
    { en: "on behalf of", it: "a nome di, per conto di", ex: "I am writing on behalf of the board of directors." },
    { en: "to forward", it: "inoltrare", ex: "Please forward the minutes to all participants." },
    { en: "pending", it: "in sospeso, in attesa di", ex: "The decision is pending approval from head office." },
    { en: "a stakeholder", it: "una parte interessata, un portatore di interessi", ex: "All stakeholders should be consulted before the launch." },
    { en: "to adhere to", it: "attenersi a", ex: "Employees are expected to adhere to the code of conduct." },
    { en: "with immediate effect", it: "con effetto immediato", ex: "The policy will be suspended with immediate effect." }
  ],

  exercises: [
    { type: "choice", q: "The committee recommends that the report ___ published next month.", options: ["is", "be", "will be"], answer: 1,
      explain: "Dopo <b>recommend that</b> nel registro formale si usa il congiuntivo: forma base <b>be</b> per tutte le persone." },
    { type: "choice", q: "It's high time we ___ a decision about the merger.", options: ["make", "made", "will make"], answer: 1,
      explain: "<b>It's high time + soggetto</b> regge il <b>past simple</b>, anche se il significato è presente." },
    { type: "fill", q: "It is essential that every applicant ___ a copy of their ID. (submit)", answer: ["submit", "should submit"],
      explain: "Congiuntivo: forma base <b>submit</b> (senza -s), oppure <b>should submit</b> (inglese britannico)." },
    { type: "choice", q: "He spoke to us as if we ___ children.", options: ["are", "were", "had been"], answer: 1,
      explain: "<b>As if</b> + situazione irreale al presente → <b>past simple / were</b>." },
    { type: "fill", q: "___ it not for the government grant, the museum would have to close. (inversione)", answer: ["Were", "were"],
      explain: "<b>Were it not for</b> = <i>If it weren't for</i>: condizionale con inversione, registro formale." },
    { type: "order", words: ["insisted", "The", "that", "manager", "he", "leave", "immediately"], answer: "The manager insisted that he leave immediately",
      it: "Il direttore ha insistito affinché lui se ne andasse immediatamente." },
    { type: "choice", q: "___ you require any further information, please contact our office.", options: ["Should", "Would", "If should"], answer: 0,
      explain: "<b>Should you require</b> = <i>If you (should) require</i>: inversione formale tipica delle e-mail professionali." },
    { type: "fill", q: "We request that the client ___ be contacted before Friday. (negativa)", answer: ["not"],
      explain: "La negativa del congiuntivo si forma con <b>not + forma base</b>, senza <i>do</i>: <i>that the client not be contacted</i>." },
    { type: "order", words: ["looked", "She", "as", "though", "had", "she", "seen", "a", "ghost"], answer: "She looked as though she had seen a ghost",
      it: "Sembrava che avesse visto un fantasma." },
    { type: "translate", it: "Suggerisco che lui partecipi alla riunione.", answer: ["I suggest that he attend the meeting", "I suggest he attend the meeting", "I suggest that he should attend the meeting", "I suggest he should attend the meeting", "I suggest that he attends the meeting", "I suggest he attends the meeting"],
      explain: "<b>Suggest (that) + soggetto + forma base</b> (o <i>should</i> + base). Mai <i>suggest him to</i>." },
    { type: "translate", it: "Sarebbe ora che cambiassimo fornitore.", answer: ["It's high time we changed supplier", "It is high time we changed supplier", "It's high time we changed suppliers", "It is high time we changed suppliers", "It's about time we changed supplier", "It's about time we changed suppliers", "It's time we changed supplier", "It's time we changed suppliers"],
      explain: "<b>It's (high/about) time + past simple</b>: il passato esprime l'urgenza al presente." },
    { type: "translate", it: "Se non fosse stato per il tuo aiuto, avrei fallito.", answer: ["Had it not been for your help, I would have failed", "Had it not been for your help I would have failed", "Had it not been for your help, I'd have failed", "If it hadn't been for your help, I would have failed", "If it hadn't been for your help, I'd have failed", "If it had not been for your help, I would have failed", "Without your help, I would have failed"],
      explain: "<b>Had it not been for</b> (formale, con inversione) = <i>If it hadn't been for</i>, seguito da <i>would have + participio</i>." }
  ],

  reading: {
    title: "Memo: Revised Remote Working Policy",
    text: "To all staff,\n\nFollowing extensive consultation with department heads and employee representatives, the Executive Board has approved a revised remote working policy, which will come into force on 1 March. It is essential that every employee read the full document, available on the intranet, before that date.\n\nUnder the new arrangements, staff may work remotely for up to three days per week, provided that their line manager has given written approval. The Board recommends that teams agree on at least one common office day, so that face-to-face collaboration is not lost. It is imperative that confidential client data not be accessed over public Wi-Fi networks under any circumstances; a secure VPN connection is mandatory.\n\nSome colleagues have suggested that the company provide a contribution towards home office equipment. The Board has accepted this proposal: a one-off allowance of 300 euros will be paid, pending submission of valid receipts. Were it not for the feedback gathered in last autumn's survey, this measure would not have been introduced.\n\nWe are aware that a minority of staff feel the previous system worked well and that the new rules treat employees as if they were not trusted to manage their own time. We would like to stress that this is not the intention. On the contrary, it is high time our policies reflected the flexibility that most of you have already demonstrated over the past two years.\n\nShould you have any questions regarding the new policy, please do not hesitate to contact the HR department, who will be holding drop-in sessions throughout February.\n\nOn behalf of the Executive Board,\nClaire Whitfield, Director of Human Resources",
    glossary: [
      { en: "to come into force", it: "entrare in vigore" },
      { en: "provided that", it: "a condizione che" },
      { en: "line manager", it: "responsabile diretto" },
      { en: "one-off allowance", it: "indennità una tantum" },
      { en: "receipts", it: "ricevute, scontrini" },
      { en: "to stress", it: "sottolineare" },
      { en: "drop-in sessions", it: "sessioni di ricevimento senza appuntamento" }
    ],
    questions: [
      { q: "What must employees do before 1 March?", options: ["Sign a new contract", "Read the full policy document", "Attend a training course"], answer: 1 },
      { q: "Under what condition can staff work from home?", options: ["If they have written approval from their line manager", "If they live far from the office", "If they work in HR"], answer: 0 },
      { q: "Why was the equipment allowance introduced?", options: ["Because of a new law", "Because the Board had a surplus budget", "Because of feedback from a staff survey"], answer: 2 },
      { q: "What does the memo say about the criticism that employees are not trusted?", options: ["It agrees with the criticism", "It denies that this is the intention", "It ignores the criticism"], answer: 1 },
      { q: "Which sentence from the memo contains an inversion?", options: ["It is essential that every employee read the full document", "Should you have any questions, please do not hesitate to contact HR", "Staff may work remotely for up to three days per week"], answer: 1 }
    ]
  },

  listening: {
    title: "A tense board meeting",
    dialogue: [
      { speaker: "A", name: "Helen (Chair)", text: "Right, let's turn to the supplier issue. Frankly, it's high time we made a decision." },
      { speaker: "B", name: "Davide", text: "I agree. I'd suggest that we terminate the contract with Norwell at the end of the quarter." },
      { speaker: "A", name: "Helen (Chair)", text: "On what grounds? We need to be careful here." },
      { speaker: "B", name: "Davide", text: "They've been in breach of the delivery terms three times this year. The contract stipulates that goods be delivered within ten working days." },
      { speaker: "A", name: "Helen (Chair)", text: "True, but were it not for Norwell, we'd never have got the product launched last spring." },
      { speaker: "B", name: "Davide", text: "I'm not denying that. But they're acting as if they were our only option, and they're not." },
      { speaker: "A", name: "Helen (Chair)", text: "Fair enough. Then I'd propose that legal review the termination clause before anything is sent." },
      { speaker: "B", name: "Davide", text: "That makes sense. It's vital that we not give them grounds for a counterclaim." },
      { speaker: "A", name: "Helen (Chair)", text: "Exactly. And I'd ask that nobody mention this outside the room until it's settled." },
      { speaker: "B", name: "Davide", text: "Of course. Should they contact me in the meantime, I'll simply say the matter is under review." },
      { speaker: "A", name: "Helen (Chair)", text: "Perfect. Let's minute that and move on to the budget." }
    ],
    questions: [
      { q: "What does Davide propose?", options: ["Renegotiating prices with Norwell", "Ending the contract with Norwell", "Hiring a second supplier immediately"], answer: 1 },
      { q: "Why is Helen initially cautious?", options: ["Norwell helped them launch a product", "The contract has no termination clause", "Davide has no evidence"], answer: 0 },
      { q: "What does Helen want legal to do?", options: ["Contact Norwell directly", "Write a press release", "Review the termination clause"], answer: 2 },
      { q: "What will Davide say if Norwell contacts him?", options: ["That the contract is terminated", "That the matter is under review", "That he can't comment"], answer: 1 }
    ],
    dictation: [
      "It's high time we made a decision.",
      "The contract stipulates that goods be delivered within ten working days.",
      "It's vital that we not give them grounds for a counterclaim."
    ]
  },

  speaking: {
    phrases: [
      "I would strongly recommend that the proposal be reconsidered.",
      "It is essential that every team member attend the briefing.",
      "It's high time we streamlined our approval process.",
      "Were it not for the delays, we would already be on schedule.",
      "Should you require any further details, I'd be happy to provide them."
    ],
    prompt: "Sei un responsabile di progetto. In una riunione formale, proponi due cambiamenti al modo di lavorare del tuo team. Usa almeno: suggest/recommend that + congiuntivo, It's essential that, It's high time e una struttura con inversione (Were it not for / Should).",
    model: "Thank you all for coming. I'd like to put forward two proposals. First, I recommend that we move our weekly meeting to Monday mornings, so that priorities are clear from the start of the week. Second, it's high time we adopted a shared project management tool; at the moment information is scattered across e-mails and spreadsheets. It's essential that everyone be trained before the switch, so I suggest that IT run a short workshop next month. Were it not for the communication problems we had on the last project, I wouldn't be raising this. Should anyone have concerns, please let me know by Friday."
  },

  conversation: {
    scenario: "Sei a un colloquio formale con il direttore di un'azienda britannica per discutere un problema con un fornitore e proporre soluzioni.",
    aiRole: "Mr. James Holloway, a formal and demanding British operations director discussing a supplier problem",
    goal: "Proponi soluzioni in modo formale usando il congiuntivo (recommend/suggest that + base), It's high time e almeno una struttura con inversione.",
    offline: [
      { bot: "Good morning. Thank you for coming in. As you know, our main supplier has missed three deadlines this quarter. What would you recommend?", expect: ["recommend", "suggest", "propose", "that"], hint: "I would recommend that we issue a formal warning and request that they submit a recovery plan." },
      { bot: "A formal warning. Do you think that will be enough?", expect: ["high time", "time", "should", "essential", "not"], hint: "Frankly, I think it's high time we looked for an alternative supplier as well." },
      { bot: "That's a significant step. What would happen if we stayed with them?", expect: ["were", "if", "would", "had"], hint: "Were we to stay with them, we would risk losing our biggest client." },
      { bot: "I see. And what conditions would you insist on in a new contract?", expect: ["insist", "that", "essential", "penalty", "be"], hint: "I would insist that the contract include a penalty clause and that deliveries be tracked weekly." },
      { bot: "Very well. How should we communicate this to the team?", expect: ["essential", "vital", "important", "that", "should"], hint: "It's essential that the team be informed before the news becomes public." },
      { bot: "Thank you. Is there anything else you would like to add?", expect: ["should", "question", "contact", "thank", "no"], hint: "Only that, should you need any further details, I'd be happy to prepare a written report." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "c1-06",
  level: "C1",
  order: 6,
  title: "Nominalizzazione e registro formale",
  subtitle: "Presentazioni, report e stile accademico",
  canDo: "Sai trasformare frasi verbali colloquiali in uno stile nominale, denso e oggettivo adatto a report, email dirigenziali e testi accademici.",
  grammar: {
    title: "Nominalisation (da verbo/aggettivo a sostantivo) e strutture impersonali",
    explanation: [
      "Cosa distingue immediatamente una relazione aziendale o un saggio C1 da un testo scolastico B1? La <b>nominalizzazione (nominalisation)</b>: mentre la lingua parlata quotidiana preferisce molti verbi, pronomi personali (<i>we, people, they</i>) e avverbi, l'inglese formale e accademico condensa le azioni e gli aggettivi in <b>sostantivi astratti (noun phrases)</b> collegati da verbi di relazione più ricchi (<i>lead to, result in, account for, stem from, witness, undergo</i>).",
      "Osserva la trasformazione: <i><b>Spoken B1:</b> The company grew very fast because we introduced a new app, and people were happy</i> → <i><b>Written C1:</b> The rapid <b>growth</b> of the company <b>stemmed from</b> the <b>introduction</b> of a new app, <b>resulting in</b> high customer <b>satisfaction</b></i>. Come vedi: il verbo diventa nome (<i>grow → growth, introduce → introduction</i>), l'avverbio diventa aggettivo (<i>very fast → rapid</i>) e la congiunzione <i>because</i> diventa un verbo formale (<i>stemmed from / was driven by</i>).",
      "Un'altra tecnica chiave del registro C1 è sostituire i soggetti personali con <b>strutture impersonali o sostantivi inanimati come soggetto</b>: invece di <i>In the last ten years we have seen many changes in the city</i>, l'inglese avanzato dice <i><b>The last decade has witnessed</b> profound changes in the urban landscape</i>; oppure <i><b>There has been a marked increase in</b> remote working</i>."
    ],
    tables: [
      {
        caption: "Dal parlato informale (Verbal style) allo scritto C1 (Nominal style)",
        headers: ["Stile verbale (B1/B2)", "Stile nominale (C1)", "Verbi formali di collegamento"],
        rows: [
          ["We analysed the data carefully, and then we decided...", "A thorough analysis of the data led to the decision to...", "lead to / result in / give rise to (causare)"],
          ["Costs rose sharply because energy was expensive.", "The sharp rise in costs was driven by high energy prices.", "stem from / be driven by / be attributable to (derivare da)"],
          ["In the last five years, many people have moved here.", "The past five years have seen a major influx of residents.", "witness / see / undergo / experience"],
          ["They failed to comply with the rules.", "Their failure to comply with the regulations...", "account for (rappresentare una quota) / highlight"]
        ]
      }
    ],
    examples: [
      { en: "The implementation of the new software resulted in a 20% reduction in processing time.", it: "L'implementazione del nuovo software ha comportato una riduzione del 20% nei tempi di elaborazione." },
      { en: "The past decade has witnessed a dramatic shift towards renewable energy.", it: "L'ultimo decennio ha visto un marcato spostamento verso le energie rinnovabili." },
      { en: "His reluctance to delegate tasks stemmed from a lack of trust.", it: "La sua riluttanza a delegare i compiti derivava da una mancanza di fiducia." },
      { en: "Exports account for over sixty percent of the company's annual revenue.", it: "Le esportazioni rappresentano oltre il sessanta percento del fatturato annuo dell'azienda." },
      { en: "The historic district has undergone extensive renovation in recent years.", it: "Il quartiere storico è stato sottoposto a un'ampia ristrutturazione negli ultimi anni." }
    ],
    tips: [
      "Quando trasformi un verbo in un sostantivo (es. <i>increase, drop, growth, improvement</i>), ricorda che anche l'avverbio deve trasformarsi in <b>aggettivo</b>: <i>sales rose <b>sharply</b></i> → <i>a <b>sharp</b> rise <b>in</b> sales</i> ✅ (nota la preposizione <b>in</b> dopo i nomi di variazione!).",
      "Usa <b>undergo</b> (<i>underwent, undergone</i>) per dire 'subire / essere sottoposto a un cambiamento o processo': <i>undergo surgery / undergo a transformation / undergo training</i> ✅.",
      "Per dire 'rappresentare il 30% del totale' nei grafici e nei report, il verbo perfetto è <b>account for</b>: <i>Tourism accounts for 15% of GDP</i> ✅."
    ]
  },
  vocabulary: [
    { en: "implementation", it: "attuazione / messa in opera", ex: "The implementation of the policy took six months." },
    { en: "reluctance / willingness", it: "riluttanza / disponibilità", ex: "There is a growing willingness to invest in green tech." },
    { en: "failure / refusal (to do)", it: "mancato adempimento / rifiuto (di fare)", ex: "Their failure to notify us caused a delay." },
    { en: "stem from", it: "derivare da / avere origine in", ex: "Many conflicts stem from poor communication." },
    { en: "lead to / result in", it: "portare a / tradursi in", ex: "Higher taxes may lead to lower spending." },
    { en: "account for", it: "rappresentare (una percentuale) / spiegare", ex: "Services account for 70% of the economy." },
    { en: "undergo (underwent, undergone)", it: "essere sottoposto a / attraversare (un cambiamento)", ex: "The hospital is undergoing major modernisation." },
    { en: "witness (a change)", it: "assistere a / vedere (con soggetto temporale/luogo)", ex: "Recent years have witnessed a boom in e-commerce." },
    { en: "marked / dramatic / slight", it: "marcato / drastico / lieve", ex: "There has been a marked improvement in air quality." },
    { en: "shortage / scarcity", it: "carenza / scarsità", ex: "A shortage of skilled workers is slowing growth." },
    { en: "revenue / turnover", it: "ricavi / fatturato", ex: "Annual revenue rose by twelve percent." },
    { en: "shift", it: "cambiamento di direzione / spostamento", ex: "A shift in consumer habits." }
  ],
  exercises: [
    { type: "choice", q: "There has been a sharp drop ___ the number of cash transactions.", options: ["of", "in", "at"], answer: 1, explain: "Dopo sostantivi di aumento/calo (<i>rise, increase, drop, fall</i>) indicando l'ambito si usa <b>in</b> (<i>of</i> indica la quantità numerica: <i>a drop of 10%</i>)." },
    { type: "choice", q: "The city centre has ___ a complete transformation over the last decade.", options: ["undergone", "underwent", "undergoing"], answer: 0, explain: "Dopo <i>has</i> serve il participio passato di <i>undergo</i>: <b>undergone</b>." },
    { type: "choice", q: "Renewable sources now ___ for over forty percent of electricity generation.", options: ["result", "account", "stem"], answer: 1, explain: "<b>account for</b> = rappresentare una quota/percentuale." },
    { type: "choice", q: "Which sentence has the most appropriate C1 academic/formal register?", options: ["Because they expanded the port, more ships came.", "The expansion of the port led to a significant increase in maritime traffic.", "They made the port bigger so lots of boats arrived."], answer: 1, explain: "Lo stile nominale condensa i verbi in <i>The expansion... led to a significant increase...</i>" },
    { type: "fill", q: "The delay ___ from a shortage of raw materials last winter. (derivava da)", answer: ["stemmed"], explain: "<b>stem from → stemmed from</b>." },
    { type: "fill", q: "The past twenty years have ___ a revolution in telecommunications. (visto/assistito a)", answer: ["witnessed", "seen"], explain: "Soggetto temporale + <b>have witnessed / have seen</b>." },
    { type: "order", words: ["There", "has", "been", "a", "marked", "increase", "in", "demand"], answer: "There has been a marked increase in demand", it: "C'è stato un marcato aumento della domanda." },
    { type: "order", words: ["The", "new", "policy", "resulted", "in", "higher", "productivity"], answer: "The new policy resulted in higher productivity", it: "La nuova politica ha portato a una maggiore produttività." },
    { type: "order", words: ["Exports", "account", "for", "half", "of", "our", "annual", "revenue"], answer: "Exports account for half of our annual revenue", it: "Le esportazioni rappresentano la metà dei nostri ricavi annui." },
    { type: "translate", it: "L'introduzione del nuovo sistema ha portato a un miglioramento.", answer: ["The introduction of the new system led to an improvement", "The introduction of the new system resulted in an improvement"], explain: "Nominalizzazione: <b>The introduction of ... led to / resulted in an improvement</b>." },
    { type: "translate", it: "La città ha subito una grande trasformazione.", answer: ["The city has undergone a major transformation", "The city has undergone a great transformation", "The city underwent a major transformation"], explain: "<b>has undergone a major transformation</b>." }
  ],
  reading: {
    title: "Executive Summary: Urban Mobility Report 2026",
    text: "The past five years have witnessed a profound shift in how citizens commute across medium-sized European cities. Whereas private car ownership accounted for nearly seventy percent of daily journeys in 2015, recent surveys indicate a marked decline in single-occupancy vehicle use among under-thirties.\n\nThis transformation stems from two main factors. First, the expansion of dedicated cycle lanes and the integration of regional train tickets with urban transport apps have significantly reduced journey times. Second, the introduction of low-emission zones in historic centres has acted as a strong deterrent against unnecessary car trips.\n\nNevertheless, the transition is not without challenges. Several suburban areas still suffer from a shortage of evening bus services, resulting in continued car dependency for shift workers. Future investment must therefore focus on the extension of public transport networks to outer neighbourhoods, ensuring equitable access for all residents.",
    glossary: [
      { en: "executive summary", it: "sintesi dirigenziale" },
      { en: "single-occupancy vehicle", it: "auto con il solo conducente a bordo" },
      { en: "deterrent", it: "deterrente / disincentivo" },
      { en: "car dependency", it: "dipendenza dall'automobile" },
      { en: "outer neighbourhood", it: "quartiere periferico" },
      { en: "equitable", it: "equo" }
    ],
    questions: [
      { q: "What have the past five years witnessed in medium-sized European cities?", options: ["An increase in traffic jams", "A profound shift in how citizens commute and a decline in car use among under-thirties", "The closure of train stations"], answer: 1 },
      { q: "What are the two factors this transformation stems from?", options: ["Cheaper petrol and bigger car parks", "Expanded cycle lanes/integrated apps and low-emission zones", "Free taxis"], answer: 1 },
      { q: "What does the shortage of evening buses in suburban areas result in?", options: ["Continued car dependency for shift workers", "More people walking 20 km at night", "Higher house prices"], answer: 0 },
      { q: "What must future investment focus on?", options: ["The extension of public transport networks to outer neighbourhoods", "Building motorways in the historic centre", "Closing cycle lanes"], answer: 0 }
    ]
  },
  listening: {
    title: "Presenting quarterly results to the board",
    dialogue: [
      { speaker: "A", name: "Director", text: "Good morning, everyone. Let's look at the key figures from our third-quarter performance." },
      { speaker: "B", name: "Analyst", text: "As you can see on the first slide, the quarter witnessed a twelve-percent increase in total revenue compared to last year." },
      { speaker: "A", name: "Director", text: "What accounted for that growth, Elena?" },
      { speaker: "B", name: "Analyst", text: "The growth was primarily driven by the launch of our subscription service in Germany and Spain, which now accounts for a third of our European sales." },
      { speaker: "A", name: "Director", text: "And what about operating costs? I notice a slight rise in logistics expenses." },
      { speaker: "B", name: "Analyst", text: "Yes, that stemmed from temporary supply-chain delays in August. However, our warehouse system has just undergone a software upgrade, which should result in faster dispatch times in the fourth quarter." }
    ],
    questions: [
      { q: "What did the third quarter witness?", options: ["A 12% increase in total revenue", "A bankruptcy", "A drop in sales"], answer: 0 },
      { q: "What was the growth primarily driven by?", options: ["Selling an office building", "The launch of their subscription service in Germany and Spain", "Firing staff"], answer: 1 },
      { q: "What has the warehouse system just undergone?", options: ["A software upgrade", "A fire", "A relocation"], answer: 0 }
    ],
    dictation: [
      "The quarter witnessed a twelve-percent increase in revenue.",
      "That stemmed from temporary supply-chain delays.",
      "Our system has undergone a software upgrade."
    ]
  },
  speaking: {
    phrases: [
      "The past decade has witnessed a dramatic increase in remote working.",
      "The success of the project stemmed from close collaboration between teams.",
      "Tourism accounts for a significant share of the region's economy.",
      "Our historic town centre has undergone extensive pedestrianisation.",
      "The introduction of the new app resulted in a sharp drop in waiting times."
    ],
    prompt: "Descrivi in stile formale/professionale un cambiamento avvenuto nella tua città, nel tuo settore lavorativo o nelle abitudini delle persone, usando sostantivi astratti e almeno due espressioni tra: has witnessed, stemmed from, resulted in, accounts for, has undergone.",
    model: "Over the last ten years, my sector has undergone a major digital transformation. The introduction of cloud platforms has led to a marked improvement in efficiency and collaboration. Moreover, recent years have witnessed a growing willingness among companies to adopt flexible working hours, resulting in higher employee satisfaction."
  },
  conversation: {
    scenario: "Stai presentando una breve analisi (sul tuo settore, sulla tua città o su un progetto) a un direttore britannico: usa un registro C1 formale e nominale.",
    aiRole: "Dr Alistair Vance, a British board member asking you to present trends in a formal, analytical style",
    goal: "Trasforma le frasi in stile nominale usando sostantivi astratti (introduction, growth, shift, shortage) e verbi come witness, undergo, stem from, result in, account for.",
    offline: [
      { bot: "Welcome. To begin with, how has your city or your professional sector changed over the last ten years? Try using 'has witnessed' or 'has undergone'!", expect: ["witnessed", "undergone", "seen", "transformation", "shift", "increase", "growth", "change", "decade", "years"], hint: "The past decade has witnessed a major transformation in how our sector operates." },
      { bot: "Very clear. And what were the main causes of that change? Try using nominalisation with 'stemmed from' or 'was driven by'.", expect: ["stemmed from", "stem from", "driven by", "due to", "introduction", "expansion", "development", "rise", "growth", "adoption"], hint: "This shift primarily stemmed from the rapid adoption of digital tools and a growing demand for faster services." },
      { bot: "What concrete effects has this had on productivity or daily life? Use 'resulted in' or 'led to' + a noun phrase.", expect: ["resulted in", "led to", "reduction", "increase", "improvement", "drop", "rise", "efficiency", "satisfaction"], hint: "It has resulted in a significant reduction in paperwork and a marked improvement in customer satisfaction." },
      { bot: "If we look at the economy of your region, what sectors or activities represent the largest share? Use 'account for'.", expect: ["account for", "accounts for", "percent", "share", "majority", "tourism", "manufacturing", "services", "agriculture", "exports"], hint: "Small and medium-sized manufacturing companies account for over half of our regional exports." },
      { bot: "Excellent analysis. Finally, what is the main challenge or shortage that needs to be addressed in the future?", expect: ["shortage", "lack", "investment", "implementation", "extension", "expansion", "need", "improvement", "training"], hint: "The main challenge is a shortage of specialized technicians, which requires greater investment in vocational training." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "c1-07",
  level: "C1",
  order: 7,
  title: "Hedging e sfumature di certezza",
  subtitle: "Dibattito, cautela critica e diplomazia",
  canDo: "Sai modulare il grado di certezza delle tue affermazioni usando hedging (it would appear, arguably, tend to) ed espressioni modali avanzate (may well, be bound to).",
  grammar: {
    title: "Hedging (linguaggio cauto/accademico) e sfumature modali (may well, be bound to, be likely to)",
    explanation: [
      "Un parlante C1 non parla mai solo per assoluti ('È così / Tutti fanno così'), ma sa calibrare con precisione chirurgica il grado di certezza, probabilità o prudenza diplomatica: questa tecnica si chiama <b>hedging</b> ('cautela argomentativa'), ed è amatissima nella cultura britannica, nel mondo accademico e nelle riunioni di lavoro.",
      "Per <b>attenuare un'affermazione o una critica</b> evitando di sembrare dogmatici o aggressivi, usiamo: <b>1) Verbi e costrutti impersonali cauti</b>: <i><b>It would appear / seem that...</b></i> ('Sembrerebbe che...'), <i><b>There appears to be...</b></i>, <i><b>The evidence suggests that...</b></i>, <i><b>tend to + base</b></i> ('tendere a'); <b>2) Avverbi di presa di distanza o valutazione</b>: <i><b>arguably</b></i> ('si può ben sostenere che / probabilmente', utilissimo prima di un superlativo: <i>She is arguably the finest violinist of her generation</i>), <i><b>to a certain extent / up to a point</b></i> ('fino a un certo punto'), <i><b>broadly speaking / on the whole</b></i> ('in linea di massima'), <i><b>ostensibly / allegedly / reportedly</b></i> ('apparentemente / a quanto si dice').",
      "Al contrario, per esprimere diversi gradi di <b>probabilità futura o presente</b> con eleganza usiamo: <b>be bound to / be sure to + base</b> = 'essere destinato inevitabilmente a' (certezza 99%: <i>With this traffic, we're bound to be late</i>); <b>be (highly /ढे unlikely) likely to + base</b> = 'essere probabile che' (<i>Prices are likely to stabilise</i>); <b>may well / might well / could well + base</b> = 'è possibilissimo / c'è una forte possibilità che' (<i>You may well be right!</i>)."
    ],
    tables: [
      {
        caption: "La scala delle sfumature C1: dall'inevitabile alla cautela diplomatica",
        headers: ["Funzione", "Espressione C1", "Sfumatura in italiano", "Esempio"],
        rows: [
          ["Inevitabilità (99%)", "be bound to + base", "È inevitabile che / finirà sicuramente per...", "He works so hard — he's bound to succeed."],
          ["Forte possibilità", "may well / might well / could well + base", "È possibilissimo che / può benissimo darsi che", "It may well rain this afternoon."],
          ["Alta probabilità", "be (very/highly) likely to + base", "È (molto) probabile che...", "The board is likely to approve the plan."],
          ["Tendenza generale", "tend to + base / on the whole", "Tendere a / nel complesso", "People tend to overestimate short-term risks."],
          ["Tesi difendibile", "arguably", "Si può ben sostenere che / probabilmente", "This is arguably Fellini's masterpiece."],
          ["Cautela / diplomazia", "It would appear that... / There seems to be...", "Sembrerebbe che... / Pare esserci...", "There appears to be a slight discrepancy in the figures."]
        ]
      }
    ],
    examples: [
      { en: "You may well have a point, but we need more data before deciding.", it: "Può benissimo darsi che tu abbia ragione, ma ci servono più dati prima di decidere." },
      { en: "If you don't write it down, you're bound to forget.", it: "Se non te lo segni, finirai inevitabilmente per dimenticarlo." },
      { en: "It would appear that the email was sent to the wrong address.", it: "Sembrerebbe che l'email sia stata inviata all'indirizzo sbagliato. (molto più diplomatico di 'You sent it wrong!')" },
      { en: "Venice is arguably the most unique city in the world.", it: "Venezia è, si può ben dire, la città più unica al mondo." },
      { en: "I agree with your analysis up to a point, although I think the timeline is optimistic.", it: "Concordo con la tua analisi fino a un certo punto, anche se ritengo che le tempistiche siano ottimistiche." }
    ],
    tips: [
      "Nota la differenza tra <b>may</b> (50%: <i>It may rain</i>) e <b>may well</b> (75–80%: <i>It may well rain</i> = 'è possibilissimo che piova / c'è una buona probabilità').",
      "Quando devi far notare un errore a un collega o cliente in inglese, evita l'attacco diretto (<i>You made a mistake</i>): usa l'hedging britannico <b>There seems to be a small mistake</b> oppure <b>It would appear that...</b> ✅.",
      "<b>Arguably</b> non significa 'in modo litigioso'! Significa 'come si può fondatamente argomentare / probabilmente' ed è la parola perfetta per attenuare un superlativo o un giudizio forte."
    ]
  },
  vocabulary: [
    { en: "be bound to", it: "essere destinato inevitabilmente a / sicuro che", ex: "Something is bound to go wrong if we rush." },
    { en: "may well / might well", it: "potrebbe benissimo / è molto probabile che", ex: "She may well win the election." },
    { en: "be likely / unlikely to", it: "essere probabile / improbabile che", ex: "Are interest rates likely to fall?" },
    { en: "arguably", it: "probabilmente / si può ben sostenere che", ex: "He is arguably the greatest living playwright." },
    { en: "it would appear / seem that", it: "sembrerebbe che (diplomatico)", ex: "It would appear that we have a scheduling conflict." },
    { en: "tend to", it: "tendere a", ex: "Small shops tend to offer more personal service." },
    { en: "up to a point / to some extent", it: "fino a un certo punto / in una certa misura", ex: "That is true to some extent." },
    { en: "broadly speaking / on the whole", it: "in linea di massima / nel complesso", ex: "On the whole, the experiment was successful." },
    { en: "allegedly / reportedly", it: "stando alle accuse / secondo quanto riferito", ex: "The painting was allegedly bought in Geneva." },
    { en: "presume / assume", it: "presumere / dare per scontato", ex: "I presume you've read the briefing." },
    { en: "overstate / exaggerate", it: "esagerare / sopravvalutare", ex: "It is easy to overstate the impact of a single study." },
    { en: "discrepancy", it: "discrepanza / incongruenza", ex: "There appears to be a discrepancy between the two reports." }
  ],
  exercises: [
    { type: "choice", q: "Don't worry about your interview tomorrow — with your experience, you're ___ to make a great impression!", options: ["bound", "arguably", "tended"], answer: 0, explain: "<b>be bound to + infinito</b> = essere destinato sicuramente a." },
    { type: "choice", q: "What you say is true; in fact, you ___ well be right about the causes.", options: ["can", "may", "bound"], answer: 1, explain: "Locuzione fissa per forte possibilità: <b>may well / might well / could well</b>." },
    { type: "choice", q: "Dante is ___ the most influential poet in Italian literature.", options: ["bound", "arguably", "likely"], answer: 1, explain: "Prima di un superlativo per indicare una tesi ampiamente condivisibile si usa <b>arguably</b>." },
    { type: "choice", q: "Which is the most polite and diplomatic way to point out an invoice error?", options: ["You calculated the total wrong.", "It would appear that there is a slight discrepancy in the total.", "This invoice is completely false."], answer: 1, explain: "L'uso di <b>It would appear that...</b> e <i>slight discrepancy</i> è il classico hedging diplomatico C1." },
    { type: "fill", q: "People ___ to spend more money when they pay by contactless card. (tendono a)", answer: ["tend"], explain: "Per esprimere una tendenza generale senza generalizzare al 100%: <b>tend to</b>." },
    { type: "fill", q: "I agree with your proposal up to a ___, but I have concerns about the cost.", answer: ["point"], explain: "Espressione fissa: <b>up to a point</b> = fino a un certo punto." },
    { type: "order", words: ["He", "is", "bound", "to", "pass", "the", "driving", "test"], answer: "He is bound to pass the driving test", it: "Passerà sicuramente l'esame di guida." },
    { type: "order", words: ["It", "would", "appear", "that", "there", "is", "a", "mistake"], answer: "It would appear that there is a mistake", it: "Sembrerebbe che ci sia un errore." },
    { type: "order", words: ["You", "may", "well", "find", "that", "she", "agrees"], answer: "You may well find that she agrees", it: "Potresti benissimo scoprire che lei è d'accordo." },
    { type: "translate", it: "È molto probabile che i prezzi aumentino.", answer: ["Prices are very likely to rise", "Prices are highly likely to rise", "Prices are very likely to increase", "It is very likely that prices will rise"], explain: "<b>Prices are (very/highly) likely to rise</b>." },
    { type: "translate", it: "Finirà sicuramente per cambiare idea.", answer: ["He is bound to change his mind", "She is bound to change her mind", "He's bound to change his mind", "She's bound to change her mind"], explain: "<b>He/She is bound to change his/her mind</b>." }
  ],
  reading: {
    title: "Does listening to music really help us study?",
    text: "For decades, students have claimed that listening to music helps them concentrate, and the famous 'Mozart effect' — the idea that classical music makes you smarter — has become part of popular culture. Yet, when we look closely at cognitive psychology research, the picture is far more nuanced.\n\nBroadly speaking, music does not directly increase intelligence. What it does appear to do, however, is improve our mood and alertness before a task. When participants listen to upbeat music that they enjoy prior to studying, they tend to perform better on problem-solving tests simply because they feel more motivated and less stressed.\n\nOn the other hand, playing music *while* reading or writing complex texts may well be counterproductive, especially if the songs have lyrics in a language you understand. Since our brain processes song lyrics in the same working-memory channel used for reading, lyrical music is bound to compete for our attention. Arguably, the best soundtrack for deep analytical work is either gentle instrumental music or complete silence.",
    glossary: [
      { en: "nuanced", it: "sfumato / articolato" },
      { en: "alertness", it: "stato di veglia / prontezza mentale" },
      { en: "upbeat", it: "allegro / ritmato" },
      { en: "prior to", it: "prima di (formale)" },
      { en: "counterproductive", it: "controproducente" },
      { en: "compete for", it: "contendersi / entrare in competizione per" }
    ],
    questions: [
      { q: "According to the text, does music directly increase intelligence?", options: ["Yes, by 50%", "Broadly speaking, no — what it appears to do is improve mood and alertness", "Only heavy metal does"], answer: 1 },
      { q: "Why do participants tend to perform better after listening to music they enjoy?", options: ["Because they feel more motivated and less stressed", "Because the lyrics contain the answers", "Because they sleep less"], answer: 0 },
      { q: "Why is music with lyrics bound to interfere with reading or writing?", options: ["Because the brain processes lyrics in the same working-memory channel used for reading", "Because headphones are uncomfortable", "Because singers sing out of tune"], answer: 0 },
      { q: "What is arguably the best soundtrack for deep analytical work?", options: ["Loud pop songs", "Gentle instrumental music or complete silence", "A television news channel"], answer: 1 }
    ]
  },
  listening: {
    title: "A diplomatic disagreement in a meeting",
    dialogue: [
      { speaker: "A", name: "Mark", text: "Everyone knows that paper books are dead! Within five years, nobody will buy printed novels anymore." },
      { speaker: "B", name: "Clara", text: "Well, Mark, I agree with you up to a point — audiobooks and e-readers have certainly grown fast. However, I think you might be overstating the decline of print." },
      { speaker: "A", name: "Mark", text: "Really? Look at how young people consume everything on screens!" },
      { speaker: "B", name: "Clara", text: "That's true to some extent, yet recent publishing data suggests that under-twenty-fives actually tend to prefer physical books for fiction because they want a break from screens." },
      { speaker: "A", name: "Mark", text: "Hmm, I hadn't seen those figures. So you think bookshops will survive?" },
      { speaker: "B", name: "Clara", text: "Independent bookshops that organize community events are highly likely to thrive. In fact, print and digital may well coexist for decades, just like radio and podcasts!" }
    ],
    questions: [
      { q: "How does Clara respond to Mark's extreme claim about paper books?", options: ["She agrees 100%", "She uses hedging ('I agree up to a point', 'you might be overstating') to disagree politely", "She leaves the room"], answer: 1 },
      { q: "Why do under-25s tend to prefer physical books for fiction, according to recent data?", options: ["Because they don't own phones", "Because they want a break from screens", "Because paper books are free"], answer: 1 },
      { q: "What does Clara predict about print and digital formats?", options: ["They may well coexist for decades", "Digital will disappear tomorrow", "Both will be banned"], answer: 0 }
    ],
    dictation: [
      "I agree with you up to a point.",
      "Young readers tend to prefer physical books.",
      "Print and digital may well coexist for decades."
    ]
  },
  speaking: {
    phrases: [
      "I agree with your point to a certain extent, although the situation is more complex.",
      "It would appear that there has been a slight misunderstanding.",
      "With so much preparation, your presentation is bound to go well.",
      "Artificial intelligence may well transform how we learn foreign languages.",
      "Rome is arguably the most fascinating open-air museum in the world."
    ],
    prompt: "Rispondi in modo sfumato e diplomatico (stile C1) a questa affermazione estrema: 'In ten years, nobody will learn foreign languages anymore because AI translators will do everything.' Usa almeno tre espressioni di hedging (up to a point, tend to, may well, be bound to, arguably, it seems that).",
    model: "I agree with that statement up to a point: AI translators are bound to become faster and more accurate for basic travel needs. However, it seems to me that technology is unlikely to replace the human desire to connect directly with other people. While tourists may well use translation apps for menus, people who work internationally or love other cultures will still tend to learn languages. After all, speaking someone's language is arguably the best way to build real trust."
  },
  conversation: {
    scenario: "Partecipi a una tavola rotonda con un professore britannico che ti sottopone affermazioni provocatorie: rispondi con equilibrio, diplomazia e sfumature C1.",
    aiRole: "Professor Hugh Grantley, a British academic testing your ability to nuance arguments and disagree diplomatically",
    goal: "Evita gli assoluti e usa espressioni C1: up to a point, to some extent, tend to, may well, be bound to, be likely to, arguably, it would appear that.",
    offline: [
      { bot: "Let's test your diplomatic English! First provocative statement: 'Social media has completely destroyed real human friendship.' How do you respond with nuance?", expect: ["up to a point", "extent", "tend to", "may well", "arguably", "appear", "seem", "likely", "whole", "although"], hint: "I agree up to a point: excessive screen time tends to reduce face-to-face meetings, yet social media may well help old friends stay in touch across distances." },
      { bot: "Nicely balanced! Next one: 'University degrees are useless nowadays; only practical experience counts.' Give me your view using 'may well' or 'be likely/bound to'.", expect: ["may well", "might well", "could well", "bound to", "likely", "unlikely", "extent", "point", "tend"], hint: "Practical experience may well be crucial in many jobs, but a university degree is still likely to teach critical thinking and discipline." },
      { bot: "Now imagine I'm a client and I've sent you a table of numbers where the total is clearly wrong. How do you point it out politely using 'It would appear' or 'There seems to be'?", expect: ["it would appear", "it would seem", "there seems to be", "there appears to be", "slight", "discrepancy", "mistake", "error"], hint: "Excuse me, it would appear that there is a slight discrepancy in the final column of the table." },
      { bot: "So delightfully British! Now use 'arguably' to tell me what is the best dish, film, or city in Italy.", expect: ["arguably", "best", "finest", "most", "greatest", "italy", "italian"], hint: "Naples is arguably the undisputed capital of pizza, and its historic centre is one of the liveliest in Europe." },
      { bot: "And finally, what is bound to happen to your English if you keep practising at this level?", expect: ["bound to", "sure to", "likely to", "may well", "fluent", "improve", "confident", "natural"], hint: "If I keep practising regularly, my English is bound to become more natural and confident every month!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "c1-08",
  level: "C1",
  order: 8,
  title: "Idiomi, collocazioni e Phrasal Verbs C1",
  subtitle: "Parlare con la naturalezza di un madrelingua",
  canDo: "Sai comprendere e usare espressioni idiomatiche, collocazioni autentiche e phrasal verbs avanzati per esprimerti in modo brillante e naturale.",
  grammar: {
    title: "Advanced Idioms, Natural Collocations e C1 Phrasal Verbs",
    explanation: [
      "Al vertice del percorso (C1), la differenza tra chi 'parla un inglese grammaticalmente corretto' e chi 'suona davvero naturale come un madrelingua colto' sta in tre elementi: le <b>collocazioni</b> (le parole che in inglese 'si attraggono' per natura), gli <b>idiomi</b> (espressioni figurate) e i <b>phrasal verbs astratti</b>.",
      "Le <b>collocazioni (collocations)</b> sono combinazioni fisse di parole: in italiano diciamo 'fare uno sforzo, fare una scelta, pioggia forte, delusione profonda'; in inglese non si sceglie a caso tra <i>make/do</i> o <i>strong/heavy</i>, ma si dice <b>make an effort</b>, <b>make a choice</b>, <b>heavy rain</b> (mai <i>strong rain</i>!), <b>bitter disappointment</b>, <b>reach a consensus</b>, <b>pose a threat</b>, <b>vivid imagination</b>, <b>vast majority</b>.",
      "Gli <b>idiomi (idioms)</b> e i <b>phrasal verbs C1</b> danno colore e sintesi immediata al discorso: invece di <i>We agree completely</i> puoi dire <b>We see eye to eye</b>; invece di <i>Wait before deciding</i> puoi dire <b>Let's play it by ear</b> ('improvvisiamo a seconda di come va'); invece di <i>It has both advantages and disadvantages</i> puoi dire <b>It's a double-edged sword</b> ('è un'arma a doppio taglio'). Usali con misura — uno o due in una conversazione — e il tuo inglese farà un salto di qualità straordinario!"
    ],
    tables: [
      {
        caption: "Collocazioni e Idiomi C1 ad altissima frequenza nel mondo reale",
        headers: ["Categoria", "Espressione inglese", "Significato / Equivalente italiano", "Esempio naturale"],
        rows: [
          ["Idioma", "see eye to eye (with sb)", "essere pienamente d'accordo / pensarla uguale", "We don't always see eye to eye on politics."],
          ["Idioma", "play it by ear", "improvvisare / decidere sul momento", "We haven't booked a restaurant — let's play it by ear."],
          ["Idioma", "hit the nail on the head", "centrare il punto / cogliere nel segno", "I think Elena hit the nail on the head with her comment."],
          ["Idioma", "a blessing in disguise / a silver lining", "un male che vien per nuocere / il lato positivo", "Losing that job turned out to be a blessing in disguise."],
          ["Phrasal C1", "come up with / brush up on / live up to", "farsi venire in mente / rispolverare / essere all'altezza di", "The film didn't live up to my expectations."],
          ["Collocazione", "heavy rain/traffic, bitter disappointment, reach a consensus", "pioggia/traffico intenso, amara delusione, trovare un accordo", "After hours of debate, the committee reached a consensus."]
        ]
      }
    ],
    examples: [
      { en: "Before my trip to Dublin, I decided to brush up on my English idioms.", it: "Prima del mio viaggio a Dublino, ho deciso di dare una rispolverata ai modi di dire inglesi." },
      { en: "Artificial intelligence is a double-edged sword: it boosts productivity, but it also raises ethical questions.", it: "L'intelligenza artificiale è un'arma a doppio taglio: aumenta la produttività, ma solleva anche questioni etiche." },
      { en: "Let's not jump the gun — we should wait for the official results.", it: "Non precorriamo i tempi — dovremmo aspettare i risultati ufficiali." },
      { en: "The new exhibition in Venice really lived up to the hype.", it: "La nuova mostra a Venezia è stata davvero all'altezza delle grandi aspettative." },
      { en: "To cut a long story short, we managed to catch the last ferry by thirty seconds!", it: "Per farla breve, siamo riusciti a prendere l'ultimo traghetto per trenta secondi!" },
      { en: "When it comes to negotiations, she never beats around the bush.", it: "Quando si tratta di negoziati, non mena mai il can per l'aia (va dritta al punto)." }
    ],
    tips: [
      "Attenzione alle collocazioni con gli aggettivi: in inglese la pioggia, il traffico e un fumatore sono <b>heavy</b> (<i>heavy rain, heavy traffic, a heavy smoker</i> ✅), mentre il vento, il caffè o un accento sono <b>strong</b> (<i>strong wind, strong coffee, a strong accent</i> ✅).",
      "Non tradurre i modi di dire parola per parola dall'italiano: 'Non vedo l'ora' è <i>I can't wait / I look forward to</i>; 'Prendere due piccioni con una fava' è <b>kill two birds with one stone</b>; 'Acqua passata' è <b>water under the bridge</b>.",
      "Un phrasal verb a 3 parole indispensabile al livello C1: <b>live up to</b> ('essere all'altezza di': <i>live up to expectations / one's reputation</i>)."
    ]
  },
  vocabulary: [
    { en: "see eye to eye", it: "andare pienamente d'accordo / avere la stessa visione", ex: "My sister and I see eye to eye on most things." },
    { en: "play it by ear", it: "decidere sul momento / andare a orecchio", ex: "If we're tired tomorrow, we'll just play it by ear." },
    { en: "hit the nail on the head", it: "centrare il punto in pieno", ex: "You've hit the nail on the head!" },
    { en: "beat around the bush", it: "girarci intorno / menare il can per l'aia", ex: "Don't beat around the bush — tell me what happened." },
    { en: "a blessing in disguise", it: "un male che si rivela una fortuna", ex: "Missing that train was a blessing in disguise." },
    { en: "a double-edged sword", it: "un'arma a doppio taglio", ex: "Fame can be a double-edged sword." },
    { en: "once in a blue moon", it: "ogni morte di papa / rarissimamente", ex: "He only eats fast food once in a blue moon." },
    { en: "brush up on", it: "ripassare / rispolverare (una lingua o abilità)", ex: "I need to brush up on my French." },
    { en: "live up to (expectations)", it: "essere all'altezza di (le aspettative)", ex: "Did the restaurant live up to your expectations?" },
    { en: "come up with", it: "escogitare / farsi venire in mente (un'idea)", ex: "She came up with a brilliant solution." },
    { en: "put up with", it: "tollerare / sopportare", ex: "I don't know how you put up with that noise." },
    { en: "cut a long story short", it: "per farla breve", ex: "To cut a long story short, we got the contract!" }
  ],
  exercises: [
    { type: "choice", q: "We were delayed for two hours because of ___ rain on the motorway.", options: ["strong", "heavy", "big"], answer: 1, explain: "Collocazione fissa: con <i>rain, snow, traffic</i> si usa sempre <b>heavy</b>." },
    { type: "choice", q: "I haven't made a rigid itinerary for our weekend in Rome; let's just ___.", options: ["beat around the bush", "play it by ear", "hit the roof"], answer: 1, explain: "<b>play it by ear</b> = improvvisare / decidere sul momento a seconda della situazione." },
    { type: "choice", q: "Everyone praised the film, and I must say it really ___ up to the hype!", options: ["lived", "came", "brushed"], answer: 0, explain: "<b>live up to</b> = essere all'altezza di (aspettative, fama)." },
    { type: "choice", q: "When Marco said the real problem was trust, he really hit the ___ on the head.", options: ["hammer", "nail", "pin"], answer: 1, explain: "Idioma: <b>hit the nail on the head</b> ('colpire il chiodo sulla testa' = centrare il punto)." },
    { type: "fill", q: "I'm taking an intensive course to ___ up on my spoken English before the conference.", answer: ["brush"], explain: "<b>brush up on</b> = rispolverare / rinfrescare una competenza." },
    { type: "fill", q: "My boss and I don't always see ___ to eye, but we respect each other.", answer: ["eye"], explain: "Idioma: <b>see eye to eye</b> = essere della stessa opinione." },
    { type: "order", words: ["Missing", "that", "flight", "was", "a", "blessing", "in", "disguise"], answer: "Missing that flight was a blessing in disguise", it: "Perdere quel volo è stata una fortuna sotto mentite spoglie." },
    { type: "order", words: ["Please", "don't", "beat", "around", "the", "bush", "with", "me"], answer: "Please don't beat around the bush with me", it: "Per favore non girarci intorno con me." },
    { type: "order", words: ["The", "hotel", "didn't", "live", "up", "to", "our", "expectations"], answer: "The hotel didn't live up to our expectations", it: "L'hotel non è stato all'altezza delle nostre aspettative." },
    { type: "translate", it: "Per farla breve, tutto è andato bene.", answer: ["To cut a long story short everything went well", "To cut a long story short, everything went well", "To make a long story short, everything went well"], explain: "<b>To cut a long story short, everything went well</b>." },
    { type: "translate", it: "Devo dare una rispolverata al mio inglese.", answer: ["I need to brush up on my English", "I have to brush up on my English", "I must brush up on my English"], explain: "<b>brush up on my English</b>." }
  ],
  reading: {
    title: "Why idioms are the soul of a language",
    text: "When you reach an advanced level in a foreign language, grammar rules are no longer your biggest hurdle; what truly separates textbook English from authentic everyday speech is idiomatic language. Native speakers use idioms, phrasal verbs and fixed collocations almost unconsciously in both casual chats and boardroom meetings.\n\nConsider how metaphors reflect a culture's history. British English is full of expressions drawn from sailing, weather and theatre: when you adapt to circumstances without a fixed plan, you 'play it by ear' (originally a musical term); when you wait for a crisis to pass, you 'weather the storm'; and when someone reveals a secret by mistake, they 'let the cat out of the bag'.\n\nOf course, using idioms can be a double-edged sword. If you force ten old-fashioned proverbs into a two-minute conversation, you will sound unnatural! The secret is to master the expressions that native speakers actually use every day — and before you know it, they will become second nature.",
    glossary: [
      { en: "hurdle", it: "ostacolo" },
      { en: "boardroom", it: "sala del consiglio d'amministrazione" },
      { en: "weather the storm", it: "superare la tempesta / resistere a una crisi" },
      { en: "let the cat out of the bag", it: "svelare un segreto per sbaglio" },
      { en: "old-fashioned", it: "antiquato / fuori moda" },
      { en: "second nature", it: "una seconda natura / spontaneo" }
    ],
    questions: [
      { q: "What truly separates textbook English from authentic everyday speech at an advanced level?", options: ["Knowing the alphabet", "Idiomatic language, phrasal verbs and natural collocations", "Speaking very loudly"], answer: 1 },
      { q: "Where does the expression 'play it by ear' originally come from?", options: ["From music (playing without sheet music)", "From football", "From cooking"], answer: 0 },
      { q: "What does 'let the cat out of the bag' mean?", options: ["Buy a pet", "Reveal a secret by mistake", "Go shopping"], answer: 1 },
      { q: "Why does the author say using idioms can be a 'double-edged sword'?", options: ["Because forcing too many old-fashioned proverbs into a short chat sounds unnatural", "Because idioms are illegal", "Because nobody understands them"], answer: 0 }
    ]
  },
  listening: {
    title: "Catching up over a pint in London",
    dialogue: [
      { speaker: "A", name: "Hannah", text: "So, Lorenzo, how was your first month at the London office? Did it live up to your expectations?" },
      { speaker: "B", name: "Lorenzo", text: "Honestly, yes! At the beginning I was a bit nervous, so I spent the week before my flight brushing up on my business English." },
      { speaker: "A", name: "Hannah", text: "How do you get on with your new team director?" },
      { speaker: "B", name: "Lorenzo", text: "Really well! She never beats around the bush, which I appreciate, and we see eye to eye on how to organize the project." },
      { speaker: "A", name: "Hannah", text: "Didn't you tell me you originally applied for a different role in Manchester?" },
      { speaker: "B", name: "Lorenzo", text: "I did! At the time, not getting the Manchester job was a bitter disappointment. But to cut a long story short, the London team called me two days later — so it turned out to be a blessing in disguise!" }
    ],
    questions: [
      { q: "What did Lorenzo do the week before his flight to London?", options: ["He brushed up on his business English", "He went skiing", "He quit his job"], answer: 0 },
      { q: "What does Lorenzo appreciate about his new team director?", options: ["She never beats around the bush and they see eye to eye", "She never comes to the office", "She speaks Italian"], answer: 0 },
      { q: "Why was not getting the Manchester job 'a blessing in disguise'?", options: ["Because he didn't want to work", "Because two days later the London team offered him this great role", "Because Manchester closed"], answer: 1 }
    ],
    dictation: [
      "Did it live up to your expectations?",
      "She never beats around the bush.",
      "It turned out to be a blessing in disguise!"
    ]
  },
  speaking: {
    phrases: [
      "I think you've hit the nail on the head with that observation.",
      "We haven't planned every detail of the trip — we'll just play it by ear.",
      "Not getting that flat turned out to be a blessing in disguise.",
      "The concert was good, though it didn't quite live up to the hype.",
      "To cut a long story short, everything worked out in the end."
    ],
    prompt: "Racconta un'esperienza personale (un imprevisto che si è rivelato positivo, un viaggio o un film/ristorante molto atteso) usando almeno tre espressioni idiomatiche o phrasal verbs di questa unità (es. a blessing in disguise, live up to expectations, play it by ear, to cut a long story short, brush up on).",
    model: "Last summer we booked a holiday on a Greek island without planning a strict schedule, because we wanted to play it by ear. On the second day, heavy rain forced us to cancel our boat trip. At first it was a bitter disappointment, but it turned out to be a blessing in disguise! We visited a tiny mountain village instead, and the local tavern more than lived up to our expectations."
  },
  conversation: {
    scenario: "Fai una chiacchierata finale di livello C1 in un pub di Londra con un'amica madrelingua, sfoggiando idiomi, collocazioni e phrasal verbs naturali.",
    aiRole: "Charlotte, a warm, witty Londoner celebrating your journey from A1 to C1 over a drink",
    goal: "Usa espressioni idiomatiche e phrasal verbs C1 (play it by ear, live up to expectations, a blessing in disguise, see eye to eye, hit the nail on the head, brush up on, cut a long story short).",
    offline: [
      { bot: "Cheers! Congratulations on reaching the very last unit of C1! Tell me: why did you decide to brush up on your English in the first place?", expect: ["brush up", "improve", "learn", "work", "travel", "speak", "confidence", "fluent", "career"], hint: "I wanted to brush up on my English to feel completely confident when travelling and working internationally." },
      { bot: "Has this journey from A1 to C1 lived up to your expectations?", expect: ["lived up", "live up", "expectations", "hype", "definitely", "yes", "more than"], hint: "Yes, it has definitely lived up to my expectations — and I've learned lots of natural expressions!" },
      { bot: "Tell me about a time in your life when something that seemed negative at first turned out to be 'a blessing in disguise'!", expect: ["blessing in disguise", "cut a long story short", "turned out", "missed", "lost", "didn't", "end", "better"], hint: "To cut a long story short, a few years ago I missed a train, and on the next one I met a person who became a dear friend — it was a real blessing in disguise!" },
      { bot: "I love that! When you travel or plan a weekend, do you like planning every single minute or do you prefer to 'play it by ear'?", expect: ["play it by ear", "plan", "double-edged", "depends", "flexible", "both"], hint: "I usually book the hotel in advance, but during the day I prefer to play it by ear." },
      { bot: "Someone once said that learning another language gives you a second soul. Do you think they 'hit the nail on the head'?", expect: ["hit the nail", "eye to eye", "agree", "absolutely", "true", "head", "culture"], hint: "They really hit the nail on the head! I see eye to eye with that idea completely." }
    ]
  }
});
