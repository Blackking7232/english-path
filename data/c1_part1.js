window.CURRICULUM_UNITS = window.CURRICULUM_UNITS || [];

CURRICULUM_UNITS.push({
  id: "c1-01",
  level: "C1",
  order: 1,
  title: "Inversione enfatica",
  subtitle: "Retorica e discorsi",
  canDo: "Sai usare l'inversione dopo espressioni negative e restrittive per dare forza, solennità ed eleganza a discorsi e testi formali.",

  grammar: {
    title: "Inversion after negative and limiting adverbials",
    explanation: [
      "In inglese l'ordine normale della frase è rigido: <b>soggetto + verbo</b>. Quando però una frase inizia con un'espressione <b>negativa o restrittiva</b> (never, rarely, not only, hardly, little, under no circumstances...), il soggetto e l'ausiliare si <b>invertono</b>, proprio come in una domanda: <code>I have never seen</code> → <code>Never <b>have I</b> seen</code>. Non è una domanda: è un modo per dare <b>enfasi</b> e un tono formale, retorico, quasi letterario.",
      "La regola meccanica è: <b>espressione negativa + ausiliare + soggetto + verbo principale</b>. Se la frase ha già un ausiliare (have, be, can, will, should...) si sposta quello davanti al soggetto. Se <b>non c'è ausiliare</b> (present simple o past simple), bisogna aggiungere <b>do / does / did</b>, esattamente come nelle domande: <code>I rarely go</code> → <code>Rarely <b>do I</b> go</code>; <code>She little knew</code> → <code>Little <b>did she</b> know</code>.",
      "Le strutture temporali <b>Hardly / Scarcely ... when</b> e <b>No sooner ... than</b> esprimono un'azione seguita immediatamente da un'altra (in italiano: <i>non appena..., subito...</i>; <i>avevo appena... quando...</i>). Si usano quasi sempre con il <b>past perfect</b> nella prima parte e il past simple nella seconda: <code>No sooner <b>had I</b> arrived <b>than</b> it started to rain.</code> Attenzione alle coppie fisse: <b>hardly → when</b>, <b>no sooner → than</b>. Mai mescolarle.",
      "Con <b>Not only ... but (also)</b> l'inversione avviene <b>solo nella prima parte</b>: <code>Not only <b>did he</b> lie, but he <b>also</b> blamed me.</code> La seconda parte ha l'ordine normale. Con le espressioni introdotte da <b>Only</b> (only then, only after, only when, only by) e <b>Not until</b>, l'inversione cade nella <b>proposizione principale</b>, non in quella subordinata: <code>Only when she left <b>did I</b> realise...</code>; <code>Not until the end <b>did we</b> understand.</code>",
      "Altre espressioni molto usate nei discorsi formali: <b>Under no circumstances</b> / <b>On no account</b> (in nessun caso), <b>In no way</b> (in nessun modo), <b>Nowhere</b> (da nessuna parte), <b>Seldom / Rarely</b> (raramente), <b>Not once</b> (neanche una volta), <b>At no time</b> (in nessun momento). Sono tipiche di politici, avvocati, giornalisti e oratori: danno ritmo e drammaticità.",
      "In italiano possiamo spostare liberamente le parole per enfasi (<i>Mai ho visto una cosa simile</i>), ma il verbo non cambia forma. In inglese invece l'enfasi è <b>grammaticalizzata</b>: se metti <i>Never</i> all'inizio, l'inversione è obbligatoria. Nel parlato quotidiano si preferisce l'ordine normale (<i>I've never seen...</i>): l'inversione suona formale e va usata con consapevolezza, in contesti come presentazioni, saggi, discorsi e scrittura giornalistica."
    ],
    tables: [
      { caption: "Dalla frase normale all'inversione", headers: ["Frase normale", "Con inversione", "Nota"],
        rows: [
          ["I have never heard such nonsense.", "Never have I heard such nonsense.", "ausiliare have già presente"],
          ["We rarely see such talent.", "Rarely do we see such talent.", "present simple → do"],
          ["I little knew the truth.", "Little did I know the truth.", "past simple → did"],
          ["You must not touch this under any circumstances.", "Under no circumstances must you touch this.", "modale spostato"],
          ["He not only sings, he also dances.", "Not only does he sing, but he also dances.", "inversione solo nella 1ª parte"]
        ] },
      { caption: "Espressioni temporali e restrittive", headers: ["Struttura", "Schema", "Italiano"],
        rows: [
          ["Hardly / Scarcely ... when", "Hardly had I sat down when...", "Mi ero appena seduto quando..."],
          ["No sooner ... than", "No sooner had she left than...", "Non appena se n'era andata..."],
          ["Only when / Only after", "Only when ... did I realise", "Solo quando... mi resi conto"],
          ["Not until", "Not until ... did we know", "Solo quando / Non prima che..."],
          ["Seldom / Rarely", "Seldom does he complain", "Raramente si lamenta"]
        ] }
    ],
    examples: [
      { en: "Never have I been so proud to stand before you.", it: "Mai sono stato così orgoglioso di trovarmi davanti a voi." },
      { en: "Not only did she win the election, but she also doubled her majority.", it: "Non solo ha vinto le elezioni, ma ha anche raddoppiato la sua maggioranza." },
      { en: "Hardly had the speaker begun when the microphone failed.", it: "L'oratore aveva appena cominciato quando il microfono si guastò." },
      { en: "No sooner had he finished his speech than the audience rose to its feet.", it: "Non appena ebbe finito il discorso, il pubblico si alzò in piedi." },
      { en: "Little did I know that this speech would change my life.", it: "Non avrei mai immaginato che quel discorso mi avrebbe cambiato la vita." },
      { en: "Under no circumstances will we abandon our principles.", it: "In nessun caso abbandoneremo i nostri principi." },
      { en: "Only after the debate did the true costs become clear.", it: "Solo dopo il dibattito i veri costi sono diventati chiari." },
      { en: "Rarely does a politician admit such a mistake in public.", it: "Raramente un politico ammette un errore simile in pubblico." },
      { en: "Not until the final paragraph does the author reveal her purpose.", it: "Solo nell'ultimo paragrafo l'autrice rivela il suo scopo." }
    ],
    tips: [
      "Errore tipico: dimenticare l'ausiliare. <b>Never I have seen</b> ❌ → <b>Never have I seen</b> ✅; <b>Rarely I go</b> ❌ → <b>Rarely do I go</b> ✅",
      "Coppie fisse da non mescolare: <b>No sooner had I arrived when...</b> ❌ → <b>No sooner had I arrived than...</b> ✅ / <b>Hardly had I arrived when...</b> ✅",
      "Con <b>Only when / Not until</b> l'inversione va nella principale: <b>Only when did I see her I understood</b> ❌ → <b>Only when I saw her did I understand</b> ✅",
      "Con il past simple il verbo torna alla forma base dopo <b>did</b>: <b>Little did I knew</b> ❌ → <b>Little did I know</b> ✅"
    ]
  },

  vocabulary: [
    { en: "rhetoric", it: "retorica", ex: "His speech was full of empty rhetoric and few concrete proposals." },
    { en: "to address an audience", it: "rivolgersi a un pubblico", ex: "She addressed an audience of over five thousand delegates." },
    { en: "keynote speech", it: "discorso principale (di apertura)", ex: "The CEO will deliver the keynote speech at the conference." },
    { en: "to deliver a speech", it: "pronunciare un discorso", ex: "He delivered a moving speech at his father's funeral." },
    { en: "eloquent", it: "eloquente", ex: "She gave an eloquent defence of press freedom." },
    { en: "to captivate", it: "affascinare, catturare l'attenzione", ex: "The speaker captivated the crowd from the very first sentence." },
    { en: "rhetorical question", it: "domanda retorica", ex: "\"Who among us has never made a mistake?\" was clearly a rhetorical question." },
    { en: "to resonate with", it: "fare presa su, trovare eco in", ex: "Her message resonated with young voters." },
    { en: "to rally support", it: "raccogliere consensi", ex: "The senator toured the country to rally support for the reform." },
    { en: "a standing ovation", it: "una standing ovation, un applauso in piedi", ex: "The audience gave her a standing ovation that lasted five minutes." },
    { en: "to heckle", it: "interrompere con fischi o commenti ostili", ex: "A group of protesters heckled the minister throughout his speech." },
    { en: "persuasive", it: "persuasivo, convincente", ex: "The lawyer made a highly persuasive case for the defence." },
    { en: "to stir emotions", it: "suscitare emozioni", ex: "Great orators know how to stir emotions without manipulating facts." },
    { en: "a turning point", it: "una svolta", ex: "That speech marked a turning point in the campaign." },
    { en: "to pause for effect", it: "fare una pausa a effetto", ex: "He paused for effect before announcing the results." },
    { en: "compelling", it: "avvincente, convincente", ex: "She presented compelling evidence to support her argument." }
  ],

  exercises: [
    { type: "choice", q: "Never ___ such a powerful speech.", options: ["I have heard", "have I heard", "I heard", "did I heard"], answer: 1,
      explain: "Dopo <b>Never</b> a inizio frase serve l'inversione: ausiliare + soggetto → <b>have I heard</b>." },
    { type: "choice", q: "Rarely ___ a politician admit defeat so gracefully.", options: ["does", "do", "is", "has"], answer: 0,
      explain: "Present simple senza ausiliare: si aggiunge <b>does</b> (soggetto singolare: a politician) e il verbo resta alla forma base <i>admit</i>." },
    { type: "choice", q: "No sooner had she started speaking ___ the lights went out.", options: ["when", "then", "than", "that"], answer: 2,
      explain: "<b>No sooner</b> si abbina sempre a <b>than</b>. <i>When</i> si usa con <i>hardly/scarcely</i>." },
    { type: "fill", q: "Little ___ we know that the minister was about to resign. (do)", answer: ["did"],
      explain: "<b>Little did + soggetto + forma base</b>: struttura fissa per dire <i>non sapevamo affatto / non immaginavamo</i>." },
    { type: "fill", q: "Hardly had the applause died down ___ a protester stood up and started shouting.", answer: ["when", "before"],
      explain: "<b>Hardly ... when</b> è la coppia standard (si accetta anche <i>before</i>). Mai <i>than</i> dopo hardly." },
    { type: "choice", q: "Only when the votes were counted ___ the scale of the victory.", options: ["we realised", "did we realise", "we did realise", "realised we"], answer: 1,
      explain: "Con <b>Only when</b> l'inversione va nella proposizione principale: <b>did we realise</b>." },
    { type: "order", words: ["have", "Never", "I", "felt", "so", "inspired", "by", "a", "speaker"], answer: "Never have I felt so inspired by a speaker",
      it: "Mai mi sono sentito così ispirato da un oratore." },
    { type: "fill", q: "Not only ___ he forget his notes, but he also mispronounced the host's name. (do)", answer: ["did"],
      explain: "Inversione nella prima parte di <b>Not only</b>: <b>did he forget</b>. La seconda parte (but he also...) ha ordine normale." },
    { type: "order", words: ["Under", "no", "circumstances", "should", "you", "read", "your", "speech", "word", "for"], answer: "Under no circumstances should you read your speech word for",
      it: "In nessun caso dovresti leggere il tuo discorso parola per (parola)." },
    { type: "translate", it: "Non solo ha convinto il pubblico, ma ha anche commosso tutti.", answer: ["Not only did he convince the audience, but he also moved everyone", "Not only did she convince the audience, but she also moved everyone", "Not only did he convince the audience but he also moved everyone", "Not only did she convince the audience but she also moved everyone", "Not only did he convince the audience, but he moved everyone too", "Not only did she convince the audience, but she moved everyone too", "Not only did he persuade the audience, but he also moved everyone", "Not only did she persuade the audience, but she also moved everyone"],
      explain: "Past simple → <b>did + soggetto + forma base</b> nella prima parte; ordine normale dopo <b>but ... also</b>." },
    { type: "translate", it: "Non appena ebbi finito di parlare, qualcuno fece una domanda.", answer: ["No sooner had I finished speaking than someone asked a question", "No sooner had I finished talking than someone asked a question", "Hardly had I finished speaking when someone asked a question", "Scarcely had I finished speaking when someone asked a question", "Hardly had I finished talking when someone asked a question"],
      explain: "<b>No sooner had I + participio ... than</b> oppure <b>Hardly had I ... when</b>, con past perfect nella prima parte." },
    { type: "translate", it: "Solo dopo il discorso ho capito il suo vero significato.", answer: ["Only after the speech did I understand its true meaning", "Only after the speech did I understand its real meaning", "Only after the speech did I realise its true meaning", "Only after the speech did I realize its true meaning", "Only after the speech did I grasp its true meaning", "Only after the speech did I understand his true meaning", "Only after the speech did I understand her true meaning"],
      explain: "<b>Only after + nome</b> a inizio frase → inversione nella principale: <b>did I understand</b>." }
  ],

  reading: {
    title: "The art of the unforgettable speech",
    text: "Rarely does a single speech alter the course of history, yet every generation seems to produce at least one. What separates these extraordinary moments from the thousands of forgettable addresses delivered every day in parliaments, boardrooms and wedding receptions?\n\nPart of the answer lies in rhetoric, a discipline the ancient Greeks took extremely seriously. Aristotle identified three pillars of persuasion: ethos, the credibility of the speaker; pathos, the appeal to emotion; and logos, the appeal to reason. Not only must a great speaker master all three, but he or she must also know when to shift from one to another. A speech built purely on logic may be impeccable, but it will seldom stir an audience; one built purely on emotion risks sounding manipulative.\n\nGreat orators also exploit the sound of language. Repetition, rhythm and carefully placed pauses turn ordinary sentences into memorable ones. Consider the power of inversion: \"Never in the field of human conflict was so much owed by so many to so few,\" Churchill told the British people in 1940. Had he said \"So many people have rarely owed so much to so few,\" the line would almost certainly have been lost to history.\n\nSurprisingly, many celebrated speeches were nearly disasters. Hardly had some speakers stepped onto the stage when they abandoned their prepared text and began to improvise. Only later did they discover that those spontaneous words were the ones everybody remembered. Little did they know, as they struggled with nerves backstage, that they were about to deliver lines that would be quoted for decades.\n\nThe lesson for the rest of us is encouraging. Under no circumstances should we assume that eloquence is a gift reserved for a chosen few. It is a craft, and like any craft it can be learned, practised and refined.",
    glossary: [
      { en: "to alter the course", it: "cambiare il corso" },
      { en: "boardroom", it: "sala del consiglio di amministrazione" },
      { en: "pillar", it: "pilastro" },
      { en: "impeccable", it: "impeccabile" },
      { en: "to exploit", it: "sfruttare" },
      { en: "to owe", it: "dovere, essere debitore" },
      { en: "backstage", it: "dietro le quinte" },
      { en: "craft", it: "mestiere, arte artigianale" }
    ],
    questions: [
      { q: "According to the text, what are Aristotle's three pillars of persuasion?", options: ["Repetition, rhythm and pauses", "Credibility, emotion and reason", "Logic, improvisation and humour"], answer: 1 },
      { q: "Why might a speech based only on emotion be risky?", options: ["It may sound manipulative", "It is too long", "It is impossible to remember"], answer: 0 },
      { q: "What point does the author make with the Churchill quotation?", options: ["Churchill rarely used rhetoric", "The way a sentence is constructed makes it memorable", "Churchill improvised his most famous speech"], answer: 1 },
      { q: "What did some speakers discover after improvising?", options: ["Their improvised words were the most remembered", "The audience preferred the prepared text", "They had forgotten their nerves"], answer: 0 },
      { q: "What is the author's final message?", options: ["Eloquence is a rare natural gift", "Speeches no longer change history", "Eloquence can be learned and improved"], answer: 2 }
    ]
  },

  listening: {
    title: "Coaching a nervous speaker",
    dialogue: [
      { speaker: "A", name: "Helen", text: "So, how did the rehearsal go? Be honest." },
      { speaker: "B", name: "Matteo", text: "Honestly? Never have I felt so nervous in my life. My hands were shaking." },
      { speaker: "A", name: "Helen", text: "That's completely normal. Rarely does anyone feel calm before their first keynote." },
      { speaker: "B", name: "Matteo", text: "Maybe, but hardly had I started when I lost my place in the notes." },
      { speaker: "A", name: "Helen", text: "Then don't rely on notes so much. Under no circumstances should you read the whole thing word for word." },
      { speaker: "B", name: "Matteo", text: "So what should I do instead? Memorise it?" },
      { speaker: "A", name: "Helen", text: "Not exactly. Learn the structure and the key lines. Only then will you sound natural." },
      { speaker: "B", name: "Matteo", text: "I see. And what about the opening? I feel it's a bit flat." },
      { speaker: "A", name: "Helen", text: "Start with a story, or a rhetorical question. Not only does it grab attention, but it also calms you down." },
      { speaker: "B", name: "Matteo", text: "Little did I know it was all about structure. I thought it was about talent." },
      { speaker: "A", name: "Helen", text: "Talent helps, but practice matters far more. Let's run through it again, slowly this time." },
      { speaker: "B", name: "Matteo", text: "Okay. And this time I'll pause for effect instead of rushing." }
    ],
    questions: [
      { q: "What happened during Matteo's rehearsal?", options: ["He forgot to bring his notes", "He lost his place in his notes", "Nobody came to listen"], answer: 1 },
      { q: "What does Helen advise about notes?", options: ["Read every word carefully", "Learn the structure and key lines instead of reading", "Write longer notes"], answer: 1 },
      { q: "How does Helen suggest starting the speech?", options: ["With a story or a rhetorical question", "With a joke about himself", "With statistics"], answer: 0 },
      { q: "What does Matteo now believe a good speech depends on?", options: ["Natural talent", "Structure and practice", "Good slides"], answer: 1 }
    ],
    dictation: [
      "Never have I felt so nervous in my life.",
      "Under no circumstances should you read the whole thing word for word.",
      "Only then will you sound natural."
    ]
  },

  speaking: {
    phrases: [
      "Never have I been so honoured to stand before such a distinguished audience.",
      "Not only did we meet our targets, but we also exceeded them.",
      "Little did we know how difficult this journey would be.",
      "No sooner had we launched the project than the first results arrived.",
      "Under no circumstances will we compromise on quality."
    ],
    prompt: "Immagina di fare un breve discorso di ringraziamento (a un matrimonio, a una cena aziendale o a una premiazione). Usa almeno tre strutture con inversione: never, not only... but also, little did I know, no sooner... than, only then.",
    model: "Good evening, everyone. Never have I felt so grateful to be part of a team. When I joined this company five years ago, little did I know how much I would learn from all of you. Not only have you supported me through difficult times, but you have also challenged me to grow. No sooner had we finished one project than we were dreaming up the next. Only now, looking back, do I realise how lucky I have been. Thank you, all of you."
  },

  conversation: {
    scenario: "Stai preparando un discorso per una conferenza internazionale e ne parli con un esperto di public speaking che ti dà consigli.",
    aiRole: "Dr. Clara Hughes, an experienced British public speaking coach who helps the learner prepare a conference speech and gently encourages the use of emphatic inversion",
    goal: "Spiega di cosa parlerà il tuo discorso, descrivi le tue difficoltà e usa almeno due inversioni enfatiche.",
    offline: [
      { bot: "Welcome! So, you've been invited to speak at a conference. What's your talk about?", expect: ["about", "talk", "speech", "topic", "going to"], hint: "My talk is about sustainable tourism in southern Italy." },
      { bot: "Fascinating topic. Have you ever spoken in front of a large audience before?", expect: ["never", "once", "yes", "no", "have"], hint: "Never have I spoken in front of more than fifty people, to be honest." },
      { bot: "What worries you most about the day itself?", expect: ["worr", "afraid", "nervous", "forget", "fear", "scared"], hint: "I'm afraid that no sooner will I start than I'll forget everything." },
      { bot: "A very common fear. What would you like the audience to remember after your talk?", expect: ["remember", "want", "would like", "message", "that"], hint: "I'd like them to remember that not only is tourism an economic resource, but it is also a responsibility." },
      { bot: "Excellent message. How do you plan to open the speech?", expect: ["start", "open", "begin", "story", "question"], hint: "I'll begin with a rhetorical question: rarely do we think about who pays the real price of our holidays." },
      { bot: "That's a strong opening. One last piece of advice: what will you avoid doing on stage?", expect: ["never", "no circumstances", "avoid", "won't", "not"], hint: "Under no circumstances will I read my slides word for word." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "c1-02",
  level: "C1",
  order: 2,
  title: "Cleft sentences ed enfasi",
  subtitle: "Mettere a fuoco il messaggio",
  canDo: "Sai usare frasi scisse (What I need is..., It was... that, All I want is...) e l'ausiliare enfatico do/did per dare forza e precisione a ciò che dici.",
  grammar: {
    title: "Cleft sentences (It-clefts, Wh-clefts, All-clefts) e do/did/does enfatico",
    explanation: [
      "Mentre l'italiano sposta liberamente le parole o usa il tono di voce per dare rilievo a un elemento ('<i>È Marco</i> che ha chiamato ieri', '<i>Quello che mi serve</i> è una pausa'), l'inglese — avendo un ordine delle parole rigido — ricorre alle <b>cleft sentences</b> ('frasi scisse', perché 'tagliano' una frase semplice in due blocchi per creare un riflettore).",
      "Le due famiglie principali sono: <b>1) It-clefts: It is / It was + [elemento enfatizzato] + that / who + resto della frase</b> (<i>It was Elena who solved the problem, not Luca; It wasn't until midnight that the storm subsided</i>); <b>2) Wh-clefts (Pseudo-clefts): What + soggetto + verbo + is / was + [elemento enfatizzato]</b> (<i>What I really appreciate is your honesty</i>). Quando vogliamo enfatizzare un'<b>azione</b> dopo <i>What ... do</i>, usiamo <b>is / was + (to) infinito</b>: <i>What we did was (to) redesign the entire workflow</i>. Molto simile ed efficacissima è la struttura con <b>All (= the only thing)</b>: <i>All I'm asking for is a fair chance</i>.",
      "Un terzo strumento di enfasi tipico del livello C1 è l'uso di <b>do / does / did</b> nelle frasi <b>affermative</b> (e negli imperativi) davanti al verbo alla forma base per esprimere contrasto, concessione o forte partecipazione emotiva ('davvero / eccome se / invece sì'): <i>I don't speak German, but I <b>do</b> understand a bit of Dutch; She <b>did</b> warn us about the risks; <b>Do</b> sit down!</i>"
    ],
    tables: [
      {
        caption: "Strutture di messa a fuoco (Focusing & Cleft structures)",
        headers: ["Tipo", "Struttura", "Esempio (neutro → enfatico)"],
        rows: [
          ["It-cleft (persona/cosa/tempo)", "It is/was + X + that/who + ...", "We need transparency. → It is transparency that we need."],
          ["It wasn't until...", "It wasn't until + X + that + Past simple", "I understood later. → It wasn't until later that I understood."],
          ["Wh-cleft (cosa)", "What + sogg. + verbo + is/was + X", "I dislike the noise. → What I dislike is the noise."],
          ["Wh-cleft (azione)", "What + sogg. + do/did + is/was + (to) base", "He apologized. → What he did was (to) apologize immediately."],
          ["All-cleft ('l'unica cosa')", "All (that) + sogg. + verbo + is/was + X", "I just want peace. → All I want is a bit of peace."],
          ["Ausiliare enfatico", "do / does / did + verbo base (afferm.)", "I like your idea! → I do like your idea!"]
        ]
      }
    ],
    examples: [
      { en: "It was my grandfather who taught me how to play chess.", it: "È stato mio nonno a insegnarmi a giocare a scacchi." },
      { en: "It wasn't until I lived abroad that I truly appreciated Italian food.", it: "È stato solo quando ho vissuto all'estero che ho apprezzato davvero la cucina italiana." },
      { en: "What matters most in a negotiation is mutual trust.", it: "Ciò che conta di più in una trattativa è la fiducia reciproca." },
      { en: "What the company needs to do is invest in staff training.", it: "Quello che l'azienda deve fare è investire nella formazione del personale." },
      { en: "All I did was press this button, and the screen went blank!", it: "Tutto quello che ho fatto è stato premere questo tasto, e lo schermo è diventato nero!" },
      { en: "We didn't win the tournament, but we did reach the semi-finals.", it: "Non abbiamo vinto il torneo, ma siamo comunque arrivati in semifinale." }
    ],
    tips: [
      "Nelle <i>It-clefts</i> il verbo essere iniziale è <b>sempre singolare (It is / It was)</b> anche se l'elemento enfatizzato è plurale: <b>It was the neighbours who called the police</b> ✅ (mai <i>They were the neighbours</i> ❌).",
      "Per tradurre 'Solo quando... ho capito' hai due scelte C1 eleganti: l'inversione (<i>Not until... did I realise</i>) oppure la frase scissa senza inversione: <b>It wasn't until... that I realised</b> ✅.",
      "Dopo <b>What we did was...</b> o <b>All I did was...</b>, il verbo successivo va all'infinito con o senza <i>to</i>: <b>All I did was ask a question</b> ✅."
    ]
  },
  vocabulary: [
    { en: "what matters most", it: "ciò che conta di più", ex: "What matters most is the quality of the research." },
    { en: "the bottom line", it: "il punto fondamentale / la sostanza", ex: "The bottom line is that we need more funding." },
    { en: "highlight / emphasize", it: "evidenziare / enfatizzare", ex: "I'd like to highlight three key findings." },
    { en: "pinpoint", it: "individuare con precisione", ex: "It is hard to pinpoint the exact cause." },
    { en: "crucial / pivotal", it: "cruciale / cardine", ex: "It was a pivotal moment in European history." },
    { en: "misconception", it: "falsa credenza / equivoco", ex: "What we must clear up is a common misconception." },
    { en: "counterpart", it: "omologo / controparte", ex: "She met her French counterpart in Lyon." },
    { en: "streamline", it: "snellire / rendere più efficiente", ex: "What we did was streamline the approval process." },
    { en: "subside", it: "placarsi / attenuarsi", ex: "It wasn't until dawn that the wind subsided." },
    { en: "acknowledge", it: "riconoscere / dare atto di", ex: "I do acknowledge that mistakes were made." },
    { en: "first and foremost", it: "prima di tutto / innanzitutto", ex: "First and foremost, we must ensure safety." },
    { en: "boil down to", it: "ridursi a (in ultima analisi)", ex: "What it all boils down to is a lack of communication." }
  ],
  exercises: [
    { type: "choice", q: "___ the lack of communication that caused the delay, not the budget.", options: ["There was", "It was", "What was"], answer: 1, explain: "Struttura <i>It-cleft</i> con <i>that</i>: <b>It was ... that</b>." },
    { type: "choice", q: "___ really bothers me is when people don't reply to urgent emails.", options: ["That", "It", "What"], answer: 2, explain: "Struttura <i>Wh-cleft</i> ('Ciò che mi dà davvero fastidio'): <b>What really bothers me is...</b>" },
    { type: "choice", q: "I don't always agree with his methods, but I ___ admire his dedication.", options: ["am", "do", "have"], answer: 1, explain: "Ausiliare enfatico al Present simple affermativo dopo un contrasto: <b>I do admire</b>." },
    { type: "choice", q: "It wasn't ___ I read the second chapter that the plot made sense.", options: ["when", "until", "before"], answer: 1, explain: "Costruzione fissa: <b>It wasn't until ... that ...</b> ('Solo quando...')." },
    { type: "fill", q: "___ I want for my birthday is a quiet dinner with my family. ('L'unica cosa che')", answer: ["All", "all"], explain: "<b>All I want ... is</b> = 'tutto ciò / l'unica cosa che voglio'." },
    { type: "fill", q: "She didn't call, but she ___ send a very polite message yesterday. (enfatico)", answer: ["did"], explain: "Enfasi al passato affermativo: <b>did + verbo base (send)</b>." },
    { type: "order", words: ["What", "we", "need", "is", "a", "more", "flexible", "strategy"], answer: "What we need is a more flexible strategy", it: "Ciò di cui abbiamo bisogno è una strategia più flessibile." },
    { type: "order", words: ["It", "was", "Clara", "who", "came", "up", "with", "the", "idea"], answer: "It was Clara who came up with the idea", it: "È stata Clara a farsi venire l'idea." },
    { type: "order", words: ["All", "I", "did", "was", "tell", "him", "the", "truth"], answer: "All I did was tell him the truth", it: "Tutto quello che ho fatto è stato dirgli la verità." },
    { type: "translate", it: "Quello che mi sorprende è la sua calma.", answer: ["What surprises me is his calmness", "What surprises me is her calmness", "What surprises me is his calm", "What surprises me is her calm"], explain: "Wh-cleft: <b>What surprises me is...</b>" },
    { type: "translate", it: "È stato a Bologna che si sono conosciuti.", answer: ["It was in Bologna that they met", "It was in Bologna that they met each other"], explain: "It-cleft di luogo: <b>It was in Bologna that they met</b>." }
  ],
  reading: {
    title: "Why good projects fail: a consultant's view",
    text: "Whenever a major corporate project misses its deadline, managers immediately blame either the technology or the budget. Yet, after twenty years of advising European companies, I have come to a very different conclusion: it is rarely a lack of money or software that derails a project.\n\nWhat actually causes most failures is a lack of clarity at the very beginning. Teams rush into execution without agreeing on what success looks like. It isn't until six months later — when different departments present incompatible results — that everyone realises they were working towards different goals.\n\nWhen I am called in to rescue a struggling project, all I do during the first week is listen separately to the people involved. I don't pretend to have a magic wand, but I do know how to ask the uncomfortable questions that nobody else wants to ask. Once the real bottleneck is identified, what we do is strip away unnecessary meetings and focus on one measurable priority at a time.",
    glossary: [
      { en: "derail", it: "far deragliare / mandare a monte" },
      { en: "rush into", it: "buttarsi a capofitto in" },
      { en: "struggling", it: "in difficoltà" },
      { en: "magic wand", it: "bacchetta magica" },
      { en: "bottleneck", it: "collo di bottiglia / ostacolo" },
      { en: "strip away", it: "eliminare il superfluo" }
    ],
    questions: [
      { q: "According to the writer, is technology or budget the main reason projects fail?", options: ["Yes, always", "No, it is rarely a lack of money or software that derails a project", "Only in small companies"], answer: 1 },
      { q: "What actually causes most project failures?", options: ["A lack of clarity at the very beginning", "Too many holidays", "Slow computers"], answer: 0 },
      { q: "What is all the consultant does during the first week?", options: ["Fires the managers", "Listens separately to the people involved", "Buys new software"], answer: 1 },
      { q: "What do they do once the real bottleneck is identified?", options: ["Cancel the project", "Strip away unnecessary meetings and focus on one measurable priority", "Double the number of meetings"], answer: 1 }
    ]
  },
  listening: {
    title: "Clearing up a misunderstanding",
    dialogue: [
      { speaker: "A", name: "Sophie", text: "Liam, I heard you're upset with me because the client rejected our proposal. Do you think it was my fault?" },
      { speaker: "B", name: "Liam", text: "Hold on, Sophie! It wasn't you that I was criticising in the meeting this morning." },
      { speaker: "A", name: "Sophie", text: "Really? Then what were you unhappy about?" },
      { speaker: "B", name: "Liam", text: "What frustrated me was the unrealistic timetable that the sales director promised the client without consulting us." },
      { speaker: "A", name: "Sophie", text: "Oh, I see! I thought you didn't like the design section I wrote." },
      { speaker: "B", name: "Liam", text: "On the contrary, I did like your design section — in fact, it was your diagrams that impressed the client most! All we need to do now is renegotiate the delivery date." }
    ],
    questions: [
      { q: "Was Liam criticising Sophie in the morning meeting?", options: ["Yes, harshly", "No, it wasn't her that he was criticising", "He wasn't at the meeting"], answer: 1 },
      { q: "What actually frustrated Liam?", options: ["Sophie's diagrams", "The unrealistic timetable promised by the sales director", "The price of coffee"], answer: 1 },
      { q: "What impressed the client most?", options: ["Sophie's diagrams", "The timetable", "Nothing"], answer: 0 }
    ],
    dictation: [
      "It wasn't you that I was criticising.",
      "What frustrated me was the unrealistic timetable.",
      "All we need to do now is renegotiate the date."
    ]
  },
  speaking: {
    phrases: [
      "What I really appreciate about this team is its openness.",
      "It was my high-school teacher who sparked my passion for literature.",
      "It wasn't until I moved out that I learned how to cook properly.",
      "All I'm asking for is a clear answer by Friday.",
      "I don't watch much television, but I do enjoy good documentaries."
    ],
    prompt: "Parla di una persona, un libro o un'esperienza che ti ha influenzato, o di cosa conta di più per te nel lavoro/studio, usando almeno due cleft sentences (What ... is / It was ... who/that / All I...) e un do/did enfatico.",
    model: "It was my first manager who taught me how to stay calm under pressure. What I admired most about her was her ability to listen to everyone before making a decision. I didn't always agree with her strategy, but I did learn a huge amount from working with her. Nowadays, all I try to do is apply that same patience with my own team."
  },
  conversation: {
    scenario: "Partecipi a una riunione di revisione con una collega senior: devi chiarire esattamente qual è il vero problema e cosa proponi di fare.",
    aiRole: "Victoria, a sharp senior colleague discussing how to improve a project or service",
    goal: "Metti a fuoco i concetti chiave usando What... is, It is/was... that/who, All we need... is e do/did enfatico.",
    offline: [
      { bot: "Thanks for meeting me. Everyone seems to have a different opinion on why our customer satisfaction dropped last month. In your view, what is the real issue?", expect: ["what", "it is", "it was", "is", "that", "waiting", "communication", "quality", "price", "service"], hint: "What really caused the drop is the slow response time of our customer support." },
      { bot: "Some people blamed the new website interface. Do you agree with them, or was it something else?", expect: ["it wasn't", "it was", "do", "did", "that", "who", "what"], hint: "I do think the website had a few bugs, but it was the shipping delays that annoyed customers most." },
      { bot: "When did you first realise that shipping was the bottleneck?", expect: ["it wasn't until", "not until", "when", "it was", "that", "read", "saw", "checked"], hint: "It wasn't until I read the customer reviews last Tuesday that I saw the pattern." },
      { bot: "Fair point. We don't have a huge budget right now, so what is the single most effective action we can take immediately?", expect: ["what we", "all we", "is", "need", "do", "should"], hint: "All we need to do right now is send automatic tracking updates to our customers." },
      { bot: "That's very practical. Anything else you want to highlight before we present this to the board?", expect: ["what", "it is", "do", "did", "all", "matters", "acknowledge"], hint: "I do want to emphasize that our team worked extremely hard, and what matters now is supporting them." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "c1-03",
  level: "C1",
  order: 3,
  title: "Condizionali avanzati e formali",
  subtitle: "Negoziati, contratti e ipotesi formali",
  canDo: "Sai usare le inversioni condizionali (Should you..., Were we to..., Had I known...) e congiunzioni avanzate (provided, supposing, but for, otherwise).",
  grammar: {
    title: "Inverted Conditionals (Should / Were / Had) e Advanced Conditional Linkers",
    explanation: [
      "Nei contesti formali, diplomatici, accademici o aziendali (livello C1), la congiunzione <b>if</b> può essere eliminata ricorrendo all'<b>inversione tra soggetto e ausiliare</b> nei tre tipi di periodo ipotetico: <b>1º tipo (formale/cortese): Should + soggetto + verbo base</b> (= <i>If you should...</i>): <i>Should you require any further assistance, please do not hesitate to contact us</i>; <b>2º tipo (ipotesi remota): Were + soggetto + to + verbo base</b> (o <i>Were + sogg. + aggettivo/nome</i>): <i>Were the company to relocate, many employees would resign; Were I in your position, I would accept</i>; <b>3º tipo (passato irreale): Had + soggetto + participio passato</b>: <i>Had we known about the strike, we would have rescheduled the conference</i> (negativa: <i>Had it not been for...</i>, mai contratta in <i>Hadn't it...</i>!).",
      "Per esprimere <b>'se non fosse per / se non fosse stato per'</b> seguito da un sostantivo, l'inglese C1 dispone di tre gemme: <b>But for + nome</b> (<i>But for your help, we would have failed</i>); <b>Were it not for + nome</b> (al presente: 'Se oggi non fosse per...'); <b>Had it not been for + nome</b> (al passato: 'Se allora non fosse stato per...').",
      "Infine, arricchiamo i connettivi condizionali oltre <i>if</i>: <b>provided (that) / providing (that) / on condition that / as long as</b> = 'a patto che, purché'; <b>suppose / supposing (that) / what if</b> = 'supponiamo che, mettiamo caso che'; <b>in case</b> = 'nel caso in cui (per precauzione)'; <b>otherwise</b> = 'altrimenti (se così non fosse)'."
    ],
    tables: [
      {
        caption: "Inversioni condizionali (senza 'if') e strutture con 'But for'",
        headers: ["Tipo", "Con 'if' (standard)", "Con inversione C1 (formale / scritto)", "Significato"],
        rows: [
          ["1º tipo", "If you need any help...", "Should you need any help...", "Qualora avesse bisogno di aiuto..."],
          ["2º tipo (verbo)", "If we lost the contract...", "Were we to lose the contract...", "Qualora perdessimo l'appalto..."],
          ["2º tipo (to be)", "If it weren't for his support...", "Were it not for his support...", "Se non fosse per il suo sostegno..."],
          ["3º tipo", "If I had seen the email...", "Had I seen the email...", "Se avessi visto l'email..."],
          ["3º tipo (neg.)", "If it hadn't been for the rain...", "Had it not been for / But for the rain...", "Se non fosse stato per la pioggia..."]
        ]
      }
    ],
    examples: [
      { en: "Should the flight be delayed, our driver will wait for you at arrivals.", it: "Qualora il volo subisse ritardi, il nostro autista l'aspetterà agli arrivi." },
      { en: "Were interest rates to rise further, investment would slow down.", it: "Se i tassi d'interesse dovessero salire ancora, gli investimenti rallenterebbero." },
      { en: "Had they read the small print, they wouldn't have signed the agreement.", it: "Se avessero letto le clausole in piccolo, non avrebbero firmato l'accordo." },
      { en: "Had it not been for her quick thinking, the accident could have been fatal.", it: "Se non fosse stato per la sua prontezza di spirito, l'incidente avrebbe potuto essere fatale." },
      { en: "We are willing to sign the contract, provided that the penalty clause is removed.", it: "Siamo disposti a firmare il contratto, a patto che venga rimossa la clausola penale." },
      { en: "Take a charger with you in case your battery runs out.", it: "Porta con te un caricabatterie nel caso ti si scarichi la batteria (per precauzione)." }
    ],
    tips: [
      "Attenzione alla differenza tra <b>if</b> e <b>in case</b>: <i>I'll buy some bread <b>if</b> we run out</i> (= lo comprerò solo <i>dopo</i> che sarà finito) vs <i>I'll buy some bread <b>in case</b> we run out</i> (= lo compro <i>adesso per precauzione</i>, nell'eventualità che finisca).",
      "Nelle inversioni condizionali negative, <b>non</b> contrarre mai <i>not</i> con l'ausiliare: si dice <b>Had I not known / Were it not for</b> ✅ (mai <i>Hadn't I known / Weren't it for</i> ❌).",
      "Ricorda che con <i>Were + soggetto</i> nel 2º tipo, se c'è un altro verbo bisogna inserire <b>to + infinito</b>: <b>Were she to find out...</b> ✅."
    ]
  },
  vocabulary: [
    { en: "provided (that) / on condition that", it: "a patto che / a condizione che", ex: "You can borrow the car provided that you drive carefully." },
    { en: "supposing (that)", it: "supponendo che / mettiamo caso che", ex: "Supposing they reject our offer, what's our backup plan?" },
    { en: "but for", it: "se non fosse (stato) per (+ nome)", ex: "But for the scholarship, he couldn't have attended university." },
    { en: "in case (of)", it: "per precauzione nel caso che (+ frase) / in caso di (+ nome)", ex: "Keep this number in case of emergency." },
    { en: "clause / small print", it: "clausola / scritte in piccolo nei contratti", ex: "Always read the small print before signing." },
    { en: "negotiate / renegotiate", it: "negoziare / rinegoziare", ex: "We managed to negotiate a ten percent discount." },
    { en: "reach a compromise", it: "raggiungere un compromesso", ex: "Both sides were eager to reach a compromise." },
    { en: "relocate", it: "trasferire la sede / trasferirsi", ex: "Were the firm to relocate, would you move with it?" },
    { en: "breach of contract", it: "violazione di contratto", ex: "Late delivery would constitute a breach of contract." },
    { en: "stakeholder", it: "portatore di interesse / parte coinvolta", ex: "All stakeholders must be consulted." },
    { en: "backup plan / contingency", it: "piano di riserva / emergenza", ex: "We need a contingency plan." },
    { en: "hesitate", it: "esitare", ex: "Please do not hesitate to get in touch." }
  ],
  exercises: [
    { type: "choice", q: "___ you have any further questions, please contact our legal department.", options: ["Would", "Should", "Were"], answer: 1, explain: "Inversione del 1º tipo formale (= <i>If you should have...</i>): <b>Should you have...</b>" },
    { type: "choice", q: "___ we known about the hidden costs, we would never have approved the budget.", options: ["Should", "Were", "Had"], answer: 2, explain: "Inversione del 3º tipo (= <i>If we had known...</i>): <b>Had we known...</b>" },
    { type: "choice", q: "Were the supplier ___ the price again, we would look for an alternative.", options: ["raise", "to raise", "raised"], answer: 1, explain: "Inversione del 2º tipo con verbo d'azione: <b>Were + soggetto + to + infinito (to raise)</b>." },
    { type: "choice", q: "___ for your timely intervention, the negotiation would have collapsed.", options: ["Unless", "But", "Provided"], answer: 1, explain: "<b>But for + sostantivo</b> = 'Se non fosse stato per...'." },
    { type: "fill", q: "Had it ___ been for the goalkeeper, we would have lost the match.", answer: ["not"], explain: "Negativa non contratta nell'inversione: <b>Had it not been for...</b>" },
    { type: "fill", q: "We will sign the lease ___ that the landlord repairs the heating first. (a patto che)", answer: ["provided", "providing"], explain: "<b>provided (that) / providing (that)</b>." },
    { type: "order", words: ["Should", "you", "change", "your", "mind", "let", "me", "know"], answer: "Should you change your mind let me know", it: "Qualora cambiassi idea, fammelo sapere." },
    { type: "order", words: ["Had", "I", "seen", "the", "sign", "I", "would", "have", "stopped"], answer: "Had I seen the sign I would have stopped", it: "Se avessi visto il cartello mi sarei fermato." },
    { type: "order", words: ["Were", "it", "not", "for", "coffee", "I", "couldn't", "work"], answer: "Were it not for coffee I couldn't work", it: "Se non fosse per il caffè, non riuscirei a lavorare." },
    { type: "translate", it: "Qualora avesse bisogno di ulteriore assistenza, ci contatti.", answer: ["Should you need any further assistance please contact us", "Should you need further assistance, please contact us", "Should you require any further assistance, please contact us"], explain: "<b>Should you need / require (any) further assistance...</b>" },
    { type: "translate", it: "Se avessimo saputo la verità, avremmo agito diversamente.", answer: ["Had we known the truth we would have acted differently", "Had we known the truth, we would have acted differently", "If we had known the truth, we would have acted differently"], explain: "<b>Had we known the truth, we would have acted differently</b>." }
  ],
  reading: {
    title: "The art of high-stakes negotiation",
    text: "In international business negotiations, the difference between a deadlock and a mutually beneficial agreement often lies in how conditions are framed. Experienced negotiators rarely issue blunt ultimatums; instead, they use conditional structures to explore possibilities without losing face.\n\nFor instance, rather than saying \"We won't sign unless you lower the price,\" a skilled diplomat might say: \"Were you to offer a five-percent volume discount, our board would be in a position to sign by Friday.\" Notice how 'Were you to offer' turns a demand into a hypothetical opportunity.\n\nLooking back at our merger with a Scandinavian logistics firm last year, the deal almost fell through over intellectual property clauses. Had it not been for an informal coffee break suggested by our legal counsel, both teams would have walked away. During that ten-minute chat, we realised that both sides were willing to compromise, provided that a clear confidentiality protocol was put in place.",
    glossary: [
      { en: "high-stakes", it: "ad alta posta in gioco" },
      { en: "deadlock", it: "stallo / punto morto" },
      { en: "blunt", it: "brusco / diretto" },
      { en: "lose face", it: "perdere la faccia" },
      { en: "merger", it: "fusione aziendale" },
      { en: "fall through", it: "saltare / andare a monte (di un affare)" }
    ],
    questions: [
      { q: "Why do experienced negotiators use structures like 'Were you to offer...' instead of blunt ultimatums?", options: ["To sound rude", "To turn a demand into a hypothetical opportunity without losing face", "Because they don't know basic grammar"], answer: 1 },
      { q: "Why did last year's merger almost fall through?", options: ["Over intellectual property clauses", "Because the coffee was bad", "Because nobody spoke English"], answer: 0 },
      { q: "What saved the negotiation from collapsing?", options: ["An informal coffee break suggested by their legal counsel", "A court trial", "A bank loan"], answer: 0 },
      { q: "On what condition were both sides willing to compromise?", options: ["Provided that a clear confidentiality protocol was put in place", "Provided that everyone moved to Oslo", "Without any conditions"], answer: 0 }
    ]
  },
  listening: {
    title: "Discussing a contract with a client",
    dialogue: [
      { speaker: "A", name: "Client", text: "We're very impressed with your software, Mr Conti, but we're concerned about the implementation timeline." },
      { speaker: "B", name: "Conti", text: "I understand completely. We can guarantee full deployment by October, provided that your IT team gives us access to the servers by July first." },
      { speaker: "A", name: "Client", text: "And supposing there is a technical problem after launch? We can't afford any downtime." },
      { speaker: "B", name: "Conti", text: "Should any issue arise during the first six months, our engineers will resolve it within two hours at no extra cost." },
      { speaker: "A", name: "Client", text: "What if we wanted to add fifty more users next year? Were we to expand our licence, would we keep the same rate per user?" },
      { speaker: "B", name: "Conti", text: "Yes, indeed. In fact, had you mentioned that earlier, I would have included the volume discount tier directly in this draft!" }
    ],
    questions: [
      { q: "On what condition can Mr Conti guarantee deployment by October?", options: ["Provided that the client's IT team gives server access by July 1st", "If they pay double", "Never"], answer: 0 },
      { q: "What will happen should any issue arise during the first six months?", options: ["The client must fix it alone", "Engineers will resolve it within two hours at no extra cost", "The contract ends"], answer: 1 },
      { q: "What would Mr Conti have done had the client mentioned expanding the licence earlier?", options: ["Included the volume discount tier in the draft", "Refused the contract", "Raised the price"], answer: 0 }
    ],
    dictation: [
      "Should any issue arise, we will resolve it.",
      "Were we to expand our licence, would we keep the same rate?",
      "Had you mentioned that earlier, I would have included it."
    ]
  },
  speaking: {
    phrases: [
      "Should you require any further details, please feel free to contact me.",
      "Were we to postpone the launch, we would lose our competitive advantage.",
      "Had I known how complex the project was, I would have asked for more time.",
      "Had it not been for your support, we wouldn't have met the deadline.",
      "We can approve the proposal, provided that the budget remains unchanged."
    ],
    prompt: "Formula tre frasi eleganti di livello C1: 1) una chiusura formale con 'Should you...'; 2) un'ipotesi con 'Were we/I to...'; 3) un ringraziamento o riflessione sul passato con 'Had it not been for...' o 'Had I known...'.",
    model: "Should you have any questions regarding our proposal, please do not hesitate to get in touch. Were we to start the collaboration in May, we could deliver the first results before the summer break. Looking back at last year's project, had it not been for our team's dedication, we would never have achieved such high quality."
  },
  conversation: {
    scenario: "Stai negoziando i termini di una collaborazione professionale con il direttore acquisti di un'azienda britannica.",
    aiRole: "Oliver Sterling, a polite but firm British procurement director negotiating a contract with you",
    goal: "Usa i condizionali invertiti (Should you..., Were we to..., Had we known...) e connettivi come provided that, supposing e but for.",
    offline: [
      { bot: "Good morning. We like your proposal, but the price is slightly above our budget. Under what condition could you offer us a ten-percent discount?", expect: ["provided", "providing", "condition", "were", "if", "sign", "order", "two-year", "long-term", "volume"], hint: "Were you to sign a two-year contract, we would be happy to offer a ten-percent discount." },
      { bot: "That sounds reasonable. And what kind of support do you guarantee if something goes wrong after delivery?", expect: ["should", "if", "in case", "arise", "happen", "problem", "issue", "support", "within"], hint: "Should any technical issue arise, our team will intervene within four hours." },
      { bot: "Supposing we needed to customize one of the modules halfway through the project — how would you handle that?", expect: ["were", "provided", "supposing", "if", "would", "could", "customize", "time", "notice"], hint: "Were you to request a customization, we could implement it provided that we get two weeks' notice." },
      { bot: "I noticed we only received your company's portfolio yesterday. Why didn't you send it last month when the tender opened?", expect: ["had", "if", "known", "seen", "received", "would have", "earlier"], hint: "Had we known about the tender last month, we would certainly have sent our portfolio immediately!" },
      { bot: "Well, thanks to our colleague Emma who recommended you, you made it in time! Any final words before we sign?", expect: ["had it not been", "but for", "were it not", "should", "thank", "emma", "pleasure"], hint: "Indeed, had it not been for Emma's recommendation, we wouldn't have had this opportunity! Should you need anything else, I'm at your disposal." }
    ]
  }
});

CURRICULUM_UNITS.push({
  id: "c1-04",
  level: "C1",
  order: 4,
  title: "Participle Clauses",
  subtitle: "Sintesi elegante nella scrittura e nel racconto",
  canDo: "Sai condensare frasi complesse usando i participi presenti (-ing), passati (-ed) e perfetti (Having done...) per uno stile conciso e sofisticato.",
  grammar: {
    title: "Participle clauses: Present (-ing), Past (past participle) e Perfect (Having + past participle)",
    explanation: [
      "Le <b>participle clauses</b> (proposizioni participiali) permettono di sostituire intere frasi relative, temporali o causali (<i>who/which..., while/when..., because/as..., after...</i>) con un participio, rendendo lo stile scritto e parlato molto più fluido, denso ed elegante.",
      "Esistono tre forme: <b>1) Present participle (-ing, valore attivo/simultaneo)</b>: sostituisce una relativa attiva (<i>The woman standing by the window is the director</i> = <i>who is standing</i>) oppure esprime causa o simultaneità (<i>Knowing she loved jazz, I bought her two tickets</i> = <i>Because I knew...</i>; <i>Walking down the street, he noticed a strange shop</i>); <b>2) Past participle (-ed / 3ª colonna, valore passivo)</b>: sostituisce una relativa o causale passiva (<i>Painted in 1503, the portrait hangs in the Louvre</i> = <i>Which was painted...</i>; <i>Seen from above, the island looks like a dolphin</i>); <b>3) Perfect participle (Having + participio, valore anteriore)</b>: sottolinea che la prima azione si è <b>conclusa prima</b> della seconda, proprio come il nostro 'Avendo fatto / Dopo aver fatto' (<i>Having finished her speech, she sat down to applause</i>; passivo: <i>Having been warned about the scam, he didn't click the link</i>).",
      "Regola fondamentale (il pericolo del <b>dangling participle</b>): il soggetto sottinteso del participio iniziale <b>deve coincidere con il soggetto della frase principale</b>! Non si può dire <i>Walking through the park, a dog bit me</i> ❌ (sembrerebbe che il cane stesse passeggiando!): bisogna dire <b>Walking through the park, I was bitten by a dog</b> ✅."
    ],
    tables: [
      {
        caption: "Le tre Participle Clauses a confronto",
        headers: ["Tipo", "Forma", "Equivale a...", "Esempio C1"],
        rows: [
          ["Present participle (attivo)", "Verbo in -ing", "Because / While / Who + verbo attivo", "Not wanting to wake her, I tiptoed out."],
          ["Past participle (passivo)", "Participio passato (3ª col.)", "Which is/was / Because it was + passivo", "Built in 1920, the theatre needs renovation."],
          ["Perfect participle (anteriore)", "Having + participio", "After / Because he had + Past perfect", "Having lived in Rome, he speaks fluent Italian."],
          ["Con preposizione/congiunzione", "On / After / Before / While / Despite + -ing", "As soon as / When...", "On arriving at the hotel, we checked in."]
        ]
      }
    ],
    examples: [
      { en: "Realising he had left his passport at home, Marco asked the taxi driver to turn back.", it: "Rendendosi conto di aver lasciato il passaporto a casa, Marco ha chiesto al tassista di tornare indietro." },
      { en: "Not knowing what to say, she simply smiled.", it: "Non sapendo cosa dire, si è limitata a sorridere. (Not va sempre prima del participio!)" },
      { en: "Surrounded by high mountains, the village is cooler than the coast in summer.", it: "Circondato da alte montagne, il paese in estate è più fresco della costa." },
      { en: "Having worked in hospitality for ten years, Giulia handles difficult customers effortlessly.", it: "Avendo lavorato nell'ospitalità per dieci anni, Giulia gestisce i clienti difficili senza sforzo." },
      { en: "On hearing the news, everyone burst into applause.", it: "Non appena udita la notizia (All'udire la notizia), tutti sono scoppiati in un applauso." }
    ],
    tips: [
      "Per fare la forma negativa di qualsiasi participio, metti <b>Not</b> direttamente all'inizio: <b>Not having received a reply, I called them</b> ✅ (mai <i>Having not received</i> nel parlato standard).",
      "Controlla sempre il soggetto dopo la virgola! <i>Booked a month in advance, <b>tickets</b> are much cheaper</i> ✅ (cosa è prenotato? I biglietti = soggetto dopo la virgola!).",
      "La struttura <b>On + -ing</b> (o <b>Upon + -ing</b>, più formale) è un modo raffinatissimo per dire 'Non appena...': <i>On opening the box, she found a letter</i>."
    ]
  },
  vocabulary: [
    { en: "on / upon (+ -ing)", it: "non appena / al momento di", ex: "Upon reaching the summit, they took a photo." },
    { en: "tiptoe", it: "camminare in punta di piedi", ex: "Not wanting to disturb anyone, he tiptoed out." },
    { en: "surround", it: "circondare", ex: "Surrounded by olive groves, the farmhouse is peaceful." },
    { en: "effortlessly", it: "senza sforzo / con naturalezza", ex: "She switches between three languages effortlessly." },
    { en: "burst into applause / tears", it: "scoppiare in un applauso / in lacrime", ex: "The audience burst into applause." },
    { en: "scam", it: "truffa / raggiro", ex: "Having been warned about the scam, he ignored the email." },
    { en: "first-hand", it: "in prima persona / diretto", ex: "Having experienced it first-hand, I understand the difficulty." },
    { en: "overlook", it: "affacciarsi su (o trascurare)", ex: "We stayed in a room overlooking the harbour." },
    { en: "abandon", it: "abbandonare", ex: "Abandoned for decades, the factory was turned into a museum." },
    { en: "concise", it: "conciso / sintetico", ex: "Participle clauses make your writing more concise." },
    { en: "draft", it: "bozza / stendere una bozza", ex: "Having drafted the contract, she sent it to the client." },
    { en: "harbour", it: "porto", ex: "The café overlooking the harbour is lovely." }
  ],
  exercises: [
    { type: "choice", q: "___ in the fifteenth century, the manuscript is kept in a climate-controlled room.", options: ["Writing", "Written", "Having writing"], answer: 1, explain: "Il manoscritto <i>è stato scritto</i> (valore passivo) → participio passato <b>Written</b>." },
    { type: "choice", q: "___ all her exams with top marks, Elena decided to take a week off.", options: ["Passed", "Having passed", "Being passed"], answer: 1, explain: "Azione attiva conclusa prima della principale ('Avendo superato') → <b>Having passed</b>." },
    { type: "choice", q: "___ wanting to seem rude, I accepted a small piece of cake.", options: ["No", "Not", "Didn't"], answer: 1, explain: "La negazione di una <i>participle clause</i> si fa mettendo <b>Not</b> davanti al participio." },
    { type: "choice", q: "The people ___ in the front row were invited by the director.", options: ["sat", "sitting", "having sat"], answer: 1, explain: "Relativa ridotta attiva ('che sono sedute') → <b>sitting</b>." },
    { type: "fill", q: "___ arriving at the station, we realised the train had already left. (Non appena)", answer: ["On", "Upon", "on", "upon"], explain: "<b>On / Upon + -ing</b> = 'Non appena arrivati...'." },
    { type: "fill", q: "___ from the plane, the islands looked like emeralds in the sea. (see)", answer: ["Seen"], explain: "'Viste dall'aereo' (passivo) → participio passato <b>Seen</b>." },
    { type: "order", words: ["Having", "lived", "in", "Madrid", "she", "speaks", "fluent", "Spanish"], answer: "Having lived in Madrid she speaks fluent Spanish", it: "Avendo vissuto a Madrid, parla uno spagnolo fluente." },
    { type: "order", words: ["Not", "knowing", "his", "address", "I", "couldn't", "write", "to", "him"], answer: "Not knowing his address I couldn't write to him", it: "Non conoscendo il suo indirizzo, non ho potuto scrivergli." },
    { type: "order", words: ["We", "booked", "a", "room", "overlooking", "the", "old", "harbour"], answer: "We booked a room overlooking the old harbour", it: "Abbiamo prenotato una camera che si affaccia sul porto vecchio." },
    { type: "translate", it: "Avendo finito il lavoro, siamo andati a casa.", answer: ["Having finished the work we went home", "Having finished the work, we went home", "Having finished our work, we went home"], explain: "<b>Having finished (the/our) work, we went home</b>." },
    { type: "translate", it: "Costruito nel 1900, l'hotel è ancora molto elegante.", answer: ["Built in 1900 the hotel is still very elegant", "Built in 1900, the hotel is still very elegant"], explain: "Participio passato passivo: <b>Built in 1900, the hotel...</b>" }
  ],
  reading: {
    title: "The rebirth of an industrial neighbourhood",
    text: "Built in the late nineteenth century along the canal, the old textile mills of Eastgate stood empty and neglected for almost forty years. Abandoned after the factories closed in the 1980s, the red-brick warehouses were considered an eyesore by many local residents.\n\nHowever, seeing the potential of those vast, high-ceilinged spaces, a group of young architects and artisans approached the city council five years ago. Not having enough capital to buy the entire site, they proposed a gradual regeneration project funded by small cultural grants.\n\nHaving secured the council's approval, they first cleaned the canal banks and opened a weekend food market. Today, transformed into a vibrant creative district, Eastgate attracts thousands of visitors every week. Walking along the towpath on a Saturday morning, you can see families having brunch on terraces overlooking the water, while artists work in studios flooded with natural light.",
    glossary: [
      { en: "textile mill", it: "filanda / stabilimento tessile" },
      { en: "neglected", it: "trascurato / in stato di abbandono" },
      { en: "warehouse", it: "magazzino / capannone" },
      { en: "eyesore", it: "pugno nell'occhio / bruttezza" },
      { en: "grant", it: "finanziamento / contributo a fondo perduto" },
      { en: "towpath", it: "alzaia (sentiero lungo il canale)" }
    ],
    questions: [
      { q: "Why are 'Built in the late nineteenth century' and 'Abandoned after...' in the past participle?", options: ["Because they have a passive meaning referring to the mills/warehouses", "Because they refer to the future", "Because they are mistakes"], answer: 0 },
      { q: "Why did the young architects propose a gradual project?", options: ["Not having enough capital to buy the entire site at once", "Because they didn't like the canal", "Because the council forced them"], answer: 0 },
      { q: "What did they do first after having secured the council's approval?", options: ["Demolished the buildings", "Cleaned the canal banks and opened a weekend food market", "Built a motorway"], answer: 1 },
      { q: "What can you see walking along the towpath today?", options: ["Empty ruined factories", "Families having brunch and artists working in bright studios", "Cargo ships"], answer: 1 }
    ]
  },
  listening: {
    title: "A dramatic mountain rescue",
    dialogue: [
      { speaker: "A", name: "Journalist", text: "Captain Rossi, can you tell us how the rescue operation on Mount Rosa unfolded yesterday?" },
      { speaker: "B", name: "Rossi", text: "Certainly. Having checked the morning weather report, the two climbers set off early, expecting clear skies until mid-afternoon." },
      { speaker: "A", name: "Journalist", text: "What went wrong?" },
      { speaker: "B", name: "Rossi", text: "Caught in a sudden snowstorm at three thousand metres, they lost visibility completely. Not wanting to risk falling into a crevasse, they stopped and dug a snow shelter." },
      { speaker: "A", name: "Journalist", text: "How did your team manage to locate them?" },
      { speaker: "B", name: "Rossi", text: "On receiving their emergency signal, we flew up as soon as the wind dropped. Guided by their GPS coordinates, our helicopter crew spotted their orange jacket and brought them to safety within twenty minutes." }
    ],
    questions: [
      { q: "Why did the climbers set off early?", options: ["Having checked the weather report, they expected clear skies", "They wanted to ski in the dark", "They were lost"], answer: 0 },
      { q: "What did they do when caught in a sudden snowstorm?", options: ["Kept running blindly", "Not wanting to risk falling, they dug a snow shelter", "Took off their jackets"], answer: 1 },
      { q: "How did the helicopter crew find them?", options: ["Guided by their GPS coordinates, they spotted an orange jacket", "By shouting their names", "The climbers walked down alone"], answer: 0 }
    ],
    dictation: [
      "Having checked the weather report, they set off early.",
      "Not wanting to take risks, they stopped.",
      "On receiving their signal, we flew up immediately."
    ]
  },
  speaking: {
    phrases: [
      "Having lived in both small towns and big cities, I prefer a quiet neighbourhood.",
      "Not wanting to interrupt the speaker, I waited until the end to ask my question.",
      "Founded in 1088, the University of Bologna is the oldest in the Western world.",
      "Looking out of the train window, we saw the snow-capped peaks of the Alps.",
      "On hearing the good news, she called her parents straight away."
    ],
    prompt: "Descrivi un luogo storico che ti piace o racconta una breve esperienza personale usando almeno una frase con 'Having + participio', una col participio passato iniziale (es. Built / Founded / Located...) e una col participio in -ing.",
    model: "Located on the hills above Florence, Fiesole is one of my favourite places in Tuscany. Founded by the Etruscans centuries before Rome, the town offers breathtaking views of the valley. Having visited it several times in different seasons, I recommend going there just before sunset: sitting in the main square with an ice cream, you can watch the whole city light up below you."
  },
  conversation: {
    scenario: "Conversi con un editore e scrittore britannico su luoghi suggestivi ed esperienze di viaggio, curando lo stile narrativo.",
    aiRole: "Julian, a British travel writer who appreciates vivid, concise storytelling",
    goal: "Arricchisci le tue risposte con participle clauses: Having + participio, participi passati (Built/Surrounded/Located...) e presenti (-ing / Not -ing).",
    offline: [
      { bot: "I'm writing an article about memorable places in Italy. Tell me about a town, building or landscape you love — try starting or enriching your description with a past participle like 'Located...', 'Built...' or 'Surrounded...'!", expect: ["located", "built", "founded", "surrounded", "situated", "hidden", "painted", "designed", "overlooking"], hint: "Surrounded by the lagoon, Venice is a city that never stops surprising me." },
      { bot: "Beautifully phrased! Now tell me about a trip or experience where you learned something important, using 'Having + past participle'.", expect: ["having", "lived", "visited", "travelled", "worked", "seen", "spent", "tried", "learned", "learnt"], hint: "Having travelled alone through Ireland for two weeks, I realised how much I enjoy meeting locals." },
      { bot: "What about a moment on a trip when you avoided a problem — can you use a negative participle ('Not wanting...', 'Not knowing...')?", expect: ["not wanting", "not knowing", "not having", "not being", "realising", "seeing"], hint: "Not knowing the local train schedule, we arrived at the station half an hour early — which saved us!" },
      { bot: "And what do you usually do as soon as you arrive at a new destination? Try 'On arriving...' or 'Walking through...'!", expect: ["on arriving", "upon arriving", "walking", "sitting", "looking", "exploring", "ing"], hint: "On arriving in a new city, I love walking through the historic streets without a map." },
      { bot: "That's the spirit of a true traveller! Looking back at your English journey, how do you feel having reached the C1 units?", expect: ["having", "proud", "happy", "confident", "looking", "knowing", "reached", "completed", "studied"], hint: "Having studied step by step from the basics, I feel much more confident expressing complex ideas!" }
    ]
  }
});
