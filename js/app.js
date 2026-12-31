/* English Path – Main Application Controller & Views (A1 → C1) */
(function () {
  const U = EP.U, store = EP.store, speech = EP.speech, ai = EP.ai;

  const LEVEL_META = {
    A1: { name: "Principiante", cefr: "Base", desc: "Presentarsi, routine, bisogni immediati, presente e can." },
    A2: { name: "Elementare", cefr: "Autonomia base", desc: "Passato, esperienze di vita, confronti, progetti futuri e obblighi." },
    B1: { name: "Intermedio", cefr: "Soglia", desc: "Lavoro, viaggi, condizionali, passivo, discorso indiretto e phrasal verbs." },
    B2: { name: "Intermedio Superiore", cefr: "Indipendente", desc: "Argomentare, narrativa complessa, modali al passato, futuro anteriore e sfumature." },
    C1: { name: "Avanzato", cefr: "Padronanza", desc: "Inversioni enfatiche, frasi scisse, participi, registro accademico, hedging e idiomi." },
  };

  const SEC_META = [
    { id: "grammar", label: "Grammatica", icon: "book" },
    { id: "vocabulary", label: "Vocabolario", icon: "layers" },
    { id: "exercises", label: "Esercizi", icon: "pen" },
    { id: "reading", label: "Reading", icon: "doc" },
    { id: "listening", label: "Listening", icon: "head" },
    { id: "speaking", label: "Speaking", icon: "mic" },
    { id: "conversation", label: "Dialogo", icon: "talk" },
  ];

  const IRREGULAR_VERBS = [
    ["be", "was / were", "been", "essere"],
    ["become", "became", "become", "diventare"],
    ["begin", "began", "begun", "iniziare"],
    ["break", "broke", "broken", "rompere"],
    ["bring", "brought", "brought", "portare"],
    ["build", "built", "built", "costruire"],
    ["buy", "bought", "bought", "comprare"],
    ["catch", "caught", "caught", "prendere / afferrare"],
    ["choose", "chose", "chosen", "scegliere"],
    ["come", "came", "come", "venire"],
    ["cost", "cost", "cost", "costare"],
    ["cut", "cut", "cut", "tagliare"],
    ["do", "did", "done", "fare"],
    ["drink", "drank", "drunk", "bere"],
    ["drive", "drove", "driven", "guidare"],
    ["eat", "ate", "eaten", "mangiare"],
    ["fall", "fell", "fallen", "cadere"],
    ["feel", "felt", "felt", "sentire / sentirsi"],
    ["find", "found", "found", "trovare"],
    ["fly", "flew", "flown", "volare"],
    ["forget", "forgot", "forgotten", "dimenticare"],
    ["get", "got", "got / gotten", "ottenere / arrivare / diventare"],
    ["give", "gave", "given", "dare"],
    ["go", "went", "gone / been", "andare"],
    ["grow", "grew", "grown", "crescere / coltivare"],
    ["have", "had", "had", "avere"],
    ["hear", "heard", "heard", "sentire (con l'udito)"],
    ["keep", "kept", "kept", "tenere / continuare"],
    ["know", "knew", "known", "sapere / conoscere"],
    ["leave", "left", "left", "lasciare / partire"],
    ["lend", "lent", "lent", "prestare"],
    ["lose", "lost", "lost", "perdere"],
    ["make", "made", "made", "fare (creare/produrre)"],
    ["meet", "met", "met", "incontrare / conoscere"],
    ["pay", "paid", "paid", "pagare"],
    ["put", "put", "put", "mettere"],
    ["read", "read (/red/)", "read (/red/)", "leggere"],
    ["ride", "rode", "ridden", "cavalcare / andare in bici"],
    ["ring", "rang", "rung", "suonare / squillare"],
    ["run", "ran", "run", "correre"],
    ["say", "said", "said", "dire"],
    ["see", "saw", "seen", "vedere"],
    ["sell", "sold", "sold", "vendere"],
    ["send", "sent", "sent", "inviare / mandare"],
    ["sing", "sang", "sung", "cantare"],
    ["sit", "sat", "sat", "sedersi"],
    ["sleep", "slept", "slept", "dormire"],
    ["speak", "spoke", "spoken", "parlare"],
    ["spend", "spent", "spent", "spendere / trascorrere"],
    ["stand", "stood", "stood", "stare in piedi"],
    ["steal", "stole", "stolen", "rubare"],
    ["swim", "swam", "swum", "nuotare"],
    ["take", "took", "taken", "prendere / portare"],
    ["teach", "taught", "taught", "insegnare"],
    ["tell", "told", "told", "raccontare / dire a qualcuno"],
    ["think", "thought", "thought", "pensare"],
    ["understand", "understood", "understood", "capire"],
    ["wake", "woke", "woken", "svegliare"],
    ["wear", "wore", "worn", "indossare"],
    ["win", "won", "won", "vincere"],
    ["write", "wrote", "written", "scrivere"],
  ];

  const PLACEMENT_QUESTIONS = [
    { lv: "A1", q: "Where ___ your parents from?", options: ["is", "are", "be"], answer: 1 },
    { lv: "A1", q: "She ___ coffee in the morning; she prefers tea.", options: ["doesn't drink", "don't drink", "isn't drink"], answer: 0 },
    { lv: "A2", q: "Where did you ___ on holiday last summer?", options: ["went", "go", "gone"], answer: 1 },
    { lv: "A2", q: "Have you ___ eaten authentic Mexican food?", options: ["ever", "never", "already"], answer: 0 },
    { lv: "B1", q: "If it ___ tomorrow, we'll postpone the match.", options: ["will rain", "rains", "rained"], answer: 1 },
    { lv: "B1", q: "I'm really looking forward to ___ you next week.", options: ["see", "seeing", "to see"], answer: 1 },
    { lv: "B2", q: "If I had known about the traffic, I ___ earlier.", options: ["would leave", "would have left", "had left"], answer: 1 },
    { lv: "B2", q: "___ the heavy rain, the outdoor concert went ahead.", options: ["Although", "Despite", "However"], answer: 1 },
    { lv: "C1", q: "Hardly ___ sat down when the fire alarm went off.", options: ["I had", "had I", "did I"], answer: 1 },
    { lv: "C1", q: "___ you require any further information, please contact us.", options: ["Were", "Should", "Had"], answer: 1 },
  ];

  /* Application runtime state */
  const app = {
    tab: "path", /* path | unit | chat | review | profile */
    unitId: null,
    unitSec: "grammar",
    vocabMode: "list", /* list | cards */
    vocabIdx: 0,
    vocabFlipped: false,
    exState: null,
    readAnswers: {},
    readChecked: false,
    listenBlind: false,
    listenActiveLine: -1,
    listenAnswers: {},
    listenChecked: false,
    dictationInputs: {},
    dictationChecked: false,
    speakIdx: 0,
    speakResults: {},
    speakFreeText: "",
    speakAiFeedback: "",
    unitConvMode: "ai", /* offline | ai — Pollinations AI sempre attiva, senza chiave */
    unitConvTurn: 0,
    unitConvLog: [],
    unitConvBusy: false,
    chatMode: "free",
    chatLevel: null,
    chatMessages: [],
    chatBusy: false,
    reviewTab: "srs", /* srs | dict | verbs */
    reviewFlipped: false,
    dictQuery: "",
    dictLevel: "ALL",
    verbQuery: "",
  };

  /* ---------- Top Header & Bottom Navigation ---------- */
  function refreshHeader() {
    const s = store.state;
    const xpEl = U.$("#hdr-xp");
    const stEl = U.$("#hdr-streak");
    const lvEl = U.$("#hdr-level");
    if (xpEl) xpEl.textContent = s.xp || 0;
    if (stEl) stEl.textContent = s.streak || 0;
    if (lvEl) {
      lvEl.textContent = s.currentLevel;
      lvEl.className = `lv-pill lv-${s.currentLevel}`;
    }
    const due = store.dueCards().length;
    const badge = U.$("#nav-due-badge");
    if (badge) {
      badge.textContent = due > 99 ? "99+" : String(due);
      badge.hidden = due === 0;
    }
  }
  EP.refreshHeader = refreshHeader;

  function setTab(tab) {
    speech.stop();
    speech.stopListening();
    app.tab = tab;
    U.$$(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === (tab === "unit" ? "path" : tab));
    });
    render();
    const main = U.$("#main-scroll");
    if (main) main.scrollTop = 0;
  }

  function openUnit(unitId, sec = "grammar") {
    const unit = store.getUnit(unitId);
    if (!unit) return;
    if (!store.isUnlocked(unit)) {
      U.toast("Completa almeno 5 sezioni dell'unità precedente (o sblocca tutto nelle Impostazioni).", "warn");
      return;
    }
    speech.stop();
    app.unitId = unitId;
    app.unitSec = sec;
    app.vocabMode = "list";
    app.vocabIdx = 0;
    app.vocabFlipped = false;
    initExercises(unit);
    app.readAnswers = {};
    app.readChecked = false;
    app.listenBlind = false;
    app.listenActiveLine = -1;
    app.listenAnswers = {};
    app.listenChecked = false;
    app.dictationInputs = {};
    app.dictationChecked = false;
    app.speakIdx = 0;
    app.speakResults = {};
    app.speakConvLog = [];
    app.speakConvBusy = false;
    app.unitConvMode = "ai";
    initSpeakCoach(unit);
    initUnitConv(unit);
    setTab("unit");
  }

  /* =========================================================
     1. PATH VIEW (Home + CEFR Levels A1 → C1)
     ========================================================= */
  function renderPath() {
    const s = store.state;
    const lv = s.currentLevel || "A1";
    const meta = LEVEL_META[lv];
    const units = store.byLevel(lv);
    const lvDone = units.filter((u) => store.isUnitDone(u.id)).length;
    const todayXP = store.todayXP();
    const goal = s.dailyGoal || 50;
    const goalPct = Math.min(1, todayXP / goal);
    const nextU = store.nextRecommendedUnit();
    const nextProg = nextU ? store.unitProgress(nextU.id) : { done: 0, total: 7, pct: 0 };

    return `
      <div class="view path-view">
        <!-- Daily hero card -->
        <section class="hero-card">
          <div class="hero-top">
            <div>
              <p class="eyebrow">${s.name ? `Bentornato, ${U.esc(s.name)}` : "Il tuo percorso quotidiano"}</p>
              <h1 class="hero-title">Obiettivo di oggi: ${todayXP} / ${goal} XP</h1>
              <p class="hero-sub">${todayXP >= goal ? "Obiettivo giornaliero raggiunto! Continua così." : "Bastano 10 minuti al giorno con voce e ascolto."}</p>
            </div>
            <div class="hero-ring-wrap">
              ${U.ring(goalPct, 58, 5, "brand-ring")}
              <span class="ring-label">${Math.round(goalPct * 100)}%</span>
            </div>
          </div>
          ${nextU ? `
            <div class="next-unit-bar">
              <div class="next-unit-info">
                <span class="lv-pill lv-${nextU.level}">${nextU.level}.${nextU.order}</span>
                <div>
                  <strong>${U.esc(nextU.title)}</strong>
                  <small>${nextProg.done}/${nextProg.total} sezioni completate</small>
                </div>
              </div>
              <button class="btn btn-primary btn-sm" data-action="open-unit" data-id="${nextU.id}">
                Continua ${U.icon("right", 16)}
              </button>
            </div>
          ` : ""}
        </section>

        <!-- Level selector tabs A1 -> C1 -->
        <section class="level-switcher" role="tablist" aria-label="Livelli CEFR">
          ${["A1", "A2", "B1", "B2", "C1"].map((L) => {
            const lu = store.byLevel(L);
            const done = lu.filter((u) => store.isUnitDone(u.id)).length;
            return `
              <button class="lv-tab ${L === lv ? "active" : ""} lv-tint-${L}" data-action="select-level" data-lv="${L}" role="tab" aria-selected="${L === lv}">
                <span class="lv-code">${L}</span>
                <span class="lv-count">${done}/${lu.length}</span>
              </button>
            `;
          }).join("")}
        </section>

        <!-- Selected Level Banner -->
        <section class="lv-banner lv-border-${lv}">
          <div class="lv-banner-head">
            <div>
              <span class="lv-badge lv-${lv}">Livello ${lv} · ${meta.name}</span>
              <h2>${meta.cefr}</h2>
            </div>
            <button class="btn btn-ghost btn-xs" data-action="open-placement">
              ${U.icon("target", 15)} Test livello
            </button>
          </div>
          <p>${meta.desc}</p>
          <div class="prog-bar"><i style="width:${units.length ? Math.round((lvDone / units.length) * 100) : 0}%"></i></div>
        </section>

        <!-- Units list -->
        <section class="unit-list">
          ${units.map((u) => {
            const prog = store.unitProgress(u.id);
            const unlocked = store.isUnlocked(u);
            const rec = store.unitRec(u.id);
            return `
              <article class="unit-card ${unlocked ? "" : "locked"} ${prog.done >= 5 ? "completed" : ""}"
                data-action="open-unit" data-id="${u.id}">
                <div class="unit-card-main">
                  <div class="unit-num lv-${u.level}">${u.level}.${u.order}</div>
                  <div class="unit-body">
                    <h3>${U.esc(u.title)}</h3>
                    <p class="unit-sub">${U.esc(u.subtitle)}</p>
                    <p class="unit-cando">${U.esc(u.canDo)}</p>
                  </div>
                  <div class="unit-status">
                    ${unlocked ? `
                      <div class="unit-ring-wrap">
                        ${U.ring(prog.pct, 44, 4)}
                        <span>${prog.done}/7</span>
                      </div>
                    ` : `<span class="lock-ic">${U.icon("lock", 20)}</span>`}
                  </div>
                </div>
                <div class="unit-pills">
                  ${SEC_META.map((sm) => `
                    <span class="sec-dot ${rec.sections[sm.id] ? "done" : ""}" title="${sm.label}">
                      ${U.icon(sm.icon, 13)} ${sm.label}
                    </span>
                  `).join("")}
                </div>
              </article>
            `;
          }).join("")}
        </section>
      </div>
    `;
  }

  /* =========================================================
     2. UNIT VIEW (7 Skill Modules)
     ========================================================= */
  function renderUnit() {
    const unit = store.getUnit(app.unitId);
    if (!unit) { app.tab = "path"; return renderPath(); }
    const rec = store.unitRec(unit.id);

    return `
      <div class="view unit-view">
        <div class="unit-topbar">
          <button class="icon-btn" data-action="back-to-path" aria-label="Torna al percorso">
            ${U.icon("left", 22)}
          </button>
          <div class="unit-topbar-title">
            <span class="lv-pill lv-${unit.level}">${unit.level}.${unit.order}</span>
            <h2>${U.esc(unit.title)}</h2>
          </div>
          <button class="icon-btn" data-action="speak-Stop" title="Ferma audio" aria-label="Ferma audio">
            ${U.icon("vol", 20)}
          </button>
        </div>

        <nav class="sec-tabs" aria-label="Sezioni dell'unità">
          ${SEC_META.map((sm) => `
            <button class="sec-tab ${app.unitSec === sm.id ? "active" : ""} ${rec.sections[sm.id] ? "done" : ""}"
              data-action="switch-unit-sec" data-sec="${sm.id}">
              ${U.icon(sm.icon, 16)}
              <span>${sm.label}</span>
              ${rec.sections[sm.id] ? `<i class="sec-check">${U.icon("check", 12)}</i>` : ""}
            </button>
          `).join("")}
        </nav>

        <div class="unit-stage">
          ${renderUnitSection(unit)}
        </div>
      </div>
    `;
  }

  function renderUnitSection(unit) {
    switch (app.unitSec) {
      case "grammar": return renderGrammar(unit);
      case "vocabulary": return renderVocabulary(unit);
      case "exercises": return renderExercises(unit);
      case "reading": return renderReading(unit);
      case "listening": return renderListening(unit);
      case "speaking": return renderSpeaking(unit);
      case "conversation": return renderUnitConversation(unit);
      default: return renderGrammar(unit);
    }
  }

  /* ---------- 2.1 GRAMMAR ---------- */
  function renderGrammar(unit) {
    const g = unit.grammar;
    const done = store.unitRec(unit.id).sections.grammar;
    return `
      <div class="sec-card">
        <div class="sec-header">
          <span class="eyebrow">Lezione di grammatica</span>
          <h3>${U.esc(g.title)}</h3>
          <p class="cando-box">${U.icon("target", 16)} <span>${U.esc(unit.canDo)}</span></p>
        </div>

        <div class="grammar-prose">
          ${(g.explanation || []).map((p) => `<p>${U.safeHtml(p)}</p>`).join("")}
        </div>

        ${(g.tables || []).map((tb) => `
          <div class="table-card">
            ${tb.caption ? `<div class="table-cap">${U.esc(tb.caption)}</div>` : ""}
            <div class="table-scroll">
              <table class="g-table">
                <thead>
                  <tr>${(tb.headers || []).map((h) => `<th>${U.esc(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${(tb.rows || []).map((row) => `
                    <tr>${row.map((cell) => `<td>${U.safeHtml(cell)}</td>`).join("")}</tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `).join("")}

        <div class="sub-block">
          <h4 class="sub-title">${U.icon("vol", 18)} Esempi pratici (tocca per ascoltare)</h4>
          <div class="example-list">
            ${(g.examples || []).map((ex) => `
              <div class="ex-row">
                <div class="ex-texts">
                  <div class="ex-en">${U.esc(ex.en)}</div>
                  <div class="ex-it">${U.esc(ex.it)}</div>
                </div>
                <div class="ex-audio-btns">
                  <button class="tts-btn" data-action="tts" data-text="${U.esc(ex.en)}" aria-label="Ascolta">
                    ${U.icon("vol", 17)}
                  </button>
                  <button class="tts-btn slow" data-action="tts-slow" data-text="${U.esc(ex.en)}" title="Ascolta lentamente" aria-label="Ascolta lentamente">
                    0.7×
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        ${(g.tips && g.tips.length) ? `
          <div class="tips-box">
            <h4>${U.icon("bulb", 18)} Attenzione agli errori tipici degli italiani</h4>
            <ul>
              ${g.tips.map((t) => `<li>${U.safeHtml(t)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}

        <div class="sec-footer">
          <button class="btn btn-primary btn-block" data-action="complete-sec" data-sec="grammar" data-next="vocabulary">
            ${done ? "Ripassato! Vai al Vocabolario" : "Ho studiato la regola (+15 XP) → Vocabolario"}
          </button>
        </div>
      </div>
    `;
  }

  /* ---------- 2.2 VOCABULARY ---------- */
  function renderVocabulary(unit) {
    const list = unit.vocabulary || [];
    const done = store.unitRec(unit.id).sections.vocabulary;
    const card = list[app.vocabIdx] || list[0];

    return `
      <div class="sec-card">
        <div class="sec-header row-between">
          <div>
            <span class="eyebrow">${list.length} parole ed espressioni chiave</span>
            <h3>Vocabolario: ${U.esc(unit.subtitle)}</h3>
          </div>
          <div class="seg-ctrl">
            <button class="seg-btn ${app.vocabMode === "list" ? "active" : ""}" data-action="vocab-mode" data-mode="list">Lista</button>
            <button class="seg-btn ${app.vocabMode === "cards" ? "active" : ""}" data-action="vocab-mode" data-mode="cards">Flashcard</button>
          </div>
        </div>

        ${app.vocabMode === "list" ? `
          <div class="vocab-list">
            ${list.map((v) => `
              <div class="vocab-item">
                <div class="vocab-main">
                  <div class="vocab-en">${U.esc(v.en)}</div>
                  <div class="vocab-it">${U.esc(v.it)}</div>
                  ${v.ex ? `<div class="vocab-ex">"${U.esc(v.ex)}"</div>` : ""}
                </div>
                <div class="ex-audio-btns">
                  <button class="tts-btn" data-action="tts" data-text="${U.esc(v.en + ". " + (v.ex || ""))}" aria-label="Ascolta parola ed esempio">
                    ${U.icon("vol", 17)}
                  </button>
                  <button class="tts-btn slow" data-action="tts-slow" data-text="${U.esc(v.en)}" aria-label="Ascolta lentamente">
                    0.7×
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        ` : `
          <div class="flashcard-stage">
            <div class="fc-counter">${app.vocabIdx + 1} / ${list.length}</div>
            <div class="flashcard ${app.vocabFlipped ? "flipped" : ""}" data-action="flip-vocab">
              <div class="fc-face fc-front">
                <span class="fc-hint">INGLESE · Tocca per girare</span>
                <strong class="fc-word">${U.esc(card.en)}</strong>
                ${card.ex ? `<p class="fc-ex">"${U.esc(card.ex)}"</p>` : ""}
              </div>
              <div class="fc-face fc-back">
                <span class="fc-hint">ITALIANO</span>
                <strong class="fc-word">${U.esc(card.it)}</strong>
                <p class="fc-sub">${U.esc(card.en)}</p>
                ${card.ex ? `<p class="fc-ex">"${U.esc(card.ex)}"</p>` : ""}
              </div>
            </div>
            <div class="fc-controls">
              <button class="btn btn-secondary" data-action="vocab-prev" ${app.vocabIdx === 0 ? "disabled" : ""}>
                ${U.icon("left", 18)} Prec.
              </button>
              <button class="tts-btn lg" data-action="tts" data-text="${U.esc(card.en + ". " + (card.ex || ""))}" aria-label="Ascolta">
                ${U.icon("vol", 22)}
              </button>
              <button class="btn btn-secondary" data-action="vocab-next" ${app.vocabIdx >= list.length - 1 ? "disabled" : ""}>
                Succ. ${U.icon("right", 18)}
              </button>
            </div>
          </div>
        `}

        <div class="sec-footer">
          <button class="btn btn-primary btn-block" data-action="complete-sec" data-sec="vocabulary" data-next="exercises">
            ${done ? "Salva nel Ripasso e vai agli Esercizi" : "Aggiungi al Ripasso (+15 XP) → Esercizi"}
          </button>
        </div>
      </div>
    `;
  }

  /* ---------- 2.3 EXERCISES ---------- */
  function initExercises(unit) {
    const items = (unit.exercises || []).map((ex) => {
      if (ex.type === "order") {
        let pool = U.shuffle(ex.words);
        if (pool.join(" ") === ex.answer && pool.length > 1) pool = U.shuffle(ex.words);
        return { ...ex, pool: pool.map((w, i) => ({ id: i, w, used: false })), picked: [] };
      }
      return { ...ex };
    });
    app.exState = {
      idx: 0,
      items,
      input: "",
      selected: null,
      checked: false,
      isCorrect: false,
      isTypo: false,
      correctCount: 0,
      finished: false,
    };
  }

  function renderExercises(unit) {
    if (!app.exState || !app.exState.items.length) initExercises(unit);
    const st = app.exState;

    if (st.finished) {
      const pct = Math.round((st.correctCount / st.items.length) * 100);
      return `
        <div class="sec-card center-card">
          <div class="score-badge ${pct >= 70 ? "good" : "warn"}">${pct}%</div>
          <h3>${pct >= 80 ? "Ottimo lavoro!" : pct >= 60 ? "Buon risultato!" : "Continua ad allenarti!"}</h3>
          <p>Hai risposto correttamente a <b>${st.correctCount}</b> quesiti su <b>${st.items.length}</b>.</p>
          <div class="btn-row">
            <button class="btn btn-secondary" data-action="ex-restart">${U.icon("refresh", 18)} Ripeti esercizi</button>
            <button class="btn btn-primary" data-action="switch-unit-sec" data-sec="reading">Vai al Reading ${U.icon("right", 18)}</button>
          </div>
        </div>
      `;
    }

    const cur = st.items[st.idx];
    const typeLabel = {
      choice: "Scelta multipla",
      fill: "Completa la frase",
      order: "Riordina le parole",
      translate: "Traduci in inglese",
    }[cur.type] || "Esercizio";

    return `
      <div class="sec-card">
        <div class="ex-top">
          <span class="eyebrow">${typeLabel} · ${st.idx + 1} di ${st.items.length}</span>
          <div class="prog-bar sm"><i style="width:${Math.round(((st.idx + (st.checked ? 1 : 0)) / st.items.length) * 100)}%"></i></div>
        </div>

        ${cur.type === "choice" ? `
          <h3 class="ex-prompt">${U.esc(cur.q)}</h3>
          <div class="choice-list">
            ${cur.options.map((opt, i) => {
              let cls = st.selected === i ? "selected" : "";
              if (st.checked) {
                if (i === cur.answer) cls = "correct";
                else if (st.selected === i) cls = "wrong";
              }
              return `
                <button class="choice-btn ${cls}" data-action="ex-pick-choice" data-idx="${i}" ${st.checked ? "disabled" : ""}>
                  <span class="choice-letter">${String.fromCharCode(65 + i)}</span>
                  <span>${U.esc(opt)}</span>
                </button>
              `;
            }).join("")}
          </div>
        ` : ""}

        ${cur.type === "fill" ? `
          <h3 class="ex-prompt">${U.esc(cur.q).replace("___", '<span class="blank-slot">' + (st.input ? U.esc(st.input) : "_____") + "</span>")}</h3>
          <div class="input-wrap">
            <input id="ex-text-input" type="text" class="text-input" placeholder="Scrivi la parola mancante..."
              value="${U.esc(st.input)}" autocomplete="off" autocapitalize="none" spellcheck="false" ${st.checked ? "disabled" : ""}/>
          </div>
        ` : ""}

        ${cur.type === "order" ? `
          <p class="ex-it-hint">${U.icon("translate", 16)} ${U.esc(cur.it || "Riordina la frase in inglese:")}</p>
          <div class="order-answer-box">
            ${cur.picked.length ? cur.picked.map((p, pIdx) => `
              <button class="word-chip picked" data-action="ex-unpick-word" data-pidx="${pIdx}" ${st.checked ? "disabled" : ""}>${U.esc(p.w)}</button>
            `).join("") : `<span class="order-placeholder">Tocca le parole qui sotto nell'ordine giusto...</span>`}
          </div>
          <div class="order-pool">
            ${cur.pool.map((item) => `
              <button class="word-chip ${item.used ? "used" : ""}" data-action="ex-pick-word" data-id="${item.id}" ${item.used || st.checked ? "disabled" : ""}>
                ${U.esc(item.w)}
              </button>
            `).join("")}
          </div>
        ` : ""}

        ${cur.type === "translate" ? `
          <p class="eyebrow">Traduci in inglese:</p>
          <h3 class="ex-prompt">${U.esc(cur.it)}</h3>
          <div class="input-wrap">
            <input id="ex-text-input" type="text" class="text-input" placeholder="Scrivi la frase in inglese..."
              value="${U.esc(st.input)}" autocomplete="off" autocapitalize="sentences" ${st.checked ? "disabled" : ""}/>
          </div>
        ` : ""}

        ${st.checked ? `
          <div class="feedback-banner ${st.isCorrect ? "ok" : "bad"}">
            <div class="fb-head">
              <strong>${st.isCorrect ? (st.isTypo ? "Corretto! (attenzione a un piccolo refuso)" : "Perfetto! Risposta esatta") : "Non proprio!"}</strong>
              <button class="tts-btn" data-action="tts" data-text="${U.esc(getExerciseFullSentence(cur))}" aria-label="Ascolta frase corretta">
                ${U.icon("vol", 17)}
              </button>
            </div>
            ${(!st.isCorrect || st.isTypo) ? `<div class="fb-solution">Soluzione: <b>${U.esc(Array.isArray(cur.answer) ? cur.answer[0] : cur.type === "choice" ? cur.options[cur.answer] : cur.answer)}</b></div>` : ""}
            ${cur.explain ? `<div class="fb-explain">${U.safeHtml(cur.explain)}</div>` : ""}
          </div>
        ` : ""}

        <div class="sec-footer">
          ${!st.checked ? `
            <button class="btn btn-primary btn-block" data-action="ex-check">Verifica risposta</button>
          ` : `
            <button class="btn btn-primary btn-block" data-action="ex-next">
              ${st.idx < st.items.length - 1 ? "Prossima domanda →" : "Vedi risultato finale"}
            </button>
          `}
        </div>
      </div>
    `;
  }

  function getExerciseFullSentence(cur) {
    if (cur.type === "choice") return cur.q.replace("___", cur.options[cur.answer]);
    if (cur.type === "fill") return cur.q.replace(/\s*\([^)]*\)\s*$/, "").replace("___", Array.isArray(cur.answer) ? cur.answer[0] : cur.answer);
    if (cur.type === "order") return cur.answer;
    if (cur.type === "translate") return Array.isArray(cur.answer) ? cur.answer[0] : cur.answer;
    return "";
  }

  /* ---------- 2.4 READING ---------- */
  function renderReading(unit) {
    const r = unit.reading;
    const paragraphs = String(r.text || "").split(/\n\n+/);
    const qs = r.questions || [];
    let score = 0;
    if (app.readChecked) {
      qs.forEach((q, i) => { if (app.readAnswers[i] === q.answer) score++; });
    }

    return `
      <div class="sec-card">
        <div class="sec-header">
          <span class="eyebrow">Comprensione del testo · Livello ${unit.level}</span>
          <h3>${U.esc(r.title)}</h3>
          <div class="audio-bar">
            <button class="btn btn-secondary btn-sm" data-action="tts" data-text="${U.esc(r.text)}">
              ${U.icon("vol", 17)} Ascolta il brano
            </button>
            <button class="btn btn-ghost btn-sm" data-action="tts-slow" data-text="${U.esc(r.text)}">
              ${U.icon("slow", 17)} Lento (0.7×)
            </button>
            <button class="btn btn-ghost btn-sm" data-action="speak-stop">
              ${U.icon("stop", 16)} Stop
            </button>
          </div>
        </div>

        <article class="reading-body">
          ${paragraphs.map((p) => `<p>${U.esc(p)}</p>`).join("")}
        </article>

        ${(r.glossary && r.glossary.length) ? `
          <div class="glossary-box">
            <h4>${U.icon("book", 16)} Glossario del testo (tocca per ascoltare)</h4>
            <div class="glossary-grid">
              ${r.glossary.map((g) => `
                <button class="glossary-chip" data-action="tts" data-text="${U.esc(g.en)}">
                  <b>${U.esc(g.en)}</b> <span>${U.esc(g.it)}</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="sub-block">
          <h4 class="sub-title">Domande di comprensione</h4>
          ${qs.map((q, qi) => `
            <div class="comp-q">
              <p class="comp-q-text"><b>${qi + 1}.</b> ${U.esc(q.q)}</p>
              <div class="choice-list compact">
                ${q.options.map((opt, oi) => {
                  let cls = app.readAnswers[qi] === oi ? "selected" : "";
                  if (app.readChecked) {
                    if (oi === q.answer) cls = "correct";
                    else if (app.readAnswers[qi] === oi) cls = "wrong";
                  }
                  return `
                    <button class="choice-btn ${cls}" data-action="read-ans" data-qi="${qi}" data-oi="${oi}">
                      <span class="choice-letter">${String.fromCharCode(65 + oi)}</span>
                      <span>${U.esc(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        ${app.readChecked ? `
          <div class="feedback-banner ${score === qs.length ? "ok" : "warn"}">
            <strong>Risultato comprensione: ${score} / ${qs.length} risposte esatte!</strong>
          </div>
        ` : ""}

        <div class="sec-footer">
          ${!app.readChecked ? `
            <button class="btn btn-primary btn-block" data-action="read-check">Verifica comprensione</button>
          ` : `
            <button class="btn btn-primary btn-block" data-action="switch-unit-sec" data-sec="listening">
              Continua → Listening ${U.icon("right", 18)}
            </button>
          `}
        </div>
      </div>
    `;
  }

  /* ---------- 2.5 LISTENING ---------- */
  function renderListening(unit) {
    const l = unit.listening;
    const qs = l.questions || [];
    const dict = l.dictation || [];
    let qScore = 0;
    if (app.listenChecked) {
      qs.forEach((q, i) => { if (app.listenAnswers[i] === q.answer) qScore++; });
    }

    return `
      <div class="sec-card">
        <div class="sec-header">
          <span class="eyebrow">Ascolto a due voci e Dettato</span>
          <h3>${U.esc(l.title)}</h3>
          <div class="audio-bar">
            <button class="btn btn-primary btn-sm" data-action="listen-play" data-slow="0">
              ${U.icon("play", 16)} Ascolta dialogo
            </button>
            <button class="btn btn-secondary btn-sm" data-action="listen-play" data-slow="1">
              ${U.icon("slow", 16)} Lento (0.7×)
            </button>
            <button class="btn btn-ghost btn-sm" data-action="speak-stop">
              ${U.icon("stop", 16)} Stop
            </button>
            <button class="btn btn-ghost btn-sm" data-action="listen-toggle-blind">
              ${U.icon("eye", 16)} ${app.listenBlind ? "Mostra testo" : "Nascondi testo"}
            </button>
          </div>
        </div>

        <div class="dialogue-box ${app.listenBlind ? "blind" : ""}">
          ${(l.dialogue || []).map((line, idx) => `
            <div class="dlg-line spk-${line.speaker} ${app.listenActiveLine === idx ? "active" : ""}"
              data-action="listen-line" data-idx="${idx}">
              <div class="dlg-avatar">${U.esc(line.name.charAt(0))}</div>
              <div class="dlg-bubble">
                <div class="dlg-name">${U.esc(line.name)}</div>
                <div class="dlg-text">${app.listenBlind ? "••• Tocca 'Mostra testo' o ascolta •••" : U.esc(line.text)}</div>
              </div>
              <span class="dlg-play-ic">${U.icon("vol", 16)}</span>
            </div>
          `).join("")}
        </div>

        <div class="sub-block">
          <h4 class="sub-title">1. Domande sull'ascolto</h4>
          ${qs.map((q, qi) => `
            <div class="comp-q">
              <p class="comp-q-text"><b>${qi + 1}.</b> ${U.esc(q.q)}</p>
              <div class="choice-list compact">
                ${q.options.map((opt, oi) => {
                  let cls = app.listenAnswers[qi] === oi ? "selected" : "";
                  if (app.listenChecked) {
                    if (oi === q.answer) cls = "correct";
                    else if (app.listenAnswers[qi] === oi) cls = "wrong";
                  }
                  return `
                    <button class="choice-btn ${cls}" data-action="listen-ans" data-qi="${qi}" data-oi="${oi}">
                      <span class="choice-letter">${String.fromCharCode(65 + oi)}</span>
                      <span>${U.esc(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        ${dict.length ? `
          <div class="sub-block">
            <h4 class="sub-title">2. Dettato (ascolta e scrivi la frase)</h4>
            ${dict.map((sent, di) => {
              const val = app.dictationInputs[di] || "";
              const res = app.dictationChecked ? U.check(val, sent) : null;
              return `
                <div class="dict-row">
                  <div class="dict-btns">
                    <button class="btn btn-secondary btn-xs" data-action="tts" data-text="${U.esc(sent)}">
                      ${U.icon("vol", 15)} Frase ${di + 1}
                    </button>
                    <button class="btn btn-ghost btn-xs" data-action="tts-slow" data-text="${U.esc(sent)}">0.7×</button>
                  </div>
                  <input type="text" class="text-input dict-input" data-di="${di}"
                    placeholder="Ascolta e scrivi qui la frase ${di + 1}..."
                    value="${U.esc(val)}" autocomplete="off" autocapitalize="sentences"/>
                  ${res ? `
                    <div class="dict-fb ${res.ok ? "ok" : "bad"}">
                      ${res.ok ? "✓ Perfetto!" : `Soluzione: <b>${U.esc(sent)}</b>`}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        ` : ""}

        ${app.listenChecked ? `
          <div class="feedback-banner ok">
            <strong>Comprensione: ${qScore} / ${qs.length} · Ottimo allenamento d'ascolto!</strong>
          </div>
        ` : ""}

        <div class="sec-footer">
          ${!app.listenChecked ? `
            <button class="btn btn-primary btn-block" data-action="listen-check">Verifica Listening e Dettato</button>
          ` : `
            <button class="btn btn-primary btn-block" data-action="switch-unit-sec" data-sec="speaking">
              Continua → Speaking ${U.icon("right", 18)}
            </button>
          `}
        </div>
      </div>
    `;
  }

  /* ---------- 2.6 SPEAKING (Pronunciation + Open Monologue) ---------- */
  function renderSpeaking(unit) {
    const sp = unit.speaking;
    const phrases = sp.phrases || [];
    const curPhrase = phrases[app.speakIdx] || phrases[0];
    const curRes = app.speakResults[app.speakIdx];

    return `
      <div class="sec-card">
        <div class="sec-header">
          <span class="eyebrow">Parte 1 · Pronuncia e intonazione (${app.speakIdx + 1}/${phrases.length})</span>
          <h3>Ascolta e ripeti ad alta voce</h3>
        </div>

        <div class="speak-card">
          <div class="speak-phrase">
            ${curRes ? curRes.diff.words.map((tok) => `<span class="w-tok ${tok.ok ? "ok" : "miss"}">${U.esc(tok.w)}</span>`).join(" ") : U.esc(curPhrase)}
          </div>

          <div class="speak-controls">
            <button class="btn btn-secondary btn-sm" data-action="tts" data-text="${U.esc(curPhrase)}">
              ${U.icon("vol", 17)} Ascolta
            </button>
            <button class="btn btn-ghost btn-sm" data-action="tts-slow" data-text="${U.esc(curPhrase)}">
              ${U.icon("slow", 17)} Lento
            </button>
          </div>

          <div class="mic-stage">
            <button class="mic-btn ${speech.listening ? "recording" : ""}" data-action="speak-record-phrase">
              ${U.icon(speech.listening ? "stop" : "mic", 28)}
            </button>
            <p class="mic-caption" id="speak-live-caption">
              ${speech.listening ? "Sto ascoltando... parla ora in inglese!" : "Tocca il microfono e leggi la frase ad alta voce"}
            </p>
          </div>

          ${curRes ? `
            <div class="speak-score-box ${curRes.pct >= 75 ? "ok" : "warn"}">
              <div style="width:100%">
                <strong>Precisione pronuncia: ${curRes.pct}%</strong>
                <p>Hai detto: <i>"${U.esc(curRes.said)}"</i></p>
                ${curRes.diff.words.some((t) => !t.ok) ? `
                  <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">
                    <small style="font-weight:700">🔊 Riascolta parole da migliorare:</small>
                    ${curRes.diff.words.filter((t) => !t.ok).map((t) => `
                      <button class="tts-chip" data-action="tts" data-text="${U.esc(t.w)}">${U.icon("vol", 12)} ${U.esc(t.w)}</button>
                    `).join("")}
                  </div>
                ` : ""}
              </div>
            </div>
          ` : ""}

          <!-- Fallback input for quiet environments or iOS keyboard dictation -->
          <details class="kb-fallback">
            <summary>Oppure usa il microfono della tastiera iPhone / scrivi qui</summary>
            <div class="input-row">
              <input id="speak-fallback-input" type="text" class="text-input" placeholder="Detta con la tastiera o scrivi la frase..."/>
              <button class="btn btn-secondary btn-sm" data-action="speak-check-typed">Valuta</button>
            </div>
          </details>

          <div class="fc-controls">
            <button class="btn btn-secondary btn-sm" data-action="speak-prev" ${app.speakIdx === 0 ? "disabled" : ""}>
              ${U.icon("left", 16)} Frase prec.
            </button>
            <div class="phrase-dots">
              ${phrases.map((_, i) => `<i class="${i === app.speakIdx ? "active" : ""} ${app.speakResults[i] ? "done" : ""}"></i>`).join("")}
            </div>
            <button class="btn btn-secondary btn-sm" data-action="speak-next" ${app.speakIdx >= phrases.length - 1 ? "disabled" : ""}>
              Frase succ. ${U.icon("right", 16)}
            </button>
          </div>
        </div>

        <!-- Part 2: Interactive Live Speaking Coach (Grammar + Native C1 Idioms) -->
        ${renderSpeakCoachPart2(unit)}

        <div class="sec-footer">
          <button class="btn btn-primary btn-block" data-action="complete-sec" data-sec="speaking" data-next="conversation">
            Completa Speaking (+15 XP) → Dialogo finale
          </button>
        </div>
      </div>
    `;
  }

  function initSpeakCoach(unit) {
    const sp = unit.speaking || {};
    const promptEn = sp.prompt || "Tell me a bit about yourself and your day today!";
    const modelEn = sp.model || "Everything is going well today, and I'm keen on practising my spoken English.";
    app.speakConvLog = [{
      role: "assistant",
      text: promptEn,
      translationIt: "",
      coaching: null,
      suggestions: [
        modelEn,
        "To be honest, I really enjoy talking about this topic in my spare time.",
        "Could you give me an example first, so I can try answering in my own words?"
      ],
      showTrans: false,
    }];
  }

  function renderSpeakCoachPart2(unit) {
    const sp = unit.speaking || {};
    if (!app.speakConvLog || !app.speakConvLog.length) initSpeakCoach(unit);
    const lastAssist = [...app.speakConvLog].reverse().find((m) => m.role === "assistant");
    const suggestions = (lastAssist && Array.isArray(lastAssist.suggestions) && lastAssist.suggestions.length)
      ? lastAssist.suggestions.slice(0, 3)
      : (sp.model ? [sp.model] : []);

    return `
      <div class="sub-block">
        <div class="row-between" style="flex-wrap:wrap;gap:6px;margin-bottom:6px">
          <span class="eyebrow">Parte 2 · Speaking Coach Madrelingua (fino al C1)</span>
          <button class="btn btn-ghost btn-xs" data-action="speak-conv-reset">${U.icon("refresh", 13)} Ricomincia</button>
        </div>
        <p class="muted-p" style="margin:0 0 10px;font-size:0.83rem">
          Parla col microfono o scrivi liberamente: il Coach <b>continua la conversazione</b> e sotto ogni risposta ti mostra <b>«Meglio dire così»</b> sia per la <b>grammatica/grafia</b> sia con <b>locuzioni da vero madrelingua (B2–C1)</b>.
        </p>

        <div class="chat-stream" id="speak-chat-stream" style="max-height:420px">
          ${app.speakConvLog.map((m, idx) => chatMsgHTML(m, idx, "speak")).join("")}
          ${app.speakConvBusy ? `<div class="chat-msg assistant"><div class="chat-bubble typing" id="ai-typing">${U.esc(app.aiWaitMsg || "Il Coach sta preparando risposta e locuzioni C1...")}</div></div>` : ""}
        </div>

        ${suggestions.length ? `
          <div class="sugg-strip">
            <span class="sugg-label">💡 Risposte consigliate (da base a C1 madrelingua — tocca o premi ➤):</span>
            <div class="sugg-chips">
              ${suggestions.map((s) => `
                <div class="sugg-chip-wrap">
                  <button class="sugg-chip" data-action="use-suggestion" data-target="speak" data-text="${U.esc(s)}">
                    ${U.esc(s)}
                  </button>
                  <button class="sugg-send-btn" data-action="send-suggestion" data-target="speak" data-text="${U.esc(s)}" title="Invia subito" aria-label="Invia subito">
                    ${U.icon("send", 13)}
                  </button>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="chat-composer">
          <button class="mic-fab ${speech.listening ? "recording" : ""}" data-action="speak-conv-mic" title="Parla col microfono" aria-label="Parla col microfono">
            ${U.icon(speech.listening ? "stop" : "mic", 20)}
          </button>
          <input id="speak-conv-input" type="text" class="text-input" placeholder="Parla col microfono o scrivi in inglese..." autocomplete="off"/>
          <button class="send-btn" data-action="speak-conv-send" aria-label="Invia">
            ${U.icon("send", 19)}
          </button>
        </div>

        ${sp.model ? `
          <details class="model-answer" style="margin-top:10px">
            <summary>Vedi e ascolta la risposta modello dell'unità</summary>
            <div class="model-body">
              <p>${U.esc(sp.model)}</p>
              <button class="btn btn-secondary btn-xs" data-action="tts" data-text="${U.esc(sp.model)}">
                ${U.icon("vol", 15)} Ascolta risposta modello
              </button>
            </div>
          </details>
        ` : ""}
      </div>
    `;
  }

  /* ---------- 2.7 UNIT CONVERSATION (Role-play) ---------- */
  function initUnitConv(unit) {
    const c = unit.conversation;
    app.unitConvTurn = 0;
    const firstStep = (c.offline && c.offline[0]) || {};
    const firstBot = firstStep.bot || "Hello! Ready to practise together?";
    app.unitConvLog = [{
      role: "assistant",
      text: firstBot,
      translationIt: "Ciao! Sei pronto/a a fare pratica insieme in questo scenario?",
      coaching: null,
      correctionIt: "",
      suggestions: firstStep.hint
        ? [firstStep.hint, "Yes, I'm ready! Let's get started.", "Could you repeat that slowly, please?"]
        : ["Yes, I'm ready! Let's get started.", "Hello! Nice to meet you.", "Could you help me, please?"],
      showTrans: false,
    }];
  }

  function renderUnitConversation(unit) {
    const c = unit.conversation;
    if (!app.unitConvLog.length) initUnitConv(unit);
    const step = (c.offline || [])[app.unitConvTurn];
    const lastAssist = [...app.unitConvLog].reverse().find((m) => m.role === "assistant");
    const suggestions = (lastAssist && Array.isArray(lastAssist.suggestions) && lastAssist.suggestions.length)
      ? lastAssist.suggestions
      : (step && step.hint ? [step.hint] : []);

    return `
      <div class="sec-card conv-sec-card">
        <div class="conv-scenario-banner">
          <div class="row-between" style="flex-wrap:wrap;gap:6px">
            <span class="eyebrow">Role-play dell'unità ${unit.level}.${unit.order}</span>
            <div style="display:flex;gap:6px;align-items:center">
              <span class="gemini-cta-btn connected" title="Coach Madrelingua C1 attivo · senza chiave">✨ Coach C1 attivo</span>
              <div class="seg-ctrl xs">
                <button class="seg-btn ${app.unitConvMode === "offline" ? "active" : ""}" data-action="unit-conv-mode" data-mode="offline">Guidata</button>
                <button class="seg-btn ${app.unitConvMode === "ai" ? "active" : ""}" data-action="unit-conv-mode" data-mode="ai">AI Libera ✨</button>
              </div>
            </div>
          </div>
          <h4>${U.esc(c.scenario)}</h4>
          <p class="conv-goal">${U.icon("target", 15)} <b>Obiettivo:</b> ${U.esc(c.goal)}</p>
        </div>

        <div class="chat-stream" id="unit-chat-stream">
          ${app.unitConvLog.map((m, idx) => chatMsgHTML(m, idx, "unit")).join("")}
          ${app.unitConvBusy ? `<div class="chat-msg assistant"><div class="chat-bubble typing" id="ai-typing">${U.esc(app.aiWaitMsg || "Il tutor sta rispondendo...")}</div></div>` : ""}
        </div>

        ${suggestions.length ? `
          <div class="sugg-strip">
            <span class="sugg-label">💡 Risposte consigliate (da base a C1 madrelingua):</span>
            <div class="sugg-chips">
              ${suggestions.map((s) => `
                <div class="sugg-chip-wrap">
                  <button class="sugg-chip" data-action="use-suggestion" data-target="unit" data-text="${U.esc(s)}">
                    ${U.esc(s)}
                  </button>
                  <button class="sugg-send-btn" data-action="send-suggestion" data-target="unit" data-text="${U.esc(s)}" title="Invia subito" aria-label="Invia subito">
                    ${U.icon("send", 13)}
                  </button>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="chat-composer">
          <button class="mic-fab ${speech.listening ? "recording" : ""}" data-action="unit-conv-mic" title="Rispondi con la voce" aria-label="Rispondi con la voce">
            ${U.icon(speech.listening ? "stop" : "mic", 20)}
          </button>
          <input id="unit-conv-input" type="text" class="text-input" placeholder="Parla col microfono o scrivi in inglese..." autocomplete="off"/>
          <button class="send-btn" data-action="unit-conv-send" aria-label="Invia">
            ${U.icon("send", 19)}
          </button>
        </div>

        <div class="sec-footer">
          <button class="btn btn-secondary btn-block" data-action="finish-unit">
            ${U.icon("trophy", 18)} Concludi Unità ${unit.level}.${unit.order} e torna al Percorso
          </button>
        </div>
      </div>
    `;
  }

  /* Messaggio chat unificato: il tutor continua la conversazione E sotto mostra sempre
     "💡 Meglio dire così" (Correzione grammaticale + Locuzione da madrelingua C1) */
  function chatMsgHTML(m, idx, target) {
    if (m.role === "user") {
      return `
        <div class="chat-msg user">
          <div class="chat-user-col">
            <div class="chat-bubble"><div class="chat-text">${U.md(m.text)}</div></div>
          </div>
        </div>`;
    }
    const plain = stripCorrection(m.text);
    const isItalian = target === "chat" && app.chatMode === "grammar";
    const c = m.coaching;

    let coachHtml = "";
    if (c && !isItalian) {
      coachHtml = `
        <div class="coach-better-card">
          <div class="coach-better-hdr">💡 Meglio dire così</div>
          ${c.hasError ? `
            <div class="coach-sec grammar-err">
              <div class="coach-sec-lbl">✏️ Correzione grammaticale / ortografica:</div>
              <div class="user-corr-wrong">✗ Hai detto: <s>${U.esc(c.original)}</s></div>
              <div class="user-corr-right">
                ✓ <b>${U.esc(c.corrected)}</b>
                <button class="tts-chip" data-action="tts" data-text="${U.esc(c.corrected)}" aria-label="Ascolta frase corretta">${U.icon("vol", 12)} Ascolta</button>
              </div>
              ${c.explanationIt ? `<div class="user-corr-expl">${U.md(c.explanationIt)}</div>` : ""}
            </div>
          ` : `
            <div class="coach-sec grammar-ok">✓ <b>Grammatica corretta!</b> Nessun errore nella tua frase.</div>
          `}
          ${c.nativeIdiomEn ? `
            <div class="coach-sec native-c1">
              <div class="coach-sec-lbl">🇬🇧 Locuzione da madrelingua (verso il C1):</div>
              <div class="coach-c1-line">
                <b>“${U.esc(c.nativeIdiomEn)}”</b>
                <button class="tts-chip" data-action="tts" data-text="${U.esc(c.nativeIdiomEn)}" aria-label="Ascolta locuzione C1">${U.icon("vol", 12)} Ascolta</button>
                <button class="tts-chip" data-action="tts-slow" data-text="${U.esc(c.nativeIdiomEn)}">0.7×</button>
              </div>
              ${c.nativeIdiomExplainIt ? `<div class="coach-c1-note">${U.md(c.nativeIdiomExplainIt)}</div>` : ""}
            </div>
          ` : ""}
        </div>`;
    } else if (m.correctionIt) {
      coachHtml = `<div class="chat-corr-box">💡 <b>Meglio dire così:</b> ${U.md(m.correctionIt)}</div>`;
    }

    return `
      <div class="chat-msg assistant">
        <div class="chat-bubble">
          <div class="chat-text">${U.md(m.text)}</div>
          ${m.showTrans && m.translationIt ? `<div class="chat-trans-box">🇮🇹 ${U.esc(m.translationIt)}</div>` : ""}
          ${coachHtml}
          <div class="chat-tools">
            <button class="tts-chip" data-action="tts" data-text="${U.esc(plain)}">${U.icon("vol", 14)} Ascolta</button>
            <button class="tts-chip" data-action="tts-slow" data-text="${U.esc(plain)}">0.7×</button>
            ${isItalian ? "" : `
              <button class="tts-chip ${m.showTrans ? "active" : ""}" data-action="toggle-msg-trans" data-target="${target}" data-idx="${idx}" ${m.translating ? "disabled" : ""}>
                🇮🇹 ${m.translating ? "Traduzione..." : m.showTrans ? "Nascondi traduzione" : "Traduci in italiano"}
              </button>`}
          </div>
        </div>
      </div>`;
  }

  /* Messaggio di attesa quando Pollinations applica il limite gratuito: aggiorna solo il fumetto, senza ri-renderizzare */
  let aiWaitTimer = null;
  function showAiWait(sec) {
    clearInterval(aiWaitTimer);
    let left = sec;
    const tick = () => {
      app.aiWaitMsg = left > 0 ? `⏳ Server AI gratuito occupato, riprovo tra ${left}s...` : "Il tutor sta rispondendo...";
      const el = document.getElementById("ai-typing");
      if (el) el.textContent = app.aiWaitMsg;
      if (left-- <= 0) clearInterval(aiWaitTimer);
    };
    tick();
    aiWaitTimer = setInterval(tick, 1000);
  }
  function clearAiWait() {
    clearInterval(aiWaitTimer);
    app.aiWaitMsg = "";
  }

  function stripCorrection(text) {
    return String(text || "").split(/💡|✨/)[0].trim();
  }

  /* =========================================================
     3. STANDALONE CONVERSATION HUB (AI + Offline Tutor)
     ========================================================= */
  function initChatIfNeeded() {
    if (!app.chatLevel) app.chatLevel = store.state.currentLevel || "A1";
    if (!app.chatMessages.length) {
      const m = ai.MODES.find((x) => x.id === app.chatMode) || ai.MODES[0];
      app.chatMessages = [{
        role: "assistant",
        text: m.starter,
        translationIt: m.starterIt || "",
        correctionIt: "",
        suggestions: (m.starterSuggestions || m.suggestions || []).slice(0, 3),
        showTrans: false,
      }];
    }
  }

  function renderChat() {
    initChatIfNeeded();
    const curMode = ai.MODES.find((x) => x.id === app.chatMode) || ai.MODES[0];
    const lastAssist = [...app.chatMessages].reverse().find((m) => m.role === "assistant");
    const suggestions = (lastAssist && Array.isArray(lastAssist.suggestions) && lastAssist.suggestions.length)
      ? lastAssist.suggestions.slice(0, 3)
      : (curMode.starterSuggestions || curMode.suggestions || []).slice(0, 3);

    return `
      <div class="view chat-view">
        <div class="chat-header-card">
          <div class="row-between" style="align-items:flex-start;gap:8px">
            <div>
              <span class="eyebrow">✨ Tutor AI illimitato · Pollinations AI, senza chiave</span>
              <h2>Conversa con il Tutor</h2>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
              <span class="gemini-cta-btn connected" title="Nessuna registrazione, nessuna chiave">✨ AI attiva · gratis</span>
              <select id="chat-level-select" class="select-pill" aria-label="Livello conversazione">
                ${["A1", "A2", "B1", "B2", "C1"].map((L) => `<option value="${L}" ${app.chatLevel === L ? "selected" : ""}>Livello ${L}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="mode-chips">
            ${ai.MODES.map((m) => `
              <button class="mode-chip ${app.chatMode === m.id ? "active" : ""}" data-action="select-chat-mode" data-mode="${m.id}">
                ${U.esc(m.title)}
              </button>
            `).join("")}
          </div>
          <div class="row-between" style="margin-top:4px">
            <p class="mode-desc" style="margin:0">${U.esc(curMode.sub)}</p>
            <button class="btn btn-ghost btn-xs" data-action="chat-clear">
              ${U.icon("refresh", 13)} Nuova chat
            </button>
          </div>
        </div>

        <div class="chat-stream standalone" id="main-chat-stream">
          ${app.chatMessages.map((m, idx) => chatMsgHTML(m, idx, "chat")).join("")}
          ${app.chatBusy ? `<div class="chat-msg assistant"><div class="chat-bubble typing" id="ai-typing">${U.esc(app.aiWaitMsg || "Il tutor sta scrivendo...")}</div></div>` : ""}
        </div>

        ${suggestions.length ? `
          <div class="sugg-strip">
            <span class="sugg-label">💡 Cosa puoi rispondere (tocca per modificare o ➤ per inviare):</span>
            <div class="sugg-chips">
              ${suggestions.map((s) => `
                <div class="sugg-chip-wrap">
                  <button class="sugg-chip" data-action="use-suggestion" data-target="chat" data-text="${U.esc(s)}">
                    ${U.esc(s)}
                  </button>
                  <button class="sugg-send-btn" data-action="send-suggestion" data-target="chat" data-text="${U.esc(s)}" title="Invia subito" aria-label="Invia subito">
                    ${U.icon("send", 13)}
                  </button>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="chat-composer">
          <button class="mic-fab ${speech.listening ? "recording" : ""}" data-action="chat-mic" title="Parla in inglese" aria-label="Parla in inglese">
            ${U.icon(speech.listening ? "stop" : "mic", 20)}
          </button>
          <input id="chat-input" type="text" class="text-input"
            placeholder="${app.chatMode === "grammar" ? "Fai una domanda di grammatica in italiano..." : "Tocca il microfono, scegli un suggerimento o scrivi..."}"
            autocomplete="off"/>
          <button class="send-btn" data-action="chat-send" aria-label="Invia messaggio">
            ${U.icon("send", 19)}
          </button>
        </div>
      </div>
    `;
  }

  /* =========================================================
     4. REVIEW & REFERENCE VIEW (SRS + 600+ Dictionary + Irregular Verbs)
     ========================================================= */
  function renderReview() {
    const due = store.dueCards();
    const totalCards = store.allCards().length;

    return `
      <div class="view review-view">
        <div class="sec-header">
          <span class="eyebrow">Memoria a lungo termine</span>
          <h2>Ripasso, Dizionario & Verbi</h2>
          <div class="seg-ctrl mt-sm">
            <button class="seg-btn ${app.reviewTab === "srs" ? "active" : ""}" data-action="review-tab" data-rtab="srs">
              Flashcard (${due.length})
            </button>
            <button class="seg-btn ${app.reviewTab === "dict" ? "active" : ""}" data-action="review-tab" data-rtab="dict">
              Vocabolario A1–C1
            </button>
            <button class="seg-btn ${app.reviewTab === "verbs" ? "active" : ""}" data-action="review-tab" data-rtab="verbs">
              Verbi Irregolari
            </button>
          </div>
        </div>

        ${app.reviewTab === "srs" ? renderSrsDeck(due, totalCards) : ""}
        ${app.reviewTab === "dict" ? renderCourseDictionary() : ""}
        ${app.reviewTab === "verbs" ? renderIrregularVerbs() : ""}
      </div>
    `;
  }

  function renderSrsDeck(due, totalCards) {
    const card = due[0];
    return `
      <div class="sec-card">
        ${card ? `
          <div class="row-between mb-sm">
            <span class="eyebrow">Da ripassare oggi: ${due.length} carte</span>
            <span class="lv-pill lv-${card.level || "A1"}">${card.level || "A1"}</span>
          </div>
          <div class="flashcard ${app.reviewFlipped ? "flipped" : ""}" data-action="flip-review">
            <div class="fc-face fc-front">
              <span class="fc-hint">Come si dice in italiano? (Tocca per girare)</span>
              <strong class="fc-word">${U.esc(card.en)}</strong>
              ${card.ex ? `<p class="fc-ex">"${U.esc(card.ex)}"</p>` : ""}
            </div>
            <div class="fc-face fc-back">
              <span class="fc-hint">Traduzione</span>
              <strong class="fc-word">${U.esc(card.it)}</strong>
              <p class="fc-sub">${U.esc(card.en)}</p>
              ${card.ex ? `<p class="fc-ex">"${U.esc(card.ex)}"</p>` : ""}
            </div>
          </div>
          <div class="center-row my-sm">
            <button class="btn btn-secondary btn-sm" data-action="tts" data-text="${U.esc(card.en + ". " + (card.ex || ""))}">
              ${U.icon("vol", 17)} Ascolta pronuncia
            </button>
          </div>
          <div class="srs-grade-grid">
            <button class="srs-btn g0" data-action="srs-grade" data-key="${U.esc(card.key)}" data-g="0">
              <strong>Non la sapevo</strong><small>Ripeti subito</small>
            </button>
            <button class="srs-btn g1" data-action="srs-grade" data-key="${U.esc(card.key)}" data-g="1">
              <strong>Difficile</strong><small>Tra 1–2 gg</small>
            </button>
            <button class="srs-btn g2" data-action="srs-grade" data-key="${U.esc(card.key)}" data-g="2">
              <strong>Bene</strong><small>Intervallo standard</small>
            </button>
            <button class="srs-btn g3" data-action="srs-grade" data-key="${U.esc(card.key)}" data-g="3">
              <strong>Facile</strong><small>Intervallo lungo</small>
            </button>
          </div>
        ` : `
          <div class="empty-state">
            <h3>${totalCards ? "Hai completato tutto il ripasso di oggi!" : "Il tuo mazzo di ripasso è vuoto"}</h3>
            <p>${totalCards
              ? `Hai ${totalCards} parole nel tuo mazzo personale. Torna domani o aggiungi nuove parole dal livello ${store.state.currentLevel}.`
              : "Le parole vengono aggiunte automaticamente man mano che studi le unità, oppure puoi caricare subito quelle del tuo livello qui sotto."}</p>
            <button class="btn btn-primary" data-action="seed-level-vocab">
              ${U.icon("plus", 17)} Carica parole del livello ${store.state.currentLevel}
            </button>
          </div>
        `}

        <details class="mt-md">
          <summary class="add-word-summary">+ Aggiungi una parola o frase personale al mazzo</summary>
          <div class="add-word-form">
            <input id="custom-en" type="text" class="text-input" placeholder="Inglese (es. serendipity)"/>
            <input id="custom-it" type="text" class="text-input" placeholder="Italiano (es. colpo di fortuna inatteso)"/>
            <input id="custom-ex" type="text" class="text-input" placeholder="Frase di esempio (opzionale)"/>
            <button class="btn btn-secondary btn-sm" data-action="add-custom-card">Salva flashcard</button>
          </div>
        </details>
      </div>
    `;
  }

  function renderCourseDictionary() {
    const q = (app.dictQuery || "").toLowerCase().trim();
    const lv = app.dictLevel || "ALL";
    const all = [];
    store.allUnits().forEach((u) => {
      if (lv !== "ALL" && u.level !== lv) return;
      (u.vocabulary || []).forEach((v) => {
        if (!q || v.en.toLowerCase().includes(q) || v.it.toLowerCase().includes(q)) {
          all.push({ ...v, level: u.level, unitId: u.id });
        }
      });
    });

    return `
      <div class="sec-card">
        <div class="dict-filters">
          <input id="dict-search" type="search" class="text-input" placeholder="Cerca tra ${all.length} parole in inglese o italiano..." value="${U.esc(app.dictQuery)}"/>
          <div class="lv-filter-row">
            ${["ALL", "A1", "A2", "B1", "B2", "C1"].map((L) => `
              <button class="chip-btn ${lv === L ? "active" : ""}" data-action="dict-lv" data-lv="${L}">${L === "ALL" ? "Tutti" : L}</button>
            `).join("")}
          </div>
        </div>
        <div class="vocab-list compact">
          ${all.slice(0, 120).map((v) => `
            <div class="vocab-item">
              <div class="vocab-main">
                <div class="vocab-en"><span class="lv-pill xs lv-${v.level}">${v.level}</span> ${U.esc(v.en)}</div>
                <div class="vocab-it">${U.esc(v.it)}</div>
                ${v.ex ? `<div class="vocab-ex">"${U.esc(v.ex)}"</div>` : ""}
              </div>
              <button class="tts-btn" data-action="tts" data-text="${U.esc(v.en + ". " + (v.ex || ""))}" aria-label="Ascolta">
                ${U.icon("vol", 16)}
              </button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderIrregularVerbs() {
    const q = (app.verbQuery || "").toLowerCase().trim();
    const rows = IRREGULAR_VERBS.filter((r) => !q || r.some((c) => c.toLowerCase().includes(q)));
    return `
      <div class="sec-card">
        <input id="verb-search" type="search" class="text-input mb-sm" placeholder="Cerca verbo (es. go, went, bought, prendere...)" value="${U.esc(app.verbQuery)}"/>
        <div class="table-scroll">
          <table class="g-table verbs-table">
            <thead>
              <tr><th>Base</th><th>Past simple</th><th>Participio</th><th>Italiano</th><th></th></tr>
            </thead>
            <tbody>
              ${rows.map(([b, ps, pp, it]) => `
                <tr>
                  <td><b>${U.esc(b)}</b></td>
                  <td>${U.esc(ps)}</td>
                  <td>${U.esc(pp)}</td>
                  <td>${U.esc(it)}</td>
                  <td>
                    <button class="tts-btn sm" data-action="tts" data-text="${U.esc(`${b}, ${ps.replace(/\/.*\//, "")}, ${pp.replace(/\/.*\//, "")}`)}" aria-label="Ascolta paradigma">
                      ${U.icon("vol", 15)}
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* =========================================================
     5. PROFILE, SETTINGS & IPHONE 15 PLUS INSTALL GUIDE
     ========================================================= */
  function renderProfile() {
    const s = store.state;
    const set = s.settings;
    const allU = store.allUnits();
    const doneU = allU.filter((u) => store.isUnitDone(u.id)).length;

    return `
      <div class="view profile-view">
        <!-- Stats summary -->
        <section class="sec-card">
          <div class="row-between">
            <div>
              <span class="eyebrow">I tuoi progressi</span>
              <h2>${s.name ? U.esc(s.name) : "Il tuo Profilo"}</h2>
            </div>
            <button class="btn btn-secondary btn-xs" data-action="open-placement">${U.icon("target", 15)} Test di livello</button>
          </div>

          <div class="stats-grid">
            <div class="stat-box"><strong>${s.xp || 0}</strong><span>XP Totali</span></div>
            <div class="stat-box"><strong>${s.streak || 0} gg</strong><span>Costanza</span></div>
            <div class="stat-box"><strong>${doneU}/${allU.length}</strong><span>Unità finite</span></div>
            <div class="stat-box"><strong>${store.allCards().length}</strong><span>Flashcard</span></div>
          </div>

          <h4 class="sub-title mt-md">Avanzamento per livello CEFR</h4>
          <div class="lv-prog-list">
            ${["A1", "A2", "B1", "B2", "C1"].map((L) => {
              const lu = store.byLevel(L);
              const d = lu.filter((u) => store.isUnitDone(u.id)).length;
              const pct = lu.length ? Math.round((d / lu.length) * 100) : 0;
              return `
                <div class="lv-prog-row">
                  <span class="lv-pill lv-${L}">${L}</span>
                  <div class="prog-bar"><i style="width:${pct}%"></i></div>
                  <span class="lv-prog-num">${d}/${lu.length}</span>
                </div>
              `;
            }).join("")}
          </div>
        </section>

        <!-- Pollinations AI (senza chiave) + Opzione Turbo 0.3s -->
        <section class="sec-card">
          <div class="row-between" style="flex-wrap:wrap;gap:6px">
            <span class="eyebrow">Speaking & Conversazione C1 · Versione v7</span>
            <button class="btn btn-secondary btn-xs" data-action="force-app-update">🔄 Aggiorna app (v7)</button>
          </div>
          <h3>Coach Madrelingua C1 · Pollinations AI</h3>
          <p class="muted-p">
            Il Coach C1 è <b>già attivo senza chiave e senza registrazione</b> (con analisi grammaticale parola per parola: reggenza verbale, preposizioni, possessivi <i>his/her</i>, tempi verbali e locuzioni C1 da madrelingua).
          </p>
          <div class="btn-row" style="flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" data-action="test-ai">${U.icon("spark", 15)} Prova correzione C1</button>
          </div>
          <div id="ai-test-status" class="muted-p" style="margin-top:8px"></div>

          <details class="model-answer" style="margin-top:10px">
            <summary>⚡ Opzionale: Risposta istantanea in 0,3s (zero attese di 45s)</summary>
            <div class="model-body">
              <p style="font-size:0.82rem;margin-bottom:8px">
                Senza chiave Pollinations AI è gratuito ma impone circa 1 risposta ogni 45s sulla stessa rete. Se vuoi risposte <b>istantanee in 0,3 secondi</b> con <b>Llama-3.3-70B</b> (14.400 messaggi gratis/giorno), puoi incollare facoltativamente una chiave gratuita <b>Groq</b> (<code>gsk_...</code> da <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a>) o <b>Gemini</b> (<code>AIza...</code>):
              </p>
              <div class="input-row">
                <input id="set-turbo-key" type="password" class="text-input" placeholder="Opzionale: gsk_... oppure AIza..." value="${U.esc(set.turboKey || "")}" autocomplete="off"/>
                <button class="btn btn-secondary btn-sm" data-action="save-turbo-key">Salva</button>
              </div>
            </div>
          </details>
        </section>

        <!-- Voice & Study Settings -->
        <section class="sec-card">
          <span class="eyebrow">Preferenze audio & studio</span>
          <h3>Voce del Tutor & Pronuncia</h3>
          <div class="settings-list">
            <div class="set-row">
              <div>
                <strong>Il tuo nome</strong>
                <small>Mostrato nel saluto iniziale</small>
              </div>
              <input id="set-user-name" type="text" class="text-input sm-input" placeholder="Il tuo nome" value="${U.esc(s.name || "")}"/>
            </div>

            <div class="set-row">
              <div>
                <strong>Voce inglese del Tutor</strong>
                <small>Voci naturali (pitch 1.0), ordinate per qualità: prima Premium/Avanzate, poi Ava, Samantha, Daniel. Nei Listening la seconda persona usa automaticamente una voce diversa.</small>
              </div>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                <select id="set-voice-select" class="select-pill" style="max-width:210px">
                  <option value="" ${!set.voiceName ? "selected" : ""}>Automatica (Più naturale)</option>
                  ${speech.getEnglishVoices().map((v) => `
                    <option value="${U.esc(v.name)}" ${set.voiceName === v.name ? "selected" : ""}>
                      ${speech.voiceQuality(v) === "Premium" || speech.voiceQuality(v) === "Avanzata" ? "⭐ " : ""}${U.esc(v.name.replace(/^(com\.apple\.|Microsoft |Google )/, "").replace(/English.*$/, "").trim() || v.name)} (${v.lang.toUpperCase()})${speech.voiceQuality(v) ? " · " + speech.voiceQuality(v) : ""}
                    </option>
                  `).join("")}
                </select>
                <button class="btn btn-secondary btn-xs" data-action="test-voice">${U.icon("vol", 14)} Prova</button>
              </div>
            </div>

            <div class="hint-strip" style="margin:6px 0 10px">
              <span>💡 <b>Consiglio per iPhone:</b> Per avere voci umane da studio (stessa qualità di Siri), apri <i>Impostazioni iPhone → Accessibilità → Contenuti letti ad alta voce → Voci → Inglese</i> e tocca la nuvoletta su <b>Samantha (Avanzata)</b>, <b>Ava (Premium)</b> o <b>Daniel (Avanzato)</b>. L'app le userà automaticamente!</span>
            </div>

            <div class="set-row">
              <div>
                <strong>Accento voce inglese</strong>
                <small>Usato se non selezioni una voce specifica</small>
              </div>
              <div class="seg-ctrl xs">
                <button class="seg-btn ${set.accent === "en-US" ? "active" : ""}" data-action="set-accent" data-val="en-US">🇺🇸 US</button>
                <button class="seg-btn ${set.accent === "en-GB" ? "active" : ""}" data-action="set-accent" data-val="en-GB">🇬🇧 UK</button>
              </div>
            </div>

            <div class="set-row">
              <div>
                <strong>Velocità voce (${set.rate}×)</strong>
                <small>Puoi anche usare il tasto 0.7× su ogni frase</small>
              </div>
              <input id="set-rate" type="range" min="0.75" max="1.15" step="0.05" value="${set.rate}"/>
            </div>

            <div class="set-row">
              <div>
                <strong>Leggi ad alta voce le risposte del tutor</strong>
                <small>Pronuncia automatica in chat</small>
              </div>
              <input id="set-autospeak" type="checkbox" class="ios-switch" ${set.autoSpeak ? "checked" : ""}/>
            </div>

            <div class="set-row">
              <div>
                <strong>Sblocca tutte le 46 unità liberamente</strong>
                <small>Salta a qualsiasi unità da A1 a C1 senza vincoli</small>
              </div>
              <input id="set-unlockall" type="checkbox" class="ios-switch" ${set.unlockAll ? "checked" : ""}/>
            </div>

            <div class="set-row">
              <div>
                <strong>Obiettivo giornaliero</strong>
                <small>XP al giorno</small>
              </div>
              <select id="set-goal" class="select-pill">
                ${[30, 50, 80, 120].map((g) => `<option value="${g}" ${s.dailyGoal === g ? "selected" : ""}>${g} XP</option>`).join("")}
              </select>
            </div>

            <div class="set-row">
              <div>
                <strong>Tema interfaccia</strong>
                <small>Segue iOS oppure fisso</small>
              </div>
              <div class="seg-ctrl xs">
                <button class="seg-btn ${set.theme === "auto" ? "active" : ""}" data-action="set-theme" data-val="auto">Auto</button>
                <button class="seg-btn ${set.theme === "light" ? "active" : ""}" data-action="set-theme" data-val="light">Chiaro</button>
                <button class="seg-btn ${set.theme === "dark" ? "active" : ""}" data-action="set-theme" data-val="dark">Scuro</button>
              </div>
            </div>
          </div>
        </section>

        <!-- iPhone 15 Plus Installation & Backup Guide -->
        <section class="sec-card">
          <span class="eyebrow">Salvataggio & Installazione</span>
          <h3>I tuoi progressi e l'icona su iPhone</h3>
          <p class="muted-p" style="margin-bottom:10px">
            I tuoi progressi (precaricati dal backup del 25/11/2026: unità, punteggi, flashcard SRS, XP e streak) <b>si salvano automaticamente sul tuo iPhone</b> a ogni esercizio. Esporta un backup ogni tanto: se cancelli i dati di Safari, lo reimporti qui.
          </p>
          <ol class="install-steps">
            <li>Apri questo indirizzo in <b>Safari</b> sul tuo iPhone 15 Plus.</li>
            <li>Tocca il pulsante <b>Condividi</b> (il quadrato con la freccia verso l'alto in basso al centro).</li>
            <li>Scorri e tocca <b>"Aggiungi alla schermata Home"</b> → <b>Aggiungi</b>. L'app si aprirà a tutto schermo con la sua icona e funzionerà anche offline!</li>
          </ol>
          <div class="btn-row mt-sm" style="flex-wrap:wrap">
            <button class="btn btn-primary btn-xs" data-action="export-progress">⬇︎ Esporta backup (.json)</button>
            <button class="btn btn-secondary btn-xs" data-action="trigger-import">⬆︎ Importa backup</button>
            <button class="btn btn-secondary btn-xs" data-action="restore-preload">↺ Ripristina backup 25/11</button>
            <input type="file" id="backup-file-input" accept=".json,application/json" style="display:none"/>
            <button class="btn btn-ghost btn-xs" data-action="reset-progress">${U.icon("trash", 14)} Azzera dati</button>
          </div>
        </section>
      </div>
    `;
  }

  /* =========================================================
     6. ONBOARDING & PLACEMENT TEST MODAL
     ========================================================= */
  function openPlacementModal(isFirstRun = false) {
    let step = isFirstRun ? -1 : 0; /* -1 = welcome screen, 0..9 = questions, 10 = result */
    let scores = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 };

    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.id = "placement-modal";

    function calcRecommendedLevel() {
      let rec = "A1";
      if (scores.A1 >= 2) rec = "A2";
      if (scores.A1 >= 2 && scores.A2 >= 2) rec = "B1";
      if (scores.A2 >= 2 && scores.B1 >= 2) rec = "B2";
      if (scores.B1 >= 2 && scores.B2 >= 2 && scores.C1 >= 1) rec = "C1";
      return rec;
    }

    function draw() {
      if (step === -1) {
        modal.innerHTML = `
          <div class="modal-sheet">
            <span class="eyebrow">Benvenuto su English Path</span>
            <h2>Da A1 a C1 sul tuo iPhone</h2>
            <p class="muted-p">46 unità complete con Grammatica, Vocabolario, Esercizi, Reading, Listening a due voci, Speaking con riconoscimento vocale e Conversazione con tutor AI.</p>
            <label class="f-label" for="onb-name">Come ti chiami? (opzionale)</label>
            <input id="onb-name" type="text" class="text-input mb-sm" placeholder="Es. Marco" value="${U.esc(store.state.name || "")}"/>
            <p class="f-label">Da dove vuoi iniziare?</p>
            <div class="btn-stack">
              <button class="btn btn-primary btn-block" id="onb-start-a1">Inizia dalle basi (Livello A1)</button>
              <button class="btn btn-secondary btn-block" id="onb-take-test">${U.icon("target", 17)} Fai il Test di livello (2 minuti)</button>
            </div>
          </div>
        `;
        modal.querySelector("#onb-start-a1").onclick = () => {
          const n = modal.querySelector("#onb-name").value.trim();
          if (n) store.state.name = n;
          store.state.onboarded = true;
          store.state.currentLevel = "A1";
          store.save();
          modal.remove();
          render();
        };
        modal.querySelector("#onb-take-test").onclick = () => {
          const n = modal.querySelector("#onb-name").value.trim();
          if (n) store.state.name = n;
          step = 0;
          draw();
        };
        return;
      }

      if (step < PLACEMENT_QUESTIONS.length) {
        const pq = PLACEMENT_QUESTIONS[step];
        modal.innerHTML = `
          <div class="modal-sheet">
            <div class="row-between">
              <span class="eyebrow">Test di livello · ${step + 1} / ${PLACEMENT_QUESTIONS.length}</span>
              <span class="lv-pill lv-${pq.lv}">${pq.lv}</span>
            </div>
            <h3 class="ex-prompt">${U.esc(pq.q)}</h3>
            <div class="choice-list">
              ${pq.options.map((opt, idx) => `
                <button class="choice-btn" data-ans="${idx}">
                  <span class="choice-letter">${String.fromCharCode(65 + idx)}</span>
                  <span>${U.esc(opt)}</span>
                </button>
              `).join("")}
            </div>
            <button class="btn btn-ghost btn-sm mt-sm" id="pl-cancel">Chiudi</button>
          </div>
        `;
        modal.querySelectorAll("[data-ans]").forEach((btn) => {
          btn.onclick = () => {
            if (Number(btn.dataset.ans) === pq.answer) scores[pq.lv]++;
            step++;
            draw();
          };
        });
        modal.querySelector("#pl-cancel").onclick = () => {
          store.state.onboarded = true;
          store.save();
          modal.remove();
        };
        return;
      }

      const recLv = calcRecommendedLevel();
      modal.innerHTML = `
        <div class="modal-sheet center-card">
          <span class="lv-badge lv-${recLv}">Livello consigliato: ${recLv}</span>
          <h2>${LEVEL_META[recLv].name}</h2>
          <p class="muted-p">${LEVEL_META[recLv].desc} Puoi comunque cambiare livello in qualsiasi momento dalla barra A1–C1.</p>
          <button class="btn btn-primary btn-block" id="pl-confirm">Imposta livello ${recLv} e inizia</button>
        </div>
      `;
      modal.querySelector("#pl-confirm").onclick = () => {
        store.state.onboarded = true;
        store.state.currentLevel = recLv;
        store.save();
        modal.remove();
        U.confetti();
        render();
      };
    }

    document.body.appendChild(modal);
    draw();
  }

  /* =========================================================
     7. RENDER & EVENT DELEGATION
     ========================================================= */
  function render() {
    refreshHeader();
    const container = U.$("#app-main");
    if (!container) return;
    if (app.tab === "path") container.innerHTML = renderPath();
    else if (app.tab === "unit") container.innerHTML = renderUnit();
    else if (app.tab === "chat") container.innerHTML = renderChat();
    else if (app.tab === "review") container.innerHTML = renderReview();
    else if (app.tab === "profile") container.innerHTML = renderProfile();

    bindDynamicInputs();
    scrollChatsToBottom();
  }

  function scrollChatsToBottom() {
    ["#speak-chat-stream", "#unit-chat-stream", "#main-chat-stream"].forEach((sel) => {
      const el = U.$(sel);
      if (el) el.scrollTop = el.scrollHeight;
    });
  }

  function bindDynamicInputs() {
    const exIn = U.$("#ex-text-input");
    if (exIn) {
      exIn.oninput = (e) => { app.exState.input = e.target.value; };
      exIn.onkeydown = (e) => { if (e.key === "Enter") handleAction("ex-check"); };
    }

    U.$$(".dict-input").forEach((inp) => {
      inp.oninput = (e) => { app.dictationInputs[inp.dataset.di] = e.target.value; };
    });

    const spIn = U.$("#speak-conv-input");
    if (spIn) spIn.onkeydown = (e) => { if (e.key === "Enter") handleAction("speak-conv-send"); };

    const ucIn = U.$("#unit-conv-input");
    if (ucIn) ucIn.onkeydown = (e) => { if (e.key === "Enter") handleAction("unit-conv-send"); };

    const chIn = U.$("#chat-input");
    if (chIn) chIn.onkeydown = (e) => { if (e.key === "Enter") handleAction("chat-send"); };

    const chLv = U.$("#chat-level-select");
    if (chLv) chLv.onchange = (e) => { app.chatLevel = e.target.value; };

    const dictS = U.$("#dict-search");
    if (dictS) {
      dictS.oninput = (e) => {
        app.dictQuery = e.target.value;
        const pos = dictS.selectionStart;
        render();
        const again = U.$("#dict-search");
        if (again) { again.focus(); again.setSelectionRange(pos, pos); }
      };
    }

    const verbS = U.$("#verb-search");
    if (verbS) {
      verbS.oninput = (e) => {
        app.verbQuery = e.target.value;
        const pos = verbS.selectionStart;
        render();
        const again = U.$("#verb-search");
        if (again) { again.focus(); again.setSelectionRange(pos, pos); }
      };
    }

    /* Profile settings listeners */
    const nameIn = U.$("#set-user-name");
    if (nameIn) nameIn.onchange = (e) => { store.state.name = e.target.value.trim(); store.save(); };

    const rateIn = U.$("#set-rate");
    if (rateIn) rateIn.onchange = (e) => { store.state.settings.rate = parseFloat(e.target.value); store.save(); render(); };

    const autoSp = U.$("#set-autospeak");
    if (autoSp) autoSp.onchange = (e) => { store.state.settings.autoSpeak = e.target.checked; store.save(); };

    const unl = U.$("#set-unlockall");
    if (unl) unl.onchange = (e) => { store.state.settings.unlockAll = e.target.checked; store.save(); U.toast(e.target.checked ? "Tutte le 46 unità sono ora sbloccate!" : "Progressione graduale attivata."); };

    const goalSel = U.$("#set-goal");
    if (goalSel) goalSel.onchange = (e) => { store.state.dailyGoal = parseInt(e.target.value, 10); store.save(); };

    const voiceSel = U.$("#set-voice-select");
    if (voiceSel) {
      voiceSel.onchange = (e) => {
        store.state.settings.voiceName = e.target.value;
        store.save();
        const chosen = speech.getEnglishVoices().find((v) => v.name === e.target.value);
        if (chosen && chosen.lang) {
          store.state.settings.accent = chosen.lang.startsWith("en-GB") ? "en-GB" : "en-US";
          store.save();
        }
      };
    }

    const importInp = U.$("#backup-file-input");
    if (importInp) {
      importInp.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            store.importJSON(ev.target.result);
            U.toast("Progressi ripristinati con successo!");
            U.sfx("done");
            U.confetti();
            render();
          } catch (err) {
            U.toast("File di backup non valido o danneggiato", "warn");
          }
        };
        reader.readAsText(file);
      };
    }
  }

  /* ---------- Central Action Handler ---------- */
  async function handleAction(action, el) {
    const unit = app.unitId ? store.getUnit(app.unitId) : null;

    switch (action) {
      case "select-level":
        store.state.currentLevel = el.dataset.lv;
        store.save();
        render();
        break;

      case "open-placement":
        openPlacementModal(false);
        break;

      case "toggle-msg-trans": {
        const idx = Number(el.dataset.idx);
        const t = el.dataset.target;
        const list = t === "speak" ? app.speakConvLog : (t === "unit" ? app.unitConvLog : app.chatMessages);
        const msg = list && list[idx];
        if (!msg) break;
        if (msg.translationIt || msg.showTrans) {
          msg.showTrans = !msg.showTrans;
          render();
          break;
        }
        msg.translating = true;
        render();
        try {
          msg.translationIt = await ai.translateToItalian(stripCorrection(msg.text));
          msg.showTrans = true;
        } catch (e) {
          U.toast("Traduzione non disponibile ora, riprova tra poco", "warn");
        }
        msg.translating = false;
        render();
        break;
      }

      case "use-suggestion": {
        const txt = el.dataset.text || "";
        const t = el.dataset.target;
        const inp = t === "speak" ? U.$("#speak-conv-input") : (t === "unit" ? U.$("#unit-conv-input") : U.$("#chat-input"));
        if (inp) {
          inp.value = txt;
          inp.focus();
        }
        break;
      }

      case "send-suggestion": {
        const txt = (el.dataset.text || "").trim();
        if (!txt) break;
        const t = el.dataset.target;
        if (t === "speak") sendSpeakCoachMessage(txt);
        else if (t === "unit") sendUnitConvMessage(txt);
        else sendStandaloneChat(txt);
        break;
      }

      case "open-unit":
        openUnit(el.dataset.id, "grammar");
        break;

      case "back-to-path":
        setTab("path");
        break;

      case "switch-unit-sec":
        speech.stop();
        app.unitSec = el.dataset.sec;
        render();
        U.$("#main-scroll").scrollTop = 0;
        break;

      case "complete-sec":
        if (unit) {
          store.markSection(unit.id, el.dataset.sec, 100);
          U.sfx("ok");
          if (el.dataset.next) {
            app.unitSec = el.dataset.next;
            render();
            U.$("#main-scroll").scrollTop = 0;
          } else {
            render();
          }
        }
        break;

      case "tts":
        speech.speak(el.dataset.text, { slow: false });
        break;

      case "tts-slow":
        speech.speak(el.dataset.text, { slow: true });
        break;

      case "speak-stop":
      case "speak-Stop":
        speech.stop();
        app.listenActiveLine = -1;
        render();
        break;

      /* Vocabulary */
      case "vocab-mode":
        app.vocabMode = el.dataset.mode;
        app.vocabIdx = 0;
        app.vocabFlipped = false;
        render();
        break;
      case "flip-vocab":
        app.vocabFlipped = !app.vocabFlipped;
        render();
        break;
      case "vocab-prev":
        if (app.vocabIdx > 0) { app.vocabIdx--; app.vocabFlipped = false; render(); }
        break;
      case "vocab-next":
        if (unit && app.vocabIdx < unit.vocabulary.length - 1) { app.vocabIdx++; app.vocabFlipped = false; render(); }
        break;

      /* Exercises */
      case "ex-pick-choice":
        app.exState.selected = Number(el.dataset.idx);
        render();
        break;
      case "ex-pick-word": {
        const cur = app.exState.items[app.exState.idx];
        const tok = cur.pool.find((x) => x.id === Number(el.dataset.id));
        if (tok && !tok.used) {
          tok.used = true;
          cur.picked.push(tok);
          render();
        }
        break;
      }
      case "ex-unpick-word": {
        const cur = app.exState.items[app.exState.idx];
        const pIdx = Number(el.dataset.pidx);
        const [removed] = cur.picked.splice(pIdx, 1);
        if (removed) removed.used = false;
        render();
        break;
      }
      case "ex-check": {
        const st = app.exState;
        if (!st || st.checked) return;
        const cur = st.items[st.idx];
        let ok = false, typo = false;
        if (cur.type === "choice") {
          if (st.selected == null) { U.toast("Seleziona una risposta!"); return; }
          ok = st.selected === cur.answer;
        } else if (cur.type === "fill" || cur.type === "translate") {
          if (!st.input.trim()) { U.toast("Scrivi la tua risposta!"); return; }
          const r = U.check(st.input, cur.answer);
          ok = r.ok; typo = r.typo;
        } else if (cur.type === "order") {
          if (!cur.picked.length) { U.toast("Tocca le parole per formare la frase!"); return; }
          const said = cur.picked.map((p) => p.w).join(" ");
          ok = U.norm(said) === U.norm(cur.answer);
        }
        st.checked = true;
        st.isCorrect = ok;
        st.isTypo = typo;
        if (ok) { st.correctCount++; store.addXP(4); U.sfx("ok"); } else { U.sfx("bad"); }
        render();
        break;
      }
      case "ex-next": {
        const st = app.exState;
        if (st.idx < st.items.length - 1) {
          st.idx++;
          st.input = "";
          st.selected = null;
          st.checked = false;
        } else {
          st.finished = true;
          const pct = Math.round((st.correctCount / st.items.length) * 100);
          store.markSection(unit.id, "exercises", pct);
          if (pct >= 70) { U.sfx("done"); U.confetti(); }
        }
        render();
        break;
      }
      case "ex-restart":
        initExercises(unit);
        render();
        break;

      /* Reading */
      case "read-ans":
        if (app.readChecked) return;
        app.readAnswers[Number(el.dataset.qi)] = Number(el.dataset.oi);
        render();
        break;
      case "read-check": {
        const qs = unit.reading.questions || [];
        if (Object.keys(app.readAnswers).length < qs.length) {
          U.toast("Rispondi a tutte le domande prima di verificare!");
          return;
        }
        app.readChecked = true;
        let sc = 0;
        qs.forEach((q, i) => { if (app.readAnswers[i] === q.answer) sc++; });
        store.markSection(unit.id, "reading", (sc / qs.length) * 100);
        U.sfx("ok");
        render();
        break;
      }

      /* Listening */
      case "listen-play": {
        const slow = el.dataset.slow === "1";
        speech.playDialogue(unit.listening.dialogue || [], {
          slow,
          onLine: (i) => { app.listenActiveLine = i; render(); },
          onDone: () => { app.listenActiveLine = -1; render(); },
        });
        break;
      }
      case "listen-line": {
        const idx = Number(el.dataset.idx);
        const line = unit.listening.dialogue[idx];
        if (line) {
          app.listenActiveLine = idx;
          render();
          speech.speak(line.text, {
            speaker: line.speaker,
            onEnd: () => { app.listenActiveLine = -1; render(); },
          });
        }
        break;
      }
      case "listen-toggle-blind":
        app.listenBlind = !app.listenBlind;
        render();
        break;
      case "listen-ans":
        if (app.listenChecked) return;
        app.listenAnswers[Number(el.dataset.qi)] = Number(el.dataset.oi);
        render();
        break;
      case "listen-check": {
        app.listenChecked = true;
        app.dictationChecked = true;
        store.markSection(unit.id, "listening", 100);
        U.sfx("ok");
        render();
        break;
      }

      /* Speaking */
      case "speak-prev":
        if (app.speakIdx > 0) { app.speakIdx--; render(); }
        break;
      case "speak-next":
        if (unit && app.speakIdx < unit.speaking.phrases.length - 1) { app.speakIdx++; render(); }
        break;
      case "speak-record-phrase": {
        if (speech.listening) { speech.stopListening(); render(); return; }
        const target = unit.speaking.phrases[app.speakIdx];
        speech.listen({
          onInterim: (txt) => {
            const cap = U.$("#speak-live-caption");
            if (cap) cap.textContent = `"${txt}"`;
          },
          onResult: (said) => {
            const diff = U.wordDiff(target, said);
            const pct = Math.round(diff.score * 100);
            app.speakResults[app.speakIdx] = { said, diff, pct };
            if (pct >= 70) { store.addXP(5); U.sfx("ok"); }
            render();
          },
          onError: (msg) => { U.toast(msg, "warn"); render(); },
          onEnd: () => render(),
        });
        render();
        break;
      }
      case "speak-check-typed": {
        const inp = U.$("#speak-fallback-input");
        if (!inp || !inp.value.trim()) return;
        const target = unit.speaking.phrases[app.speakIdx];
        const said = inp.value.trim();
        const diff = U.wordDiff(target, said);
        const pct = Math.round(diff.score * 100);
        app.speakResults[app.speakIdx] = { said, diff, pct };
        if (pct >= 70) { store.addXP(5); U.sfx("ok"); }
        render();
        break;
      }
      case "speak-conv-reset": {
        if (unit) initSpeakCoach(unit);
        render();
        break;
      }
      case "speak-conv-mic": {
        if (speech.listening) { speech.stopListening(); render(); return; }
        speech.listen({
          onInterim: (t) => { const inp = U.$("#speak-conv-input"); if (inp) inp.value = t; },
          onResult: (t) => {
            const inp = U.$("#speak-conv-input");
            if (inp) inp.value = t;
            sendSpeakCoachMessage(t);
          },
          onError: (msg) => { U.toast(msg, "warn"); render(); },
          onEnd: () => render(),
        });
        render();
        break;
      }
      case "speak-conv-send": {
        const inp = U.$("#speak-conv-input");
        if (inp && inp.value.trim()) sendSpeakCoachMessage(inp.value.trim());
        break;
      }

      /* Unit Conversation */
      case "unit-conv-mode":
        app.unitConvMode = el.dataset.mode;
        render();
        break;
      case "unit-conv-use-hint": {
        const step = (unit.conversation.offline || [])[app.unitConvTurn];
        const inp = U.$("#unit-conv-input");
        if (step && inp) { inp.value = step.hint; inp.focus(); }
        break;
      }
      case "unit-conv-mic": {
        if (speech.listening) { speech.stopListening(); render(); return; }
        speech.listen({
          onInterim: (t) => { const inp = U.$("#unit-conv-input"); if (inp) inp.value = t; },
          onResult: (t) => {
            const inp = U.$("#unit-conv-input");
            if (inp) inp.value = t;
            sendUnitConvMessage(t);
          },
          onError: (msg) => { U.toast(msg, "warn"); render(); },
          onEnd: () => render(),
        });
        render();
        break;
      }
      case "unit-conv-send": {
        const inp = U.$("#unit-conv-input");
        if (inp && inp.value.trim()) sendUnitConvMessage(inp.value.trim());
        break;
      }
      case "finish-unit":
        if (unit) {
          store.markSection(unit.id, "conversation", 100);
          U.sfx("done");
          U.confetti();
          setTab("path");
        }
        break;

      /* Standalone Chat Hub */
      case "select-chat-mode":
        app.chatMode = el.dataset.mode;
        app.chatMessages = [];
        initChatIfNeeded();
        render();
        if (store.state.settings.autoSpeak && app.chatMessages[0]) {
          speech.speak(stripCorrection(app.chatMessages[0].text));
        }
        break;
      case "chat-clear":
        app.chatMessages = [];
        initChatIfNeeded();
        render();
        break;
      case "chat-mic": {
        if (speech.listening) { speech.stopListening(); render(); return; }
        speech.listen({
          lang: app.chatMode === "grammar" ? "it-IT" : undefined,
          onInterim: (t) => { const inp = U.$("#chat-input"); if (inp) inp.value = t; },
          onResult: (t) => {
            const inp = U.$("#chat-input");
            if (inp) inp.value = t;
            sendStandaloneChat(t);
          },
          onError: (msg) => { U.toast(msg, "warn"); render(); },
          onEnd: () => render(),
        });
        render();
        break;
      }
      case "chat-send": {
        const inp = U.$("#chat-input");
        if (inp && inp.value.trim()) sendStandaloneChat(inp.value.trim());
        break;
      }

      /* Review & SRS */
      case "review-tab":
        app.reviewTab = el.dataset.rtab;
        app.reviewFlipped = false;
        render();
        break;
      case "flip-review":
        app.reviewFlipped = !app.reviewFlipped;
        render();
        break;
      case "srs-grade":
        store.reviewCard(el.dataset.key, Number(el.dataset.g));
        app.reviewFlipped = false;
        U.sfx("ok");
        render();
        break;
      case "seed-level-vocab": {
        let count = 0;
        store.byLevel(store.state.currentLevel).forEach((u) => { count += store.seedVocab(u); });
        U.toast(count ? `Aggiunte ${count} parole del livello ${store.state.currentLevel}!` : "Tutte le parole di questo livello sono già nel mazzo!");
        render();
        break;
      }
      case "add-custom-card": {
        const en = U.$("#custom-en").value.trim();
        const it = U.$("#custom-it").value.trim();
        const ex = U.$("#custom-ex").value.trim();
        if (!en || !it) { U.toast("Inserisci sia la parola inglese sia la traduzione."); return; }
        store.addCustomCard(en, it, ex);
        U.toast("Flashcard aggiunta!");
        render();
        break;
      }
      case "dict-lv":
        app.dictLevel = el.dataset.lv;
        render();
        break;

      /* Profile & Settings */
      case "test-ai": {
        const stEl = U.$("#ai-test-status");
        if (stEl) stEl.textContent = "⏳ Test del Coach C1 sulla frase «Sarahh said that she would marry with his boyfriend»...";
        try {
          const res = await ai.callAIStructured(
            [{ role: "user", text: "Sarahh said that she would marry with his boyfriend" }],
            {
              level: store.state.currentLevel || "B1",
              onWait: (sec) => { if (stEl) stEl.textContent = `⏳ Server gratuito in coda, risposta tra ${sec}s...`; },
            }
          );
          if (stEl) {
            stEl.innerHTML =
              `<b style="color:var(--ok)">✓ Coach C1 v7 attivo!</b><br/>` +
              (res.coaching && res.coaching.corrected ? `✏️ Corretto: <b>${U.esc(res.coaching.corrected)}</b><br/>` : "") +
              (res.coaching && res.coaching.nativeIdiomEn ? `🇬🇧 Madrelingua C1: <b>“${U.esc(res.coaching.nativeIdiomEn)}”</b>` : "");
          }
          U.sfx("ok");
        } catch (e) {
          if (stEl) stEl.innerHTML = `<b style="color:var(--coral)">Non raggiungibile:</b> ${U.esc(e.message)}. Controlla la connessione e riprova.`;
        }
        break;
      }
      case "save-turbo-key": {
        const inp = U.$("#set-turbo-key");
        const val = inp ? inp.value.trim() : "";
        store.state.settings.turboKey = val;
        store.save();
        U.toast(val ? "Modalità Turbo 0,3s attivata!" : "Chiave rimossa: attivo Pollinations AI senza chiave.");
        render();
        break;
      }
      case "force-app-update": {
        U.toast("Aggiornamento all'ultima versione (i tuoi progressi restano salvati)...");
        try {
          if ("serviceWorker" in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            await Promise.all(regs.map((r) => r.unregister()));
          }
          if ("caches" in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
          }
        } catch (e) { /* ignore */ }
        location.replace(location.pathname + "?v=" + Date.now());
        break;
      }
      case "set-accent":
        store.state.settings.accent = el.dataset.val;
        store.save();
        render();
        speech.speak(el.dataset.val === "en-GB" ? "British English selected." : "American English selected.");
        break;
      case "test-voice": {
        const sel = U.$("#set-voice-select");
        const chosen = sel && sel.value ? speech.getEnglishVoices().find((v) => v.name === sel.value) : null;
        if (!speech.getEnglishVoices().length) {
          U.toast("Nessuna voce inglese trovata: scaricale in Impostazioni → Accessibilità → Contenuti letti", "warn");
          break;
        }
        speech.speak("Hello! I'm your English tutor. How are you today? Let's practise together.", chosen ? { voice: chosen } : {});
        break;
      }
      case "set-theme":
        store.state.settings.theme = el.dataset.val;
        store.save();
        store.applyTheme();
        render();
        break;
      case "export-progress": {
        const fname = `english-path-backup-${U.today()}.json`;
        const jsonStr = store.exportJSON();
        const blob = new Blob([jsonStr], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        U.toast("Backup esportato!");
        break;
      }
      case "trigger-import": {
        const inp = U.$("#backup-file-input");
        if (inp) inp.click();
        break;
      }
      case "restore-preload": {
        if (window.EP_PRELOADED_BACKUP) {
          store.importJSON(JSON.stringify(window.EP_PRELOADED_BACKUP));
          U.sfx("done");
          U.toast(`Backup del 25/11 ripristinato (${store.state.xp} XP, ${store.allCards().length} flashcard)!`);
          render();
        }
        break;
      }
      case "reset-progress":
        if (confirm("Vuoi davvero azzerare tutti i progressi salvati su questo dispositivo?")) {
          store.reset();
          try { localStorage.setItem("ep_preloaded_backup_applied", window.EP_PRELOADED_BACKUP_ID || "preloaded"); } catch (e) {}
          location.reload();
        }
        break;
    }
  }

  /* ---------- Conversazione Speaking Coach (Parte 2 Speaking) ---------- */
  async function sendSpeakCoachMessage(userText) {
    const unit = store.getUnit(app.unitId);
    if (!unit || app.speakConvBusy) return;
    const sp = unit.speaking || {};
    app.speakConvLog.push({ role: "user", text: userText });
    app.speakConvBusy = true;
    render();

    let struct = null;
    try {
      struct = await ai.callAIStructured(
        app.speakConvLog.slice(-14),
        {
          level: unit.level || store.state.currentLevel || "A2",
          role: "Emma, an elite British C1 speaking coach helping an Italian student sound like a natural native speaker",
          scenario: `Unit ${unit.level}.${unit.order} (${unit.title}) — Speaking topic: ${sp.prompt || ""}`,
          goal: `Keep the oral conversation going naturally and refine every learner reply with grammar fixes + C1 native idioms`,
          onWait: showAiWait,
        }
      );
    } catch (e) {
      const g = await ai.checkEnglishGrammar(userText);
      struct = {
        reply: "That's an interesting point! Could you tell me a bit more about why you feel that way, or give me a real-life example?",
        translationIt: "È uno spunto interessante! Potresti dirmi qualcosa in più sul perché la pensi così o farmi un esempio concreto?",
        coaching: {
          hasError: g.hasError,
          original: g.original,
          corrected: g.corrected,
          explanationIt: g.explanationIt,
          nativeIdiomEn: g.nativeIdiomEn,
          nativeIdiomExplainIt: g.nativeIdiomExplainIt,
        },
        suggestions: [
          sp.model || "Well, for instance, it happens to me almost every week.",
          "What I mean is that it makes a huge difference in everyday life.",
          "Come to think of it, a good example would be what happened last month."
        ],
      };
    }
    clearAiWait();

    app.speakConvBusy = false;
    app.speakConvLog.push({
      role: "assistant",
      text: struct.reply,
      translationIt: struct.translationIt || "",
      coaching: struct.coaching || struct.correction || null,
      suggestions: (struct.suggestions && struct.suggestions.length) ? struct.suggestions : [
        "That makes sense! Let me give you another example.",
        "To be honest, I hadn't thought about it that way.",
        "By and large, I'd say it depends on the situation."
      ],
      showTrans: false,
    });
    store.addXP(6);
    render();
    if (store.state.settings.autoSpeak) {
      speech.speak(stripCorrection(struct.reply));
    }
  }

  async function sendUnitConvMessage(userText) {
    const unit = store.getUnit(app.unitId);
    if (!unit || app.unitConvBusy) return;
    const c = unit.conversation;
    app.unitConvLog.push({ role: "user", text: userText });
    app.unitConvBusy = true;
    render();

    const useAI = app.unitConvMode === "ai";
    let struct = null;
    if (useAI) {
      try {
        struct = await ai.callAIStructured(
          app.unitConvLog.slice(-14),
          { level: unit.level, role: c.aiRole, scenario: c.scenario, goal: c.goal, onWait: showAiWait }
        );
        if (struct && (!struct.suggestions || !struct.suggestions.length)) {
          const st = (c.offline || [])[app.unitConvTurn];
          struct.suggestions = st && st.hint ? [st.hint, "Could you say that again, please?", "That sounds great! Tell me more."] : [];
        }
      } catch (e) {
        struct = null;
      }
      clearAiWait();
    }

    if (!struct || !struct.reply) {
      const g = await ai.checkEnglishGrammar(userText);
      const fallbackCoach = {
        hasError: g.hasError,
        original: g.original,
        corrected: g.corrected,
        explanationIt: g.explanationIt,
        nativeIdiomEn: g.nativeIdiomEn,
        nativeIdiomExplainIt: g.nativeIdiomExplainIt,
      };
      const steps = c.offline || [];
      const curStep = steps[app.unitConvTurn];
      const normU = U.norm(userText);
      const matched = !curStep || !curStep.expect || curStep.expect.some((kw) => normU.includes(kw.toLowerCase()));

      if (!matched && curStep) {
        struct = {
          reply: `Could you add a bit more detail? For example, you can say: "${curStep.hint}"`,
          translationIt: `Potresti aggiungere qualche dettaglio? Ad esempio puoi dire: "${curStep.hint}"`,
          coaching: fallbackCoach,
          suggestions: [curStep.hint, "Could you help me with this phrase?", "Let me try again!"],
        };
      } else {
        app.unitConvTurn++;
        if (app.unitConvTurn < steps.length) {
          const nextStep = steps[app.unitConvTurn];
          struct = {
            reply: nextStep.bot,
            translationIt: "",
            coaching: fallbackCoach,
            suggestions: nextStep.hint ? [nextStep.hint, "That sounds great, thank you!", "Could you tell me more?"] : ["That sounds great!", "Thank you very much!"],
          };
        } else {
          store.markSection(unit.id, "conversation", 100);
          struct = {
            reply: `🎉 Wonderful conversation! You completed all exchanges in this scenario (+15 XP). Feel free to keep chatting or finish the unit!`,
            translationIt: `🎉 Ottima conversazione! Hai completato tutti gli scambi di questo scenario (+15 XP).`,
            coaching: fallbackCoach,
            suggestions: ["Thank you! Goodbye!", "Can we practise another question?"],
          };
        }
      }
    } else if (app.unitConvLog.filter((m) => m.role === "user").length >= 3) {
      store.markSection(unit.id, "conversation", 100);
    }

    app.unitConvBusy = false;
    app.unitConvLog.push({
      role: "assistant",
      text: struct.reply,
      translationIt: struct.translationIt || "",
      coaching: struct.coaching || struct.correction || null,
      correctionIt: struct.correctionIt || "",
      suggestions: struct.suggestions || [],
      showTrans: false,
    });
    store.addXP(4);
    render();
    if (store.state.settings.autoSpeak) {
      speech.speak(stripCorrection(struct.reply));
    }
  }

  async function sendStandaloneChat(userText) {
    if (app.chatBusy) return;
    const curMode = ai.MODES.find((x) => x.id === app.chatMode) || ai.MODES[0];
    app.chatMessages.push({ role: "user", text: userText });
    app.chatBusy = true;
    render();

    const turnIdx = app.chatMessages.filter((m) => m.role === "user").length - 1;
    let struct = null;

    try {
      struct = await ai.callAIStructured(
        app.chatMessages.slice(-14),
        {
          level: app.chatLevel || store.state.currentLevel,
          role: curMode.role,
          scenario: curMode.sub,
          isGrammarIt: curMode.id === "grammar",
          onWait: showAiWait,
        }
      );
      if (!struct.suggestions || !struct.suggestions.length) {
        struct.suggestions = ai.offlineStructuredReply(curMode.id, userText, turnIdx).suggestions || [];
      }
    } catch (e) {
      struct = ai.offlineStructuredReply(curMode.id, userText, turnIdx);
      struct.correctionIt = "";
      if (curMode.id !== "grammar") {
        const g = await ai.checkEnglishGrammar(userText);
        struct.coaching = {
          hasError: g.hasError,
          original: g.original,
          corrected: g.corrected,
          explanationIt: g.explanationIt,
          nativeIdiomEn: g.nativeIdiomEn,
          nativeIdiomExplainIt: g.nativeIdiomExplainIt,
        };
      }
    }
    clearAiWait();

    app.chatBusy = false;
    app.chatMessages.push({
      role: "assistant",
      text: struct.reply,
      translationIt: struct.translationIt || "",
      coaching: struct.coaching || struct.correction || null,
      correctionIt: struct.correctionIt || "",
      suggestions: struct.suggestions || [],
      showTrans: false,
    });
    store.addXP(4);
    render();
    if (store.state.settings.autoSpeak && curMode.id !== "grammar") {
      speech.speak(stripCorrection(struct.reply));
    }
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    store.load();
    speech.init();

    document.addEventListener("click", (e) => {
      const navBtn = e.target.closest(".nav-btn");
      if (navBtn) {
        setTab(navBtn.dataset.tab);
        return;
      }
      const actEl = e.target.closest("[data-action]");
      if (actEl) {
        handleAction(actEl.dataset.action, actEl);
      }
    });

    render();
    if (store._justPreloaded) {
      setTimeout(() => U.toast(`Bentornato ${store.state.name || ""}! Progressi caricati: ${store.state.xp} XP, ${store.allCards().length} flashcard`), 600);
    }
    if (!store.state.onboarded) {
      openPlacementModal(true);
    }

    if ("serviceWorker" in navigator) {
      let refreshing = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!refreshing) {
          refreshing = true;
          location.reload();
        }
      });
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
        .then((reg) => {
          try { reg.update(); } catch (e) {}
          document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") {
              try { reg.update(); } catch (e) {}
            }
          });
        })
        .catch(() => {});
    }
  }

  window.addEventListener("DOMContentLoaded", init);
})();
