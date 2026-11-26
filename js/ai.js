/* English Path – AI Tutor (Pollinations AI, illimitato e senza chiave + coach offline di riserva) */
(function () {
  const U = EP.U;

  const MODES = [
    {
      id: "free",
      title: "Chiacchierata libera",
      sub: "Parla della tua giornata, hobby, viaggi e vita quotidiana",
      role: "Emma, a warm, encouraging British English tutor chatting naturally with an Italian learner",
      starter: "Hi there! I'm Emma, your English tutor. How is your day going today? What have you been doing?",
      starterIt: "Ciao! Sono Emma, la tua tutor di inglese. Come va la giornata oggi? Cosa hai fatto finora?",
      suggestions: [
        "My day is going well, thanks! I've been working and now I'm relaxing.",
        "I'm a bit tired today, but I'm happy to practise my English with you.",
        "Today I stayed at home and cooked a nice lunch. How are you?"
      ]
    },
    {
      id: "cafe",
      title: "Al bar e ristorante",
      sub: "Ordina da mangiare e da bere, chiedi consigli sul menù e il conto",
      role: "Oliver, a friendly waiter at a cosy café and restaurant in London",
      starter: "Good afternoon! Welcome to The Covent Garden Bistro. Here is the menu — can I get you something to drink first?",
      starterIt: "Buon pomeriggio! Benvenuto al Covent Garden Bistro. Ecco il menù — posso portarti qualcosa da bere per iniziare?",
      suggestions: [
        "Yes, please! Could I have a bottle of still water and a glass of red wine?",
        "I'd like a cup of tea and a slice of chocolate cake, please.",
        "Just some sparkling water for now, thank you. What are today's specials?"
      ]
    },
    {
      id: "hotel",
      title: "Aeroporto e Hotel",
      sub: "Check-in in albergo, informazioni sulla colazione, trasporti e indicazioni",
      role: "Sophie, a helpful receptionist at a boutique hotel in Edinburgh",
      starter: "Good evening and welcome to Edinburgh! Do you have a reservation with us, or are you looking for a room?",
      starterIt: "Buonasera e benvenuto a Edimburgo! Ha una prenotazione con noi o sta cercando una camera?",
      suggestions: [
        "Good evening! Yes, I have a reservation under the name Rossi for three nights.",
        "Hi! We booked a double room online this morning.",
        "Hello! Do you have a quiet single room available for tonight?"
      ]
    },
    {
      id: "job",
      title: "Colloquio di lavoro",
      sub: "Presenta le tue esperienze, punti di forza e rispondi alle domande HR",
      role: "James, a friendly HR manager conducting a job interview at an international company in London",
      starter: "Good morning! Thanks for joining this interview today. To start with, could you tell me a little about yourself and your work or study background?",
      starterIt: "Buongiorno! Grazie per aver partecipato a questo colloquio. Per iniziare, può parlarmi un po' di sé e del suo percorso di lavoro o di studi?",
      suggestions: [
        "Good morning! I work in customer service and I have four years of experience.",
        "I graduated in economics and I'm looking for a new challenge in an international team.",
        "I'm a hard-working person and I really enjoy solving problems and learning new skills."
      ]
    },
    {
      id: "doctor",
      title: "Dal medico / Farmacia",
      sub: "Spiega i tuoi sintomi, da quanto tempo li hai e chiedi una medicina",
      role: "Dr Patel, a kind general practitioner at a clinic in Bristol",
      starter: "Hello, please take a seat. How can I help you today? What symptoms have you been having?",
      starterIt: "Salve, si accomodi pure. Come posso aiutarla oggi? Quali sintomi ha avuto?",
      suggestions: [
        "I've had a sore throat and a bad cough for two days.",
        "I have a terrible headache and I feel very tired since yesterday.",
        "My stomach hurts after meals. Can you give me something for it?"
      ]
    },
    {
      id: "debate",
      title: "Dibattito (B1–C1)",
      sub: "Esprimi opinioni su smart working, tecnologia, viaggi e società",
      role: "Clara, an articulate British host debating modern topics and helping refine your expressions",
      starter: "Welcome! Let's talk about modern life: do you prefer working from home or working in an office with colleagues? Why?",
      starterIt: "Benvenuto! Parliamo della vita moderna: preferisci lavorare da casa o in ufficio con i colleghi? Perché?",
      suggestions: [
        "I prefer a hybrid model because working from home saves time, whereas the office is great for teamwork.",
        "In my opinion, working from home is much more comfortable and less stressful.",
        "Although working from home is convenient, I prefer seeing my colleagues in person."
      ]
    },
    {
      id: "grammar",
      title: "SOS Grammatica (IT)",
      sub: "Fai qualsiasi domanda in italiano su regole, tempi verbali o traduzioni",
      role: "an expert bilingual English teacher for Italian speakers",
      starter: "Ciao! Sono il tuo insegnante di grammatica. Chiedimi qualsiasi regola, differenza tra tempi verbali o come si traduce una frase in inglese!",
      starterIt: "",
      suggestions: [
        "Qual è la differenza tra Present perfect e Past simple?",
        "Quando si usa 'will' e quando 'be going to' per il futuro?",
        "Come funzionano i 4 periodi ipotetici (Conditionals)?",
        "Come si dice 'sono abituato a' vs 'facevo un tempo' (used to)?"
      ]
    },
  ];

  /* =========================================================
     Pollinations AI — conversazione illimitata SENZA CHIAVE
     Endpoint OpenAI-compatibile: https://text.pollinations.ai/openai
     ========================================================= */
  const POLLINATIONS_URL = "https://text.pollinations.ai/openai";
  const POLLINATIONS_MODEL = "openai";
  const MAX_RETRIES = 3;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* Estrae i secondi d'attesa da header Retry-After o dal messaggio "Retry after 16s" */
  function retryDelaySeconds(res, bodyText) {
    const h = res && res.headers && res.headers.get("Retry-After");
    if (h && !isNaN(parseFloat(h))) return Math.ceil(parseFloat(h));
    const m = String(bodyText || "").match(/retry after\s*(\d+)\s*s/i);
    if (m) return parseInt(m[1], 10);
    return 15;
  }

  /* Chiamata grezza: ritorna il testo dell'assistente. Gestisce in automatico i limiti di frequenza
     (HTTP 402/429) provando prima il relay del server (IP separato) e, se necessario, aspettando e ritentando. */
  async function callPollinations(chatMessages, { onWait, temperature = 0.7, timeoutMs = 60000 } = {}) {
    const payload = JSON.stringify({
      model: POLLINATIONS_MODEL,
      messages: chatMessages,
      temperature,
      private: true,
      referrer: "english-path-pwa",
    });

    const extractText = (data) => {
      const msg = data && data.choices && data.choices[0] && data.choices[0].message;
      return msg && typeof msg.content === "string" ? msg.content.trim() : "";
    };

    let lastErr = null;
    let triedRelay = false;
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
      try {
        const res = await fetch(POLLINATIONS_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          signal: ctrl ? ctrl.signal : undefined,
        });
        if (timer) clearTimeout(timer);

        if (res.status === 402 || res.status === 429 || res.status === 503) {
          /* Prova subito il relay sul server (secondo IP indipendente) per evitare attese */
          if (!triedRelay) {
            triedRelay = true;
            try {
              const rRes = await fetch("./api/pollinations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: payload,
              });
              if (rRes.ok) {
                const rText = extractText(await rRes.json());
                if (rText) return rText;
              }
            } catch (re) { /* relay non disponibile (es. offline PWA): procedi con attesa automatica */ }
          }
          const body = await res.text().catch(() => "");
          const wait = Math.min(60, retryDelaySeconds(res, body) + 1);
          lastErr = new Error(`Server AI occupato (${res.status})`);
          if (attempt < MAX_RETRIES) {
            if (onWait) onWait(wait);
            await sleep(wait * 1000);
            continue;
          }
          throw lastErr;
        }
        if (!res.ok) {
          lastErr = new Error(`HTTP ${res.status}`);
          if (res.status >= 500 && attempt < MAX_RETRIES) { await sleep(2500); continue; }
          throw lastErr;
        }
        const text = extractText(await res.json());
        if (!text) {
          lastErr = new Error("Risposta vuota");
          if (attempt < MAX_RETRIES) { await sleep(1500); continue; }
          throw lastErr;
        }
        return text;
      } catch (e) {
        if (timer) clearTimeout(timer);
        lastErr = e && e.name === "AbortError" ? new Error("Tempo scaduto") : e;
        if (attempt < MAX_RETRIES && !(lastErr && /HTTP 4\d\d/.test(lastErr.message))) {
          await sleep(2000);
          continue;
        }
      }
    }
    throw lastErr || new Error("Impossibile contattare Pollinations AI");
  }

  /* JSON robusto: rimuove ```json, prende da { a }, ripara parentesi mancanti, estrae campi con regex */
  function parseLooseJSON(raw) {
    let s = String(raw || "").replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
    const a = s.indexOf("{"), b = s.lastIndexOf("}");
    if (a >= 0 && b > a) s = s.slice(a, b + 1);
    try { return JSON.parse(s); } catch (e) { /* tenta riparazione */ }
    /* ripara array/oggetti non chiusi (es. "...\"]}" mancante) */
    let fixed = s.replace(/,\s*([}\]])/g, "$1");
    const stack = [];
    let inStr = false, esc = false;
    for (const ch of fixed) {
      if (esc) { esc = false; continue; }
      if (ch === "\\") { esc = true; continue; }
      if (ch === '"') { inStr = !inStr; continue; }
      if (inStr) continue;
      if (ch === "{" || ch === "[") stack.push(ch);
      else if (ch === "}" || ch === "]") stack.pop();
    }
    /* caso tipico: suggestions":["a","b","c"}  -> manca ] prima di } */
    fixed = fixed.replace(/("suggestions"\s*:\s*\[[^\]]*?")\s*}\s*$/s, "$1]}");
    try { return JSON.parse(fixed); } catch (e) { /* continua */ }
    let tail = "";
    for (let i = stack.length - 1; i >= 0; i--) tail += stack[i] === "{" ? "}" : "]";
    try { return JSON.parse(fixed + tail); } catch (e) { /* continua */ }

    /* ultima spiaggia: regex sui campi */
    const grab = (k) => {
      const m = s.match(new RegExp(`"${k}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
      return m ? JSON.parse(`"${m[1]}"`) : "";
    };
    const sugg = [];
    const sm = s.match(/"suggestions"\s*:\s*\[([\s\S]*?)(\]|}$|$)/);
    if (sm) (sm[1].match(/"((?:[^"\\]|\\.)*)"/g) || []).forEach((q) => { try { sugg.push(JSON.parse(q)); } catch (e) { /* skip */ } });
    const hasErrM = s.match(/"hasError"\s*:\s*(true|false)/);
    const reply = grab("reply");
    if (!reply) return null;
    return {
      reply,
      translationIt: grab("translationIt"),
      correction: {
        hasError: hasErrM ? hasErrM[1] === "true" : !!grab("corrected"),
        corrected: grab("corrected"),
        explanationIt: grab("explanationIt"),
      },
      suggestions: sugg,
    };
  }

  function buildSystemPrompt({ level, role, scenario, goal, isGrammarIt }) {
    if (isGrammarIt) {
      return `Sei un insegnante madrelingua inglese esperto che spiega la grammatica inglese agli italiani (livello studente: ${level}).
Rispondi SOLO con un oggetto JSON valido (niente markdown, niente testo fuori dal JSON) con queste chiavi esatte:
{"reply": "Spiegazione chiara IN ITALIANO con esempi in inglese (usa **grassetto** per le regole e *corsivo* per gli esempi, massimo 140 parole)", "translationIt": "", "correction": {"hasError": false, "corrected": "", "explanationIt": ""}, "suggestions": ["Domanda di approfondimento 1 in italiano", "Domanda di approfondimento 2 in italiano", "Domanda di approfondimento 3 in italiano"]}`;
    }
    return `You are ${role || "Emma, a warm, encouraging English tutor"}.
You are chatting with an Italian learner of English at CEFR level ${level}.
${scenario ? "Scenario: " + scenario : ""}
${goal ? "Communicative goal for the learner: " + goal : ""}
Stay in character, be natural and friendly, and adapt vocabulary and grammar to level ${level}.

Reply ONLY with one valid raw JSON object (no markdown fences, no text outside the JSON) with exactly these keys:
{"reply": "Your natural English reply in character (2-3 short sentences, level ${level}, ALWAYS ending with a question to keep the conversation going)", "translationIt": "Traduzione fedele IN ITALIANO del tuo reply", "correction": {"hasError": true, "corrected": "The learner's last message rewritten in correct, natural English", "explanationIt": "Spiegazione breve e gentile IN ITALIANO dell'errore (grammatica, vocabolario o ordine delle parole)"}, "suggestions": ["Possible learner answer 1 to YOUR question, in English, first person, level ${level}", "Possible learner answer 2, different idea", "Possible learner answer 3, different idea"]}

Rules for "correction": check ONLY the learner's LAST message. Ignore capitalisation and missing final punctuation (it may come from voice dictation). If the learner wrote in Italian, put the English translation in "corrected" and explain in "explanationIt". If there are NO real mistakes, set "hasError": false, "corrected": "" and "explanationIt": "".
"suggestions" must contain exactly 3 different English sentences that answer the question you asked in "reply".`;
  }

  function toChatMessages(messages, sys) {
    const out = [{ role: "system", content: sys }];
    messages.forEach((m) => {
      if (!m || !m.text) return;
      const role = m.role === "assistant" ? "assistant" : "user";
      out.push({ role, content: String(m.rawText || m.text).split(/💡|✨/)[0].trim() || m.text });
    });
    return out;
  }

  /* Ritorna { reply, translationIt, correction:{hasError, original, corrected, explanationIt}, correctionIt, suggestions[3] } */
  async function callAIStructured(messages, opts = {}) {
    const level = opts.level || "A1";
    const sys = buildSystemPrompt({ ...opts, level });
    const raw = await callPollinations(toChatMessages(messages, sys), { onWait: opts.onWait });
    let parsed = parseLooseJSON(raw);
    if (!parsed || !parsed.reply) {
      parsed = { reply: raw.replace(/^```(?:json)?|```$/g, "").trim(), translationIt: "", correction: null, suggestions: [] };
    }
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    const c = parsed.correction && typeof parsed.correction === "object" ? parsed.correction : null;
    const corrected = c && typeof c.corrected === "string" ? c.corrected.trim() : "";
    const original = lastUser ? String(lastUser.text || "").trim() : "";
    const sameAsOriginal = corrected && U.norm(corrected) === U.norm(original);
    const hasError = !!(c && c.hasError && corrected && !sameAsOriginal);
    let suggestions = Array.isArray(parsed.suggestions) ? parsed.suggestions.filter((x) => typeof x === "string" && x.trim()).map((x) => x.trim()) : [];
    suggestions = suggestions.slice(0, 3);
    return {
      reply: String(parsed.reply || "").trim(),
      translationIt: typeof parsed.translationIt === "string" ? parsed.translationIt.trim() : "",
      correction: opts.isGrammarIt || !lastUser ? null : {
        hasError,
        original,
        corrected: hasError ? corrected : "",
        explanationIt: hasError && c && typeof c.explanationIt === "string" ? c.explanationIt.trim() : "",
      },
      correctionIt: "",
      suggestions,
    };
  }

  /* Testo libero (feedback speaking, test connessione) */
  async function callAI(messages, systemInstruction, opts = {}) {
    return callPollinations(toChatMessages(messages, systemInstruction), { onWait: opts.onWait, temperature: 0.6 });
  }

  /* Traduzione istantanea in italiano (prima MyMemory senza cooldown, poi Pollinations di riserva) */
  async function translateToItalian(text, opts = {}) {
    const clean = String(text || "").trim();
    if (!clean) return "";
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|it`;
      const mRes = await fetch(url);
      if (mRes.ok) {
        const mData = await mRes.json();
        const tr = mData && mData.responseData && mData.responseData.translatedText;
        if (tr && typeof tr === "string" && !/MYMEMORY WARNING/i.test(tr)) {
          return tr.trim();
        }
      }
    } catch (e) { /* fallback su Pollinations */ }
    const out = await callPollinations(
      [
        { role: "system", content: "Sei un traduttore professionista. Traduci il testo inglese dell'utente in italiano naturale. Rispondi SOLO con la traduzione italiana, senza virgolette né commenti." },
        { role: "user", content: clean },
      ],
      { onWait: opts.onWait, temperature: 0.2 }
    );
    return out.replace(/^["“]|["”]$/g, "").trim();
  }

  /* Alias di compatibilità con il vecchio codice Gemini */
  const callGeminiStructured = callAIStructured;
  const callGemini = callAI;

  /* ---------- Mistake Detector for Italian Speakers ---------- */
  function analyzeMistakes(text) {
    const t = text.trim();
    const checks = [
      [/\bi have (\d+) years\b/i, "In inglese l'età si esprime con *to be*: **I am $1 years old**."],
      [/\bi am agree\b/i, "*Agree* è già un verbo: si dice **I agree** (non *I am agree*)."],
      [/\bpeoples\b/i, "*People* è già plurale: usa **people** senza -s."],
      [/\bchildrens\b/i, "*Children* è già il plurale di *child*."],
      [/\binformations\b/i, "*Information* è non numerabile (uncountable): usa **information / some information**."],
      [/\badvices\b/i, "*Advice* è uncountable: usa **some advice / a piece of advice**."],
      [/\bdidn't (went|saw|bought|ate|took|had|made|came)\b/i, "Dopo **didn't** il verbo va sempre alla forma base (es. *didn't go, didn't see*)."],
      [/\bcan to (\w+)/i, "Dopo il modale **can** non si usa mai *to*: **can $1**."],
      [/\bmust to (\w+)/i, "Dopo **must** non si usa *to*: **must $1**."],
      [/\bdepends from\b/i, "Con *depend* si usa la preposizione **on**: **It depends on...**"],
      [/\bmarried with\b/i, "In inglese si dice **married to** (non *married with*)."],
      [/\bdespite of\b/i, "**Despite** si usa sempre senza *of* (*despite the rain* oppure *in spite of the rain*)."],
      [/\bfor (buy|go|see|learn|work|study|make|do)\b/i, "Per esprimere lo scopo ('per fare') si usa **to + verbo base** (*to $1*), non *for*."],
      [/\blook forward to (see|meet|hear|go|start)\b/i, "Dopo **look forward to** il verbo va in **-ing**: **look forward to $1ing**."],
      [/\bi like very much (\w+)/i, "In inglese *very much* non va tra verbo e oggetto: mettilo a fine frase (**I like $1 very much**) o usa **I really like $1**."],
    ];
    for (const [re, msg] of checks) {
      const m = t.match(re);
      if (m) return msg.replace("$1", m[1] || "");
    }
    return null;
  }

  /* ---------- Context-Aware Offline Tutor (when no API key is set) ---------- */
  const OFFLINE_STEPS = {
    free: [
      {
        reply: "That's great to hear! What do you usually enjoy doing in your free time or after work?",
        translationIt: "Che bello sentirlo! Cosa ti piace fare di solito nel tempo libero o dopo il lavoro?",
        suggestions: [
          "In my free time I enjoy listening to music and going for walks.",
          "After work I usually cook dinner and watch a series on TV.",
          "I love doing sport and meeting my friends for an aperitivo."
        ]
      },
      {
        reply: "Sounds lovely! Have you travelled anywhere nice recently, or would you like to visit a new country soon?",
        translationIt: "Sembra bellissimo! Hai fatto qualche bel viaggio di recente, o ti piacerebbe visitare un paese nuovo presto?",
        suggestions: [
          "Last summer I went to Spain and I had a wonderful time.",
          "I haven't travelled recently, but I'd love to visit London or New York.",
          "Next month I'm going to spend a weekend in Florence with my family."
        ]
      },
      {
        reply: "Wonderful! Tell me, why are you learning English right now, and how do you feel when you speak it?",
        translationIt: "Fantastico! Dimmi, perché stai imparando l'inglese in questo periodo e come ti senti quando lo parli?",
        suggestions: [
          "I'm learning English to travel abroad confidently and for my job.",
          "Reading is quite easy for me, but I want to become more fluent when I speak.",
          "I really enjoy learning languages because I like talking to people from all over the world."
        ]
      },
      {
        reply: "That's a brilliant motivation! What is your favourite Italian dish to cook or eat on Sundays?",
        translationIt: "È un'ottima motivazione! Qual è il tuo piatto italiano preferito da cucinare o mangiare la domenica?",
        suggestions: [
          "My favourite Sunday dish is homemade lasagne with my family.",
          "I love eating pizza on Sunday evening with my friends.",
          "I really enjoy cooking pasta with fresh tomatoes and basil."
        ]
      },
      {
        reply: "Delicious! And if you had a whole free weekend with no obligations, how would you spend it?",
        translationIt: "Delizioso! E se avessi un intero weekend libero senza impegni, come lo passeresti?",
        suggestions: [
          "If I had a free weekend, I'd go to the sea and relax on the beach.",
          "I would sleep late, read a good book and go hiking in the mountains.",
          "I'd take a train and visit a city I've never seen before."
        ]
      }
    ],
    cafe: [
      {
        reply: "Coming right up! Are you ready to order something to eat, or would you like to hear today's specials?",
        translationIt: "Arriva subito! È pronto per ordinare qualcosa da mangiare o vuole sentire i piatti del giorno?",
        suggestions: [
          "I'd like to hear today's specials, please.",
          "I'm ready to order: I'd like the grilled chicken with roast potatoes.",
          "Could I have a club sandwich and a side salad, please?"
        ]
      },
      {
        reply: "Today's specials are grilled Scottish salmon with vegetables, or homemade mushroom risotto. Which one tempts you?",
        translationIt: "I piatti del giorno sono salmone scozzese alla griglia con verdure, oppure risotto ai funghi fatto in casa. Quale la tenta?",
        suggestions: [
          "I'll have the grilled Scottish salmon with vegetables, please.",
          "The mushroom risotto sounds delicious! I'll take that, please.",
          "Actually, I'd prefer the classic fish and chips, please."
        ]
      },
      {
        reply: "Excellent choice! Here is your meal... Was everything to your liking? Would you care for a dessert or a coffee?",
        translationIt: "Ottima scelta! Ecco il suo piatto... Era tutto di suo gradimento? Desidera un dolce o un caffè?",
        suggestions: [
          "Everything was delicious, thank you! I'd love an espresso, please.",
          "It was really good! Could I see the dessert menu, please?",
          "Everything was great, thanks. Could I just have the bill, please?"
        ]
      },
      {
        reply: "Certainly! That comes to twenty-four pounds fifty. Would you like to pay by cash or by card?",
        translationIt: "Certamente! Sono 24 sterline e 50. Preferisce pagare in contanti o con la carta?",
        suggestions: [
          "I'll pay by contactless card, please. Thank you very much!",
          "Can I pay in cash? Keep the change!",
          "By credit card, please. Have a lovely day!"
        ]
      }
    ],
    hotel: [
      {
        reply: "Thank you! Could you spell your surname for me and show me your passport, please?",
        translationIt: "Grazie! Potrebbe farmi lo spelling del cognome e mostrarmi il passaporto, per favore?",
        suggestions: [
          "Sure! It's R-O-S-S-I, and here is my passport.",
          "Of course, here is my ID card and my booking confirmation.",
          "Yes, my surname is Bianchi: B-I-A-N-C-H-I."
        ]
      },
      {
        reply: "All set! You're in room 305 on the third floor. Breakfast is from 7 to 10 a.m. Would you like a room overlooking the street or the quiet garden?",
        translationIt: "Tutto pronto! È nella camera 305 al terzo piano. La colazione è dalle 7 alle 10. Preferisce vista strada o sul giardino silenzioso?",
        suggestions: [
          "I'd prefer a quiet room overlooking the garden, please.",
          "Overlooking the garden would be lovely. Is there free Wi-Fi in the room?",
          "Thank you! Where is the lift?"
        ]
      },
      {
        reply: "The lift is just on your right, and the Wi-Fi password is on your key card. Can I help you with directions or restaurant recommendations for tonight?",
        translationIt: "L'ascensore è qui a destra e la password del Wi-Fi è sulla tessera della camera. Posso aiutarla con indicazioni o consigli su un ristorante per stasera?",
        suggestions: [
          "Yes, please! Is there a traditional pub or restaurant near the hotel?",
          "How can I get to the historic centre from here?",
          "That's all for now, thank you so much for your help!"
        ]
      }
    ],
    job: [
      {
        reply: "Thank you, that's a very interesting background. What would you say is your greatest strength at work?",
        translationIt: "Grazie, è un percorso molto interessante. Quale direbbe che è il suo principale punto di forza sul lavoro?",
        suggestions: [
          "My greatest strength is that I'm well-organized and I stay calm under pressure.",
          "I get on well with colleagues and I learn new tools very quickly.",
          "I'm reliable and I always focus on finding practical solutions."
        ]
      },
      {
        reply: "Can you tell me about a difficult situation or challenge you faced in the past, and how you solved it?",
        translationIt: "Può raccontarmi una situazione difficile o una sfida che ha affrontato in passato e come l'ha risolta?",
        suggestions: [
          "Last year a project was behind schedule, so I reorganized the tasks with my team and we finished on time.",
          "Once an important client was unhappy, so I listened carefully and solved the issue the same day.",
          "When our software changed, I helped my colleagues learn the new system."
        ]
      },
      {
        reply: "Impressive! Where do you see yourself professionally in three to five years, and do you have any questions for me?",
        translationIt: "Notevole! Dove si vede professionalmente tra 3-5 anni, e ha qualche domanda per me?",
        suggestions: [
          "In five years I hope I'll have grown into a senior role. What does a typical day look like in this team?",
          "I'd love to manage international projects. What are the next steps in the interview process?",
          "I want to keep improving my skills here. How big is the team I would work with?"
        ]
      }
    ],
    doctor: [
      {
        reply: "I see. How many days have you been feeling like this, and have you checked your temperature?",
        translationIt: "Capisco. Da quanti giorni si sente così, e ha misurato la febbre?",
        suggestions: [
          "I've been feeling like this for three days, and last night my temperature was 38 degrees.",
          "It started yesterday morning, and I don't have a fever.",
          "For a couple of days. It gets worse in the evening."
        ]
      },
      {
        reply: "Are you allergic to any medication, or are you taking anything at the moment?",
        translationIt: "È allergico a qualche farmaco, o sta assumendo qualcosa al momento?",
        suggestions: [
          "No, I'm not allergic to anything. I only took some paracetamol yesterday.",
          "I'm allergic to penicillin, so I need to be careful.",
          "No allergies at all. What do you recommend taking?"
        ]
      },
      {
        reply: "Your chest sounds clear, so it's just a mild viral infection. Rest for two days, drink plenty of water, and take this syrup twice a day after meals. Do you need a note for work?",
        translationIt: "I bronchi sono liberi, quindi è solo una lieve infezione virale. Riposi due giorni, beva molta acqua e prenda questo sciroppo due volte al giorno dopo i pasti. Le serve un certificato per il lavoro?",
        suggestions: [
          "Yes, please, a medical certificate for two days would be very helpful. Thank you, Doctor!",
          "No, thank you, I work from home. How many days should I take the syrup for?",
          "Thank you very much, Doctor! Have a good day."
        ]
      }
    ],
    debate: [
      {
        reply: "That's a strong point! On the other hand, some people feel that working from home blurs the line between work and private life. How can we protect our free time?",
        translationIt: "È un'ottima osservazione! D'altra parte, alcuni sentono che lavorare da casa confonde il confine tra lavoro e vita privata. Come possiamo proteggere il nostro tempo libero?",
        suggestions: [
          "In my view, we should turn off work notifications after six o'clock.",
          "Having a separate room or desk for work helps you disconnect in the evening.",
          "Companies shouldn't expect employees to reply to emails at night or at the weekend."
        ]
      },
      {
        reply: "I agree up to a point! Now let's talk about artificial intelligence: do you think AI is a threat to jobs, or an opportunity to work better?",
        translationIt: "Concordo fino a un certo punto! Ora parliamo di intelligenza artificiale: pensi che l'AI sia una minaccia per il lavoro o un'opportunità per lavorare meglio?",
        suggestions: [
          "AI is a double-edged sword: it automates repetitive tasks, but people will need to learn new skills.",
          "I think AI will help us work faster and focus on more creative ideas.",
          "Although some jobs will change, human empathy and creativity cannot be replaced."
        ]
      }
    ]
  };

  function offlineGrammarAnswer(q) {
    const s = q.toLowerCase();
    if (s.includes("present perfect") || s.includes("past simple")) {
      return {
        reply: "Ecco la regola d'oro tra **Past simple** e **Present perfect**:\n- **Past simple** (*I went, I saw*): si usa quando il tempo è **passato e concluso** (*yesterday, last week, in 2020, two days ago*): *I visited London in 2022*.\n- **Present perfect** (*I have been, I have seen*): si usa per **esperienze nella vita senza dire quando** (*I've visited London twice*), azioni appena concluse con effetto sul presente (*I've lost my keys*), o azioni iniziate nel passato che **continuano oggi** con *for/since* (*I've lived here for five years*).",
        translationIt: "",
        correctionIt: "",
        suggestions: [
          "Quando si usa 'for' e quando 'since'?",
          "Qual è la differenza tra 'has been to' e 'has gone to'?",
          "Come funziona il Past perfect (had + participio)?"
        ]
      };
    }
    if (s.includes("will") || s.includes("going to") || s.includes("futuro")) {
      return {
        reply: "In inglese ci sono **3 futuri principali**:\n- **Present continuous** (*I'm meeting Luca at 8*): appuntamento già fissato in agenda con ora/luogo.\n- **be going to** (*I'm going to change car / Look at those clouds, it's going to rain!*): intenzione già decisa prima di parlare, oppure previsione basata su qualcosa che vedi adesso.\n- **will** (*Wait, I'll help you! / I think she'll pass*): decisione presa sul momento, offerta, promessa o opinione (*I think, probably, I'm sure*).",
        translationIt: "",
        correctionIt: "",
        suggestions: [
          "Come funzionano il Future continuous e il Future perfect (B2)?",
          "Perché dopo 'when' e 'if' non si mette 'will'?",
          "Fammi una domanda di prova sui futuri!"
        ]
      };
    }
    if (s.includes("condizional") || s.includes("if ")) {
      return {
        reply: "Ecco i **4 periodi ipotetici (Conditionals)**:\n- **Zero** (sempre vero): *If + Present simple, Present simple* (*If you heat ice, it melts*).\n- **First** (futuro reale): *If + Present simple, will + base* (*If it rains tomorrow, I'll stay at home*).\n- **Second** (immaginario nel presente): *If + Past simple, would + base* (*If I were rich, I would travel the world*).\n- **Third** (irrealtà nel passato): *If + had + participio, would have + participio* (*If I had known, I would have called you*).",
        translationIt: "",
        correctionIt: "",
        suggestions: [
          "Cosa sono i Mixed Conditionals (B2)?",
          "Cosa significa 'unless' nei condizionali?",
          "Come funzionano le inversioni 'Should you / Were I / Had I' (C1)?"
        ]
      };
    }
    if (s.includes("used to")) {
      return {
        reply: "Attenzione alle **3 strutture con used to**:\n1. **used to + verbo base** (*I used to play tennis*): 'giocavo un tempo (nel passato, ora non più)'. Negativa: *I didn't use to...*\n2. **be used to + nome/-ing** (*I am used to waking up early*): 'sono abituato a svegliarmi presto'.\n3. **get used to + nome/-ing** (*I got used to driving on the left*): 'abituarsi a'.",
        translationIt: "",
        correctionIt: "",
        suggestions: [
          "Quali verbi vogliono -ing e quali vogliono to + infinito?",
          "Come si usa la forma passiva in inglese?",
          "Spiegami 'I wish' e 'If only'!"
        ]
      };
    }
    return {
      reply: "Ottima domanda! Il tutor AI online al momento non risponde (controlla la connessione e riprova tra qualche secondo). Intanto puoi scegliere uno degli argomenti frequenti qui sotto!",
      translationIt: "",
      correctionIt: "",
      suggestions: [
        "Qual è la differenza tra Present perfect e Past simple?",
        "Quando si usa 'will' e quando 'be going to' per il futuro?",
        "Come funzionano i 4 periodi ipotetici (Conditionals)?",
        "Come si dice 'sono abituato a' vs 'facevo un tempo' (used to)?"
      ]
    };
  }

  function offlineStructuredReply(modeId, userText, turnIdx) {
    if (modeId === "grammar") return offlineGrammarAnswer(userText);
    const mistake = analyzeMistakes(userText);
    const steps = OFFLINE_STEPS[modeId] || OFFLINE_STEPS.free;
    const step = steps[turnIdx % steps.length];
    const words = userText.trim().split(/\s+/).filter(Boolean).length;
    let corr = mistake || "";
    if (!corr && words >= 6) {
      corr = "✨ **Ottimo!** Frase chiara e ben strutturata.";
    } else if (!corr && words <= 2) {
      corr = "💡 **Consiglio:** Prova a rispondere con una frase intera (soggetto + verbo) o tocca una delle 3 risposte suggerite qui sotto!";
    }
    return {
      reply: step.reply,
      translationIt: step.translationIt,
      correctionIt: corr,
      suggestions: step.suggestions || [],
    };
  }

  EP.ai = {
    MODES,
    PROVIDER: "Pollinations AI",
    callAI,
    callAIStructured,
    translateToItalian,
    callGemini,
    callGeminiStructured,
    offlineStructuredReply,
    analyzeMistakes,
  };
})();
