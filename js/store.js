/* English Path – persistent store, XP/streak & SM-2 spaced repetition */
(function () {
  const U = EP.U;
  const KEY = "ep_state_v1";
  const SECTIONS = ["grammar", "vocabulary", "exercises", "reading", "listening", "speaking", "conversation"];

  const DEFAULTS = () => ({
    onboarded: false,
    name: "",
    currentLevel: "A1",
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    dailyGoal: 50,
    dailyXP: {},
    units: {},
    srs: {},
    chatHistory: [],
    settings: {
      accent: "en-US",
      voiceName: "",
      rate: 0.95,
      autoSpeak: true,
      sound: true,
      unlockAll: true,
      theme: "auto",
    },
  });

  const PRELOAD_FLAG = "ep_preloaded_backup_applied";

  function normalize(parsed) {
    const st = Object.assign(DEFAULTS(), parsed || {});
    st.settings = Object.assign(DEFAULTS().settings, (parsed && parsed.settings) || {});
    delete st.settings.geminiKey;
    delete st.settings.geminiModel;
    if (!st.units || typeof st.units !== "object") st.units = {};
    if (!st.srs || typeof st.srs !== "object") st.srs = {};
    if (!st.dailyXP || typeof st.dailyXP !== "object") st.dailyXP = {};
    if (!Array.isArray(st.chatHistory)) st.chatHistory = [];
    return st;
  }

  const store = {
    SECTIONS,
    state: DEFAULTS(),

    load() {
      let parsed = null;
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) parsed = JSON.parse(raw);
      } catch (e) { /* ignore */ }

      const pre = window.EP_PRELOADED_BACKUP;
      const preId = window.EP_PRELOADED_BACKUP_ID || "preloaded";
      let applied = null;
      try { applied = localStorage.getItem(PRELOAD_FLAG); } catch (e) { /* ignore */ }
      if (pre && applied !== preId && (!parsed || (parsed.xp || 0) < (pre.xp || 0))) {
        parsed = JSON.parse(JSON.stringify(pre));
        try { localStorage.setItem(PRELOAD_FLAG, preId); } catch (e) { /* ignore */ }
        this._justPreloaded = true;
      }

      if (parsed) this.state = normalize(parsed);
      this.save();
      this.checkStreak();
      this.applyTheme();
      return this.state;
    },

    save() {
      try { localStorage.setItem(KEY, JSON.stringify(this.state)); } catch (e) { /* ignore */ }
    },

    applyTheme() {
      const t = this.state.settings.theme;
      if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
      else document.documentElement.removeAttribute("data-theme");
    },

    checkStreak() {
      const t = U.today(), last = this.state.lastActiveDate;
      if (last && U.daysBetween(last, t) > 1) {
        this.state.streak = 0;
        this.save();
      }
    },

    addXP(n) {
      if (!n || n <= 0) return;
      const t = U.today(), last = this.state.lastActiveDate;
      if (last !== t) {
        this.state.streak = last && U.daysBetween(last, t) === 1 ? (this.state.streak || 0) + 1 : 1;
        this.state.lastActiveDate = t;
      }
      this.state.xp = (this.state.xp || 0) + n;
      this.state.dailyXP[t] = (this.state.dailyXP[t] || 0) + n;
      this.save();
      if (EP.refreshHeader) EP.refreshHeader();
    },

    todayXP() {
      return this.state.dailyXP[U.today()] || 0;
    },

    unitRec(id) {
      if (!this.state.units[id]) this.state.units[id] = { sections: {}, scores: {} };
      return this.state.units[id];
    },

    markSection(unitId, sec, score) {
      const r = this.unitRec(unitId);
      const firstTime = !r.sections[sec];
      r.sections[sec] = true;
      if (typeof score === "number") r.scores[sec] = Math.max(r.scores[sec] || 0, Math.round(score));
      const unit = this.getUnit(unitId);
      if (unit && (sec === "vocabulary" || sec === "grammar")) this.seedVocab(unit);
      this.addXP(firstTime ? 15 : 5);
      this.save();
    },

    unitProgress(unitId) {
      const r = this.state.units[unitId];
      if (!r || !r.sections) return { done: 0, total: SECTIONS.length, pct: 0 };
      const done = SECTIONS.filter((s) => r.sections[s]).length;
      return { done, total: SECTIONS.length, pct: done / SECTIONS.length };
    },

    isUnitDone(unitId) {
      return this.unitProgress(unitId).done >= 5; /* 5 of 7 sections unlocks next */
    },

    allUnits() {
      return (window.CURRICULUM_UNITS || []).slice().sort((a, b) => {
        const lv = ["A1", "A2", "B1", "B2", "C1"];
        return lv.indexOf(a.level) - lv.indexOf(b.level) || a.order - b.order;
      });
    },

    byLevel(level) {
      return this.allUnits().filter((u) => u.level === level);
    },

    getUnit(id) {
      return (window.CURRICULUM_UNITS || []).find((u) => u.id === id);
    },

    isUnlocked(unit) {
      if (this.state.settings.unlockAll) return true;
      const list = this.byLevel(unit.level);
      const idx = list.findIndex((u) => u.id === unit.id);
      if (idx <= 0) return true; /* First unit of EVERY level is unlocked so user can start at their level */
      return this.isUnitDone(list[idx - 1].id);
    },

    nextRecommendedUnit() {
      const lvUnits = this.byLevel(this.state.currentLevel);
      for (const u of lvUnits) {
        if (this.unitProgress(u.id).done < SECTIONS.length) return u;
      }
      for (const u of this.allUnits()) {
        if (this.unitProgress(u.id).done < SECTIONS.length) return u;
      }
      return lvUnits[0] || this.allUnits()[0];
    },

    /* ---------- Spaced Repetition (SM-2) ---------- */
    cardKey(unitId, en) {
      return `${unitId}::${en.toLowerCase()}`;
    },

    seedVocab(unit) {
      let added = 0;
      const t = U.today();
      (unit.vocabulary || []).forEach((v) => {
        const k = this.cardKey(unit.id, v.en);
        if (!this.state.srs[k]) {
          this.state.srs[k] = {
            key: k, unitId: unit.id, level: unit.level,
            en: v.en, it: v.it, ex: v.ex || "",
            interval: 0, reps: 0, ef: 2.5, due: t,
          };
          added++;
        }
      });
      if (added) this.save();
      return added;
    },

    addCustomCard(en, it, ex = "", level = "") {
      const k = `custom::${en.toLowerCase().trim()}`;
      this.state.srs[k] = {
        key: k, unitId: "custom", level: level || this.state.currentLevel,
        en: en.trim(), it: it.trim(), ex: ex.trim(),
        interval: 0, reps: 0, ef: 2.5, due: U.today(),
      };
      this.save();
    },

    /* grade: 0 = Non la sapevo, 1 = Difficile, 2 = Bene, 3 = Facile */
    reviewCard(key, grade) {
      const c = this.state.srs[key];
      if (!c) return;
      if (grade === 0) {
        c.reps = 0;
        c.interval = 0;
      } else {
        c.reps = (c.reps || 0) + 1;
        if (c.reps === 1) c.interval = 1;
        else if (c.reps === 2) c.interval = grade === 3 ? 4 : 3;
        else c.interval = Math.min(180, Math.round(c.interval * c.ef * (grade === 3 ? 1.25 : grade === 1 ? 0.85 : 1)));
        const q = grade + 2;
        c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
      }
      const d = new Date();
      d.setDate(d.getDate() + c.interval);
      c.due = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      this.addXP(2);
      this.save();
    },

    dueCards() {
      const t = U.today();
      return Object.values(this.state.srs).filter((c) => !c.due || c.due <= t);
    },

    allCards() {
      return Object.values(this.state.srs);
    },

    exportJSON() {
      const copy = JSON.parse(JSON.stringify(this.state));
      if (copy.settings) {
        delete copy.settings.geminiKey;
        delete copy.settings.geminiModel;
        delete copy.settings.turboKey;
      }
      return JSON.stringify(copy, null, 2);
    },

    importJSON(str) {
      const parsed = JSON.parse(str);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Formato non valido");
      if (!("units" in parsed) && !("srs" in parsed) && !("xp" in parsed)) throw new Error("Non è un backup di English Path");
      this.state = normalize(parsed);
      this.save();
      this.applyTheme();
    },

    reset() {
      localStorage.removeItem(KEY);
      this.state = DEFAULTS();
    },
  };

  EP.store = store;
})();
