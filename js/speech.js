/* English Path – Speech synthesis (TTS) & Speech recognition (STT) tuned for iPhone Safari */
(function () {
  const speech = {
    voices: [],
    speaking: false,
    listening: false,
    rec: null,
    _seqToken: 0,

    init() {
      if ("speechSynthesis" in window) {
        const load = () => {
          this.voices = speechSynthesis.getVoices() || [];
          if (window.EP && window.EP.render && window.EP.app && window.EP.app.tab === "profile") {
            try { window.EP.render(); } catch (e) {}
          }
        };
        load();
        speechSynthesis.onvoiceschanged = load;
      }
      /* Unlock audio synthesis on first touch on iOS */
      const unlock = () => {
        try {
          if ("speechSynthesis" in window && speechSynthesis.paused) speechSynthesis.resume();
        } catch (e) { /* ignore */ }
        window.removeEventListener("touchstart", unlock);
      };
      window.addEventListener("touchstart", unlock, { passive: true });
    },

    /* Voci "novelty"/robotiche di macOS/iOS da escludere sempre */
    NOVELTY: /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|rocko|shelley|sandy|flo|reed|eddy)\b/i,
    FEMALE: ["ava", "samantha", "allison", "zoe", "serena", "kate", "karen", "moira", "tessa", "susan", "victoria", "nicky", "joelle", "fiona", "veena", "female"],
    MALE: ["daniel", "oliver", "alex", "tom", "evan", "nathan", "aaron", "arthur", "gordon", "rishi", "lee", "male"],

    getEnglishVoices() {
      if (!this.voices.length && "speechSynthesis" in window) {
        this.voices = speechSynthesis.getVoices() || [];
      }
      return (this.voices || [])
        .filter((v) => /^en[-_]/i.test(v.lang) && !this.NOVELTY.test(v.name || ""))
        .sort((a, b) => this.scoreVoice(b) - this.scoreVoice(a));
    },

    /* Etichetta qualità mostrata nel selettore voce */
    voiceQuality(v) {
      const n = (v.name || "").toLowerCase();
      if (n.includes("premium")) return "Premium";
      if (n.includes("enhanced") || n.includes("avanzat") || n.includes("migliorat")) return "Avanzata";
      if (n.includes("natural") || n.includes("neural")) return "Naturale";
      if (n.includes("siri")) return "Siri";
      if (n.includes("compact") || n.includes("compatt")) return "Base";
      return "";
    },

    voiceGender(v) {
      const n = (v.name || "").toLowerCase();
      if (this.FEMALE.some((s) => n.includes(s))) return "female";
      if (this.MALE.some((s) => n.includes(s))) return "male";
      return "";
    },

    /* Prioritize Premium / Enhanced Apple voices, then Ava / Samantha / Daniel, then other natural voices */
    scoreVoice(v, lang) {
      let score = 0;
      const name = (v.name || "").toLowerCase();
      const vLang = (v.lang || "").toLowerCase().replace("_", "-");
      const pref = (lang || (EP.store && EP.store.state.settings.accent) || "en-US").toLowerCase();

      if (name.includes("premium")) score += 120;
      if (name.includes("enhanced") || name.includes("avanzat") || name.includes("migliorat")) score += 100;
      if (name.includes("natural") || name.includes("neural")) score += 90;
      if (name.includes("siri")) score += 70;
      if (name.includes("compact") || name.includes("compatt")) score -= 60;

      if (/\bava\b/.test(name)) score += 45;
      else if (/\bsamantha\b/.test(name)) score += 42;
      else if (/\bdaniel\b/.test(name)) score += 40;
      else if (/\b(allison|zoe|evan|nathan|serena|kate|oliver|tom|karen|moira)\b/.test(name)) score += 25;

      if (v.localService) score += 5;
      if (vLang === pref) score += 25;
      else if (vLang.startsWith("en-us") || vLang.startsWith("en-gb")) score += 10;
      return score;
    },

    pickVoice(preferLang, speakerHint) {
      const enVoices = this.getEnglishVoices();
      if (!enVoices.length) return null;
      const lang = preferLang || (EP.store && EP.store.state.settings.accent) || "en-US";
      const userVoiceName = (EP.store && EP.store.state.settings.voiceName) || "";
      const ranked = [...enVoices].sort((a, b) => this.scoreVoice(b, lang) - this.scoreVoice(a, lang));
      const matchedUser = userVoiceName
        ? ranked.find((v) => v.name === userVoiceName || v.name.toLowerCase().startsWith(userVoiceName.toLowerCase() + " "))
        : null;
      const primary = matchedUser || ranked[0];

      /* Dialoghi a due voci: speaker "A" = voce scelta/principale, speaker "B" = miglior voce diversa
         (preferibilmente di genere opposto) così le due persone si distinguono sempre. */
      if (speakerHint === "B") {
        const pg = this.voiceGender(primary);
        const others = ranked.filter((v) => v.name !== primary.name);
        const opposite = others.find((v) => pg && this.voiceGender(v) && this.voiceGender(v) !== pg);
        return opposite || others[0] || primary;
      }
      return primary;
    },

    stop() {
      this._seqToken++;
      this.speaking = false;
      try {
        if ("speechSynthesis" in window) speechSynthesis.cancel();
      } catch (e) { /* ignore */ }
    },

    speak(text, opts = {}) {
      if (!("speechSynthesis" in window) || !text) {
        if (opts.onEnd) opts.onEnd();
        return;
      }
      if (!opts.keepQueue) this.stop();
      /* Never speak while mic recognition is active on iOS */
      if (this.listening) this.stopListening();

      const clean = String(text)
        .replace(/<[^>]+>/g, " ")
        .replace(/\*\*|__|`/g, "")
        .replace(/___+/g, " blank ")
        .trim();
      if (!clean) { if (opts.onEnd) opts.onEnd(); return; }

      try { speechSynthesis.cancel(); } catch (e) { /* ignore */ }

      const u = new SpeechSynthesisUtterance(clean);
      const lang = opts.lang || (EP.store && EP.store.state.settings.accent) || "en-US";
      u.lang = lang;
      const v = opts.voice || this.pickVoice(lang, opts.speaker);
      if (v) {
        u.voice = v;
        /* iOS Safari: lang deve coincidere con la voce, altrimenti torna alla voce di sistema */
        if (v.lang) u.lang = v.lang.replace("_", "-");
      }
      u.volume = 1;

      const baseRate = (EP.store && EP.store.state.settings.rate) || 0.94;
      u.rate = opts.slow ? 0.75 : (opts.rate || baseRate);
      /* Keep pitch at clean 1.0 to preserve native formant quality without robotic vocoder distortion */
      u.pitch = 1.0;

      this.speaking = true;
      u.onend = () => {
        this.speaking = false;
        if (opts.onEnd) opts.onEnd();
      };
      u.onerror = () => {
        this.speaking = false;
        if (opts.onEnd) opts.onEnd();
      };
      /* Keep utterance ref on window so iOS GC doesn't drop onend */
      window._epUtterance = u;
      speechSynthesis.speak(u);
    },

    /* Play a multi-line dialogue with speaker highlights */
    playDialogue(lines, opts = {}) {
      this.stop();
      const token = ++this._seqToken;
      let idx = 0;
      const next = () => {
        if (token !== this._seqToken) return;
        if (idx >= lines.length) {
          if (opts.onDone) opts.onDone();
          return;
        }
        const line = lines[idx++];
        if (opts.onLine) opts.onLine(idx - 1, line);
        this.speak(line.text, {
          keepQueue: true,
          speaker: line.speaker,
          slow: opts.slow,
          onEnd: () => {
            if (token !== this._seqToken) return;
            setTimeout(next, 280);
          },
        });
      };
      next();
    },

    /* ---------- Speech Recognition (iOS Safari + Chrome/Edge) ---------- */
    sttSupported() {
      return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    },

    stopListening() {
      if (this.rec) {
        try { this.rec.stop(); } catch (e) { /* ignore */ }
      }
      this.listening = false;
    },

    listen({ onResult, onInterim, onEnd, onError, lang } = {}) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        if (onError) onError("Il riconoscimento vocale non è disponibile su questo browser. Usa Safari su iPhone o attiva il microfono sulla tastiera.");
        return;
      }
      /* Stop any TTS before opening the microphone to avoid iOS audio session lock */
      this.stop();
      if (this.listening) {
        this.stopListening();
        return;
      }

      const rec = new SR();
      this.rec = rec;
      rec.lang = lang || (EP.store && EP.store.state.settings.accent) || "en-US";
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 3;

      let latestTranscript = "";
      let emitted = false;
      this.listening = true;

      const emitOnce = (txt) => {
        const clean = String(txt || "").trim();
        if (!clean || emitted) return;
        emitted = true;
        if (onResult) onResult(clean);
      };

      const safetyTimer = setTimeout(() => {
        if (this.listening) this.stopListening();
      }, 20000);

      rec.onresult = (ev) => {
        let built = "";
        let allFinal = true;
        for (let i = 0; i < ev.results.length; i++) {
          const r = ev.results[i];
          built += (r[0] && r[0].transcript ? r[0].transcript : "") + " ";
          if (!r.isFinal) allFinal = false;
        }
        latestTranscript = built.trim();
        if (latestTranscript && onInterim) onInterim(latestTranscript);
        if (allFinal && latestTranscript) {
          emitOnce(latestTranscript);
        }
      };

      rec.onerror = (ev) => {
        clearTimeout(safetyTimer);
        this.listening = false;
        const code = ev && ev.error;
        if (code === "aborted" && latestTranscript) {
          emitOnce(latestTranscript);
        } else if (code === "not-allowed" || code === "service-not-allowed") {
          if (onError) onError("Permesso microfono negato o Dettatura/Siri disattivata nelle Impostazioni dell'iPhone. Puoi anche usare il microfono della tastiera iOS.");
        } else if (code === "no-speech") {
          if (onError) onError("Non ho sentito la voce. Tocca il microfono e parla vicino al telefono.");
        } else if (code !== "aborted" && onError) {
          onError("Microfono non disponibile in questo momento. Riprova o usa la tastiera.");
        }
        if (onEnd) onEnd();
      };

      rec.onend = () => {
        clearTimeout(safetyTimer);
        this.listening = false;
        /* Su iOS Safari rec.stop() termina spesso con risultati ancora interim: li salviamo qui */
        if (latestTranscript) {
          emitOnce(latestTranscript);
        }
        if (onEnd) onEnd();
      };

      try {
        rec.start();
      } catch (e) {
        clearTimeout(safetyTimer);
        this.listening = false;
        if (onError) onError("Impossibile avviare il microfono. Riprova.");
        if (onEnd) onEnd();
      }
    },
  };

  EP.speech = speech;
})();
