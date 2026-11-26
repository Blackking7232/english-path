/* English Path – utilities */
(function () {
  const U = {};

  U.$ = (sel, root = document) => root.querySelector(sel);
  U.$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  U.esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Only allow a tiny safe subset of inline HTML coming from curriculum data */
  U.safeHtml = (s) => {
    const escaped = U.esc(s);
    return escaped
      .replace(/&lt;(\/?)(b|i|code|br)\s*\/?&gt;/g, "<$1$2>")
      .replace(/<br><\/br>/g, "<br>");
  };

  U.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  U.today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  U.daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

  /* ---------- text normalisation for answer checking ---------- */
  const CONTRACTIONS = [
    [/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/\bwon't\b/g, "will not"],
    [/\bshan't\b/g, "shall not"], [/\bain't\b/g, "is not"], [/n't\b/g, " not"],
    [/\bi'm\b/g, "i am"], [/'re\b/g, " are"], [/'ll\b/g, " will"], [/'ve\b/g, " have"],
    [/'d\b/g, " would"], [/\blet's\b/g, "let us"],
    [/\b(he|she|it|that|there|what|where|who|here|how)'s\b/g, "$1 is"],
    [/\bgonna\b/g, "going to"], [/\bwanna\b/g, "want to"], [/\bok\b/g, "okay"],
  ];
  U.norm = (s, expand = true) => {
    let t = String(s || "")
      .toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[^a-z0-9'\s-]/g, " ")
      .replace(/\s-\s/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (expand) CONTRACTIONS.forEach(([re, rep]) => (t = t.replace(re, rep)));
    return t.replace(/\s+/g, " ").trim();
  };

  U.lev = (a, b) => {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  };

  /* Compare user answer against list of accepted answers.
     returns {ok, typo, best} */
  U.check = (input, accepted) => {
    const list = Array.isArray(accepted) ? accepted : [accepted];
    const u = U.norm(input);
    if (!u) return { ok: false, typo: false, best: list[0] };
    let best = list[0], bestD = Infinity;
    for (const a of list) {
      const n = U.norm(a);
      if (n === u) return { ok: true, typo: false, best: a };
      const d = U.lev(n, u);
      if (d < bestD) { bestD = d; best = a; }
    }
    const len = U.norm(best).length;
    const typo = (len >= 6 && bestD === 1) || (len >= 14 && bestD <= 2);
    return { ok: typo, typo, best };
  };

  /* Word-level alignment (LCS) between target and spoken text */
  U.wordDiff = (target, said) => {
    const tWords = String(target).split(/\s+/).filter(Boolean);
    const tn = tWords.map((w) => U.norm(w, false).replace(/'/g, ""));
    const sn = U.norm(said, false).replace(/'/g, "").split(" ").filter(Boolean);
    const m = tn.length, n = sn.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    const eq = (a, b) => a === b || (a.length > 3 && U.lev(a, b) <= 1);
    for (let i = m - 1; i >= 0; i--)
      for (let j = n - 1; j >= 0; j--)
        dp[i][j] = eq(tn[i], sn[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const marks = new Array(m).fill(false);
    let i = 0, j = 0;
    while (i < m && j < n) {
      if (eq(tn[i], sn[j])) { marks[i] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    const counted = tn.filter((w) => w.length).length || 1;
    const hit = marks.filter((v, k) => v && tn[k].length).length;
    return { words: tWords.map((w, k) => ({ w, ok: marks[k] || !tn[k].length })), score: hit / counted };
  };

  /* Tiny markdown renderer (bold, italic, code, lists, paragraphs) */
  U.md = (src) => {
    const lines = U.esc(src || "").split(/\n/);
    let html = "", inList = false;
    const inline = (t) =>
      t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
        .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, "$1<i>$2</i>")
        .replace(/`(.+?)`/g, "<code>$1</code>");
    for (const raw of lines) {
      const line = raw.trim();
      const li = line.match(/^([-*•]|\d+[.)])\s+(.*)$/);
      if (li) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += `<li>${inline(li[2])}</li>`;
        continue;
      }
      if (inList) { html += "</ul>"; inList = false; }
      if (!line) continue;
      const hd = line.match(/^#{1,4}\s+(.*)$/);
      html += hd ? `<p><b>${inline(hd[1])}</b></p>` : `<p>${inline(line)}</p>`;
    }
    if (inList) html += "</ul>";
    return html;
  };

  U.toast = (msg, kind = "") => {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      document.body.appendChild(el);
    }
    el.className = "toast show " + kind;
    el.textContent = msg;
    clearTimeout(U._tt);
    U._tt = setTimeout(() => (el.className = "toast " + kind), 2600);
  };

  /* Sound effects (WebAudio, no files) */
  let actx;
  U.sfx = (kind) => {
    if (!window.EP || !EP.store || !EP.store.state.settings.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === "ok" ? [660, 880] : kind === "done" ? [523, 659, 784, 1046] : [220, 180];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === "bad" ? "triangle" : "sine";
        o.frequency.value = f;
        const t = actx.currentTime + i * 0.09;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g).connect(actx.destination);
        o.start(t);
        o.stop(t + 0.25);
      });
    } catch (e) { /* ignore */ }
  };

  /* Icons (inline SVG, stroke based) */
  const P = {
    path: '<path d="M6 19c0-3 2-4 6-4s6-1 6-4-2-4-6-4"/><circle cx="6" cy="19" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="18" cy="4" r="0"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2.5"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2.5"/>',
    play: '<path d="M7 5v14l11-7Z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 21V5M8 7h7"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m13 7 4 4"/>',
    doc: '<path d="M6 3h8l5 5v13H6Z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
    head: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
    talk: '<path d="M8 10h8M8 14h5"/><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
    flame: '<path d="M12 3s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 12 11 12c0-4 1-9 1-9Z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z"/>',
    send: '<path d="M4 12 20 4l-6 16-3-7Z"/><path d="m11 13 9-9"/>',
    kb: '<rect x="2" y="6" width="20" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    slow: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2 2M10 3h4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    translate: '<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 4-3 7-6 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
  };
  U.icon = (name, size = 22, cls = "") =>
    `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;

  U.ring = (pct, size = 48, stroke = 4, cls = "") => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    const off = c * (1 - Math.max(0, Math.min(1, pct)));
    return `<svg class="ring ${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--ring-track)" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round"
        stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
  };

  U.confetti = () => {
    const box = document.createElement("div");
    box.className = "confetti";
    const colors = ["var(--brand)", "var(--coral)", "var(--gold)", "var(--lv-B1)"];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%";
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.3 + "s";
      p.style.setProperty("--dx", (Math.random() * 120 - 60).toFixed(0) + "px");
      p.style.setProperty("--rot", (Math.random() * 720 - 360).toFixed(0) + "deg");
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 2200);
  };

  window.EP = window.EP || {};
  EP.U = U;
})();
