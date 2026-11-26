window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

// ===================== B2-01 – Narrative tenses =====================
CURRICULUM_UNITS.push({
  id: "b2-01",
  level: "B2",
  order: 1,
  title: "I tempi narrativi",
  subtitle: "Racconti e aneddoti",
  canDo: "Sai raccontare un aneddoto in modo vivace, collocando con precisione gli eventi nel tempo con past simple, past continuous, past perfect simple e continuous.",

  grammar: {
    title: "Past simple, past continuous, past perfect simple e continuous",
    explanation: [
      "Quando raccontiamo una storia in inglese usiamo quattro tempi, detti <b>narrative tenses</b>. Ognuno ha un ruolo preciso: il <b>past simple</b> fa avanzare la storia (gli eventi principali, uno dopo l'altro), il <b>past continuous</b> descrive lo sfondo (azioni in corso in quel momento), il <b>past perfect simple</b> ci porta <i>indietro</i> a un evento precedente, e il <b>past perfect continuous</b> indica un'azione che <i>era in corso da un po'</i> prima di un momento del passato.",
      "<b>Past simple</b> (<code>walked, went, saw</code>): azioni concluse in sequenza. <i>I opened the door, turned on the light and screamed.</i> In italiano qui useremmo il passato prossimo o il passato remoto: in inglese il past simple copre entrambi. Attenzione: con un tempo concluso (<i>yesterday, in 2019, last week</i>) <b>non</b> si usa il present perfect.",
      "<b>Past continuous</b> (<code>was/were + -ing</code>): corrisponde spesso al nostro <b>imperfetto</b> di azione in corso (<i>stavo camminando, pioveva</i>). Si usa per lo sfondo e per un'azione interrotta da un'altra: <i>I <b>was walking</b> home when it <b>started</b> to rain.</i> Attenzione però: l'imperfetto italiano di abitudine (<i>da piccolo giocavo a calcio</i>) <b>non</b> si traduce con il past continuous, ma con past simple, <i>used to</i> o <i>would</i>.",
      "<b>Past perfect simple</b> (<code>had + participio passato</code>): è il nostro <b>trapassato prossimo</b> (<i>avevo mangiato, era partito</i>). Serve per chiarire che un'azione è avvenuta <b>prima</b> di un altro momento passato: <i>When I arrived at the station, the train <b>had</b> already <b>left</b>.</i> (= il treno è partito prima del mio arrivo). Confronta: <i>When I arrived, the train left</i> = il treno è partito <i>dopo</i> (o nel momento in cui) sono arrivato. Nota: in inglese il past perfect si forma <b>sempre</b> con <i>had</i>, anche dove in italiano usiamo <i>essere</i> (<i>era partito</i> = <i>had left</i>).",
      "<b>Past perfect continuous</b> (<code>had been + -ing</code>): sottolinea la <b>durata</b> di un'azione fino a un momento del passato, spesso con <i>for</i> e <i>since</i>, oppure spiega un risultato visibile: <i>She was exhausted because she <b>had been working</b> all night.</i> In italiano spesso usiamo l'imperfetto con <i>da</i>: <i>Aspettavo da due ore quando è arrivato</i> = <i>I <b>had been waiting</b> for two hours when he arrived.</i>",
      "Parole chiave utili per raccontare: <i>when, while, as</i> (mentre), <i>as soon as</i> (non appena), <i>by the time</i> (quando ormai), <i>already, just, never ... before</i> (con il past perfect), <i>suddenly, all of a sudden, eventually</i> (alla fine), <i>in the end</i>. Se la sequenza è già chiara (es. con <i>after</i> o <i>before</i>), il past perfect è facoltativo: <i>After I (had) finished, I went out.</i>"
    ],
    tables: [
      {
        caption: "I quattro tempi narrativi",
        headers: ["Tempo", "Forma", "Uso nel racconto", "Esempio"],
        rows: [
          ["Past simple", "verbo al passato (-ed / irregolare)", "eventi principali in sequenza", "He picked up the phone."],
          ["Past continuous", "was/were + -ing", "sfondo, azione in corso o interrotta", "It was raining heavily."],
          ["Past perfect simple", "had + participio", "evento precedente a un altro passato", "She had never seen snow before."],
          ["Past perfect continuous", "had been + -ing", "azione prolungata fino a un momento passato", "They had been driving for hours."]
        ]
      },
      {
        caption: "Stessa frase, significato diverso",
        headers: ["Frase", "Cosa è successo"],
        rows: [
          ["When we got there, the film started.", "Siamo arrivati e poi è iniziato il film."],
          ["When we got there, the film was starting.", "Il film stava iniziando proprio in quel momento."],
          ["When we got there, the film had started.", "Il film era già iniziato prima del nostro arrivo."],
          ["When we got there, they had been queuing for an hour.", "Erano in coda già da un'ora."]
        ]
      }
    ],
    examples: [
      { en: "I was having a shower when the doorbell rang.", it: "Stavo facendo la doccia quando ha suonato il campanello." },
      { en: "By the time the police arrived, the thieves had escaped.", it: "Quando è arrivata la polizia, i ladri erano ormai scappati." },
      { en: "She had been living in London for ten years before she moved to Dublin.", it: "Viveva a Londra da dieci anni prima di trasferirsi a Dublino." },
      { en: "I'd never tasted anything so delicious before.", it: "Non avevo mai assaggiato nulla di così buono prima." },
      { en: "While we were walking along the beach, we found an old bottle.", it: "Mentre passeggiavamo sulla spiaggia, abbiamo trovato una vecchia bottiglia." },
      { en: "His eyes were red because he had been crying.", it: "Aveva gli occhi rossi perché aveva pianto." },
      { en: "As soon as I had sent the email, I realised I had made a mistake.", it: "Non appena ho inviato l'email, mi sono reso conto di aver fatto un errore." },
      { en: "The sun was shining and the birds were singing as we set off.", it: "Splendeva il sole e gli uccelli cantavano mentre partivamo." }
    ],
    tips: [
      "Errore tipico: <b>When I arrived, the train already left</b> ❌ → <b>When I arrived, the train had already left</b> ✅ (era già partito = past perfect).",
      "Il past perfect si fa sempre con <b>had</b>: <b>She was gone home</b> ❌ → <b>She had gone home</b> ✅ (era andata a casa).",
      "Imperfetto di abitudine ≠ past continuous: <b>When I was a child I was playing football every day</b> ❌ → <b>When I was a child I played / used to play football every day</b> ✅",
      "<b>I was waiting since two hours</b> ❌ → <b>I had been waiting for two hours</b> ✅: con la durata fino a un momento passato si usa il past perfect continuous + <b>for</b>."
    ]
  },

  vocabulary: [
    { en: "anecdote", it: "aneddoto", ex: "My grandfather loves telling anecdotes about his time in the army." },
    { en: "all of a sudden", it: "all'improvviso", ex: "All of a sudden, the lights went out." },
    { en: "to turn out", it: "rivelarsi, risultare", ex: "The stranger turned out to be my old school friend." },
    { en: "to realise", it: "rendersi conto", ex: "I realised I had left my keys in the car." },
    { en: "eventually", it: "alla fine, finalmente (NON 'eventualmente')", ex: "We got lost twice, but eventually we found the hotel." },
    { en: "to burst out laughing", it: "scoppiare a ridere", ex: "When she saw my hat, she burst out laughing." },
    { en: "to set off", it: "partire, mettersi in viaggio", ex: "We set off early in the morning to avoid the traffic." },
    { en: "to get stuck", it: "rimanere bloccato", ex: "We got stuck in a lift for almost an hour." },
    { en: "a narrow escape", it: "uno scampato pericolo", ex: "Nobody was hurt, but it was a narrow escape." },
    { en: "to make it", it: "farcela, arrivare in tempo", ex: "We ran all the way and just made it to the gate." },
    { en: "embarrassing", it: "imbarazzante", ex: "It was the most embarrassing moment of my life." },
    { en: "to overhear", it: "sentire per caso", ex: "I overheard two people talking about me on the bus." },
    { en: "by the time", it: "quando (ormai), entro il momento in cui", ex: "By the time we got to the cinema, the film had started." },
    { en: "to recall", it: "ricordare, rievocare", ex: "I can't recall exactly what happened next." },
    { en: "to look back on", it: "ripensare a (il passato)", ex: "Looking back on it now, it was actually quite funny." }
  ],

  exercises: [
    { type: "choice", q: "I ___ TV when I heard a strange noise in the kitchen.", options: ["watched", "was watching", "had watched"], answer: 1,
      explain: "Azione in corso (sfondo) interrotta da un'altra: <b>past continuous</b>." },
    { type: "choice", q: "When we reached the stadium, the match ___. We missed the first ten minutes.", options: ["had already started", "already started", "was already starting"], answer: 0,
      explain: "La partita è iniziata <i>prima</i> del nostro arrivo: <b>past perfect</b> (era già iniziata)." },
    { type: "fill", q: "She was tired because she ___ all day. (work)", answer: ["had been working", "'d been working"],
      explain: "Azione prolungata che spiega uno stato nel passato: <b>past perfect continuous</b> (had been + -ing)." },
    { type: "fill", q: "I ___ never flown before, so I was quite nervous on the plane. (have)", answer: ["had", "'d"],
      explain: "Esperienza precedente a un momento passato: <b>had</b> never flown (non avevo mai volato)." },
    { type: "choice", q: "While Tom ___ dinner, his wife was setting the table.", options: ["cooked", "had cooked", "was cooking"], answer: 2,
      explain: "Due azioni in corso contemporaneamente con <i>while</i>: <b>past continuous</b>." },
    { type: "order", words: ["the", "had", "left", "When", "arrived", "bus", "I", "already"], answer: "When I arrived the bus had already left",
      it: "Quando sono arrivato, l'autobus era già partito." },
    { type: "fill", q: "By the time the ambulance arrived, the man ___ consciousness. (regain)", answer: ["had regained", "'d regained", "had already regained"],
      explain: "<i>By the time</i> + evento precedente: <b>past perfect</b>." },
    { type: "choice", q: "As a child, I ___ to the seaside every summer with my grandparents.", options: ["was going", "went", "had been going"], answer: 1,
      explain: "Abitudine nel passato (imperfetto italiano 'andavo'): <b>past simple</b> o <i>used to go</i>, non past continuous." },
    { type: "order", words: ["for", "We", "waiting", "been", "hours", "had", "two"], answer: "We had been waiting for two hours",
      it: "Aspettavamo da due ore." },
    { type: "translate", it: "Mentre guidavo verso casa, ho visto un incidente.", answer: ["While I was driving home I saw an accident", "While I was driving home, I saw an accident", "I saw an accident while I was driving home", "As I was driving home I saw an accident", "As I was driving home, I saw an accident"],
      explain: "Sfondo = past continuous (<i>was driving</i>), evento puntuale = past simple (<i>saw</i>)." },
    { type: "translate", it: "Mi sono reso conto che avevo dimenticato il passaporto.", answer: ["I realised I had forgotten my passport", "I realized I had forgotten my passport", "I realised that I had forgotten my passport", "I realized that I had forgotten my passport", "I realised I'd forgotten my passport", "I realized I'd forgotten my passport", "I realised that I'd forgotten my passport", "I realized that I'd forgotten my passport"],
      explain: "'Avevo dimenticato' = trapassato prossimo = <b>past perfect</b> (had forgotten)." },
    { type: "translate", it: "Erano esausti perché correvano da un'ora.", answer: ["They were exhausted because they had been running for an hour", "They were exhausted because they'd been running for an hour", "They were exhausted because they had been running for one hour", "They were exhausted because they'd been running for one hour"],
      explain: "Durata fino a un momento passato + risultato visibile: <b>past perfect continuous</b> + <i>for</i>." }
  ],

  reading: {
    title: "The worst first day ever",
    text: "I'll never forget my first day at my new job in Manchester. I had been preparing for it for weeks: I had ironed my best shirt, I had studied the company website and I had even practised my introduction in front of the mirror. Nothing, I thought, could go wrong.\n\nThe night before, however, I had been so nervous that I hadn't slept at all, and when my alarm went off I was dreaming peacefully. I switched it off and fell asleep again. When I finally opened my eyes, it was already half past eight. I jumped out of bed, got dressed in two minutes and ran out of the house.\n\nIt was pouring with rain and, of course, I had left my umbrella at home. While I was running to the station, a bus drove through a huge puddle and soaked me from head to toe. By the time I reached the office, I looked as if I had been swimming in my clothes.\n\nThe receptionist gave me a strange look and showed me into a meeting room. Five people were sitting around a table, and they had obviously been waiting for me. I apologised and started my carefully prepared introduction, but after a few sentences I realised that everyone was trying not to laugh. Eventually, a young woman pointed at my feet. In my hurry I had put on one black shoe and one brown one.\n\nFor a moment there was silence, and then the whole room burst out laughing, including me. It turned out to be the best ice-breaker I could have hoped for. Looking back on it now, I'm almost grateful that everything had gone so wrong that morning.",
    glossary: [
      { en: "to iron", it: "stirare" },
      { en: "to go off (alarm)", it: "suonare (sveglia)" },
      { en: "pouring with rain", it: "piovere a dirotto" },
      { en: "puddle", it: "pozzanghera" },
      { en: "soaked", it: "fradicio, inzuppato" },
      { en: "to apologise", it: "scusarsi" },
      { en: "ice-breaker", it: "qualcosa che rompe il ghiaccio" },
      { en: "grateful", it: "grato" }
    ],
    questions: [
      { q: "Why did the writer oversleep?", options: ["His alarm didn't go off.", "He had been awake all night because of nerves.", "He had gone to bed very late after a party."], answer: 1 },
      { q: "What happened on the way to the station?", options: ["He lost his umbrella.", "He fell into a puddle.", "A bus splashed him with water."], answer: 2 },
      { q: "When he entered the meeting room, his colleagues...", options: ["had already been waiting for him.", "were just arriving.", "had left."], answer: 0 },
      { q: "Why were people trying not to laugh?", options: ["His introduction was funny.", "He was wearing two different shoes.", "His shirt wasn't ironed."], answer: 1 },
      { q: "How does the writer feel about the episode now?", options: ["Still very embarrassed.", "Angry with the bus driver.", "Almost grateful it happened."], answer: 2 }
    ]
  },

  listening: {
    title: "You'll never guess what happened",
    dialogue: [
      { speaker: "A", name: "Emma", text: "Hey, Luca! You look exhausted. What happened?" },
      { speaker: "B", name: "Luca", text: "Oh, you'll never guess. I got stuck in a lift last night." },
      { speaker: "A", name: "Emma", text: "No way! Where were you?" },
      { speaker: "B", name: "Luca", text: "At my friend's building. I'd been visiting him and I was going down to the car park." },
      { speaker: "A", name: "Emma", text: "And then what?" },
      { speaker: "B", name: "Luca", text: "Well, all of a sudden the lift stopped between two floors and the lights went out." },
      { speaker: "A", name: "Emma", text: "That's terrifying! Did you have your phone with you?" },
      { speaker: "B", name: "Luca", text: "Yes, but the battery was almost dead, because I'd been using it all afternoon." },
      { speaker: "A", name: "Emma", text: "Oh no. So how did you get out?" },
      { speaker: "B", name: "Luca", text: "I pressed the alarm button. By the time the engineer arrived, I'd been sitting in the dark for over an hour." },
      { speaker: "A", name: "Emma", text: "You poor thing! Had that ever happened to you before?" },
      { speaker: "B", name: "Luca", text: "Never! And now I think I'll take the stairs for a while." }
    ],
    questions: [
      { q: "What was Luca doing when the lift stopped?", options: ["He was going up to his friend's flat.", "He was going down to the car park.", "He was waiting for the engineer."], answer: 1 },
      { q: "Why was his phone battery almost dead?", options: ["He had been using it all afternoon.", "He had forgotten to charge it for days.", "He had dropped it in the lift."], answer: 0 },
      { q: "How long had he been in the lift when help arrived?", options: ["About half an hour.", "Exactly one hour.", "More than an hour."], answer: 2 },
      { q: "Had Luca been stuck in a lift before?", options: ["Yes, once.", "No, never.", "Yes, several times."], answer: 1 }
    ],
    dictation: [
      "I'd been visiting him and I was going down to the car park.",
      "All of a sudden the lift stopped between two floors.",
      "By the time the engineer arrived, I'd been sitting in the dark for over an hour."
    ]
  },

  speaking: {
    phrases: [
      "I was walking home when I heard someone calling my name.",
      "By the time we got to the station, the last train had already left.",
      "She had been working all night, so she was completely exhausted.",
      "I'd never seen anything like it before.",
      "Looking back on it now, it was actually quite funny."
    ],
    prompt: "Racconta un aneddoto reale o inventato (un viaggio andato male, un momento imbarazzante, un incontro inaspettato). Descrivi lo sfondo, la sequenza degli eventi e qualcosa che era successo prima. Usa tutti e quattro i tempi narrativi.",
    model: "A couple of years ago I was travelling to Lisbon for a friend's wedding. I had been looking forward to it for months. On the morning of the flight it was raining heavily and the traffic was terrible. By the time I got to the airport, the check-in desk had closed. I was about to give up when a member of staff told me the flight had been delayed by an hour. I had been running so fast that I could hardly breathe, but eventually I made it onto the plane. Looking back on it, it was a narrow escape!"
  },

  conversation: {
    scenario: "Sei al pub con un amico inglese che ti chiede di raccontare la cosa più strana o imbarazzante che ti sia mai successa.",
    aiRole: "Jack, a curious and friendly British friend chatting with you in a pub, who keeps asking follow-up questions about your story",
    goal: "Racconta un aneddoto completo usando past simple, past continuous e past perfect (simple e continuous).",
    offline: [
      { bot: "So, tell me: what's the most embarrassing thing that's ever happened to you?", expect: ["was", "were", "happened", "once", "ago", "had"], hint: "Well, a few years ago I was having dinner with my girlfriend's parents for the first time." },
      { bot: "Ha! Go on. What were you doing when it happened?", expect: ["was", "were", "-ing", "ing"], hint: "I was telling a joke and waving my hands around." },
      { bot: "Oh no. And then what happened?", expect: ["then", "suddenly", "knocked", "fell", "dropped", "spilt", "spilled", "broke"], hint: "Suddenly I knocked over a glass of red wine onto her mother's white dress." },
      { bot: "Disaster! Had you met her parents before that evening?", expect: ["had", "never", "hadn't", "before", "no", "yes"], hint: "No, I'd never met them before, and I had been worrying about it all week." },
      { bot: "How did they react in the end?", expect: ["laughed", "eventually", "in the end", "turned out", "fine", "angry", "were"], hint: "In the end her mother burst out laughing, and it turned out she hated that dress anyway!" },
      { bot: "Brilliant story! How do you feel about it now?", expect: ["now", "funny", "looking back", "laugh", "embarrassed"], hint: "Looking back on it now, I think it's really funny." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b2-02",
  level: "B2",
  order: 2,
  title: "Third e Mixed Conditionals",
  subtitle: "Scelte di vita, bivi e rimpianti",
  canDo: "Sai fare ipotesi sul passato ('Se avessi saputo...') e collegare una causa passata a un effetto presente.",
  grammar: {
    title: "Third Conditional e Mixed Conditionals",
    explanation: [
      "Il <b>Third Conditional</b> (periodo ipotetico del 3º tipo, dell'irrealtà nel passato) si usa per immaginare come sarebbero andate le cose se il passato fosse stato diverso: <b>If + Past perfect (had + participio)</b> nella subordinata, e <b>would / could / might + have + participio</b> nella principale: <i>If I had set an alarm, I wouldn't have missed the flight</i>.",
      "I <b>Mixed Conditionals</b> mescolano il 2º e il 3º tipo quando la condizione e la conseguenza appartengono a tempi diversi. Il caso più frequente è <b>Condizione nel passato (3º tipo) → Conseguenza nel presente (2º tipo)</b>: <b>If + Past perfect, would + verbo base (now)</b>: <i>If I had accepted that job in Berlin, I would live in Germany now</i> ('Se avessi accettato quel lavoro allora, oggi vivrei in Germania').",
      "Esiste anche l'incrocio inverso: <b>Condizione permanente nel presente (2º tipo) → Conseguenza nel passato (3º tipo)</b>: <b>If + Past simple, would have + participio</b>: <i>If I weren't afraid of heights, I would have climbed the tower with you yesterday</i>."
    ],
    tables: [
      {
        caption: "Third Conditional e Mixed Conditionals a confronto",
        headers: ["Tipo", "If-clause (condizione)", "Main clause (conseguenza)", "Esempio"],
        rows: [
          ["Third (Passato → Passato)", "If + had + participio", "would / could / might + have + part.", "If you had called me, I would have picked you up."],
          ["Mixed A (Passato → Presente)", "If + had + participio (allora)", "would + verbo base (adesso)", "If I had slept more last night, I wouldn't be so tired now."],
          ["Mixed B (Presente → Passato)", "If + Past simple (in generale)", "would have + participio (allora)", "If she spoke Spanish, she would have got that job in Madrid."]
        ]
      }
    ],
    examples: [
      { en: "If we hadn't taken a taxi, we would have missed the beginning of the opera.", it: "Se non avessimo preso un taxi, avremmo perso l'inizio dell'opera." },
      { en: "What would you have done if you had been in my position?", it: "Cosa avresti fatto se fossi stato al mio posto?" },
      { en: "She might have passed the exam if she had revised more thoroughly.", it: "Avrebbe potuto passare l'esame se avesse ripassato più a fondo." },
      { en: "If my grandfather hadn't moved to Turin in 1960, I wouldn't be here today.", it: "Se mio nonno non si fosse trasferito a Torino nel 1960, oggi non sarei qui. (Mixed)" },
      { en: "If I were a better cook, I would have made dinner for everyone last night.", it: "Se fossi un cuoco migliore, ieri sera avrei preparato la cena per tutti. (Mixed)" }
    ],
    tips: [
      "Come negli altri condizionali, <b>non mettere mai would have nella frase con if</b>: <i>If I would have known</i> ❌ → <b>If I had known</b> ✅.",
      "Nel parlato sia <i>had</i> sia <i>would</i> si contraggono in <b>'d</b>: <i>If I'd known (= had known), I'd have told you (= would have told)</i>.",
      "Guarda sempre l'avverbio di tempo nella seconda parte: se c'è <i>yesterday / then</i> usa <b>would have done</b>; se c'è <i>now / today</i> usa <b>would do</b> (Mixed!)."
    ]
  },
  vocabulary: [
    { en: "turning point", it: "punto di svolta", ex: "Meeting her mentor was a turning point in her career." },
    { en: "regret", it: "rimpiangere / rimpianto", ex: "I don't regret my decision." },
    { en: "in hindsight / looking back", it: "col senno di poi / ripensandoci", ex: "In hindsight, we should have booked earlier." },
    { en: "by chance", it: "per caso", ex: "We met completely by chance on a train." },
    { en: "missed opportunity", it: "occasione mancata", ex: "Turning down that scholarship was a missed opportunity." },
    { en: "outcome", it: "esito / risultato", ex: "The outcome would have been very different." },
    { en: "take a risk", it: "correre un rischio", ex: "If he hadn't taken a risk, he wouldn't have succeeded." },
    { en: "turn out", it: "rivelarsi / andare a finire", ex: "Everything turned out fine in the end." },
    { en: "scholarship", it: "borsa di studio", ex: "She won a scholarship to study in Oxford." },
    { en: "thoroughly", it: "a fondo / accuratamente", ex: "He prepared thoroughly for the interview." },
    { en: "oversleep", it: "dormire troppo / non sentire la sveglia", ex: "If I hadn't overslept, I'd have caught the bus." },
    { en: "otherwise", it: "altrimenti", ex: "Luckily you reminded me; otherwise I would have forgotten." }
  ],
  exercises: [
    { type: "choice", q: "If I ___ you were in hospital, I would have visited you.", options: ["knew", "had known", "would have known"], answer: 1, explain: "Third Conditional: nella <i>if-clause</i> ci vuole il Past perfect <b>had known</b>." },
    { type: "choice", q: "If we had brought a map, we wouldn't ___ lost right now!", options: ["have been", "be", "been"], answer: 1, explain: "Mixed Conditional (causa passata → effetto <i>right now</i>): <b>wouldn't be</b>." },
    { type: "choice", q: "She ___ the match if she hadn't injured her wrist.", options: ["could have won", "could win", "had won"], answer: 0, explain: "Conseguenza nel passato: <b>could have won</b>." },
    { type: "fill", q: "If they hadn't left so late, they would have ___ on time. (arrive)", answer: ["arrived"], explain: "<i>Would have</i> + participio passato: <b>arrived</b>." },
    { type: "fill", q: "If I ___ more patient, I wouldn't have lost my temper yesterday. (be)", answer: ["were", "was"], explain: "Condizione caratteriale permanente (2º tipo) + effetto ieri: <b>If I were</b>." },
    { type: "order", words: ["If", "you", "had", "asked", "me", "I", "would", "have", "helped"], answer: "If you had asked me I would have helped", it: "Se me lo avessi chiesto, ti avrei aiutato." },
    { type: "order", words: ["We", "wouldn't", "be", "tired", "now", "if", "we", "had", "slept"], answer: "We wouldn't be tired now if we had slept", it: "Non saremmo stanchi adesso se avessimo dormito." },
    { type: "order", words: ["What", "would", "have", "happened", "if", "nobody", "had", "noticed"], answer: "What would have happened if nobody had noticed", it: "Cosa sarebbe successo se nessuno se ne fosse accorto?" },
    { type: "translate", it: "Se avessi saputo la verità, te l'avrei detto.", answer: ["If I had known the truth I would have told you", "If I had known the truth, I would have told you", "If I'd known the truth, I'd have told you"], explain: "<b>If I had known ..., I would have told you</b>." },
    { type: "translate", it: "Se avessi studiato medicina, ora sarei un medico.", answer: ["If I had studied medicine I would be a doctor now", "If I had studied medicine, I would be a doctor now", "If I'd studied medicine, I'd be a doctor now"], explain: "Mixed Conditional: <b>If I had studied..., I would be ... now</b>." }
  ],
  reading: {
    title: "Sliding doors: the train I almost missed",
    text: "Have you ever thought about how tiny events can change the entire course of our lives? Ten years ago, I was finishing my university degree in Bologna and I had no idea what to do next.\n\nOne rainy afternoon in March, I went to Florence for a day trip. On my way back to the station, my umbrella broke in the wind, so I stopped under the awning of a small bookshop. If my umbrella hadn't broken, I would have walked straight to the platform and caught the 5:15 train.\n\nInstead, I missed that train by two minutes and had to wait for the next one. On the 6:15 train, the only free seat was opposite a woman who was correcting architectural plans. We started chatting, and it turned out she ran an eco-design studio in Amsterdam and was looking for an Italian intern. If I hadn't missed the 5:15 train that day, I wouldn't have met her, I wouldn't have moved to the Netherlands, and today I wouldn't be a partner in that very same studio!",
    glossary: [
      { en: "sliding doors", it: "bivi del destino" },
      { en: "course", it: "corso / direzione" },
      { en: "awning", it: "tendone / tettoia" },
      { en: "platform", it: "binario" },
      { en: "intern", it: "stagista / tirocinante" }
    ],
    questions: [
      { q: "Why did the writer stop in front of the small bookshop in Florence?", options: ["Because his umbrella broke in the wind", "To buy a dictionary", "Because he was hungry"], answer: 0 },
      { q: "What would have happened if his umbrella hadn't broken?", options: ["He would have caught the 5:15 train", "He would have stayed in Florence forever", "He would have lost his wallet"], answer: 0 },
      { q: "Who did he sit opposite on the 6:15 train?", options: ["His university professor", "A woman who ran an eco-design studio in Amsterdam", "A famous actor"], answer: 1 },
      { q: "Why does the last sentence end with 'today I wouldn't be a partner'?", options: ["It's a mixed conditional linking that past event to his present life", "It's a grammar mistake", "It refers to the future"], answer: 0 }
    ]
  },
  listening: {
    title: "Looking back on a startup adventure",
    dialogue: [
      { speaker: "A", name: "Host", text: "Elena, your food-delivery startup closed after two years, but now your second company is thriving. Any regrets?" },
      { speaker: "B", name: "Elena", text: "In hindsight, we made plenty of mistakes at the beginning. For instance, if we had done more market research, we wouldn't have launched in three cities at the same time." },
      { speaker: "A", name: "Host", text: "Was that the main reason it failed?" },
      { speaker: "B", name: "Elena", text: "Partly. Also, if we hadn't spent our entire budget on advertising in the first month, we could have survived the winter." },
      { speaker: "A", name: "Host", text: "So if you could go back, would you avoid starting that first company?" },
      { speaker: "B", name: "Elena", text: "Not at all! If I hadn't failed the first time, I wouldn't have met my current co-founder and I wouldn't know how to run a business today." }
    ],
    questions: [
      { q: "What mistake did Elena's first startup make?", options: ["Launching in three cities at once and spending all the budget on ads", "Not hiring any cooks", "Selling clothes instead of food"], answer: 0 },
      { q: "What could have happened if they hadn't spent all their budget in month one?", options: ["They could have survived the winter", "They would have closed on day one", "Nothing"], answer: 0 },
      { q: "Why doesn't Elena regret her first failure?", options: ["Because otherwise she wouldn't have met her co-founder or learned how to run a business today", "Because she won the lottery", "Because she hated working"], answer: 0 }
    ],
    dictation: [
      "If we had done more research, we wouldn't have launched so fast.",
      "We could have survived the winter.",
      "If I hadn't failed, I wouldn't be here today."
    ]
  },
  speaking: {
    phrases: [
      "If I had known you were coming, I would have baked a cake.",
      "We wouldn't have missed the flight if the taxi had arrived on time.",
      "If I hadn't studied English, I wouldn't have this job today.",
      "What would you have done if you had been in my place?",
      "If she were more careful, she wouldn't have lost her keys."
    ],
    prompt: "Racconta un 'punto di svolta' o una decisione importante del tuo passato spiegando cosa sarebbe successo (nel passato e nel presente) se avessi fatto una scelta diversa.",
    model: "Five years ago I decided to change my job after talking to an old friend. If I hadn't met him for coffee that day, I wouldn't have sent my CV to my current company. And if they hadn't hired me, I wouldn't work in such an international team today!"
  },
  conversation: {
    scenario: "Rifletti con un amico inglese sulle scelte di vita, i piccoli colpi di fortuna e i 'cosa sarebbe successo se...'.",
    aiRole: "Arthur, a thoughtful friend discussing life choices and 'sliding doors' moments",
    goal: "Usa il Third Conditional (If + had + participio, would have + participio) e almeno un Mixed Conditional (effetto nel presente).",
    offline: [
      { bot: "I love thinking about 'sliding doors' moments. Can you think of a decision or event in your past that changed your life?", expect: ["if", "had", "hadn't", "would", "met", "studied", "moved", "chosen", "decided", "started"], hint: "Yes! When I was twenty, I decided to study economics instead of law." },
      { bot: "Interesting! How would your past have been different if you had made the opposite choice?", expect: ["if", "had", "hadn't", "would have", "wouldn't have", "could have", "might have"], hint: "If I had chosen law, I would have studied in a different city and I wouldn't have met my best friends." },
      { bot: "And how would your life be different right now, today, if that hadn't happened?", expect: ["would", "wouldn't", "now", "today", "be", "live", "work", "have", "if"], hint: "If I hadn't made that choice, I wouldn't work in my current company today." },
      { bot: "What about a small mistake you made recently — a trip, a purchase, or a busy day? What would have happened if you had done things differently?", expect: ["if", "had", "hadn't", "would have", "wouldn't have", "could have"], hint: "Last week I forgot my umbrella: if I had checked the weather forecast, I wouldn't have got soaked!" },
      { bot: "Haha, classic! Do you think it's useful to think about regrets, or does everything happen for a reason?", expect: ["think", "regret", "hindsight", "learn", "if", "had", "experience"], hint: "In hindsight, even if I had avoided some mistakes, I wouldn't have learned as much as I did." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b2-03",
  level: "B2",
  order: 3,
  title: "Wish, if only, I'd rather, it's time",
  subtitle: "Desideri, fastidi e preferenze",
  canDo: "Sai esprimere desideri sul presente, rimpianti sul passato, fastidio per un comportamento e preferenze con sfumatura naturale.",
  grammar: {
    title: "Wish / If only (+ Past simple, Past perfect, would), Would rather e It's (high) time",
    explanation: [
      "In inglese il verbo <b>wish</b> (o la forma più enfatica <b>if only</b> = 'se solo!') usa i tempi del passato per esprimere l'irrealtà, proprio come i condizionali: <b>1) Desiderio sul presente</b> ('vorrei che fosse diverso ora'): <b>wish / if only + Past simple</b> (<i>I wish I spoke Japanese; If only I had more free time; I wish it weren't raining</i>); <b>2) Rimpianto sul passato</b> ('avrei voluto fare / vorrei aver fatto'): <b>wish / if only + Past perfect</b> (<i>I wish I had studied harder; If only I hadn't said that!</i>).",
      "C'è una terza struttura fondamentale: <b>wish / if only + soggetto diverso + would + verbo base</b>. La usiamo quando siamo <b>infastiditi o impazienti</b> e vorremmo che qualcun altro (o qualcosa fuori dal nostro controllo) cambiasse comportamento: <i>I wish you would stop interrupting me! If only it would stop raining!</i> (Nota: non si può mai dire <i>I wish I would...</i> col medesimo soggetto!).",
      "Altre due strutture con il 'passato irreale' (<i>unreal past</i>): <b>I'd rather (would rather)</b> vuole il verbo base se il soggetto è lo stesso (<i>I'd rather stay at home tonight</i>), ma vuole il <b>Past simple</b> se il soggetto cambia (<i>I'd rather you didn't smoke in here</i> = 'preferirei che tu non fumassi'). Allo stesso modo, <b>It's (about / high) time + soggetto + Past simple</b> significa 'È proprio ora che...' (<i>It's high time we left!</i> = è proprio ora di andare)."
    ],
    tables: [
      {
        caption: "Tutte le sfumature di wish / if only, would rather e it's time",
        headers: ["Obiettivo comunicativo", "Struttura", "Esempio"],
        rows: [
          ["Desiderio sul presente (irreale ora)", "wish / if only + Past simple (were)", "I wish I lived closer to the sea."],
          ["Rimpianto sul passato", "wish / if only + Past perfect (had + part.)", "I wish I hadn't eaten so much last night."],
          ["Fastidio / voglia che qualcuno cambi", "wish / if only + you/he/it + would + base", "I wish my neighbour would turn down the TV!"],
          ["Preferenza (stesso soggetto vs diverso)", "I'd rather + base / I'd rather + you + Past simple", "I'd rather walk. / I'd rather you told me the truth."],
          ["'È proprio ora che...' (urgenza presente)", "It's (high / about) time + sogg. + Past simple", "It's high time you found a better job."]
        ]
      }
    ],
    examples: [
      { en: "I wish I knew how to play the piano.", it: "Vorrei saper suonare il pianoforte (oggi non lo so fare)." },
      { en: "If only we had booked the tickets last week!", it: "Se solo avessimo prenotato i biglietti la settimana scorsa!" },
      { en: "I wish people wouldn't leave rubbish on the beach.", it: "Vorrei tanto che la gente smettesse di lasciare rifiuti in spiaggia. (fastidio)" },
      { en: "Would you like to go out? — Honestly, I'd rather stay in tonight.", it: "Ti va di uscire? — Onestamente, preferirei restare a casa stasera." },
      { en: "I'd rather you didn't mention this to anyone.", it: "Preferirei che tu non ne parlassi con nessuno." },
      { en: "It's midnight — it's about time we went to bed.", it: "È mezzanotte — è proprio ora che andiamo a letto." }
    ],
    tips: [
      "Non usare mai <b>wish + would</b> quando il soggetto dei due verbi è lo stesso (<i>I wish I would have time</i> ❌ → <b>I wish I had time</b> ✅).",
      "Per fare gli auguri ('Ti auguro buon viaggio / buon compleanno') non si usa una frase ma un sostantivo: <i>I wish you a safe trip</i>. Se invece vuoi dire 'Spero che tu stia bene / che domani faccia bel tempo' (possibilità reale!) usa <b>I hope + presente</b>: <b>I hope it's sunny tomorrow</b> ✅ (non <i>I wish</i>!).",
      "Ricorda che dopo <b>It's high time + soggetto</b> il verbo va al <b>Past simple</b> anche se parli del presente/futuro immediato: <b>It's time we went home</b> ✅."
    ]
  },
  vocabulary: [
    { en: "if only", it: "se solo / magari!", ex: "If only I could work four days a week!" },
    { en: "I'd rather", it: "preferirei", ex: "I'd rather take the train than drive." },
    { en: "it's high time / about time", it: "è proprio ora che (sarebbe anche ora)", ex: "It's high time they repaired this road." },
    { en: "annoying / irritating", it: "fastidioso / irritante", ex: "His habit of arriving late is really annoying." },
    { en: "bad habit", it: "brutta abitudine", ex: "Biting your nails is a bad habit." },
    { en: "complain (about)", it: "lamentarsi (di)", ex: "Stop complaining about the weather!" },
    { en: "interrupt", it: "interrompere", ex: "I wish he wouldn't interrupt me in meetings." },
    { en: "change your mind", it: "cambiare idea", ex: "I wish she would change her mind." },
    { en: "in the mood (for)", it: "dell'umore giusto (per)", ex: "I'm not in the mood for a noisy party." },
    { en: "second thoughts", it: "ripensamenti", ex: "Are you having second thoughts about the trip?" },
    { en: "stay in", it: "restare a casa (la sera)", ex: "Let's stay in and order pizza." },
    { en: "speak up", it: "parlare a voce più alta / farsi sentire", ex: "I wish you'd speak up when something bothers you." }
  ],
  exercises: [
    { type: "choice", q: "I wish I ___ a bigger flat: mine is tiny!", options: ["have", "had", "would have"], answer: 1, explain: "Desiderio sullo stato presente col medesimo soggetto → <b>wish + Past simple (had)</b>." },
    { type: "choice", q: "If only I ___ that third slice of cake last night!", options: ["didn't eat", "hadn't eaten", "wouldn't eat"], answer: 1, explain: "Rimpianto sul passato (<i>last night</i>) → <b>Past perfect (hadn't eaten)</b>." },
    { type: "choice", q: "I wish you ___ leaving your wet towels on the bed!", options: ["stopped", "would stop", "had stopped"], answer: 1, explain: "Fastidio verso un comportamento altrui → <b>wish + you + would stop</b>." },
    { type: "choice", q: "I'd rather you ___ call me after 10 p.m.", options: ["don't", "didn't", "not to"], answer: 1, explain: "<b>Would rather</b> + soggetto diverso (<i>you</i>) richiede il <b>Past simple (didn't)</b>." },
    { type: "fill", q: "It's eleven o'clock — it's high time the children ___ to sleep. (go)", answer: ["went"], explain: "Dopo <b>It's high time + soggetto</b> si usa il Past simple: <b>went</b>." },
    { type: "fill", q: "I'd rather ___ a film at home than go to a crowded club. (watch)", answer: ["watch"], explain: "Stesso soggetto: <b>I'd rather + verbo base (watch)</b>." },
    { type: "order", words: ["I", "wish", "I", "had", "listened", "to", "your", "advice"], answer: "I wish I had listened to your advice", it: "Vorrei aver ascoltato il tuo consiglio." },
    { type: "order", words: ["If", "only", "it", "would", "stop", "raining", "for", "an", "hour"], answer: "If only it would stop raining for an hour", it: "Se solo smettesse di piovere per un'ora!" },
    { type: "order", words: ["I'd", "rather", "you", "told", "me", "the", "truth", "now"], answer: "I'd rather you told me the truth now", it: "Preferirei che tu mi dicessi la verità adesso." },
    { type: "translate", it: "Vorrei saper parlare il giapponese.", answer: ["I wish I could speak Japanese", "I wish I spoke Japanese"], explain: "<b>I wish I could speak / spoke Japanese</b>." },
    { type: "translate", it: "È proprio ora che noi andiamo a casa.", answer: ["It is high time we went home", "It's high time we went home", "It's about time we went home"], explain: "<b>It's high time we went home</b>." }
  ],
  reading: {
    title: "Confessions of an open-plan office worker",
    text: "Don't get me wrong: I really like my job and my team. However, working in a modern open-plan office with forty other people is sometimes a test of patience!\n\nTo begin with, there is the noise. I sit next to Giulio from sales: he's a lovely guy, but he talks on the phone with his speakerphone on! Honestly, I wish he would use headphones like everyone else. Then there is the air conditioning war: in July, half the office freezes while the other half complains it's too hot. I wish I had a desk near a real window that I could open.\n\nLooking back, I also have a small personal regret. Last year, the company offered us the option of working from home two days a week, and I didn't sign up because I thought I'd miss the office chat. Now I wish I had signed that form! It's definitely high time I asked HR if I can switch to hybrid working next month.",
    glossary: [
      { en: "open-plan office", it: "ufficio open space" },
      { en: "speakerphone", it: "vivavoce" },
      { en: "sign up", it: "iscriversi / aderire" },
      { en: "HR (Human Resources)", it: "risorse umane" },
      { en: "hybrid working", it: "lavoro ibrido (ufficio + casa)" }
    ],
    questions: [
      { q: "Why does the writer say 'I wish he would use headphones'?", options: ["Because Giulio uses his speakerphone and it's annoying", "Because Giulio loves music", "Because headphones are free"], answer: 0 },
      { q: "What does the writer wish about his desk?", options: ["That it were bigger", "That he had a desk near a real window", "That it were in the kitchen"], answer: 1 },
      { q: "What does the writer regret about last year?", options: ["Not signing up for working from home two days a week", "Quitting his job", "Arguing with Giulio"], answer: 0 },
      { q: "What does he think it's high time he did?", options: ["Asked HR to switch to hybrid working", "Bought an air conditioner", "Moved to another city"], answer: 0 }
    ]
  },
  listening: {
    title: "Flatmates having a frank chat",
    dialogue: [
      { speaker: "A", name: "Mia", text: "Hey Sam, do you have a minute? It's about time we talked about how we share the flat." },
      { speaker: "B", name: "Sam", text: "Sure, Mia. Is something wrong?" },
      { speaker: "A", name: "Mia", text: "Well, I know you're busy with your exams, but I wish you wouldn't leave dirty plates in the sink overnight." },
      { speaker: "B", name: "Sam", text: "You're right, I'm sorry. I wish we had a dishwasher in this kitchen — it would make life so much easier!" },
      { speaker: "A", name: "Mia", text: "If only! And one more thing: when your friends come over on Tuesday nights, I'd rather you kept the volume down after eleven." },
      { speaker: "B", name: "Mia", text: "Fair enough. In fact, I wish I hadn't invited them last Tuesday because I was exhausted on Wednesday morning too!" }
    ],
    questions: [
      { q: "What annoying habit does Mia ask Sam to change?", options: ["Leaving dirty plates in the sink overnight", "Playing the drums", "Eating her food"], answer: 0 },
      { q: "What does Sam wish they had in the kitchen?", options: ["A bigger fridge", "A dishwasher", "A television"], answer: 1 },
      { q: "What would Mia rather Sam did on Tuesday nights?", options: ["Cooked dinner for her", "Kept the volume down after eleven", "Went out"], answer: 1 }
    ],
    dictation: [
      "I wish you wouldn't leave dirty plates in the sink.",
      "I wish we had a dishwasher in this kitchen.",
      "I'd rather you kept the volume down after eleven."
    ]
  },
  speaking: {
    phrases: [
      "I wish I had more time to read for pleasure.",
      "If only I had started learning English properly ten years ago!",
      "I wish people wouldn't look at their phones during dinner.",
      "I'd rather we met a bit earlier, if you don't mind.",
      "It's high time we planned our summer holidays."
    ],
    prompt: "Esprimi: 1) un desiderio sul presente (I wish + Past simple); 2) un piccolo rimpianto sul passato (I wish + Past perfect); 3) un comportamento altrui che ti dà fastidio (I wish ... would).",
    model: "Right now, I wish I lived closer to the mountains because I love hiking. Looking back, I wish I had spent an Erasmus semester abroad when I was at university. And in everyday life, I really wish drivers would use their indicators at roundabouts!"
  },
  conversation: {
    scenario: "Fai due chiacchiere con un'amica inglese sui piccoli fastidi quotidiani, i desideri e le preferenze.",
    aiRole: "Holly, a witty British friend venting mildly about everyday annoyances and wishes",
    goal: "Usa I wish / If only (+ Past simple, Past perfect, would), I'd rather e It's high time.",
    offline: [
      { bot: "Let's have a tiny rant! What is a common behaviour in public places that really annoys you? What do you wish people wouldn't do?", expect: ["wish", "if only", "would", "wouldn't", "stop", "phone", "loud", "queue", "rubbish", "drive"], hint: "I really wish people wouldn't watch loud videos on the train without headphones!" },
      { bot: "Oh, I couldn't agree more! Now, what is one thing about your current daily life or home that you wish were different?", expect: ["wish", "if only", "had", "lived", "were", "was", "could", "more", "bigger", "closer"], hint: "I wish I had a bigger balcony so I could grow more plants and eat outside." },
      { bot: "And looking back at the last few years, is there anything you wish you had or hadn't done?", expect: ["wish", "if only", "had", "hadn't", "studied", "bought", "travelled", "started", "learnt"], hint: "I wish I had travelled more before prices went up so much!" },
      { bot: "What about tonight: would you rather go out to a noisy pub or stay in and have a quiet dinner?", expect: ["rather", "i'd rather", "stay", "go", "quiet", "dinner", "home", "pub"], hint: "Honestly, I'm a bit tired, so I'd rather stay in and cook something nice." },
      { bot: "Is there something you've been postponing for weeks that it's high time you finally did?", expect: ["time", "it's time", "high time", "about time", "cleaned", "called", "booked", "went", "started", "sorted"], hint: "Yes, it's definitely high time I booked my dentist appointment!" }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "b2-04",
  level: "B2",
  order: 4,
  title: "Passivo avanzato e Causativo",
  subtitle: "Servizi, media e notizie ufficiali",
  canDo: "Sai usare il passivo in tutti i tempi verbali, dire che ti fai fare un servizio (have something done) e riportare voci o notizie (is said to...).",
  grammar: {
    title: "Advanced Passive, Causative (have/get something done) e Reporting Passive",
    explanation: [
      "Al livello B2 padroneggiamo il passivo anche nei tempi continui, perfetti e coi modali, inserendo <b>be / been / being</b> prima del participio passato: <b>Present continuous</b> (<i>The road is being repaired</i> = stanno riparando la strada); <b>Present perfect</b> (<i>The flight has been cancelled</i>); <b>Modali</b> (<i>Tickets can be bought online; This must be done today</i>).",
      "Attenzione alla struttura causativa <b>have / get + oggetto + participio passato</b> (<i>have something done</i>): in italiano spesso diciamo 'Ieri ho tagliato i capelli' o 'Devo riparare la macchina', ma in realtà lo fa il parrucchiere o il meccanico! In inglese, se <i>I cut my hair</i> significa che l'ho tagliato da solo allo specchio; per dire che <b>ho fatto fare il servizio a un professionista</b> si usa <b>I had my hair cut</b> / <b>I'm having my car serviced</b> (<i>get</i> è più informale: <i>I got my phone fixed</i>). Si usa anche per piccoli incidenti subiti (<i>He had his wallet stolen</i>).",
      "Nel linguaggio giornalistico e formale ('Si dice che / Si ritiene che...') usiamo due costruzioni: <b>1) Impersonale: It is said / believed / reported / expected that...</b> (<i>It is believed that the painting is genuine</i>); <b>2) Personale: Soggetto + is said / believed + to + infinito</b> (o <b>to have + participio</b> se il fatto è passato): <i>The CEO is expected to resign; The thieves are thought to have escaped by boat</i>."
    ],
    tables: [
      {
        caption: "Passivo avanzato, Causativo e Passivo giornalistico",
        headers: ["Struttura", "Formula", "Esempio", "Traduzione"],
        rows: [
          ["Passivo continuous", "am/is/are/was/were + being + part.", "My flat is being painted this week.", "Stanno imbiancando il mio appartamento."],
          ["Passivo perfect / modale", "have/has been + part. / modal + be + part.", "The bridge has been reopened.", "Il ponte è stato riaperto."],
          ["Causativo (servizi)", "have / get + oggetto + participio", "I need to have my eyes tested.", "Devo farmi controllare la vista."],
          ["Reporting (impersonale)", "It is said / thought / reported that...", "It is reported that talks are progressing.", "Si riferisce che i colloqui procedano."],
          ["Reporting (personale)", "Sogg. + is said to do / to have done", "She is said to speak six languages.", "Si dice che parli sei lingue."]
        ]
      }
    ],
    examples: [
      { en: "We're staying at a hotel because our bathroom is being renovated.", it: "Stiamo in hotel perché ci stanno ristrutturando il bagno." },
      { en: "All applications must be submitted before Friday.", it: "Tutte le domande devono essere inviate entro venerdì." },
      { en: "Where did you have your suit made? It fits you perfectly!", it: "Dove ti sei fatto fare il completo? Ti sta a pennello!" },
      { en: "I'm going to get my bike repaired tomorrow.", it: "Domani faccio riparare la bici." },
      { en: "It is estimated that over two million people attended the festival.", it: "Si stima che oltre due milioni di persone abbiano partecipato al festival." },
      { en: "The suspect is believed to have left the country last week.", it: "Si ritiene che il sospettato abbia lasciato il paese la settimana scorsa." }
    ],
    tips: [
      "Non dire mai <i>I cut my hair at the hairdresser's</i> ❌ (sembrerebbe che ti sei portato le forbici da casa!): dì <b>I had my hair cut</b> o <b>I got my hair cut</b> ✅.",
      "Attenzione all'ordine delle parole nel causativo: l'oggetto va <b>sempre in mezzo</b> tra <i>have/get</i> e il participio: <b>have + my car + washed</b> ✅ (non <i>have washed my car</i>, che è un semplice Present perfect attivo!).",
      "Nel passivo personale, se il fatto è avvenuto nel passato usa l'infinito perfetto <b>to have + participio</b>: <i>The fire is thought <b>to have started</b> in the kitchen</i> ✅."
    ]
  },
  vocabulary: [
    { en: "have your hair cut", it: "farsi tagliare i capelli", ex: "How often do you have your hair cut?" },
    { en: "have a car serviced", it: "far fare il tagliando all'auto", ex: "I had my car serviced before the trip." },
    { en: "have your eyes tested", it: "farsi controllare la vista", ex: "You should have your eyes tested." },
    { en: "renovate / redecorate", it: "ristrutturare / ridipingere", ex: "They are having their kitchen renovated." },
    { en: "deliver", it: "consegnare a domicilio", ex: "We had the new sofa delivered yesterday." },
    { en: "dry-clean", it: "lavare a secco (in tintoria)", ex: "I need to get my winter coat dry-cleaned." },
    { en: "it is rumoured / reported", it: "corre voce / viene riferito", ex: "It is rumoured that the band will reunite." },
    { en: "be expected to", it: "ci si aspetta che", ex: "Prices are expected to fall next quarter." },
    { en: "be alleged / believed to", it: "si presume / si ritiene che", ex: "He is believed to be the richest man in town." },
    { en: "submit (an application)", it: "presentare / inviare (una domanda)", ex: "Forms can be submitted online." },
    { en: "postpone", it: "posticipare", ex: "The match has been postponed due to fog." },
    { en: "under construction", it: "in costruzione", ex: "A new metro line is being built." }
  ],
  exercises: [
    { type: "choice", q: "Excuse the mess — our living room ___ right now.", options: ["is painting", "is being painted", "has painted"], answer: 1, explain: "Azione passiva in corso adesso → <b>is being painted</b>." },
    { type: "choice", q: "I love your hairstyle! Where did you ___?", options: ["cut your hair", "have your hair cut", "have cut your hair"], answer: 1, explain: "Causativo (servizio fatto dal parrucchiere): <b>have + oggetto (your hair) + participio (cut)</b>." },
    { type: "choice", q: "The stolen painting is thought ___ in a private collection.", options: ["to be", "being", "that is"], answer: 0, explain: "Costruzione personale al presente: <b>is thought + to be</b>." },
    { type: "choice", q: "All passengers ___ to show their boarding passes at the gate.", options: ["are required", "require", "are requiring"], answer: 0, explain: "'Ai passeggeri è richiesto di...' → passivo <b>are required</b>." },
    { type: "fill", q: "The thieves are believed to ___ through a back window last night. (escape)", answer: ["have escaped"], explain: "Fatto anteriore (<i>last night</i>) dopo <i>are believed to</i> → <b>have escaped</b>." },
    { type: "fill", q: "I can't drive today because I'm having my car ___. (repair)", answer: ["repaired"], explain: "<i>Have + my car + participio</i>: <b>repaired</b>." },
    { type: "order", words: ["I", "need", "to", "have", "my", "eyes", "tested", "soon"], answer: "I need to have my eyes tested soon", it: "Devo farmi controllare la vista presto." },
    { type: "order", words: ["The", "new", "bridge", "is", "being", "built", "this", "year"], answer: "The new bridge is being built this year", it: "Il nuovo ponte viene costruito quest'anno." },
    { type: "order", words: ["She", "is", "said", "to", "be", "a", "brilliant", "surgeon"], answer: "She is said to be a brilliant surgeon", it: "Si dice che sia una chirurga brillante." },
    { type: "translate", it: "Ieri mi sono fatto tagliare i capelli.", answer: ["Yesterday I had my hair cut", "I had my hair cut yesterday", "I got my hair cut yesterday"], explain: "Causativo al passato: <b>I had / got my hair cut yesterday</b>." },
    { type: "translate", it: "Il volo è stato cancellato.", answer: ["The flight has been cancelled", "The flight was cancelled", "The flight has been canceled"], explain: "<b>The flight has been / was cancelled</b>." }
  ],
  reading: {
    title: "The mysterious mural on Market Street",
    text: "Residents of a quiet town in Bristol woke up on Monday morning to a delightful surprise: overnight, a huge, colourful mural had been painted on the blank wall of the old post office.\n\nAlthough the artwork isn't signed, it is widely believed to be the work of a famous anonymous street artist. According to local shopkeepers, a white van was seen parked in the alley around three in the morning, while the streetlamps were being repaired by the council. By dawn, the scaffolding had been removed and the painting was complete.\n\nThe mural shows a little girl watering a tree whose leaves are made of real books. Initially, the building's owner was going to have the wall repainted grey, as required by an old contract. However, after thousands of citizens signed a petition, the mural is now expected to be protected with a transparent screen, and the street is already being visited by art lovers from all over the country.",
    glossary: [
      { en: "overnight", it: "durante la notte / da un giorno all'altro" },
      { en: "widely believed", it: "ampiamente ritenuto" },
      { en: "alley", it: "vicolo" },
      { en: "council", it: "comune / amministrazione locale" },
      { en: "scaffolding", it: "impalcatura / ponteggio" }
    ],
    questions: [
      { q: "What did residents discover on Monday morning?", options: ["The post office had been demolished", "A huge mural had been painted on the post office wall", "A van had been stolen"], answer: 1 },
      { q: "Who is believed to have painted the mural?", options: ["The mayor of Bristol", "A famous anonymous street artist", "The post office clerk"], answer: 1 },
      { q: "What was the building's owner initially going to have done?", options: ["Have the wall repainted grey", "Have the building sold", "Have a café opened"], answer: 0 },
      { q: "What is expected to happen to the mural now?", options: ["It will be washed away", "It is expected to be protected with a transparent screen", "It will be moved to London"], answer: 1 }
    ]
  },
  listening: {
    title: "Preparing for a big wedding",
    dialogue: [
      { speaker: "A", name: "Claire", text: "Only ten days until your sister's wedding, Marco! Is everything ready?" },
      { speaker: "B", name: "Marco", text: "Almost, but it's chaotic! Right now the marquee is being set up in the garden, and the flowers are being arranged." },
      { speaker: "A", name: "Claire", text: "What about your suit? Did you buy a new one?" },
      { speaker: "B", name: "Marco", text: "Yes, but the trousers were a bit long, so I'm having them shortened at the tailor's. I'll pick them up on Friday." },
      { speaker: "A", name: "Claire", text: "And is your sister calm?" },
      { speaker: "B", name: "Marco", text: "More or less! This morning she's having her hair and make-up tested, and the cake is due to be delivered on Saturday morning." },
      { speaker: "A", name: "Claire", text: "I heard the weather is expected to be glorious all weekend!" }
    ],
    questions: [
      { q: "What is being set up in the garden right now?", options: ["A swimming pool", "The marquee (wedding tent)", "A stage for a rock band"], answer: 1 },
      { q: "What is Marco having done at the tailor's?", options: ["He's having his trousers shortened", "He's having a coat dyed", "He's having shoes made"], answer: 0 },
      { q: "When is the wedding cake due to be delivered?", options: ["Today", "On Friday", "On Saturday morning"], answer: 2 }
    ],
    dictation: [
      "The flowers are being arranged right now.",
      "I'm having my trousers shortened at the tailor's.",
      "The weather is expected to be glorious."
    ]
  },
  speaking: {
    phrases: [
      "I'm having my car serviced tomorrow morning.",
      "Our street is being resurfaced this week, so it's very noisy.",
      "Where did you get your phone screen replaced?",
      "The company is expected to announce a new product in May.",
      "It is believed that the castle was built in the twelfth century."
    ],
    prompt: "Parla di due servizi che ti sei fatto fare di recente o che devi farti fare presto (usando have/get something done) e riporta una notizia o diceria usando 'It is said that...' o '...is expected to...'.",
    model: "Last month I had my eyes tested and I got a new pair of glasses made. Next week I'm going to have my winter coat dry-cleaned. As for local news, our city station is being renovated at the moment, and the works are expected to be finished before the summer!"
  },
  conversation: {
    scenario: "Stai ristrutturando casa (o preparando un evento) e ne parli con un collega inglese, commentando anche qualche notizia.",
    aiRole: "Gemma, a colleague asking about your home renovation and local news",
    goal: "Usa il causativo (have/get something done), il passivo continuo (is being done) e una forma di reporting passive (is expected to / is said to).",
    offline: [
      { bot: "Hi! You mentioned you're doing some work on your flat. What is being done at the moment, and what are you having done by professionals?", expect: ["being", "having", "getting", "painted", "renovated", "repaired", "installed", "done", "fixed"], hint: "Right now the living room is being painted, and we're having a new kitchen installed." },
      { bot: "Exciting, though a bit stressful! Are you doing anything yourself, or are you getting everything done by tradespeople?", expect: ["having", "getting", "done", "myself", "installed", "delivered", "checked"], hint: "I'm assembling the bookshelves myself, but I'm getting the electrical system checked by an electrician." },
      { bot: "Smart move! What about your car or bike — have you had it serviced recently?", expect: ["had", "got", "serviced", "repaired", "checked", "fixed", "washed", "tyres"], hint: "Yes, I had my car serviced and the tyres changed last month." },
      { bot: "By the way, did you see the news about the new shopping centre in town? What is expected to happen?", expect: ["expected", "said", "believed", "reported", "built", "opened", "be", "to"], hint: "It is expected to be opened next autumn, and it is said to include a big cinema." },
      { bot: "Nice! And when is your flat renovation expected to be finished?", expect: ["expected", "finished", "completed", "done", "week", "month", "by"], hint: "Everything is expected to be finished by the end of next week!" }
    ]
  }
});
