// PM Interview Practice: screens and navigation.
// Screens: home, a question type, practice, result, history.
(function () {
  var TYPES = window.PMP_TYPES;
  var QUESTIONS = window.PMP_QUESTIONS;
  var STORE = window.PMP_STORE;
  var CHECK = window.PMP_CHECK;
  var COHORT_URL = "https://skillnavora.in";
  var TIMER_SECONDS = 15 * 60;

  var app = document.getElementById("app");
  var drafts = {};      // unsaved answers, by question id
  var timer = null;     // running countdown, if any

  // ---------- small helpers ----------
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }
  function typeById(id) { return TYPES.find(function (t) { return t.id === id; }); }
  function questionById(id) { return QUESTIONS.find(function (q) { return q.id === id; }); }
  function questionsOf(typeId) { return QUESTIONS.filter(function (q) { return q.type === typeId; }); }
  function go(hash) { location.hash = hash; }
  function newId() { return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function formatDate(ms) {
    return new Date(ms).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  function topBar(label, title, back) {
    return h("header", { class: "topbar" }, [
      back ? h("button", { class: "back", type: "button", "aria-label": "Back", onclick: back }, ["←"]) : null,
      h("div", { class: "topbar-text" }, [
        h("div", { class: "topbar-label", text: label }),
        h("h1", { class: "topbar-title", text: title })
      ])
    ]);
  }
  function render(nodes) {
    app.innerHTML = "";
    nodes.forEach(function (n) { if (n) app.appendChild(n); });
    window.scrollTo(0, 0);
  }

  // ---------- home ----------
  function homeScreen() {
    var attempts = STORE.all();
    var cards = TYPES.map(function (t) {
      var done = attempts.filter(function (a) { var q = questionById(a.qid); return q && q.type === t.id; }).length;
      return h("button", { class: "type-card", type: "button", onclick: function () { go("#/type/" + t.id); } }, [
        h("span", { class: "type-name", text: t.name }),
        h("span", { class: "type-blurb", text: t.blurb }),
        h("span", { class: "type-meta", text: questionsOf(t.id).length + " questions" + (done ? " · " + done + " practised" : "") })
      ]);
    });
    render([
      topBar("FREE PRACTICE", "PM Interview Practice"),
      h("main", { class: "screen" }, [
        h("p", { class: "intro", text: "Pick a question, type your answer, then check it against a 5-point checklist. You'll see what you covered, what you missed and how to fix it." }),
        h("button", { class: "btn-main", type: "button", onclick: surprise }, ["Surprise me"]),
        h("h2", { class: "section-title", text: "Question types" }),
        h("div", { class: "type-grid" }, cards),
        h("button", { class: "btn-second btn-block", type: "button", onclick: function () { go("#/history"); } },
          ["Your history" + (attempts.length ? " (" + attempts.length + ")" : "")]),
        h("p", { class: "fineprint", text: "Free, no sign-in. Your answers stay on this device." })
      ])
    ]);
  }
  function surprise() {
    var q = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
    go("#/q/" + q.id);
  }

  // ---------- one question type ----------
  function typeScreen(typeId) {
    var t = typeById(typeId);
    if (!t) return go("#/");
    var attempts = STORE.all();
    var rows = questionsOf(t.id).map(function (q) {
      var mine = attempts.filter(function (a) { return a.qid === q.id; });
      var best = mine.length ? Math.max.apply(null, mine.map(function (a) { return a.score; })) : null;
      return h("button", { class: "q-row", type: "button", onclick: function () { go("#/q/" + q.id); } }, [
        h("span", { class: "q-text", text: q.text }),
        h("span", { class: "q-meta", text: best === null ? "Not tried yet" : "Best: " + best + " / 5 · tried " + mine.length + (mine.length === 1 ? " time" : " times") })
      ]);
    });
    render([
      topBar("QUESTION TYPE", t.name, function () { go("#/"); }),
      h("main", { class: "screen" }, [
        h("h2", { class: "section-title", text: "What you'll be checked on" }),
        h("ul", { class: "mini-checklist" }, t.checklist.map(function (c) { return h("li", { text: c.label }); })),
        h("h2", { class: "section-title", text: "Questions" }),
        h("div", { class: "list" }, rows)
      ])
    ]);
  }

  // ---------- practice ----------
  function practiceScreen(qid) {
    var q = questionById(qid);
    if (!q) return go("#/");
    var t = typeById(q.type);
    var remaining = TIMER_SECONDS;

    var box = h("textarea", { class: "answer", id: "answer", rows: "12", placeholder: "Type your answer here, the way you'd say it in the interview…", "aria-label": "Your answer" });
    box.value = drafts[q.id] || "";
    var count = h("span", { class: "count" });
    var error = h("p", { class: "error", role: "alert" });
    var timeText = h("span", { class: "timer-text", text: "15:00" });
    var timerBtn = h("button", { class: "btn-second btn-small", type: "button" }, ["Start 15-min timer"]);

    function updateCount() {
      var n = CHECK.wordCount(box.value);
      count.textContent = n + (n === 1 ? " word" : " words");
      drafts[q.id] = box.value;
      if (n > 0) { error.textContent = ""; box.classList.remove("invalid"); }
    }
    function tick() {
      remaining -= 1;
      var m = Math.max(0, Math.floor(remaining / 60)), s = Math.max(0, remaining % 60);
      timeText.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
      if (remaining <= 0) { stopTimer(); timeText.textContent = "Time's up"; timeText.classList.add("timeup"); }
    }
    timerBtn.addEventListener("click", function () {
      if (timer) { stopTimer(); timerBtn.textContent = "Start 15-min timer"; return; }
      remaining = TIMER_SECONDS; timeText.textContent = "15:00"; timeText.classList.remove("timeup");
      timer = setInterval(tick, 1000);
      timerBtn.textContent = "Stop timer";
    });
    box.addEventListener("input", updateCount);

    function submit() {
      if (CHECK.wordCount(box.value) === 0) {
        error.textContent = "Type an answer first, even a rough one.";
        box.classList.add("invalid");
        box.focus();
        return;
      }
      stopTimer();
      var attempt = {
        id: newId(), qid: q.id, at: Date.now(), answer: box.value,
        words: CHECK.wordCount(box.value),
        ticks: CHECK.preTicks(box.value, t.checklist), useful: null
      };
      attempt.auto = Object.assign({}, attempt.ticks);
      attempt.score = CHECK.score(attempt.ticks, t.checklist);
      STORE.put(attempt);
      delete drafts[q.id];
      go("#/result/" + attempt.id);
    }

    render([
      topBar(t.name.toUpperCase(), "Your answer", function () { stopTimer(); go("#/type/" + t.id); }),
      h("main", { class: "screen" }, [
        h("div", { class: "question-card" }, [h("p", { class: "question", text: q.text })]),
        h("div", { class: "timer-row" }, [timerBtn, timeText]),
        h("label", { class: "field-label", for: "answer", text: "Your answer" }),
        box,
        h("div", { class: "below-box" }, [count]),
        error,
        h("details", { class: "hint" }, [
          h("summary", { text: "What a strong answer covers" }),
          h("ul", {}, t.checklist.map(function (c) { return h("li", { text: c.label }); }))
        ])
      ]),
      h("div", { class: "bottom-bar" }, [h("button", { class: "btn-main", type: "button", onclick: submit }, ["Check my answer"])])
    ]);
    updateCount();
  }

  // ---------- result ----------
  function resultScreen(attemptId) {
    var a = STORE.get(attemptId);
    if (!a) return go("#/history");
    var q = questionById(a.qid);
    if (!q) return go("#/history");
    var t = typeById(q.type);

    var scoreNum = h("span", { class: "score-num" });
    var scoreWord = h("span", { class: "score-word" });
    var tipsList = h("ul", { class: "tips" });
    var tipsBlock = h("section", { class: "block" }, [h("h2", { class: "section-title", text: "How to improve" }), tipsList]);

    function refresh() {
      a.score = CHECK.score(a.ticks, t.checklist);
      STORE.put(a);
      scoreNum.textContent = a.score + " / 5";
      scoreWord.textContent = CHECK.label(a.score);
      tipsList.innerHTML = "";
      var missed = t.checklist.filter(function (c) { return !a.ticks[c.id]; });
      if (!missed.length) {
        tipsList.appendChild(h("li", { class: "tip-none", text: "You covered all 5 points. Try it again with the timer on, or pick a harder question." }));
      }
      missed.forEach(function (c) {
        tipsList.appendChild(h("li", {}, [h("strong", { text: c.label + ": " }), c.tip]));
      });
    }

    var items = t.checklist.map(function (c) {
      var box = h("input", { type: "checkbox", id: "c-" + c.id });
      box.checked = !!a.ticks[c.id];
      box.addEventListener("change", function () { a.ticks[c.id] = box.checked; refresh(); });
      return h("li", { class: "check-item" }, [
        h("label", { class: "check-label", for: "c-" + c.id }, [
          box,
          h("span", { class: "check-text" }, [
            h("span", { text: c.label }),
            a.auto && a.auto[c.id] ? h("span", { class: "auto-note", text: "Pre-ticked: your answer seems to mention this" }) : null
          ])
        ])
      ]);
    });

    var usefulRow = h("div", { class: "useful" });
    function drawUseful() {
      usefulRow.innerHTML = "";
      if (a.useful !== null && a.useful !== undefined) {
        usefulRow.appendChild(h("p", { class: "muted", text: "Thanks for the feedback." }));
        return;
      }
      usefulRow.appendChild(h("span", { class: "useful-q", text: "Was this useful?" }));
      ["Yes", "No"].forEach(function (label) {
        usefulRow.appendChild(h("button", { class: "btn-second btn-small", type: "button", onclick: function () {
          a.useful = label === "Yes"; STORE.put(a); drawUseful();
        } }, [label]));
      });
    }

    var others = questionsOf(t.id).filter(function (x) { return x.id !== q.id; });
    var next = others[Math.floor(Math.random() * others.length)];

    render([
      topBar(t.name.toUpperCase(), "Your result", function () { go("#/type/" + t.id); }),
      h("main", { class: "screen" }, [
        h("div", { class: "score-card" }, [
          h("div", { class: "score-line" }, [scoreNum, scoreWord]),
          h("p", { class: "score-note", text: "This is a self-check, not an official grade. Untick anything your answer didn't really cover, and tick anything it did." })
        ]),
        h("div", { class: "question-card small" }, [h("p", { class: "question", text: q.text })]),
        h("section", { class: "block" }, [
          h("h2", { class: "section-title", text: "Checklist" }),
          h("ul", { class: "checklist" }, items)
        ]),
        tipsBlock,
        h("section", { class: "block" }, [
          h("h2", { class: "section-title", text: "Key points a strong answer includes" }),
          h("ul", { class: "keys" }, q.keys.map(function (k) { return h("li", { text: k }); }))
        ]),
        h("details", { class: "hint" }, [
          h("summary", { text: "Your answer (" + a.words + (a.words === 1 ? " word" : " words") + ")" }),
          h("p", { class: "your-answer", text: a.answer })
        ]),
        usefulRow,
        h("div", { class: "cohort" }, [
          h("p", { class: "cohort-title", text: "Want a full plan to crack PM interviews?" }),
          h("p", { class: "cohort-text", text: "The SkillNavora cohort takes you from basics to interview-ready with mentors and live practice." }),
          h("a", { class: "btn-second btn-block", href: COHORT_URL, target: "_blank", rel: "noopener" }, ["See the SkillNavora cohort"])
        ]),
        h("div", { class: "row-btns" }, [
          h("button", { class: "btn-second", type: "button", onclick: function () { drafts[q.id] = a.answer; go("#/q/" + q.id); } }, ["Try again"]),
          next ? h("button", { class: "btn-second", type: "button", onclick: function () { go("#/q/" + next.id); } }, ["Next question"]) : null
        ])
      ]),
      h("div", { class: "bottom-bar" }, [h("button", { class: "btn-main", type: "button", onclick: function () { go("#/"); } }, ["Done"])])
    ]);
    refresh();
    drawUseful();
  }

  // ---------- history ----------
  function historyScreen() {
    var attempts = STORE.all().slice().sort(function (x, y) { return y.at - x.at; });
    var body;
    if (!attempts.length) {
      body = [h("p", { class: "empty", text: "No practice yet. Your attempts will show up here." }),
        h("button", { class: "btn-main", type: "button", onclick: surprise }, ["Start with a random question"])];
    } else {
      var avg = attempts.reduce(function (s, a) { return s + a.score; }, 0) / attempts.length;
      body = [
        h("div", { class: "stats" }, [
          h("div", { class: "stat" }, [h("span", { class: "stat-num", text: String(attempts.length) }), h("span", { class: "stat-label", text: attempts.length === 1 ? "practice" : "practices" })]),
          h("div", { class: "stat" }, [h("span", { class: "stat-num", text: avg.toFixed(1) + " / 5" }), h("span", { class: "stat-label", text: "average score" })])
        ]),
        h("div", { class: "list" }, attempts.map(function (a) {
          var q = questionById(a.qid), t = q ? typeById(q.type) : null;
          return h("button", { class: "q-row", type: "button", onclick: function () { go("#/result/" + a.id); } }, [
            h("span", { class: "q-text", text: q ? q.text : "Question no longer available" }),
            h("span", { class: "q-meta", text: (t ? t.name + " · " : "") + formatDate(a.at) + " · " + a.score + " / 5" })
          ]);
        })),
        h("button", { class: "btn-link", type: "button", onclick: function () {
          if (confirm("Delete all your practice history on this device? This can't be undone.")) { STORE.clear(); historyScreen(); }
        } }, ["Clear history"])
      ];
    }
    render([topBar("YOUR PROGRESS", "History", function () { go("#/"); }), h("main", { class: "screen" }, body)]);
  }

  // ---------- routing ----------
  function route() {
    stopTimer();
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    if (parts[0] === "type") return typeScreen(parts[1]);
    if (parts[0] === "q") return practiceScreen(parts[1]);
    if (parts[0] === "result") return resultScreen(parts[1]);
    if (parts[0] === "history") return historyScreen();
    return homeScreen();
  }
  window.addEventListener("hashchange", route);
  route();
})();
