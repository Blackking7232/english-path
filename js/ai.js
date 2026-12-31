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
  const POLLINATIONS_MODEL = "openai-fast";
  const MAX_RETRIES = 4;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* Coda serializzata per evitare collisioni sul limite gratuito di 1 richiesta / 45s per IP di Pollinations */
  let pollinationsChain = Promise.resolve();

  function retryDelaySeconds(res, bodyText) {
    const h = res && res.headers && res.headers.get("Retry-After");
    if (h && !isNaN(parseFloat(h))) return Math.ceil(parseFloat(h));
    const m = String(bodyText || "").match(/retry after\s*(\d+)\s*s/i);
    if (m) return parseInt(m[1], 10);
    return 16;
  }

  /* Supporto opzionale Turbo 0.3s (Groq Llama-3.3-70B gsk_... o Gemini AIza...) se impostato nel Profilo;
     altrimenti usa Pollinations AI 100% senza chiave e senza registrazione. */
  async function callTurboKeyIfPresent(chatMessages, { temperature = 0.25 } = {}) {
    const rawKey = (EP.store && EP.store.state && EP.store.state.settings && EP.store.state.settings.turboKey || "").trim();
    if (!rawKey) return null;

    if (/^gsk_/i.test(rawKey)) {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${rawKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: chatMessages,
          temperature,
          max_tokens: 900,
        }),
      });
      if (!res.ok) throw new Error(`Groq HTTP ${res.status}`);
      const data = await res.json();
      return (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
    }

    if (/^AIza/i.test(rawKey)) {
      const sysMsg = chatMessages.find((m) => m.role === "system");
      const contents = chatMessages.filter((m) => m.role !== "system").map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(rawKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: sysMsg ? { parts: [{ text: sysMsg.content }] } : undefined,
          contents,
          generationConfig: { temperature, maxOutputTokens: 900 },
        }),
      });
      if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
      const data = await res.json();
      const parts = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
      return parts ? parts.map((p) => p.text || "").join("").trim() : "";
    }
    return null;
  }

  async function callPollinationsRaw(chatMessages, { onWait, temperature = 0.25, timeoutMs = 50000, maxRetries = MAX_RETRIES } = {}) {
    /* 1. Se l'utente ha inserito facoltativamente una chiave Turbo (Groq/Gemini), risposta istantanea in 0.3s */
    try {
      const turbo = await callTurboKeyIfPresent(chatMessages, { temperature });
      if (turbo) return turbo;
    } catch (te) { /* se la chiave opzionale fallisce, prosegui automaticamente su Pollinations senza chiave */ }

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

    const isStaticHost = typeof location !== "undefined" && /\.github\.io$|\.netlify\.app$/i.test(location.hostname || "");
    let lastErr = null;
    let triedRelay = isStaticHost;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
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
            } catch (re) { /* relay non presente */ }
          }
          const body = await res.text().catch(() => "");
          /* IMPORTANTE: Pollinations ha un limite di 45s per IP: non tagliare sotto Retry-After! */
          const wait = Math.min(50, retryDelaySeconds(res, body) + 2);
          lastErr = new Error(`Server AI occupato (${res.status})`);
          if (attempt < maxRetries) {
            if (onWait) onWait(wait);
            await sleep(wait * 1000);
            continue;
          }
          throw lastErr;
        }
        if (!res.ok) {
          lastErr = new Error(`HTTP ${res.status}`);
          if (res.status >= 500 && attempt < maxRetries) { await sleep(2500); continue; }
          throw lastErr;
        }
        const text = extractText(await res.json());
        if (!text) {
          lastErr = new Error("Risposta vuota");
          if (attempt < maxRetries) { await sleep(1500); continue; }
          throw lastErr;
        }
        return text;
      } catch (e) {
        if (timer) clearTimeout(timer);
        lastErr = e && e.name === "AbortError" ? new Error("Tempo scaduto") : e;
        if (attempt < maxRetries && !(lastErr && /HTTP 4\d\d/.test(lastErr.message))) {
          await sleep(2000);
          continue;
        }
      }
    }
    throw lastErr || new Error("Impossibile contattare Pollinations AI");
  }

  function callPollinations(chatMessages, opts = {}) {
    const run = () => callPollinationsRaw(chatMessages, opts);
    const p = pollinationsChain.then(run, run);
    pollinationsChain = p.catch(() => {});
    return p;
  }

  /* Parser indistruttibile a tag <<TAG>> (immuni a virgolette, apostrofi e a capo) + fallback JSON */
  function parseCoachResponse(raw) {
    const text = String(raw || "").trim();
    if (!text) return null;

    if (/<<[A-Z0-9_]+>>?/.test(text)) {
      const sections = {};
      const re = /<<([A-Z0-9_]+)>>?/g;
      let match;
      let lastKey = null;
      let lastIdx = 0;
      while ((match = re.exec(text)) !== null) {
        if (lastKey) {
          sections[lastKey] = text.slice(lastIdx, match.index).trim();
        }
        lastKey = match[1].toUpperCase();
        lastIdx = re.lastIndex;
      }
      if (lastKey) {
        sections[lastKey] = text.slice(lastIdx).trim();
      }

      const stripNum = (str) => String(str || "")
        .split(/\n+/)
        .map((line) => line.replace(/^\s*\d+[.)]\s*/, "").trim())
        .filter(Boolean)
        .join(" ");

      const replyEn = stripNum(sections.REPLY_EN || sections.REPLY);
      if (replyEn) {
        const explainRaw = (sections.EXPLAIN_IT || "").trim();
        const noErrToken = /^NESSUN_ERRORE\.?$/i.test(explainRaw) || /^NO$/i.test((sections.HAS_ERROR || "").trim());
        const hasErrFlag = /^YES$/i.test((sections.HAS_ERROR || "").trim()) || (!noErrToken && !!explainRaw);
        const sugg = [sections.SUGGEST_1, sections.SUGGEST_2, sections.SUGGEST_3]
          .map((x) => stripNum(x || "").replace(/^["“]|["”]$/g, "").trim())
          .filter(Boolean);
        return {
          replyEn,
          replyTranslationIt: stripNum(sections.REPLY_IT || ""),
          hasError: hasErrFlag,
          correctedSentenceEn: String(sections.CORRECTED_EN || "").replace(/^["“]|["”]$/g, "").trim(),
          grammarFixIt: noErrToken ? "" : explainRaw,
          nativeIdiomEn: String(sections.NATIVE_C1_EN || "").replace(/^["“]|["”]$/g, "").trim(),
          nativeIdiomExplainIt: String(sections.NATIVE_C1_IT || "").trim(),
          nextRepliesEn: sugg,
        };
      }
    }

    /* Fallback per eventuale risposta JSON */
    let s = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
    const a = s.indexOf("{"), b = s.lastIndexOf("}");
    if (a >= 0 && b > a) s = s.slice(a, b + 1);
    try {
      const obj = JSON.parse(s);
      if (obj && (obj.replyEn || obj.reply)) {
        return {
          replyEn: obj.replyEn || obj.reply || "",
          replyTranslationIt: obj.replyTranslationIt || obj.translationIt || "",
          hasError: !!(obj.hasError || obj.correctedSentenceEn || obj.corrected),
          correctedSentenceEn: obj.correctedSentenceEn || obj.corrected || "",
          grammarFixIt: obj.grammarFixIt || obj.explanationIt || "",
          nativeIdiomEn: obj.nativeIdiomEn || obj.naturalUpgrade || "",
          nativeIdiomExplainIt: obj.nativeIdiomExplainIt || "",
          nextRepliesEn: obj.nextRepliesEn || obj.suggestions || [],
        };
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  /* Prompt Chain-of-Thought: OBBLIGA il modello ad analizzare tutti gli errori parola per parola
     PRIMA di generare CORRECTED_EN, integrando anche gli errori già rilevati dal motore sintattico locale */
  function buildSystemPrompt({ level, role, scenario, goal, isGrammarIt, preDetectedHints }) {
    if (isGrammarIt) {
      return `Sei un insegnante madrelingua inglese Cambridge C1 che spiega la grammatica e le locuzioni C1 agli italiani (livello attuale: ${level}).
Rispondi usando SOLO questi tag esatti (uno per riga, nessun blocco markdown):
<<REPLY_EN>>
Spiegazione chiara e completa IN ITALIANO con esempi pratici in inglese fino al C1 (usa **grassetto** e *corsivo*).
<<REPLY_IT>>

<<HAS_ERROR>>
NO
<<EXPLAIN_IT>>
NESSUN_ERRORE
<<CORRECTED_EN>>

<<NATIVE_C1_EN>>

<<NATIVE_C1_IT>>

<<SUGGEST_1>>
 Prima domanda di approfondimento in italiano
<<SUGGEST_2>>
Seconda domanda pratica in italiano
<<SUGGEST_3>>
Domanda su espressioni idiomatiche C1 collegate`;
    }

    const hintBlock = preDetectedHints
      ? `\nATTENZIONE — Il nostro analizzatore sintattico ha già rilevato questi errori certi nella frase dello studente (DEVI includerli e correggerli tutti, più qualsiasi altro errore trovi tu!):\n${preDetectedHints}\n`
      : "";

    return `Sei ${role || "Emma, esaminatrice Cambridge C1 e Speaking Coach madrelingua"} per uno studente italiano che vuole raggiungere la perfezione grammaticale e parlare come un vero madrelingua C1 (livello unità: ${level}).
${scenario ? "Contesto / Scenario: " + scenario : ""}
${goal ? "Obiettivo didattico: " + goal : ""}${hintBlock}
Analizza l'ULTIMO messaggio dello studente parola per parola con rigore assoluto PRIMA di scrivere la frase corretta:
1) Ortografia e grafie fonetiche (es. "Sarahh" -> "Sarah", "uont" -> "want").
2) Reggenza dei verbi e preposizioni: attenzione ai verbi transitivi inglesi che NON vogliono preposizione (es. "marry someone" SENZA "with" e SENZA "to"; "discuss something" senza "about"; "enter a place" senza "in"; "attend a course" senza "at"; "ask/answer/call/contact someone" senza "to/with") e a "say that" vs "tell someone that".
3) Genere dei possessivi his / her / its: gli italiani sbagliano spesso dicendo "his" quando il soggetto è femminile (es. "Sarah said she would marry his boyfriend" -> ERRORE GRAVE: il possessivo concorda con Sarah/she, quindi DEVE essere "HER boyfriend"!).
4) Tempi verbali, reported speech (backshift), periodi ipotetici (mai "if I will/would"), articoli, ordine delle parole, falsi amici e parole singole incomplete.

Rispondi usando ESCLUSIVAMENTE questi tag esatti (ogni tag su una riga separata, nessun blocco \`\`\`, nessun elenco numerato 1. 2. in REPLY_EN):
<<EXPLAIN_IT>>
Spiegazione chiara IN ITALIANO di OGNI singolo errore presente nell'ultimo messaggio dello studente (elenca tutti gli errori senza tralasciarne nessuno! Se e solo se la frase è perfetta al 100%, scrivi esattamente: NESSUN_ERRORE).
<<HAS_ERROR>>
YES oppure NO
<<CORRECTED_EN>>
La frase completa dello studente riscritta in inglese grammaticalmente e ortograficamente PERFETTO, applicando TUTTE le correzioni individuate in EXPLAIN_IT.
<<NATIVE_C1_EN>>
OBBLIGATORIO A OGNI TURNO: Riscrivi il concetto dello studente come parlerebbe un vero madrelingua colto di livello C1 (usando idioms, phrasal verbs o collocations autentiche, 1 frase naturale in inglese).
<<NATIVE_C1_IT>>
Spiegazione breve IN ITALIANO della locuzione/idiom C1 usata in NATIVE_C1_EN.
<<REPLY_EN>>
Risposta conversazionale naturale IN INGLESE (1-2 frasi fluide in un unico paragrafo, senza numeri) che continua il dialogo nel personaggio e termina SEMPRE con una domanda coinvolgente.
<<REPLY_IT>>
Traduzione fedele IN ITALIANO di REPLY_EN.
<<SUGGEST_1>>
Risposta naturale in inglese (in prima persona, che lo STUDENTE può dire per rispondere alla tua domanda in REPLY_EN).
<<SUGGEST_2>>
Seconda possibile risposta dello STUDENTE in inglese livello B2 con un phrasal verb o collocation.
<<SUGGEST_3>>
Terza possibile risposta dello STUDENTE in inglese livello C1 con un'espressione idiomatica da madrelingua.`;
  }

  function toChatMessages(messages, sys) {
    const out = [{ role: "system", content: sys }];
    messages.forEach((m, idx) => {
      if (!m || !m.text) return;
      const role = m.role === "assistant" ? "assistant" : "user";
      const clean = String(m.rawText || m.text).split(/💡|✨/)[0].trim() || m.text;
      const isLastUser = role === "user" && idx === messages.length - 1;
      out.push({
        role,
        content: isLastUser ? `Student's message to check strictly and reply to: "${clean}"` : clean,
      });
    });
    return out;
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

  /* =========================================================
     Motore Sintattico B1–C1 per Interferenze Italiane + Fonetica + LanguageTool
     Cattura anche offline o istantaneamente:
     - Reggenza verbale (marry with/to -> marry, enter in -> enter, attend at -> attend, say/tell, suggest to...)
     - Genere dei possessivi his vs her ("Sarah ... she would marry his boyfriend" -> "her boyfriend")
     - Grafie fonetiche italiane ("Uont" -> "want", ecc.)
     - Tempi verbali, condizionali (If I will/would), uncountable, preposizioni
     ========================================================= */
  const PHONETIC_IT_TYPOS = [
    [/\buont\b/gi, "want", "Grafia fonetica: «volere» si scrive **want** (/wɒnt/), mentre «non farò» si scrive **won't** (/wəʊnt/)."],
    [/\bai uont\b/gi, "I want", "Grafia fonetica: si scrive **I want** (/aɪ wɒnt/)."],
    [/\buod\b/gi, "would", "Grafia fonetica: il condizionale si scrive **would** (/wʊd/, la *l* è muta)."],
    [/\bcud\b/gi, "could", "Grafia fonetica: «potrei/potevo» si scrive **could** (/kʊd/, la *l* è muta)."],
    [/\b(?:scud|shud)\b/gi, "should", "Grafia fonetica: «dovrei» si scrive **should** (/ʃʊd/, la *l* è muta)."],
    [/\b(?:bicos|becouse|becuse|bicose)\b/gi, "because", "Ortografia: «perché» nelle risposte si scrive **because**."],
    [/\b(?:uich|wich)\b/gi, "which", "Ortografia: si scrive **which** (con *wh-*)."],
    [/\buer\b/gi, "where", "Grafia fonetica: «dove» si scrive **where**."],
    [/\buen\b/gi, "when", "Grafia fonetica: «quando» si scrive **when**."],
    [/\buai\b/gi, "why", "Grafia fonetica: «perché?» si scrive **why**."],
    [/\b(?:uat|wath)\b/gi, "what", "Ortografia: «cosa» si scrive **what**."],
    [/\bpipol\b/gi, "people", "Grafia fonetica: «persone» si scrive **people** (/ˈpiːpəl/)."],
    [/\bnau\b/gi, "now", "Grafia fonetica: «adesso» si scrive **now**."],
    [/\b(?:tenc iu|tank you|tenks|tanks)\b/gi, "thank you", "Ortografia: «grazie» si scrive **thank you** / **thanks**."],
    [/\b(?:pliis|plis)\b/gi, "please", "Ortografia: «per favore» si scrive **please**."],
    [/\bspeakign\b/gi, "speaking", "Refuso: si scrive **speaking** (*-ing* finale)."],
    [/\bsarah+h\b/gi, "Sarah", "Ortografia del nome: in inglese si scrive **Sarah** (con una sola *h* finale)."],
    [/\byestarday\b/gi, "yesterday", "Ortografia: si scrive **yesterday** (con la *e*)."],
    [/\b(?:tommorow|tomorow)\b/gi, "tomorrow", "Ortografia: **tomorrow** ha una sola *m* e due *r*."],
    [/\bfrend(s)?\b/gi, "friend$1", "Ortografia: si scrive **friend** (con *-ie-*)."],
    [/\blenguage(s)?\b/gi, "language$1", "Ortografia: si scrive **language** (con la *a*)."],
    [/\bconfortable\b/gi, "comfortable", "Ortografia: si scrive **comfortable** (con *m* prima di *f*)."],
    [/\bintresting\b/gi, "interesting", "Ortografia: si scrive **interesting** (*inter-est-ing*)."],
    [/\bdificult\b/gi, "difficult", "Ortografia: **difficult** ha doppia *f*."],
    [/\binportant\b/gi, "important", "Ortografia: si scrive **important** (con *m*)."],
    [/\buntill\b/gi, "until", "Ortografia: **until** ha una sola *l*."],
    [/\bbeautifull\b/gi, "beautiful", "Ortografia: gli aggettivi in *-ful* hanno una sola *l*: **beautiful**."],
    [/\brecieve\b/gi, "receive", "Ortografia: dopo la *c* si scrive *-ei-*: **receive**."],
    [/\bbelive\b/gi, "believe", "Ortografia: si scrive **believe** (*-ie-*)."],
    [/\bi no (understand|know|like|want|have|speak|think|remember|can)\b/gi, "I don't $1", "In inglese la negazione del verbo si fa con **don't**: **I don't $1**."]
  ];

  const PRESENT_TO_PAST = {
    go: "went", goes: "went", see: "saw", sees: "saw", buy: "bought", buys: "bought",
    eat: "ate", eats: "ate", drink: "drank", drinks: "drank", take: "took", takes: "took",
    make: "made", makes: "made", have: "had", has: "had", do: "did", does: "did",
    come: "came", comes: "came", get: "got", gets: "got", meet: "met", meets: "met",
    leave: "left", leaves: "left", spend: "spent", spends: "spent", lose: "lost", loses: "lost",
    wake: "woke", wakes: "woke", write: "wrote", writes: "wrote", speak: "spoke", speaks: "spoke",
    find: "found", finds: "found", feel: "felt", feels: "felt", think: "thought", thinks: "thought",
    sleep: "slept", sleeps: "slept", run: "ran", runs: "ran", drive: "drove", drives: "drove",
    fly: "flew", flies: "flew", give: "gave", gives: "gave", tell: "told", tells: "told",
    say: "said", says: "said", pay: "paid", pays: "paid", bring: "brought", brings: "brought",
    visit: "visited", visits: "visited", work: "worked", works: "worked", play: "played", plays: "played",
    watch: "watched", watches: "watched", stay: "stayed", stays: "stayed", cook: "cooked", cooks: "cooked",
    start: "started", starts: "started", finish: "finished", finishes: "finished",
    walk: "walked", walks: "walked", talk: "talked", talks: "talked", study: "studied", studies: "studied",
    relax: "relaxed", relaxes: "relaxed", tidy: "tidied", tidies: "tidied", chat: "chatted", chats: "chatted",
    book: "booked", books: "booked", miss: "missed", misses: "missed", enjoy: "enjoyed", enjoys: "enjoyed",
    invite: "invited", invites: "invited", arrive: "arrived", arrives: "arrived", travel: "travelled", travels: "travelled",
    am: "was", is: "was", are: "were", "don't": "didn't", "doesn't": "didn't"
  };

  const PAST_TO_BASE = {
    went: "go", saw: "see", bought: "buy", ate: "eat", drank: "drink", took: "take",
    made: "make", had: "have", came: "come", got: "get", met: "meet", left: "leave",
    spent: "spend", lost: "lose", woke: "wake", wrote: "write", spoke: "speak",
    found: "find", felt: "feel", thought: "think", slept: "sleep", liked: "like",
    watched: "watch", worked: "work", played: "play", visited: "visit", cooked: "cook",
    stayed: "stay", started: "start", finished: "finish", arrived: "arrive", married: "marry"
  };

  const FEMALE_SUBJ_RE = /\b(she|sarah|sara|anna|giulia|chiara|elena|laura|emma|sophie|mary|alice|maria|francesca|martina|valentina|silvia|elisa|giorgia|alessia|federica|paola|jessica|rachel|emily|kate|lucy|hannah|claire|(?:my|his|her|our|their|your)\s+(?:mother|mum|mom|sister|wife|girlfriend|daughter|aunt|grandma|grandmother|niece)|(?:the|this|that)\s+(?:woman|girl|lady|bride|queen|actress|waitress))\b/i;
  const MALE_SUBJ_RE = /\b(he|him|marco|luca|alessio|matteo|lorenzo|francesco|alessandro|davide|simone|federico|giuseppe|antonio|giovanni|stefano|roberto|paolo|carlo|john|james|tom|david|michael|daniel|oliver|jack|paul|mark|peter|alex|robert|william|harry|charlie|(?:my|his|her|our|their|your)\s+(?:father|dad|brother|husband|boyfriend|son|uncle|grandpa|grandfather|nephew)|(?:the|this|that)\s+(?:man|boy|guy|groom|king|actor|waiter))\b/i;
  const POSSESSED_NOUNS = "(boyfriend|girlfriend|husband|wife|fianc[eé]e?|partner|ex|friend|best\\s+friend|friends|family|parents|mother|mum|mom|father|dad|brother|sister|son|daughter|children|kids|baby|dog|cat|car|house|home|flat|apartment|room|job|work|boss|colleague|office|company|life|phone|bag|dress|suit|wedding|birthday|age|name|idea|plan|plans|dream|future|money|problem|mistake|exam|degree|school|teacher|doctor)";

  function runItalianLearnerRules(inputText) {
    let working = String(inputText || "").trim();
    const issues = [];
    if (!working) return { corrected: working, issues };

    const applyRule = (regex, replacer, explainFn) => {
      working = working.replace(regex, function (...args) {
        const full = args[0];
        const rep = typeof replacer === "function" ? replacer(...args) : full.replace(regex, replacer);
        if (rep && rep.toLowerCase() !== full.toLowerCase()) {
          issues.push({
            wrong: full,
            right: rep,
            explanationIt: typeof explainFn === "function" ? explainFn(...args, rep) : explainFn,
          });
          return rep;
        }
        return full;
      });
    };

    /* 0. Errori fonetici e ortografici frequenti */
    for (const [re, rep, expl] of PHONETIC_IT_TYPOS) {
      applyRule(re, rep, expl);
    }

    /* 1. Reggenza di MARRY:
       - Passivo/aggettivo "be/get married with" -> "be/get married to"
       - Attivo "marry / marries / married / marrying + with/to + qualcuno" -> SENZA preposizione! */
    applyRule(
      /\b(am|is|are|was|were|be|been|being|get|gets|got|getting)\s+married\s+with\b/gi,
      "$1 married to",
      "Con la forma passiva **be / get married** in inglese si usa la preposizione **to** (**married to**), mai *with*."
    );
    applyRule(
      /\b(marry|marries|married|marrying)\s+(with|to)\b/gi,
      (full, verb, prep, offset, str) => {
        const prev = (str.slice(0, offset).trim().split(/\s+/).pop() || "").replace(/[^a-z']/gi, "");
        if (/^(am|is|are|was|were|be|been|being|get|gets|got|getting)$/i.test(prev)) return full;
        return verb;
      },
      (full, verb) => `Il verbo attivo **${verb}** in inglese è transitivo diretto e **non vuole nessuna preposizione** (né *with* né *to*): si dice **${verb} someone** (es. *marry her boyfriend*). Si usa *to* solo nella forma passiva *be/get married to*.`
    );

    /* 2. Altri verbi transitivi inglesi dove gli italiani aggiungono preposizioni errate */
    const valencyRules = [
      [/\b(enter|enters|entered|entering)\s+(?:in|into)\s+(the|a|an|my|your|his|her|our|their|this|that)\s+(?!agreement|contract|negotiation|discussion|partnership|alliance)(\w+)/gi, "$1 $2 $3", "Il verbo **enter** («entrare in un luogo») non vuole *in/into*: **enter a room / building**."],
      [/\b(attend|attends|attended|attending)\s+(?:at|to)\s+(the\s+|a\s+|an\s+|my\s+|his\s+|her\s+)?(meeting|class|lesson|course|school|university|conference|lecture|wedding|ceremony|event|concert)s?\b/gi, (m, v, art, n) => `${v} ${art || ""}${n}`, "Il verbo **attend** («frequentare / partecipare a») è transitivo e non vuole *at/to*: **attend a course / meeting**."],
      [/\b(discuss|discusses|discussed|discussing)\s+about\b/gi, "$1", "Il verbo **discuss** non vuole mai *about*: **discuss something**."],
      [/\b(mention|mentions|mentioned|mentioning)\s+about\b/gi, "$1", "Il verbo **mention** non vuole *about*: **mention something**."],
      [/\b(emphasize|emphasise|emphasizes|emphasises|emphasized|emphasised|stress|stresses|stressed)\s+on\b/gi, "$1", "**Emphasize / stress** sono transitivi diretti: niente *on*."],
      [/\b(approach|approaches|approached|approaching)\s+to\b/gi, "$1", "Il verbo **approach** («avvicinarsi a») non vuole *to*: **approach someone**."],
      [/\b(contact|contacts|contacted|contacting)\s+with\b/gi, "$1", "Il verbo **contact** non vuole *with*: **contact someone**."],
      [/\b(call|calls|called|calling|phone|phones|phoned|text|texts|texted)\s+to\s+(me|you|him|her|us|them|my|his|her|the)\b/gi, "$1 $2", "**Call / phone / text** non vogliono *to* davanti alla persona: **call someone**."],
      [/\b(ask|asks|asked|asking)\s+to\s+(me|you|him|her|us|them|my|his|her|the)\b/gi, "$1 $2", "«Chiedere a qualcuno» si dice **ask someone** senza *to* (*He asked me*, mai *asked to me*)."],
      [/\b(answer|answers|answered|answering)\s+to\s+(me|you|him|her|us|them|the|my|your)\b/gi, "$1 $2", "Il verbo **answer** non vuole *to*: **answer me / answer the question** (mentre *reply* vuole *reply to*)."],
      [/\b(reach|reaches|reached|reaching)\s+to\s+(the|a|an|my|his|her|our|their|home|work)\b/gi, "$1 $2", "Il verbo **reach** («raggiungere») non vuole *to*: **reach the station**."],
      [/\b(regret|regrets|regretted)\s+about\b/gi, "$1", "Il verbo **regret** non vuole *about*: **regret something / doing something**."],
      [/\b(resemble|resembles|resembled|obey|obeys|obeyed)\s+to\b/gi, "$1", "Questo verbo in inglese è transitivo diretto e non vuole *to*."],
      /* Say vs Tell & Suggest/Recommend & Make/Let */
      [/\b(told|tells|tell)\s+that\b/gi, (m, v) => ({ told: "said", tells: "says", tell: "say" }[v.toLowerCase()] || "said") + " that", "Con **tell** è obbligatorio indicare la persona (*told me that...*); senza persona si usa **say** (**said that...**)."],
      [/\b(said|says|say)\s+(me|you|him|her|us|them)\b/gi, (m, v, p) => ({ said: "told", says: "tells", say: "tell" }[v.toLowerCase()] || "told") + " " + p, "Davanti alla persona senza *to* si usa **tell** (**told me**), oppure **said to me**."],
      [/\b(suggest|suggests|suggested|recommend|recommends|recommended)\s+(me|you|him|her|us|them)\s+to\s+(\w+)\b/gi, (m, v, obj, base) => {
        const subj = { me: "I", you: "you", him: "he", her: "she", us: "we", them: "they" }[obj.toLowerCase()] || obj;
        return `${v} that ${subj} ${base}`;
      }, "**Suggest** e **recommend** non reggono MAI *persona + to + infinito*: si usa **suggest/recommend that someone + verbo base** (subjunctive C1) oppure **suggest + -ing**!"],
      [/\b(suggest|suggests|suggested|recommend|recommends|recommended)\s+to\s+(\w+)\b/gi, (m, v, base) => {
        const ing = base.endsWith("e") && base !== "be" ? base.slice(0, -1) + "ing" : base + "ing";
        return `${v} ${ing}`;
      }, "Dopo **suggest / recommend** non si usa *to + infinito*, ma la forma in **-ing** (*suggest going*) o **that + soggetto + verbo**."],
      [/\b(make|makes|made|let|lets)\s+(me|you|him|her|us|them)\s+to\s+(\w+)\b/gi, "$1 $2 $3", "Dopo **make** e **let** attivi il verbo va alla forma base **senza to** (*made me realize*, *let me go*)."]
    ];
    for (const [re, rep, expl] of valencyRules) {
      applyRule(re, rep, expl);
    }

    /* 3. Genere dell'aggettivo possessivo HIS vs HER (errore tipico italiano: "Sarah ... she would marry his boyfriend" -> "her boyfriend") */
    const hisRe = new RegExp(`\\bhis\\s+${POSSESSED_NOUNS}\\b`, "gi");
    working = working.replace(hisRe, (full, noun, offset, str) => {
      const before = str.slice(0, offset);
      /* Se prima di "his" c'è un soggetto femminile (es. Sarah / she) e NESSUN soggetto maschile */
      if (FEMALE_SUBJ_RE.test(before) && !MALE_SUBJ_RE.test(before)) {
        const rep = `her ${noun}`;
        issues.push({
          wrong: full,
          right: rep,
          explanationIt: `Genere del possessivo: in inglese il possessivo concorda con **chi possiede** (il soggetto qui è femminile, es. *she / Sarah*), non con il genere di *${noun}* come in italiano! Si dice quindi **her ${noun}** (non *his ${noun}*).`,
        });
        return rep;
      }
      return full;
    });

    const herPossRe = new RegExp(`\\bher\\s+${POSSESSED_NOUNS}\\b`, "gi");
    working = working.replace(herPossRe, (full, noun, offset, str) => {
      const before = str.slice(0, offset);
      /* Evita il caso "tell/ask/give/call/see/help her <noun>" dove "her" dopo certi verbi potrebbe essere ambiguo? No, "her + noun" è sempre possessivo (es. her girlfriend, her car)! */
      if (MALE_SUBJ_RE.test(before) && !FEMALE_SUBJ_RE.test(before)) {
        const rep = `his ${noun}`;
        issues.push({
          wrong: full,
          right: rep,
          explanationIt: `Genere del possessivo: poiché il soggetto che possiede è maschile (*he*), in inglese si usa **his ${noun}** (anche se in italiano *${noun}* è femminile: «la sua...»).`,
        });
        return rep;
      }
      return full;
    });

    /* 4. "want / need / would like + verbo" senza "to" */
    applyRule(
      /\b(want|wants|wanted|would like|need|needs|needed|decide|decided|hope|hopes|plan|plans)\s+(go|see|buy|eat|drink|learn|study|work|visit|travel|speak|improve|practise|practice|relax|stay|leave|live|make|do|take|get|have|be|meet|play|watch|read|marry)\b/gi,
      "$1 to $2",
      (full, v1, v2) => `Dopo **${v1}** il verbo successivo richiede **to** (infinito): **${v1} to ${v2}**.`
    );

    /* 5. Condizionali e proposizioni temporali future (If / When ... will / would) */
    applyRule(
      /\b(if|when|as soon as|unless)\s+(I|you|we|they)\s+will\s+(\w+)\b/gi,
      "$1 $2 $3",
      (full, conj, subj, v) => `Dopo **${conj}** nelle frasi al futuro non si usa mai **will**, ma il **Present Simple**: **${conj} ${subj} ${v}**.`
    );
    applyRule(
      /\b(if|when|as soon as|unless)\s+(he|she|it)\s+will\s+(go|do|have|be|\w+)\b/gi,
      (full, conj, subj, v) => {
        const low = v.toLowerCase();
        const third = low === "have" ? "has" : low === "be" ? "is" : low === "go" ? "goes" : low === "do" ? "does" : (/(s|sh|ch|x|z)$/.test(low) ? low + "es" : low + "s");
        return `${conj} ${subj} ${third}`;
      },
      (full, conj, subj, v, _o, _s, rep) => `Dopo **${conj}** per il futuro si usa il **Present Simple** (con *-s* di 3ª persona), mai *will*: **${rep}**.`
    );
    applyRule(
      /\bif\s+(I|you|he|she|it|we|they)\s+would\s+have\s+(\w+)\b/gi,
      "if $1 had $2",
      "Nel 3° periodo ipotetico (Third Conditional) nella frase con **if** si usa il **Past Perfect** (**if ... had + participio**), mai *if ... would have*."
    );

    /* 6. Espressioni di tempo passato + verbo al presente */
    const hasPastMarker = /\b(yesterday|last\s+(?:night|week|weekend|month|year|summer|winter|spring|autumn|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|\d+\s+(?:minutes?|hours?|days?|weeks?|months?|years?)\s+ago|in\s+(?:19\d\d|20[01]\d|202[0-5])|when\s+i\s+was)\b/i.test(working);
    if (hasPastMarker) {
      const verbKeys = Object.keys(PRESENT_TO_PAST).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
      const pastRe = new RegExp(`\\b(I|you|he|she|it|we|they|my\\s+\\w+)\\s+(${verbKeys})\\b`, "gi");
      applyRule(
        pastRe,
        (full, subj, v) => {
          const low = v.toLowerCase();
          let past = PRESENT_TO_PAST[low];
          if (!past) return full;
          if (low === "are" && /^(i|he|she|it)$/i.test(subj)) past = "was";
          if ((low === "am" || low === "is") && /^(you|we|they)$/i.test(subj)) past = "were";
          return `${subj} ${past}`;
        },
        (full, subj, v, _off, _str, rep) => `Con un tempo passato concluso (*yesterday, last..., ...ago*) serve il **Past Simple**: **${rep}** (non *${subj} ${v}*).`
      );
    }

    /* 7. Dopo didn't / did ... ? verbo sempre alla forma base */
    const pastKeys = Object.keys(PAST_TO_BASE).join("|");
    applyRule(
      new RegExp(`\\b(didn't|did\\s+(?:i|you|he|she|it|we|they))\\s+(${pastKeys})\\b`, "gi"),
      (full, aux, v) => `${aux} ${PAST_TO_BASE[v.toLowerCase()] || v}`,
      (full, aux, v) => `Dopo **${aux}** il verbo torna sempre alla **forma base**: **${PAST_TO_BASE[v.toLowerCase()]}** (non *${v}*).`
    );

    /* 8. Durata con since/for + Present Simple -> Present Perfect */
    applyRule(
      /\bI\s+(live|work|study|know)\s+([^.,;!?]{0,35}?)\s+(since\s+\w+|for\s+(?:two|three|four|five|six|seven|eight|nine|ten|\d+|many|a\s+few|several)\s+(?:days|weeks|months|years))\b/gi,
      (full, v, mid, dur) => {
        const pp = { live: "have lived", work: "have worked", study: "have studied", know: "have known" }[v.toLowerCase()];
        return `I ${pp}${mid ? " " + mid.trim() : ""} ${dur}`;
      },
      "Per un'azione iniziata nel passato che continua oggi (*for / since*) usa il **Present Perfect** (*I have lived / worked*)."
    );

    /* 9. Preposizioni, collocazioni ed errori classici italiani A1–C1 */
    const directRules = [
      [/\bi have (\d+) years(?: old)?\b/gi, "I am $1 years old", "In inglese l'età si esprime con **to be**: **I am ... years old** (mai *I have*)."],
      [/\b(i|you|we|they) have (hungry|thirsty|cold|hot|sleepy|afraid|right|wrong)\b/gi, (m, s, adj) => `${s} ${/^i$/i.test(s) ? "am" : "are"} ${adj.toLowerCase()}`, "Con *fame, sete, freddo, caldo, ragione, paura* si usa **to be** (*I am hungry*), non *have*."],
      [/\b(he|she) has (hungry|thirsty|cold|hot|sleepy|afraid|right|wrong)\b/gi, "$1 is $2", "Con *fame, sete, freddo, caldo, ragione* si usa **to be** (*he/she is...*), non *has*."],
      [/\bi am agree\b/gi, "I agree", "*Agree* è già un verbo: si dice **I agree** (mai *I am agree*)."],
      [/\bi am not agree\b/gi, "I don't agree", "*Agree* è un verbo normale: la negativa è **I don't agree**."],
      [/\b(i|he|she) born in\b/gi, "$1 was born in", "«Nascere» in inglese è passivo: **was/were born** (*I was born in...*)."],
      [/\b(i|we|they) is\b/gi, (m, s) => `${s} ${/^i$/i.test(s) ? "am" : "are"}`, "Accordo soggetto-verbo *to be*: usa **I am** / **we, they are**."],
      [/\b(he|she|it) don't\b/gi, "$1 doesn't", "Alla 3ª persona singolare (*he/she/it*) la negativa al presente è **doesn't**."],
      [/\b(he|she|it) have\b/gi, "$1 has", "Alla 3ª persona singolare (*he/she/it*) si usa **has**."],
      [/\b(can|must|should|could|would|might|will) to (\w+)\b/gi, "$1 $2", "Dopo i verbi modali (*can, must, should, will, would...*) **non si mette mai 'to'**."],
      [/\bpeoples\b/gi, "people", "*People* («persone») è già plurale: non prende la *-s*."],
      [/\bchildrens\b/gi, "children", "*Children* è già il plurale irregolare di *child*."],
      [/\binformations\b/gi, "information", "*Information* è *uncountable*: niente *-s* finale."],
      [/\badvices\b/gi, "advice", "*Advice* è *uncountable*: usa **some advice** o **a piece of advice**."],
      [/\bluggages\b/gi, "luggage", "*Luggage* è *uncountable*: usa **luggage** al singolare."],
      [/\bhomeworks\b/gi, "homework", "*Homework* è *uncountable*: sempre senza *-s*."],
      [/\bfurnitures\b/gi, "furniture", "*Furniture* («mobili») è *uncountable*: niente *-s*."],
      [/\bknowledges\b/gi, "knowledge", "*Knowledge* è *uncountable*: niente *-s*."],
      [/\bdepend(s|ed|ing)? from\b/gi, "depend$1 on", "Con *depend* la preposizione corretta è **on** (*depend on*)."],
      [/\bconsist(s|ed)? in\b/gi, "consist$1 of", "«Consistere di / essere composto da» si dice **consist of**."],
      [/\bcomplain(s|ed|ing)? for\b/gi, "complain$1 about", "Con *complain* («lamentarsi di») si usa **about**: **complain about**."],
      [/\bapologi([sz])(e|es|ed|ing) with\b/gi, "apologi$1$2 to", "«Scusarsi con qualcuno» si dice **apologize to someone** (non *with*)."],
      [/\bsuffer(s|ed|ing)? for\b/gi, "suffer$1 from", "Con *suffer* («soffrire di») si usa **from**: **suffer from**."],
      [/\bpay(s|ed|ing)? attention at\b/gi, "pay$1 attention to", "Si dice sempre **pay attention to** (non *at*)."],
      [/\barrive(s|d)? to (the\s+)?(airport|station|hotel|office|school|party|cinema|hospital|work)\b/gi, "arrive$1 at $2$3", "Con luoghi specifici (*airport, station, hotel...*) *arrive* vuole **at** (mai *to*)."],
      [/\barrive(s|d)? to ([A-Z]\w+)\b/g, "arrive$1 in $2", "Con città e nazioni *arrive* vuole **in** (**arrive in London/Italy**), mai *to*."],
      [/\b(have|has|had) been in ([A-Z]\w+)\b/g, "$1 been to $2", "Per dire «essere stato in un posto» (esperienza di viaggio) si usa **have been to** (non *been in*)."],
      [/\b(polite|kind|rude|nice|friendly|cruel) with (me|you|him|her|us|them|everyone|people)\b/gi, "$1 to $2", "Con gli aggettivi di comportamento (*kind, polite, rude, nice*) si usa **to**: **kind to me**."],
      [/\bresponsible of\b/gi, "responsible for", "Si dice sempre **responsible for** (non *of*)."],
      [/\binterested to\b/gi, "interested in", "Si dice sempre **interested in** (+ nome o verbo in *-ing*)."],
      [/\bgood in\b/gi, "good at", "Per dire «bravo in qualcosa» si usa **good at** (*good at English*)."],
      [/\blisten (?:the )?music\b/gi, "listen to music", "Il verbo *listen* richiede sempre **to**: **listen to music**."],
      [/\bwait (me|you|him|her|us|them|a minute|a second|the bus|the train)\b/gi, "wait for $1", "Il verbo *wait* richiede **for** davanti alla persona o cosa attesa: **wait for...**."],
      [/\bgo to home\b/gi, "go home", "Con *home* e verbi di movimento non si usa *to*: **go home / get home**."],
      [/\bdespite of\b/gi, "despite", "**Despite** si usa sempre senza *of* (oppure *in spite of*)."],
      [/\bexplain (me|you|him|her|us|them)\b/gi, "explain to $1", "Con *explain* serve **to** prima della persona: **explain to me**."],
      [/\bmake a photo\b/gi, "take a photo", "In inglese si dice **take a photo** (non *make*)."],
      [/\bmade a photo\b/gi, "took a photo", "In inglese si dice **took a photo** (non *made*)."],
      [/\bdo a mistake\b/gi, "make a mistake", "Con *mistake* si usa **make**: **make a mistake**."],
      [/\bdid a mistake\b/gi, "made a mistake", "Con *mistake* si usa **make**: **made a mistake**."],
      [/\btoo much (big|small|long|short|expensive|cheap|cold|hot|hard|difficult|easy|tired|late|early|noisy|far)\b/gi, "too $1", "Davanti a un aggettivo si usa solo **too** (*too long*), mai *too much*."],
      [/\bfor (buy|go|see|learn|work|study|make|do|get|find|improve|practise|practice|travel|eat)\b/gi, "to $1", "Per esprimere lo scopo («per fare») si usa **to + verbo base**, non *for*."],
      [/\blook forward to (see|meet|hear|go|start|visit|work)\b/gi, "look forward to $1ing", "Dopo **look forward to** il verbo va in **-ing**."],
      [/\bi like very much ([\w\s]{2,20}?)(?=[.,;!?]|$)/gi, "I really like $1", "In inglese *very much* non va tra verbo e oggetto: usa **I really like ...**."]
    ];

    for (const [re, rep, expl] of directRules) {
      applyRule(re, rep, expl);
    }

    return { corrected: working, issues };
  }

  function translateLtMessageToIt(m, wrongFrag, rightFrag) {
    const id = (m.rule && m.rule.id) || "";
    const cat = (m.rule && m.rule.category && m.rule.category.id) || "";
    const msg = m.message || "";
    if (/HE_VERB_AGR|PERS_PRONOUN_AGREEMENT|SVA|AGREEMENT/i.test(id)) {
      return `Accordo soggetto-verbo: usa **${rightFrag}** invece di *${wrongFrag}*.`;
    }
    if (/AUXILIARY_DO|BASE_FORM|NON3PRS_VERB|MD_BASEFORM/i.test(id)) {
      return `Forma verbale dopo ausiliare/modale: usa **${rightFrag}** invece di *${wrongFrag}*.`;
    }
    if (/EN_A_VS_AN/i.test(id)) {
      return `Articolo indeterminativo: **${rightFrag}** invece di *${wrongFrag}*.`;
    }
    if (/MORFOLOGIK|HUNSPELL|SPELLING|TYPOS/i.test(id) || cat === "TYPOS") {
      return `Ortografia: **${wrongFrag}** non è scritto correttamente in inglese → si scrive **${rightFrag}**.`;
    }
    if (/PREPOSITION|COLLOCATION/i.test(id)) {
      return `Preposizione/collocazione corretta: **${rightFrag}** (non *${wrongFrag}*).`;
    }
    if (/TENSE|PAST|PARTICIPLE|HAVE_PART_AGREEMENT/i.test(id)) {
      return `Tempo verbale / participio: usa **${rightFrag}** invece di *${wrongFrag}*.`;
    }
    return `Meglio dire **${rightFrag}** invece di *${wrongFrag}* (${msg.replace(/["“”‘’]/g, "'")}).`;
  }

  /* Generatore locale di locuzioni madrelingua B2–C1 */
  function upgradeToNativeC1(sentence) {
    const clean = String(sentence || "").trim();
    if (!clean) return { nativeIdiomEn: "", nativeIdiomExplainIt: "" };

    const patterns = [
      [/\bwould marry (her|his) (boyfriend|girlfriend|partner)\b/i, (m, poss, p) => ({
        en: clean.replace(/\bwould marry (her|his) (boyfriend|girlfriend|partner)\b/i, `was planning to tie the knot with ${poss.toLowerCase()} ${p}`),
        it: "**Tie the knot** («convolare a nozze / sposarsi») è l'idiom C1 più naturale e spontaneo tra madrelingua al posto di *marry / get married*."
      })],
      [/\bmarry (her|his|my) (boyfriend|girlfriend|partner)\b/i, (m, poss, p) => ({
        en: clean.replace(/\bmarry (her|his|my) (boyfriend|girlfriend|partner)\b/i, `tie the knot with ${poss.toLowerCase()} ${p}`),
        it: "**Tie the knot** è la locuzione idiomatica C1 usata dai madrelingua per «sposarsi»."
      })],
      [/\bI want to ([^.!?]+)/i, (m, rest) => ({
        en: `I'm really keen on ${rest.replace(/^(\w+)\b/, (v) => v.endsWith("e") && v !== "be" ? v.slice(0, -1) + "ing" : v + "ing")}.`,
        it: "**Be keen on + -ing** (o **I'd love to...**) suona molto più naturale e madrelingua C1 rispetto a un semplice *I want to*."
      })],
      [/\bI like ([^.!?]+)/i, (m, rest) => ({
        en: `I'm really into ${rest.replace(/\bvery much\b/i, "").trim()}.`,
        it: "**Be really into something** (o **have a soft spot for...**) è il modo idiomatico quotidiano usato dai madrelingua al posto di *I like*."
      })],
      [/\bI think (?:that )?([^.!?]+)/i, (m, rest) => ({
        en: `As far as I'm concerned, ${rest}.`,
        it: "**As far as I'm concerned** (o **I reckon** nel parlato britannico) alza subito il registro verso il B2/C1 rispetto a *I think*."
      })],
      [/\bimprove my (?:English|speaking)\b/i, () => ({
        en: clean.replace(/\bimprove my (English|speaking)\b/i, "brush up on my spoken English"),
        it: "**Brush up on** («perfezionare / rispolverare») è un phrasal verb C1 usatissimo dai madrelingua per le lingue."
      })],
      [/\b(?:relax|rest) at home\b/i, () => ({
        en: clean.replace(/\b(?:relax|rest) at home\b/i, "unwind at home and recharge my batteries"),
        it: "**Unwind** («staccare la spina») e **recharge one's batteries** sono locuzioni idiomatiche perfette da livello C1."
      })],
      [/\bvery tired\b/i, () => ({
        en: clean.replace(/\bvery tired\b/i, "absolutely shattered"),
        it: "**Absolutely shattered** (UK) o **worn out** sostituisce *very tired* con un aggettivo estremo da vero madrelingua."
      })],
      [/\bvery happy\b/i, () => ({
        en: clean.replace(/\bvery happy\b/i, "over the moon"),
        it: "**Over the moon** (o **thrilled to bits**) è l'idiom classico per dire «felicissimo»."
      })],
      [/\bvery (?:good|nice)\b/i, () => ({
        en: clean.replace(/\bvery (?:good|nice)\b/i, "top-notch"),
        it: "**Top-notch** (o **outstanding**) sostituisce il generico *very good* con un vocabolario di livello C1."
      })],
      [/\bvery important\b/i, () => ({
        en: clean.replace(/\bvery important\b/i, "of paramount importance"),
        it: "**Crucial** (nel parlato) o **of paramount importance** (registro C1) rende la frase molto più incisiva."
      })],
      [/\bvery difficult\b/i, () => ({
        en: clean.replace(/\bvery difficult\b/i, "quite challenging"),
        it: "I madrelingua preferiscono quasi sempre **quite challenging** o **tricky** invece di *very difficult*."
      })]
    ];

    for (const [re, fn] of patterns) {
      const m = clean.match(re);
      if (m) {
        const res = fn(...m);
        return { nativeIdiomEn: res.en, nativeIdiomExplainIt: res.it };
      }
    }

    const body = (/^(I\b|I'|[A-Z][a-z]+\s)/.test(clean) ? clean : clean.charAt(0).toLowerCase() + clean.slice(1));
    return {
      nativeIdiomEn: `As a matter of fact, ${body}`,
      nativeIdiomExplainIt: "Usare connettivi discorsivi naturali come **As a matter of fact**, **To be fair** o **Come to think of it** dà subito ritmo da madrelingua C1."
    };
  }

  const KNOWN_PROPER_NAMES = /^(Alessio|Marco|Luca|Giulia|Sara|Sarah|Elena|Matteo|Chiara|Lorenzo|Emma|Oliver|Sophie|Daniel|James|Clara|Patel|Rossi|Bianchi)$/i;

  /* Controllo grammaticale + sintattico B1-C1 + ortografico istantaneo (<200ms) */
  async function checkEnglishGrammar(text, opts = {}) {
    const original = String(text || "").trim();
    if (!original) return { hasError: false, original: "", corrected: "", explanationIt: "", issues: [] };

    const local1 = runItalianLearnerRules(original);
    let working = local1.corrected;
    const issues = [...local1.issues];

    /* LanguageTool Public API (CORS *, gratuita, senza registrazione) */
    try {
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
      const lang = (opts.lang || (EP.store && EP.store.state.settings.accent) || "en-GB").replace("_", "-");
      const body = new URLSearchParams({
        text: working,
        language: /^en-(US|GB)$/i.test(lang) ? lang : "en-GB",
        motherTongue: "it",
      });
      const res = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (timer) clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const ignoreIds = /^(UPPERCASE_SENTENCE_START|WHITESPACE_RULE|COMMA_COMPOUND_SENTENCE|EN_QUOTES|DASH_RULE|SENTENCE_WHITESPACE|PUNCTUATION_PARAGRAPH_END|I_LOWERCASE)$/;
        const valid = (data.matches || []).filter((m) => {
          const id = (m.rule && m.rule.id) || "";
          if (ignoreIds.test(id)) return false;
          if (!m.replacements || !m.replacements.length) return false;
          const frag = working.slice(m.offset, m.offset + m.length);
          if (/MORFOLOGIK|SPELLING/i.test(id) && KNOWN_PROPER_NAMES.test(frag)) return false;
          const rep = m.replacements[0].value;
          if (!rep || rep.toLowerCase() === frag.toLowerCase()) return false;
          return true;
        });

        const sortedDesc = [...valid].sort((a, b) => b.offset - a.offset);
        const ltIssues = [];
        for (const m of sortedDesc) {
          const frag = working.slice(m.offset, m.offset + m.length);
          const rep = m.replacements[0].value;
          working = working.slice(0, m.offset) + rep + working.slice(m.offset + m.length);
          ltIssues.unshift({
            wrong: frag,
            right: rep,
            explanationIt: translateLtMessageToIt(m, frag, rep),
          });
        }
        issues.push(...ltIssues);
      }
    } catch (e) { /* offline */ }

    /* Secondo passaggio delle regole sintattiche italiane (es. dopo che LanguageTool ha corretto "Sarahh" -> "Sarah"!) */
    const local2 = runItalianLearnerRules(working);
    if (local2.issues.length) {
      working = local2.corrected;
      issues.push(...local2.issues);
    }

    const wordTokens = working.replace(/[.,!?]/g, "").trim().split(/\s+/).filter(Boolean);
    const okSingleWord = /^(hello|hi|hey|yes|no|sure|thanks|goodbye|bye)$/i;
    if (wordTokens.length === 1 && !okSingleWord.test(wordTokens[0])) {
      const w = wordTokens[0].toLowerCase();
      working = w === "want" ? "I want to practise my English" : `I would like to talk about ${w}`;
      issues.push({
        wrong: original,
        right: working,
        explanationIt: `Hai scritto una sola parola isolata (*${original}*): nello speaking forma sempre una frase completa con **soggetto + verbo** (es. **${working}.**).`,
      });
    }

    let cleanCorrected = working.replace(/\bi\b/g, "I").replace(/\bi'(m|ve|d|ll)\b/gi, (_, s) => `I'${s.toLowerCase()}`);
    if (cleanCorrected) cleanCorrected = cleanCorrected.charAt(0).toUpperCase() + cleanCorrected.slice(1);
    if (cleanCorrected && !/[.!?]$/.test(cleanCorrected)) cleanCorrected += ".";

    const hasError = issues.length > 0 && U.norm(cleanCorrected) !== U.norm(original);
    const explanationIt = issues.map((x) => x.explanationIt).slice(0, 4).join("\n\n");
    const c1 = upgradeToNativeC1(hasError ? cleanCorrected : original);

    return {
      hasError,
      original,
      corrected: hasError ? cleanCorrected : "",
      explanationIt,
      issues,
      nativeIdiomEn: c1.nativeIdiomEn,
      nativeIdiomExplainIt: c1.nativeIdiomExplainIt,
    };
  }

  /* Chiamata unificata:
     1) Esegue PRIMA checkEnglishGrammar (<200ms) per individuare errori certi di sintassi/ortografia
     2) Invia quei suggerimenti a Pollinations AI (con protocollo Chain-of-Thought <<TAG>> indistruttibile)
     3) Applica post-verifica su CORRECTED_EN così nessun errore ("marry with", "his/her", ecc.) può mai sfuggire */
  async function callAIStructured(messages, opts = {}) {
    const level = opts.level || "A2";
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    const original = lastUser ? String(lastUser.text || "").trim() : "";

    const localCheck = (!opts.isGrammarIt && original)
      ? await checkEnglishGrammar(original)
      : null;

    const preDetectedHints = (localCheck && localCheck.hasError && localCheck.issues.length)
      ? localCheck.issues.map((it) => `- "${it.wrong}" -> "${it.right}": ${it.explanationIt.replace(/\*\*/g, "")}`).join("\n")
      : "";

    const sys = buildSystemPrompt({ ...opts, level, preDetectedHints });
    const raw = await callPollinations(toChatMessages(messages, sys), { onWait: opts.onWait });

    let parsed = parseCoachResponse(raw);
    if (!parsed || !parsed.replyEn) {
      parsed = {
        replyEn: raw.replace(/<<[A-Z0-9_]+>>?/g, "").replace(/^```(?:json)?|```$/g, "").trim(),
        replyTranslationIt: "",
        hasError: false,
        nextRepliesEn: [],
      };
    }

    let coaching = null;
    if (!opts.isGrammarIt && lastUser) {
      let aiCorr = String(parsed.correctedSentenceEn || "").trim();
      /* Post-verifica di sicurezza: se l'LLM avesse lasciato "marry with" o "his boyfriend" dentro CORRECTED_EN, lo ripulisce! */
      if (aiCorr) {
        const safety = runItalianLearnerRules(aiCorr);
        if (safety.issues.length) aiCorr = safety.corrected;
      }

      const aiHasErr = !!(parsed.hasError && aiCorr && U.norm(aiCorr) !== U.norm(original));
      const locHasErr = !!(localCheck && localCheck.hasError);
      const hasError = aiHasErr || locHasErr;

      const finalCorrected = aiHasErr ? aiCorr : (locHasErr ? localCheck.corrected : "");

      /* Spiegazione completa in italiano: preferisci quella dettagliata dell'LLM, integrando eventuali punti locali mancanti */
      let grammarFixIt = String(parsed.grammarFixIt || "").trim();
      if (!grammarFixIt && locHasErr) {
        grammarFixIt = localCheck.explanationIt;
      } else if (locHasErr && localCheck.issues.length) {
        for (const iss of localCheck.issues) {
          const keyFrag = String(iss.right || "").toLowerCase().split(/\s+/)[0];
          if (keyFrag && !grammarFixIt.toLowerCase().includes(keyFrag)) {
            grammarFixIt = iss.explanationIt + "\n\n" + grammarFixIt;
          }
        }
      }

      const fallbackC1 = upgradeToNativeC1(finalCorrected || original);
      const nativeIdiomEn = String(parsed.nativeIdiomEn || "").trim() || fallbackC1.nativeIdiomEn;
      const nativeIdiomExplainIt = String(parsed.nativeIdiomExplainIt || "").trim() || fallbackC1.nativeIdiomExplainIt;

      coaching = {
        hasError,
        original,
        corrected: hasError ? finalCorrected : "",
        explanationIt: hasError ? grammarFixIt : "",
        nativeIdiomEn,
        nativeIdiomExplainIt,
      };
    }

    let suggestions = Array.isArray(parsed.nextRepliesEn)
      ? parsed.nextRepliesEn.filter((x) => typeof x === "string" && x.trim()).map((x) => x.trim()).slice(0, 3)
      : [];

    return {
      reply: String(parsed.replyEn || "").trim(),
      translationIt: String(parsed.replyTranslationIt || "").trim(),
      correction: coaching,
      coaching,
      correctionIt: "",
      suggestions,
    };
  }

  /* Testo libero (compatibilità) */
  async function callAI(messages, systemInstruction, opts = {}) {
    return callPollinations(toChatMessages(messages, systemInstruction), { onWait: opts.onWait, temperature: 0.4 });
  }

  const callGeminiStructured = callAIStructured;
  const callGemini = callAI;
  const evaluateSpeaking = async (userText, opts = {}) => checkEnglishGrammar(userText, opts);

  function analyzeMistakes(text) {
    const r = runItalianLearnerRules(text);
    return r.issues.length ? r.issues.map((x) => x.explanationIt).join(" ") : null;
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
    checkEnglishGrammar,
    evaluateSpeaking,
    callGemini,
    callGeminiStructured,
    offlineStructuredReply,
    analyzeMistakes,
  };
})();
