/* 107 Ready: screens and app logic.
   Everything is stored on the device (localStorage). No accounts, nothing is sent anywhere.
   When you change any app file, bump APP_VERSION here AND VERSION in sw.js so phones pick up the update. */
"use strict";

const APP_VERSION = "1.3.0";
const TERMS_VERSION = 1;
const STORE_KEY = "part107.v1";

const E = window.Engine;
const M = window.META;
const QB = window.QB;
const BANK = QB.list;
const AREA = Object.fromEntries(M.areas.map((a) => [a.id, a]));
const TASK = Object.fromEntries(M.tasks.map((t) => [t.id, t]));
const LETTERS = ["A", "B", "C"];

/* ================================================================ utilities */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const pct = (x) => Math.round(x * 100) + "%";
const today = () => E.dateStr();
function niceDate(ds) {
  const [y, m, d] = ds.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
function fmtTime(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0");
}
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}
function taskName(id) { return TASK[id] ? TASK[id].name : id; }
function areaOf(taskId) { return taskId.split(".").slice(0, 2).join("."); }

/* ================================================================ saved data */
function defaultState() {
  return {
    schema: 1,
    terms: 0,
    settings: { newPerDay: 10, examDate: "" },
    q: {},          // question id -> { box, due, right, wrong, last, first, lastTest }
    f: {},          // fact id -> { box, due } (no longer used)
    fsaved: {},     // flashcard id -> true (Saved deck)
    fhidden: {},    // flashcard id -> true (hidden from decks)
    answers: [],    // { d, id, ok, m }
    days: {},       // date -> { n, ok }
    tests: [],      // finished tests
    active: null,   // test in progress
    mistakes: [],   // most recent missed question ids
    saved: {},      // question id -> true
    read: {},       // lesson task id -> date read
    session: null,  // unfinished learn session
  };
}
function migrate(s) {
  const d = defaultState();
  for (const k of Object.keys(d)) if (s[k] === undefined) s[k] = d[k];
  s.settings = Object.assign(d.settings, s.settings || {});
  return s;
}
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return migrate(JSON.parse(raw));
  } catch (e) { /* fall through to a fresh state */ }
  return defaultState();
}
let S = load();
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
  catch (e) { toast("Couldn't save progress. Is storage full?"); }
}

/* ================================================================ navigation */
let stack = [];
let current = { name: "home", args: {} };
const SCREENS = {};
function go(name, args = {}, opts = {}) {
  if (!opts.replace && !opts.root) stack.push(current);
  if (opts.root) stack = [];
  current = { name, args };
  render();
  window.scrollTo(0, 0);
}
function back() {
  current = stack.pop() || { name: "home", args: {} };
  render();
}
function tab(name) { go(name, {}, { root: true }); }
function render() {
  stopTimer();
  document.body.classList.toggle("in-test", current.name === "test");
  const tabName = { home: "home", study: "study", task: "study", tips: "study", decks: "study", deck: "study", tests: "tests", results: "tests", progress: "progress", more: "more" }[current.name];
  $$("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tabName));
  const main = $("#main");
  main.innerHTML = "";
  SCREENS[current.name](main, current.args);
}
function topbar(title, backLabel = "Back") {
  return `<div class="topbar"><button class="back" data-act="back">‹ ${esc(backLabel)}</button><div class="grow"></div>${title ? "" : ""}</div>`;
}

/* ================================================================ overlay sheets */
function sheet(html, onMount) {
  const o = $("#overlay");
  o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  o.hidden = false;
  o.onclick = (e) => { if (e.target === o && !o.dataset.locked) closeSheet(); };
  if (onMount) onMount($(".sheet", o));
}
function closeSheet() {
  const o = $("#overlay");
  o.hidden = true;
  o.innerHTML = "";
  delete o.dataset.locked;
}

function showFigure(figId) {
  const fig = M.figures[figId] || { title: figId };
  const v = document.createElement("div");
  v.className = "viewer";
  v.innerHTML = `
    <div class="vbar"><b>${esc(fig.title)}</b>
      <button data-z="-1" aria-label="Zoom out">−</button><button data-z="1" aria-label="Zoom in">+</button>
      <button data-close aria-label="Close">Done</button></div>
    <div class="vscroll"><img src="fig/${figId}.jpg" alt="${esc(fig.title)}"></div>`;
  document.body.appendChild(v);
  const img = $("img", v), scroller = $(".vscroll", v);
  let zoom = 1;
  const apply = () => {
    const w = scroller.clientWidth * zoom;
    img.style.width = w + "px";
  };
  img.onload = apply;
  apply();
  v.addEventListener("click", (e) => {
    const z = e.target.closest("[data-z]");
    if (z) {
      const cx = (scroller.scrollLeft + scroller.clientWidth / 2) / img.clientWidth;
      const cy = (scroller.scrollTop + scroller.clientHeight / 2) / img.clientHeight;
      zoom = Math.min(5, Math.max(1, zoom * (z.dataset.z === "1" ? 1.6 : 1 / 1.6)));
      apply();
      scroller.scrollLeft = cx * img.clientWidth - scroller.clientWidth / 2;
      scroller.scrollTop = cy * img.clientHeight - scroller.clientHeight / 2;
    }
    if (e.target.closest("[data-close]")) v.remove();
  });
  // Double-tap to zoom in at that spot.
  let lastTap = 0;
  img.addEventListener("click", (e) => {
    const now = Date.now();
    if (now - lastTap < 300) {
      const r = img.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      zoom = zoom >= 3 ? 1 : zoom * 2;
      apply();
      scroller.scrollLeft = fx * img.clientWidth - scroller.clientWidth / 2;
      scroller.scrollTop = fy * img.clientHeight - scroller.clientHeight / 2;
    }
    lastTap = now;
  });
}

/* ================================================================ disclaimer */
function termsHTML() {
  return `
    <div class="legal">
      <h2>Before you start</h2>
      <p><b>107 Ready is a study aid.</b> It is not affiliated with, endorsed by, or connected to the Federal Aviation Administration (FAA) or PSI Services.</p>
      <h3>About the questions</h3>
      <p>Except for the FAA's published sample questions (marked "FAA sample"), the questions are original study questions written for this app. They are <b>not</b> actual test questions. The FAA does not publish answers to its sample questions; those answers and all explanations are this app's.</p>
      <p>Content was written from the current text of 14 CFR parts 107, 89 and 48 and FAA handbooks and was checked automatically, but <b>it has not yet been proofread by a person</b>. It may contain errors.</p>
      <h3>Always check the rules</h3>
      <p>Regulations, airspace and test content change. Before flying, rely on the current regulations (ecfr.gov), FAA guidance (faa.gov/uas) and your own preflight checks, not this app. The estimated score is a guide only and does not predict your result.</p>
      <h3>Your data</h3>
      <p>Your progress is stored only on this device. Nothing is sent anywhere. Use More › Back up to keep a copy.</p>
      <p class="muted small">Chart excerpts and figures are from the FAA's Airman Knowledge Testing Supplement (FAA-CT-8080-2H), a U.S. government work. They are not to scale and not for navigation.</p>
      <label class="check"><input type="checkbox" id="ack"> I understand this is a study aid that may contain errors and is not FAA material.</label>
      <button class="btn big" id="ackbtn" disabled>I Acknowledge</button>
    </div>`;
}
function requireTerms() {
  if (S.terms >= TERMS_VERSION) return;
  sheet(termsHTML(), (el) => {
    $("#overlay").dataset.locked = "1";
    const cb = $("#ack", el), btn = $("#ackbtn", el);
    cb.onchange = () => { btn.disabled = !cb.checked; };
    btn.onclick = () => { S.terms = TERMS_VERSION; save(); closeSheet(); };
  });
}

/* ================================================================ HOME */
SCREENS.home = (el) => {
  const r = E.readiness(S, BANK, M);
  const st = E.stats(S, BANK);
  const plan = E.dailyReview(S, BANK, M, S.settings.newPerDay);
  const todo = plan.due.length + plan.fresh.length;
  const streak = E.streak(S);
  const ringPct = r.enough ? r.score : 0;
  const C = 2 * Math.PI * 48;
  const ringColor = !r.enough ? "#5B92F0" : r.score >= 0.8 ? "#3DDC97" : r.score >= 0.7 ? "#F5C451" : "#FF7A70";
  let exam = "";
  if (S.settings.examDate) {
    const n = E.daysBetween(today(), S.settings.examDate);
    exam = n > 0 ? `${n} day${n === 1 ? "" : "s"} to your test` : n === 0 ? "Test day. You've got this." : "";
  }
  const weak = E.weakTasks(S, BANK, M).slice(0, 3);
  el.innerHTML = `
    <section class="hero">
      <div class="row between" style="align-items:flex-start">
        <div class="grow" style="position:relative;z-index:1">
          <div class="brand">Part 107 · Remote Pilot</div>
          <h1>107 Ready</h1>
          <div class="meta">${streak ? `🔥 ${streak}-day streak<br>` : ""}${st.mastered} of ${st.total} questions mastered${exam ? `<br>✈︎ ${esc(exam)}` : ""}</div>
        </div>
        <div class="ring" style="z-index:1">
          <svg width="112" height="112" viewBox="0 0 112 112">
            <circle cx="56" cy="56" r="48" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="10"/>
            <circle cx="56" cy="56" r="48" fill="none" stroke="${ringColor}" stroke-width="10" stroke-linecap="round"
              stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - ringPct)}"/>
          </svg>
          <div class="val">${r.enough ? `<b>${pct(r.score)}</b><span>est. score</span>` : `<b>—</b><span>est. score</span>`}</div>
        </div>
      </div>
      ${r.enough ? "" : `<p class="small" style="opacity:.8;position:relative;z-index:1;margin-top:10px">Answer ${Math.max(0, 40 - r.answered)} more questions across the topics to see your estimated score. 70% passes.</p>`}
    </section>

    ${S.active ? `<div class="card" style="border-color:var(--magenta)"><div class="row"><div class="grow"><b>Test in progress</b><div class="muted small">${S.active.items.filter((i) => i.pick !== null).length} of ${S.active.items.length} answered · the clock is still running</div></div></div><button class="btn" data-act="resume" style="margin-top:10px">Resume test</button></div>` : ""}

    <div class="card">
      <div class="row between"><b>Daily Review</b><span class="pill">${plan.due.length} due · ${plan.fresh.length} new</span></div>
      <p class="muted small">Spaced repetition: questions you miss come back tomorrow; ones you know come back after 3, 7, 14, then 30 days. New questions are mixed in like the real test's topic weights.</p>
      ${todo ? `<button class="btn big" data-act="daily">Start Daily Review (${todo})</button>`
        : `<p><b>✓ All done for today.</b></p><button class="btn secondary" data-act="extra">Extra practice (10 questions)</button>`}
    </div>

    <div class="tiles">
      <button class="tile" data-act="fulltest"><span class="ic">⏱</span><b>Practice Test</b><span>60 questions · 2 hours, weighted like the real test</span></button>
      <button class="tile" data-act="quiz"><span class="ic">⚡</span><b>Quick Quiz</b><span>10 mixed questions with answers as you go</span></button>
      <button class="tile" data-act="charts"><span class="ic">🗺</span><b>Chart Lab</b><span>Sectional chart and figure questions</span></button>
      <button class="tile" data-act="facts"><span class="ic">🃏</span><b>Flashcards</b><span>Decks by topic: the numbers to memorize</span></button>
    </div>

    ${weak.length ? `<h2>Lessons for you</h2><div class="list">${weak.map((w) => `
      <button data-task="${w.task}"><span class="dot" style="background:${AREA[areaOf(w.task)].color}"></span>
        <div class="grow"><div class="li-title">${esc(taskName(w.task))}</div><div class="li-sub">${w.misses} miss${w.misses === 1 ? "" : "es"} in the last 30 days</div></div><span class="chev">›</span></button>`).join("")}</div>` : ""}
  `;
  el.onclick = (e) => {
    const b = e.target.closest("[data-act],[data-task]");
    if (!b) return;
    if (b.dataset.task) return go("task", { task: b.dataset.task });
    const act = b.dataset.act;
    if (act === "resume") go("test");
    if (act === "daily") startDaily();
    if (act === "extra") startLearn("Extra Practice", pickPractice(BANK, 10), "extra");
    if (act === "fulltest") confirmStartTest(60);
    if (act === "quiz") startLearn("Quick Quiz", pickPractice(BANK, 10), "quiz");
    if (act === "charts") startLearn("Chart Lab", E.shuffle(BANK.filter((q) => q.fig).map((q) => q.id)), "charts");
    if (act === "facts") go("decks");
  };
};

/* Pick practice questions: least-known first, weighted toward the blueprint. */
function pickPractice(pool, n) {
  const score = (q) => {
    const c = S.q[q.id];
    if (!c) return 1 + Math.random();
    return (c.wrong - c.right * 0.5) + (5 - c.box) * 0.3 + Math.random();
  };
  const byArea = {};
  pool.forEach((q) => { (byArea[q.area] = byArea[q.area] || []).push(q); });
  Object.values(byArea).forEach((arr) => arr.sort((a, b) => score(b) - score(a)));
  const areas = M.areas.filter((a) => byArea[a.id]);
  const counts = {};
  const sumW = areas.reduce((s, a) => s + a.weight, 0);
  areas.forEach((a) => { counts[a.id] = 0; });
  const out = [];
  while (out.length < n && areas.some((a) => byArea[a.id].length)) {
    let best = null, gap = -Infinity;
    areas.forEach((a) => {
      if (!byArea[a.id].length) return;
      const g = (a.weight / sumW) * (out.length + 1) - counts[a.id];
      if (g > gap) { gap = g; best = a.id; }
    });
    out.push(byArea[best].shift().id);
    counts[best]++;
  }
  return E.shuffle(out);
}

function startDaily() {
  const plan = E.dailyReview(S, BANK, M, S.settings.newPerDay);
  const ids = [...plan.due, ...plan.fresh];
  if (!ids.length) return toast("Nothing due. Try extra practice.");
  startLearn("Daily Review", ids, "daily", { requeue: true });
}

/* ================================================================ LEARN SESSION (answers shown as you go) */
function startLearn(title, ids, mode, opts = {}) {
  if (!ids.length) return toast("No questions here yet.");
  S.session = { title, mode, queue: ids.slice(), done: [], requeue: !!opts.requeue, again: {}, cur: null };
  save();
  go("learn");
}
SCREENS.learn = (el) => {
  const ss = S.session;
  if (!ss) return back();
  if (!ss.cur) {
    if (!ss.queue.length) return learnSummary(el);
    const id = ss.queue.shift();
    ss.cur = { id, order: E.choiceOrder(), pick: null };
    save();
  }
  const q = QB.byId[ss.cur.id];
  const total = ss.done.length + ss.queue.length + 1;
  const answered = ss.cur.pick !== null;
  const area = AREA[q.area];
  el.innerHTML = `
    <div class="topbar"><button class="back" data-act="quit">✕ ${esc(ss.title)}</button><div class="grow"></div>
      <button class="star ${S.saved[q.id] ? "on" : ""}" data-act="star" aria-label="Save question">${S.saved[q.id] ? "★" : "☆"}</button></div>
    <div class="progress"><i style="width:${(ss.done.length / total) * 100}%"></i></div>
    <div class="qhead"><span class="dot" style="background:${area.color}"></span>${esc(area.short)} · ${esc(taskName(q.task))}${q.src === "faa" ? ' · <span class="pill">FAA sample</span>' : ""}<div class="grow"></div>${ss.done.length + 1} / ${total}</div>
    ${questionHTML(q, ss.cur.order, ss.cur.pick, answered)}
    ${answered ? explainHTML(q, ss.cur.pick) + `<div class="qfoot"><button class="btn big" data-act="next">${ss.queue.length ? "Next" : "Finish"}</button></div>` : ""}
  `;
  el.onclick = (e) => {
    const b = e.target.closest("[data-act],[data-c],[data-fig]");
    if (!b) return;
    if (b.dataset.fig) return showFigure(b.dataset.fig);
    if (b.dataset.c !== undefined && !answered) {
      const pick = Number(b.dataset.c);
      ss.cur.pick = pick;
      const ok = pick === 0;
      E.recordAnswer(S, q.id, ok, ss.mode);
      if (!ok && ss.requeue && !ss.again[q.id]) {
        // Missed in Daily Review: it comes back once more at the end of this session.
        ss.again[q.id] = 1;
        ss.queue.push(q.id);
      }
      save();
      return render();
    }
    const act = b.dataset.act;
    if (act === "next") {
      ss.done.push({ id: q.id, ok: ss.cur.pick === 0 });
      ss.cur = null;
      save();
      render();
      window.scrollTo(0, 0);
    }
    if (act === "star") { toggleSaved(q.id); render(); }
    if (act === "quit") {
      if (ss.done.length && ss.queue.length) {
        if (!confirm("Stop this session? Your answers so far are saved.")) return;
      }
      S.session = null;
      save();
      back();
    }
  };
};
function questionHTML(q, order, pick, reveal) {
  const fig = q.fig ? `<button class="figbtn" data-fig="${q.fig}"><img src="fig/${q.fig}.jpg" alt=""><div class="grow">View ${esc(M.figures[q.fig] ? M.figures[q.fig].title.split(".")[0] : "figure")}<div class="small muted" style="font-weight:400">Tap to open · zoom with + or double-tap</div></div></button>` : "";
  return `${fig}<div class="qtext">${esc(q.q)}</div>
    <div class="choices">${order.map((c, i) => {
      let cls = "";
      if (reveal) { if (c === 0) cls = "right"; else if (c === pick) cls = "wrong"; }
      else if (c === pick) cls = "sel";
      return `<button class="choice ${cls}" data-c="${c}" ${reveal ? "disabled" : ""}><span class="let">${LETTERS[i]}</span><span>${esc(q.a[c])}</span></button>`;
    }).join("")}</div>`;
}
function explainHTML(q, pick) {
  const ok = pick === 0;
  return `<div class="explain ${ok ? "" : "bad"}"><div class="verdict" style="color:${ok ? "var(--ok)" : "var(--bad)"}">${ok ? "Correct" : pick === null || pick === undefined ? "Not answered" : "Not quite"}</div>
    ${esc(q.why)}<div class="ref">📖 ${esc(q.ref)}</div></div>`;
}
function learnSummary(el) {
  const ss = S.session;
  // Count each question once, using its first attempt.
  const first = {};
  ss.done.forEach((d) => { if (first[d.id] === undefined) first[d.id] = d.ok; });
  const ids = Object.keys(first);
  const right = ids.filter((id) => first[id]).length;
  const missed = ids.filter((id) => !first[id]);
  el.innerHTML = `
    <div class="topbar"><button class="back" data-act="done">‹ Done</button></div>
    <div class="card center">
      <div class="muted">${esc(ss.title)}</div>
      <div class="score-big" style="margin:8px 0">${right}/${ids.length}</div>
      <div class="muted">${ids.length ? pct(right / ids.length) : ""} right on the first try</div>
    </div>
    ${missed.length ? `<h2>To review</h2><div class="list">${missed.map((id) => {
      const q = QB.byId[id];
      return `<div class="li"><div class="grow"><div class="li-title">${esc(q.q)}</div><div class="li-sub">✓ ${esc(q.a[0])}</div></div></div>`;
    }).join("")}</div>` : ""}
    <button class="btn big" data-act="done" style="margin-top:14px">Done</button>`;
  el.onclick = (e) => {
    if (e.target.closest("[data-act=done]")) { S.session = null; save(); go("home", {}, { root: true }); }
  };
}
function toggleSaved(id) {
  if (S.saved[id]) delete S.saved[id]; else S.saved[id] = true;
  save();
  toast(S.saved[id] ? "Saved for later" : "Removed from saved");
}

/* ================================================================ STUDY */
SCREENS.study = (el) => {
  const acc = E.taskAccuracy(S, BANK);
  const faaCount = BANK.filter((q) => q.src === "faa").length;
  const chartCount = BANK.filter((q) => q.fig).length;
  const savedCount = Object.keys(S.saved).filter((id) => QB.byId[id]).length;
  el.innerHTML = `
    <h1>Study</h1>
    <div class="list">
      <button data-act="tips"><span style="font-size:20px">💡</span><div class="grow"><div class="li-title">Helpful test tips</div><div class="li-sub">Answer-choice patterns and test-day strategy</div></div><span class="chev">›</span></button>
      <button data-act="mistakes"><span style="font-size:20px">↺</span><div class="grow"><div class="li-title">Mistakes to review</div><div class="li-sub">Your most recent misses</div></div>${S.mistakes.length ? `<span class="badge">${S.mistakes.length}</span>` : ""}<span class="chev">›</span></button>
      <button data-act="saved"><span style="font-size:20px">★</span><div class="grow"><div class="li-title">Saved questions</div><div class="li-sub">Questions you starred</div></div>${savedCount ? `<span class="pill">${savedCount}</span>` : ""}<span class="chev">›</span></button>
      <button data-act="faa"><span style="font-size:20px">🏛</span><div class="grow"><div class="li-title">FAA sample questions</div><div class="li-sub">The FAA's ${faaCount} published samples</div></div><span class="chev">›</span></button>
      <button data-act="charts"><span style="font-size:20px">🗺</span><div class="grow"><div class="li-title">Chart Lab</div><div class="li-sub">${chartCount} sectional chart and figure questions</div></div><span class="chev">›</span></button>
      <button data-act="facts"><span style="font-size:20px">🃏</span><div class="grow"><div class="li-title">Flashcards</div><div class="li-sub">${window.FACTS.length + BANK.length} cards: key facts and every question</div></div><span class="chev">›</span></button>
    </div>
    ${M.areas.map((a) => `
      <div class="area-h"><span class="dot" style="background:${a.color}"></span><h2>${esc(a.short)}</h2><span class="muted small">${Math.round(a.weight * 100)}% of the test · about ${a.count} questions</span></div>
      <div class="list">${M.tasks.filter((t) => areaOf(t.id) === a.id).map((t) => {
        const n = BANK.filter((q) => q.task === t.id).length;
        const ac = acc[t.id];
        const read = S.read[t.id];
        return `<button data-task="${t.id}"><div class="grow"><div class="li-title">${esc(t.name)} ${read ? '<span class="muted small">✓</span>' : ""}</div><div class="li-sub">${esc(t.blurb)} · ${n} Qs</div></div>
          ${ac ? `<div class="minibar"><div class="bar"><i style="width:${(ac.ok / ac.n) * 100}%;background:${ac.ok / ac.n >= 0.8 ? "var(--ok)" : ac.ok / ac.n >= 0.7 ? "var(--warn)" : "var(--bad)"}"></i></div><div class="small muted center">${pct(ac.ok / ac.n)}</div></div>` : ""}
          <span class="chev">›</span></button>`;
      }).join("")}</div>`).join("")}
  `;
  el.onclick = (e) => {
    const b = e.target.closest("[data-act],[data-task]");
    if (!b) return;
    if (b.dataset.task) return go("task", { task: b.dataset.task });
    const act = b.dataset.act;
    if (act === "tips") go("tips");
    if (act === "mistakes") startLearn("Mistakes", S.mistakes.filter((id) => QB.byId[id]).slice(0, 20), "mistakes");
    if (act === "saved") startLearn("Saved", E.shuffle(Object.keys(S.saved).filter((id) => QB.byId[id])), "saved");
    if (act === "faa") startLearn("FAA Samples", BANK.filter((q) => q.src === "faa").map((q) => q.id), "faa");
    if (act === "charts") startLearn("Chart Lab", E.shuffle(BANK.filter((q) => q.fig).map((q) => q.id)), "charts");
    if (act === "facts") go("decks");
  };
};

SCREENS.task = (el, { task }) => {
  const t = TASK[task];
  const L = window.LESSONS[task];
  const qs = BANK.filter((q) => q.task === task);
  const facts = window.FACTS.filter((f) => f[1] === task);
  const nCards = facts.length + qs.length;
  const ac = E.taskAccuracy(S, BANK)[task];
  el.innerHTML = `
    ${topbar()}
    <div class="qhead"><span class="dot" style="background:${AREA[areaOf(task)].color}"></span>${esc(AREA[areaOf(task)].name)} · ${task}</div>
    <h1>${esc(t.name)}</h1>
    ${ac ? `<p class="muted small">Recent accuracy ${pct(ac.ok / ac.n)} over ${ac.n} answers</p>` : ""}
    <div class="btn-row"><button class="btn" data-act="practice">Practice ${Math.min(10, qs.length)} questions</button><button class="btn secondary" data-act="facts">Flashcards (${nCards})</button></div>
    ${L ? `<div class="card lesson">${L.sections.map((s) => `<h3>${esc(s.h)}</h3><ul>${s.p.map((p) => `<li>${p}</li>`).join("")}</ul>`).join("")}
      <div class="refs">📖 ${esc(L.refs)}</div></div>
      <button class="btn ${S.read[task] ? "ghost" : "secondary"}" data-act="read">${S.read[task] ? "✓ Lesson read " + niceDate(S.read[task]) : "Mark lesson as read"}</button>` : ""}
    <button class="btn big" data-act="practice" style="margin-top:10px">Practice this topic</button>
    <button class="btn ghost" data-act="all">Practice all ${qs.length} questions in this topic</button>
  `;
  el.onclick = (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "back") back();
    if (act === "practice") startLearn(t.name, pickPractice(qs, 10), "topic");
    if (act === "all") startLearn(t.name, E.shuffle(qs.map((q) => q.id)), "topic");
    if (act === "facts") openDeck("task:" + task);
    if (act === "read") { S.read[task] = today(); save(); render(); }
  };
};

/* ================================================================ FLASHCARDS */
// Two kinds of cards: key facts (data/facts.js) and one card per practice question, built from the
// question bank so new questions get a card automatically. Card ids: facts keep their own ("k01"),
// question cards are "q:" + the question id. Saved and hidden cards: S.fsaved[id], S.fhidden[id].
let CARDS = null;
function allCards() {
  if (!CARDS) {
    CARDS = [
      ...window.FACTS.map(([id, task, front, back]) => ({ id, task, front, back, kind: "fact" })),
      ...BANK.map((q) => ({ id: "q:" + q.id, task: q.task, front: q.q, back: q.a[0], why: q.why, ref: q.ref, fig: q.fig, faa: q.src === "faa", kind: "q" })),
    ];
    CARDS.byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));
  }
  return CARDS;
}
// Deck keys: "facts" or "qs" for all of one kind, "facts:UA.I" / "qs:UA.I" for one area of it,
// "task:UA.I.B" for everything in a topic, "saved", and "hidden".
function deckCards(deck) {
  const all = allCards();
  if (deck === "hidden") return all.filter((c) => S.fhidden[c.id]);
  const visible = all.filter((c) => !S.fhidden[c.id]);
  if (deck === "saved") return visible.filter((c) => S.fsaved[c.id]);
  if (deck.startsWith("task:")) return visible.filter((c) => c.task === deck.slice(5));
  const [kind, area] = deck.split(":");
  return visible.filter((c) => c.kind === (kind === "facts" ? "fact" : "q") && (!area || areaOf(c.task) === area));
}
function deckName(deck) {
  if (deck === "saved") return "Saved";
  if (deck === "hidden") return "Hidden cards";
  if (deck.startsWith("task:")) return taskName(deck.slice(5));
  const [kind, area] = deck.split(":");
  const k = kind === "facts" ? "Key facts" : "Question cards";
  return area ? `${k} · ${AREA[area].short}` : `${k} · All`;
}
function openDeck(deck) {
  go("deck", { deck, ids: deckCards(deck).map((c) => c.id), i: 0, shuffled: false, flip: false });
}

SCREENS.decks = (el) => {
  const n = (d) => deckCards(d).length;
  const cards = (k) => `${k} card${k === 1 ? "" : "s"}`;
  const group = (kind, title, blurb, icon) => `
    <h2>${title}</h2><p class="muted small">${blurb}</p>
    <div class="decks">
      <button class="deckbtn all" data-deck="${kind}"><span class="ic">${icon}</span><b>All</b><span>${cards(n(kind))}</span></button>
      ${M.areas.map((a) => `<button class="deckbtn" data-deck="${kind}:${a.id}" style="--c:${a.color}"><span class="dot" style="background:${a.color}"></span><b>${esc(a.short)}</b><span>${cards(n(kind + ":" + a.id))}</span></button>`).join("")}
    </div>`;
  const hidden = n("hidden");
  el.innerHTML = `${topbar()}
    <h1>Flashcards</h1>
    <p class="muted">Pick a deck. Tap a card to flip it. Save cards to review later, or hide the ones you already know.</p>
    <div class="decks"><button class="deckbtn" data-deck="saved" style="grid-column:1/-1"><span class="ic">★</span><b>Saved</b><span>${cards(n("saved"))} from both kinds of deck</span></button></div>
    ${group("facts", "Key facts", "Short cards for the numbers and rules to memorize.", "🃏")}
    ${group("qs", "Question cards", "One card for every practice question: the question on the front, the answer and why on the back.", "❓")}
    ${hidden ? `<button class="btn ghost" data-deck="hidden">Hidden cards (${hidden}): view or put back</button>` : ""}`;
  el.onclick = (e) => {
    const b = e.target.closest("[data-deck],[data-act]");
    if (!b) return;
    if (b.dataset.act === "back") return back();
    if (b.dataset.deck) {
      if (!deckCards(b.dataset.deck).length) return toast(b.dataset.deck === "saved" ? "No saved cards yet. Tap ☆ on a card to save it." : "No cards in this deck.");
      openDeck(b.dataset.deck);
    }
  };
};

SCREENS.deck = (el, st) => {
  const byId = allCards().byId;
  const isHiddenDeck = st.deck === "hidden";
  // Drop cards that no longer belong (hidden here, or put back from the hidden deck).
  st.ids = st.ids.filter((id) => byId[id] && (isHiddenDeck ? S.fhidden[id] : !S.fhidden[id]) && (st.deck !== "saved" || S.fsaved[id]));
  if (st.i >= st.ids.length) st.i = Math.max(0, st.ids.length - 1);
  const total = st.ids.length;
  const c = total ? byId[st.ids[st.i]] : null;
  const long = c && (c.front.length > 110 || (c.back + (c.why || "")).length > 170);
  el.innerHTML = `${topbar()}
    <div class="qhead"><b>${esc(deckName(st.deck))}</b><div class="grow"></div>${total ? `${st.i + 1} / ${total}` : ""}</div>
    <div class="progress"><i style="width:${total ? ((st.i + 1) / total) * 100 : 0}%"></i></div>
    ${c ? `
      <div class="flash ${c.kind === "q" ? "qcard" : ""} ${long ? "long" : ""} ${st.flip ? "flip" : ""}" id="flash"><div class="flash-inner">
        <div class="flash-face front">
          <div class="flash-tag">${esc(taskName(c.task))}${c.faa ? " · FAA sample" : ""}</div>
          <div>${esc(c.front)}</div>
          ${c.fig ? `<button class="figchip" data-fig="${c.fig}">🗺 View ${esc(M.figures[c.fig].title.split(".")[0])}</button>` : ""}
          <div class="hint">Tap to flip</div></div>
        <div class="flash-face back">
          <div class="flash-q">${esc(c.front)}</div>
          <div class="flash-a">${esc(c.back)}</div>
          ${c.why ? `<div class="flash-why">${esc(c.why)}</div><div class="flash-ref">📖 ${esc(c.ref)}</div>` : ""}
        </div></div></div>`
      : `<div class="card center" style="margin:20px 0"><p><b>${isHiddenDeck ? "No hidden cards." : "This deck is empty."}</b></p>
          <p class="muted small">${isHiddenDeck ? "" : st.deck === "saved" ? "Saved cards appear here." : "You've hidden every card in this deck. Put some back from Hidden cards."}</p></div>`}
    <div class="deckbar">
      <button data-act="prev" ${!c || st.i === 0 ? "disabled" : ""} aria-label="Previous card">‹<span>Prev</span></button>
      <button data-act="save" class="${c && S.fsaved[c.id] ? "on" : ""}" ${c ? "" : "disabled"} aria-label="Save card">${c && S.fsaved[c.id] ? "★" : "☆"}<span>${c && S.fsaved[c.id] ? "Saved" : "Save"}</span></button>
      <button data-act="hide" ${c ? "" : "disabled"} aria-label="${isHiddenDeck ? "Put card back" : "Hide card"}">${isHiddenDeck ? "↩" : "✓"}<span>${isHiddenDeck ? "Put back" : "Got it, hide"}</span></button>
      <button data-act="shuffle" class="${st.shuffled ? "on" : ""}" ${total > 1 ? "" : "disabled"} aria-label="Shuffle">⤮<span>${st.shuffled ? "Shuffled" : "Shuffle"}</span></button>
      <button data-act="next" ${!c || st.i >= total - 1 ? "disabled" : ""} aria-label="Next card">›<span>Next</span></button>
    </div>`;
  const move = (d) => {
    const ni = st.i + d;
    if (ni < 0 || ni >= st.ids.length) return;
    st.i = ni; st.flip = false; render();
  };
  const card = $("#flash");
  if (card) {
    card.onclick = (e) => {
      const fb = e.target.closest("[data-fig]");
      if (fb) return showFigure(fb.dataset.fig);
      st.flip = !st.flip; card.classList.toggle("flip", st.flip);
    };
    // Swipe left/right to move through the deck.
    let x0 = null, y0 = null;
    card.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    card.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); move(dx < 0 ? 1 : -1); }
    });
  }
  el.onclick = (e) => {
    const b = e.target.closest("[data-act]");
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    if (act === "back") return back();
    if (act === "prev") move(-1);
    if (act === "next") move(1);
    if (act === "save") {
      if (S.fsaved[c.id]) delete S.fsaved[c.id]; else S.fsaved[c.id] = true;
      save(); toast(S.fsaved[c.id] ? "Saved for later" : "Removed from Saved"); render();
    }
    if (act === "hide") {
      if (isHiddenDeck) { delete S.fhidden[c.id]; toast("Put back in its deck"); }
      else { S.fhidden[c.id] = true; toast("Hidden. Find it under Hidden cards."); }
      save(); st.flip = false; render();
    }
    if (act === "shuffle") {
      if (st.shuffled) {
        // Back to the original order.
        const order = deckCards(st.deck).map((x) => x.id);
        st.ids = order.filter((id) => st.ids.includes(id));
        st.shuffled = false;
      } else {
        st.ids = E.shuffle(st.ids.slice());
        st.shuffled = true;
      }
      st.i = 0; st.flip = false;
      toast(st.shuffled ? "Deck shuffled" : "Back in order");
      render();
    }
  };
};
// Arrow keys move through a deck on a computer.
document.addEventListener("keydown", (e) => {
  if (current.name !== "deck" || !$("#overlay").hidden) return;
  const map = { ArrowLeft: "prev", ArrowRight: "next", " ": "flip" };
  const act = map[e.key];
  if (!act) return;
  e.preventDefault();
  if (act === "flip") { const c = $("#flash"); if (c) c.click(); return; }
  const b = $(`.deckbar [data-act=${act}]`);
  if (b && !b.disabled) b.click();
});

/* ================================================================ TESTS */
function confirmStartTest(n) {
  if (S.active) {
    sheet(`<h2>A test is in progress</h2><p>You have an unfinished test with the clock still running.</p>
      <div class="stack"><button class="btn" data-a="resume">Resume it</button><button class="btn danger" data-a="discard">Discard it and start a new one</button><button class="btn ghost" data-a="cancel">Cancel</button></div>`, (s) => {
      s.onclick = (e) => {
        const a = e.target.closest("[data-a]");
        if (!a) return;
        closeSheet();
        if (a.dataset.a === "resume") go("test");
        if (a.dataset.a === "discard") { S.active = null; save(); startTest(n); }
      };
    });
    return;
  }
  const minutes = Math.round((n / M.test.questions) * M.test.minutes);
  sheet(`<h2>${n === 60 ? "Full practice test" : "Mini test"}</h2>
    <p><b>${n} questions · ${minutes} minutes · 70% to pass</b></p>
    <p class="muted">Like the real test: questions are spread across the five areas by their official weight, there are three choices each, and no answers are shown until you finish. You can flag questions and change answers. The timer keeps running if you leave the app.</p>
    <div class="stack" style="margin-top:14px"><button class="btn big" data-a="go">Start</button><button class="btn ghost" data-a="cancel">Cancel</button></div>`, (s) => {
    s.onclick = (e) => {
      const a = e.target.closest("[data-a]");
      if (!a) return;
      closeSheet();
      if (a.dataset.a === "go") startTest(n);
    };
  });
}
function startTest(n) {
  const items = E.buildTest(S, BANK, M, n);
  const minutes = Math.round((n / M.test.questions) * M.test.minutes);
  const now = Date.now();
  S.active = { n, started: now, deadline: now + minutes * 60000, items, i: 0 };
  save();
  go("test");
}

let timerId = null;
function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
SCREENS.test = (el) => {
  const T = S.active;
  if (!T) return go("tests", {}, { root: true });
  if (Date.now() >= T.deadline) return finishTest(true);
  const it = T.items[T.i];
  const q = QB.byId[it.id];
  const answered = T.items.filter((x) => x.pick !== null).length;
  el.innerHTML = `
    <div class="testbar">
      <button class="back" data-act="exit">‹ Exit</button>
      <div class="grow center small muted">${T.i + 1} of ${T.items.length}</div>
      <button class="flagbtn ${it.flag ? "on" : ""}" data-act="flag">⚑ Flag</button>
      <span class="timer" id="timer">${fmtTime(T.deadline - Date.now())}</span>
    </div>
    <div class="progress"><i style="width:${(answered / T.items.length) * 100}%"></i></div>
    ${questionHTML(q, it.order, it.pick, false)}
    <div class="btn-row" style="margin-top:18px">
      <button class="btn secondary" data-act="prev" ${T.i === 0 ? "disabled" : ""}>‹ Prev</button>
      <button class="btn secondary" data-act="grid">${answered}/${T.items.length}</button>
      ${T.i < T.items.length - 1 ? `<button class="btn" data-act="next">Next ›</button>` : `<button class="btn" data-act="submit">Finish</button>`}
    </div>
    <button class="btn ghost" data-act="submit" style="margin-top:8px">Submit test</button>
  `;
  const tick = () => {
    const left = T.deadline - Date.now();
    const t = $("#timer");
    if (!t) return stopTimer();
    t.textContent = fmtTime(left);
    t.classList.toggle("low", left < 5 * 60000);
    if (left <= 0) { stopTimer(); finishTest(true); }
  };
  tick();
  timerId = setInterval(tick, 1000);
  el.onclick = (e) => {
    const b = e.target.closest("[data-act],[data-c],[data-fig]");
    if (!b) return;
    if (b.dataset.fig) return showFigure(b.dataset.fig);
    if (b.dataset.c !== undefined) {
      it.pick = Number(b.dataset.c);
      save();
      $$(".choice", el).forEach((c) => c.classList.toggle("sel", Number(c.dataset.c) === it.pick));
      const n = T.items.filter((x) => x.pick !== null).length;
      $(".progress > i", el).style.width = (n / T.items.length) * 100 + "%";
      $("[data-act=grid]", el).textContent = n + "/" + T.items.length;
      return;
    }
    const act = b.dataset.act;
    if (act === "next" && T.i < T.items.length - 1) { T.i++; save(); render(); }
    if (act === "prev" && T.i > 0) { T.i--; save(); render(); }
    if (act === "flag") { it.flag = !it.flag; save(); b.classList.toggle("on", it.flag); }
    if (act === "grid") showGrid();
    if (act === "submit") confirmSubmit();
    if (act === "exit") {
      toast("Test saved. The clock keeps running.");
      go("home", {}, { root: true });
    }
  };
};
function showGrid() {
  const T = S.active;
  sheet(`<h2>Questions</h2><p class="muted small">Blue = answered · ⚑ = flagged. Tap a number to go there.</p>
    <div class="navgrid">${T.items.map((x, i) => `<button class="${x.pick !== null ? "done" : ""} ${x.flag ? "flag" : ""} ${i === T.i ? "cur" : ""}" data-i="${i}">${i + 1}</button>`).join("")}</div>
    <button class="btn ghost" data-a="close" style="margin-top:14px">Close</button>`, (s) => {
    s.onclick = (e) => {
      const b = e.target.closest("[data-i],[data-a]");
      if (!b) return;
      closeSheet();
      if (b.dataset.i !== undefined) { T.i = Number(b.dataset.i); save(); render(); }
    };
  });
}
function confirmSubmit() {
  const T = S.active;
  const blank = T.items.filter((x) => x.pick === null).length;
  const flagged = T.items.filter((x) => x.flag).length;
  sheet(`<h2>Submit your test?</h2>
    ${blank ? `<p><b>${blank} unanswered</b> question${blank === 1 ? "" : "s"} will be counted wrong.</p>` : "<p>All questions are answered.</p>"}
    ${flagged ? `<p>${flagged} question${flagged === 1 ? " is" : "s are"} flagged for review.</p>` : ""}
    <div class="stack"><button class="btn big" data-a="yes">Submit and see my score</button><button class="btn ghost" data-a="no">Keep working</button></div>`, (s) => {
    s.onclick = (e) => {
      const b = e.target.closest("[data-a]");
      if (!b) return;
      closeSheet();
      if (b.dataset.a === "yes") finishTest(false);
    };
  });
}
function finishTest(timedOut) {
  const T = S.active;
  if (!T) return;
  stopTimer();
  const t = today();
  const sc = E.scoreTest(T.items, QB, M);
  T.items.forEach((it) => {
    // Questions left blank when time runs out still go into spaced repetition as misses.
    E.recordAnswer(S, it.id, it.pick === 0, "test", t);
    S.q[it.id].lastTest = t;
  });
  const rec = {
    date: t, n: T.n, right: sc.right, total: sc.total,
    secs: Math.round((Math.min(Date.now(), T.deadline) - T.started) / 1000),
    timedOut, byArea: sc.byArea, items: T.items.map((x) => [x.id, x.pick, x.order.join("")]),
  };
  S.tests.push(rec);
  if (S.tests.length > 60) S.tests.shift();
  S.active = null;
  save();
  go("results", { idx: S.tests.length - 1 }, { root: true });
  if (timedOut) toast("Time's up. Your test was submitted.");
}

SCREENS.tests = (el) => {
  const hist = S.tests.slice().reverse();
  el.innerHTML = `
    <h1>Practice Tests</h1>
    ${S.active ? `<div class="card" style="border-color:var(--magenta)"><b>Test in progress</b><p class="muted small">${S.active.items.filter((i) => i.pick !== null).length} of ${S.active.items.length} answered · ${fmtTime(S.active.deadline - Date.now())} left</p><button class="btn" data-act="resume">Resume</button></div>` : ""}
    <div class="card">
      <div class="row between"><b>Full practice test</b><span class="pill">60 Q · 2 hr</span></div>
      <p class="muted small">Matches the real UAG test: 60 questions weighted Regulations 48%, Operations 25%, Airspace 20%, Weather 5%, Loading 2%. Answers at the end. 70% passes.</p>
      <button class="btn big" data-n="60">Start full test</button>
    </div>
    <div class="card">
      <div class="row between"><b>Mini test</b><span class="pill">20 Q · 40 min</span></div>
      <p class="muted small">Same weighting and rules, one third the length.</p>
      <button class="btn secondary" data-n="20">Start mini test</button>
    </div>
    <p class="muted small">The real test also has 5 unscored trial questions (65 on screen). Since October 26, 2026 some questions show images from current sectional charts; practice those in Chart Lab.</p>
    <button class="btn secondary" data-act="tips" style="margin-bottom:14px">💡 Helpful test tips</button>
    ${hist.length ? `<h2>History</h2><div class="list">${hist.map((r, k) => {
      const idx = S.tests.length - 1 - k;
      const p = r.right / r.total;
      return `<button data-idx="${idx}"><div class="grow"><div class="li-title">${r.n === 60 ? "Full test" : "Mini test"} · ${niceDate(r.date)}</div><div class="li-sub">${r.right}/${r.total} · ${fmtTime(r.secs * 1000)}${r.timedOut ? " · time ran out" : ""}</div></div>
        <b style="color:${p >= M.test.pass ? "var(--ok)" : "var(--bad)"}">${pct(p)}</b><span class="chev">›</span></button>`;
    }).join("")}</div>` : ""}
  `;
  el.onclick = (e) => {
    const b = e.target.closest("[data-n],[data-idx],[data-act]");
    if (!b) return;
    if (b.dataset.n) confirmStartTest(Number(b.dataset.n));
    if (b.dataset.idx !== undefined) go("results", { idx: Number(b.dataset.idx) });
    if (b.dataset.act === "resume") go("test");
    if (b.dataset.act === "tips") go("tips");
  };
};

SCREENS.results = (el, { idx, show }) => {
  const r = S.tests[idx];
  if (!r) return go("tests", {}, { root: true });
  const p = r.right / r.total;
  const pass = p >= M.test.pass;
  const items = r.items.map(([id, pick, ord]) => ({ id, pick, order: ord.split("").map(Number), q: QB.byId[id] })).filter((x) => x.q);
  const missed = items.filter((x) => x.pick !== 0);
  const filter = show || "missed";
  const list = filter === "all" ? items : missed;
  el.innerHTML = `
    ${topbar("", "Tests")}
    <div class="card center">
      <div class="muted">${r.n === 60 ? "Full practice test" : "Mini test"} · ${niceDate(r.date)}</div>
      <div class="score-big" style="margin:10px 0 4px">${pct(p)}</div>
      <div class="${pass ? "verdict-pass" : "verdict-fail"}">${pass ? "PASS" : "BELOW PASSING"}</div>
      <div class="muted small" style="margin-top:6px">${r.right} of ${r.total} correct · need ${Math.ceil(M.test.pass * r.total)} · ${fmtTime(r.secs * 1000)}${r.timedOut ? " · time ran out" : ""}</div>
    </div>
    <div class="card"><b>By area</b>
      <table class="areas">${M.areas.map((a) => {
        const [ok, n] = r.byArea[a.id] || [0, 0];
        if (!n) return "";
        return `<tr><td><span class="dot" style="background:${a.color}"></span> ${esc(a.short)}</td><td style="width:40%"><div class="bar"><i style="width:${(ok / n) * 100}%;background:${ok / n >= 0.7 ? "var(--ok)" : "var(--bad)"}"></i></div></td><td class="num">${ok}/${n}</td></tr>`;
      }).join("")}</table></div>
    <div class="btn-row"><button class="btn ${filter === "missed" ? "" : "secondary"}" data-show="missed">Missed (${missed.length})</button><button class="btn ${filter === "all" ? "" : "secondary"}" data-show="all">All (${items.length})</button></div>
    ${missed.length ? `<button class="btn ghost" data-act="drill">Practice the missed questions now</button>` : ""}
    <div>${list.map((x) => `<div class="card"><div class="qhead"><span class="dot" style="background:${AREA[x.q.area].color}"></span>${esc(taskName(x.q.task))}<div class="grow"></div>
        <button class="star ${S.saved[x.id] ? "on" : ""}" data-star="${x.id}">${S.saved[x.id] ? "★" : "☆"}</button></div>
      ${questionHTML(x.q, x.order, x.pick, true)}${explainHTML(x.q, x.pick)}</div>`).join("")}</div>
  `;
  el.onclick = (e) => {
    const b = e.target.closest("[data-act],[data-show],[data-star],[data-fig]");
    if (!b) return;
    if (b.dataset.fig) return showFigure(b.dataset.fig);
    if (b.dataset.show) { current.args.show = b.dataset.show; render(); }
    if (b.dataset.star) { toggleSaved(b.dataset.star); render(); }
    if (b.dataset.act === "back") back();
    if (b.dataset.act === "drill") startLearn("Missed questions", missed.map((x) => x.id), "drill");
  };
};

/* ================================================================ PROGRESS */
SCREENS.progress = (el) => {
  const r = E.readiness(S, BANK, M);
  const st = E.stats(S, BANK);
  const acc = E.taskAccuracy(S, BANK);
  const last = S.tests.slice(-10);
  const t = today();
  const days = [];
  for (let k = 13; k >= 0; k--) {
    const d = E.addDays(t, -k);
    const n = S.days[d] ? S.days[d].n : 0;
    days.push(`<span class="${n >= 40 ? "l3" : n >= 15 ? "l2" : n > 0 ? "l1" : ""}" title="${niceDate(d)}: ${n}"></span>`);
  }
  el.innerHTML = `
    <h1>Progress</h1>
    <div class="card">
      <div class="row between"><b>Estimated test score</b><b style="font-size:22px">${r.enough ? pct(r.score) : "—"}</b></div>
      <p class="muted small">Your last 40 answers in each area, weighted like the real test. ${r.enough ? "70% passes; aim for 80%+ before test day." : "Needs at least 40 answers, including 5 in each of Regulations, Airspace and Operations."}</p>
      <table class="areas">${M.areas.map((a) => {
        const pa = r.perArea[a.id];
        return `<tr><td><span class="dot" style="background:${a.color}"></span> ${esc(a.short)} <span class="muted small">${Math.round(a.weight * 100)}%</span></td>
          <td style="width:38%"><div class="bar"><i style="width:${pa.acc === null ? 0 : pa.acc * 100}%;background:${pa.acc === null ? "var(--line)" : pa.acc >= 0.8 ? "var(--ok)" : pa.acc >= 0.7 ? "var(--warn)" : "var(--bad)"}"></i></div></td>
          <td class="num">${pa.acc === null ? "—" : pct(pa.acc)} <span class="muted small">(${pa.n})</span></td></tr>`;
      }).join("")}</table>
    </div>
    <div class="card">
      <b>Question bank</b>
      <p class="muted small">${st.seen} of ${st.total} seen · ${st.mastered} mastered (answered right in 4+ spaced reviews in a row)</p>
      <div class="bar"><i style="width:${(st.mastered / st.total) * 100}%;background:var(--ok)"></i></div>
    </div>
    <div class="card"><b>Last 14 days</b><p class="muted small">Questions answered per day</p><div class="days">${days.join("")}</div></div>
    ${last.length ? `<div class="card"><b>Practice test scores</b>
      <div class="chart-bars">${last.map((x) => { const p = x.right / x.total; return `<div class="col"><span>${pct(p)}</span><i class="${p >= M.test.pass ? "pass" : "fail"}" style="height:${Math.max(4, p * 100)}%"></i><span>${niceDate(x.date).replace(" ", " ")}</span></div>`; }).join("")}</div></div>` : ""}
    <h2>Topics</h2>
    <div class="list">${M.tasks.map((tk) => {
      const a = acc[tk.id];
      return `<button data-task="${tk.id}"><span class="dot" style="background:${AREA[areaOf(tk.id)].color}"></span><div class="grow"><div class="li-title">${esc(tk.name)}</div><div class="li-sub">${a ? `${pct(a.ok / a.n)} over last ${a.n}` : "Not started"}</div></div><span class="chev">›</span></button>`;
    }).join("")}</div>
  `;
  el.onclick = (e) => {
    const b = e.target.closest("[data-task]");
    if (b) go("task", { task: b.dataset.task });
  };
};

/* ================================================================ MORE */
SCREENS.more = (el) => {
  el.innerHTML = `
    <h1>More</h1>
    <div class="card stack">
      <div class="row between"><label for="examdate"><b>Test date</b><div class="muted small">Shows a countdown on Home</div></label><input type="date" id="examdate" value="${esc(S.settings.examDate)}"></div>
      <div class="row between"><label for="newper"><b>New questions per day</b><div class="muted small">Mixed into Daily Review</div></label>
        <select id="newper">${[5, 10, 15, 20, 30].map((n) => `<option ${n === S.settings.newPerDay ? "selected" : ""}>${n}</option>`).join("")}</select></div>
    </div>
    <div class="list">
      <button data-act="about"><div class="grow"><div class="li-title">About the test</div><div class="li-sub">Format, weights, what changed in 2025 and 2026</div></div><span class="chev">›</span></button>
      <button data-act="tips"><div class="grow"><div class="li-title">Helpful test tips</div><div class="li-sub">Answer-choice patterns and test-day strategy</div></div><span class="chev">›</span></button>
      <button data-act="terms"><div class="grow"><div class="li-title">Disclaimer and sources</div><div class="li-sub">Read before relying on this app</div></div><span class="chev">›</span></button>
      <button data-act="backup"><div class="grow"><div class="li-title">Back up progress</div><div class="li-sub">Save a file you can restore later</div></div><span class="chev">›</span></button>
      <button data-act="restore"><div class="grow"><div class="li-title">Restore from a backup</div></div><span class="chev">›</span></button>
      <button data-act="update"><div class="grow"><div class="li-title">Check for updates</div><div class="li-sub">Version ${APP_VERSION} · ${BANK.length} questions</div></div><span class="chev">›</span></button>
      <button data-act="reset"><div class="grow"><div class="li-title" style="color:var(--bad)">Reset all progress</div></div></button>
    </div>
    <input type="file" id="restorefile" accept="application/json,.json" hidden>
  `;
  $("#examdate").onchange = (e) => { S.settings.examDate = e.target.value; save(); toast("Test date saved"); };
  $("#newper").onchange = (e) => { S.settings.newPerDay = Number(e.target.value); save(); toast("Saved"); };
  $("#restorefile").onchange = (e) => restoreBackup(e.target.files[0]);
  el.onclick = (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "about") go("about");
    if (act === "tips") go("tips");
    if (act === "terms") go("terms");
    if (act === "backup") backup();
    if (act === "restore") $("#restorefile").click();
    if (act === "update") checkUpdate();
    if (act === "reset") {
      if (confirm("Erase all progress, test history and saved questions on this device?") && confirm("Are you sure? This can't be undone without a backup.")) {
        const terms = S.terms;
        S = defaultState();
        S.terms = terms;
        save();
        toast("Progress reset");
        go("home", {}, { root: true });
      }
    }
  };
};
SCREENS.about = (el) => {
  el.innerHTML = `${topbar()}
    <h1>About the test</h1>
    <div class="card lesson">
      <h3>Format</h3><ul>
        <li>Unmanned Aircraft General – Small (UAG), at a PSI testing center.</li>
        <li><b>60 scored questions</b> plus 5 unscored trial questions, <b>120 minutes</b>, <b>70%</b> to pass (42 of 60).</li>
        <li>Multiple choice with three answers. You get the testing supplement booklet (FAA-CT-8080-2H) for figures.</li>
        <li>Age 16+, an FTN from IACRA, a photo ID. Fail? Wait 14 days to retest.</li>
        <li>In 2025, 73,914 people took it: 83% passed, average score 79%.</li></ul>
      <h3>Weights since September 29, 2025</h3><ul>
        ${M.areas.map((a) => `<li><b>${esc(a.name)}</b>: ${Math.round(a.weight * 100)}% (about ${a.count} questions)</li>`).join("")}</ul>
      <h3>Chart images since October 26, 2026</h3><ul>
        <li>Some questions now show images from <b>current sectional charts</b> that are not in the supplement. The FAA won't preview them.</li>
        <li>Learn the chart legend: airspace lines and shading, airport data blocks, obstacle heights, MEFs, latitude and longitude.</li></ul>
      <h3>Most-missed topic</h3><ul>
        <li>The FAA reports one UAG topic missed by over 70% of test takers: the <b>Declaration of Compliance</b> for operations over people. See Study › Operations Over People.</li></ul>
      <h3>After you pass</h3><ul>
        <li>Apply in IACRA; TSA vetting; temporary certificate for up to 120 days.</li>
        <li>Stay current with free online recurrent training every 24 calendar months.</li></ul>
      <div class="refs">Sources: PSI UAG Candidate Information Bulletin (eff. Sep 29, 2025); FAA Airman Testing Community Advisories (Aug 2025, Oct 2026, Nov 2026); FAA test statistics 2025.</div>
    </div>`;
  el.onclick = (e) => { if (e.target.closest("[data-act=back]")) back(); };
};
SCREENS.tips = (el) => {
  const T = window.TIPS;
  el.innerHTML = `${topbar()}
    <h1>Helpful test tips</h1>
    <p class="muted">${esc(T.intro)}</p>
    ${T.sections.map((s) => `
      <h2>${esc(s.h)}</h2>
      ${s.note ? `<p class="muted small">${esc(s.note)}</p>` : ""}
      ${s.items.map((it) => `<div class="card tip">
        <b>${esc(it.title)}</b>
        ${it.stat ? `<div class="tip-stat">${esc(it.stat)}</div>` : ""}
        <p>${esc(it.tip)}</p></div>`).join("")}`).join("")}
    <p class="muted small">Pattern figures are from the FAA's 46 published sample questions (August 2021). The FAA publishes no answer key, so they use this app's answers, and 46 questions is a small sample.</p>`;
  el.onclick = (e) => { if (e.target.closest("[data-act=back]")) back(); };
};
SCREENS.terms = (el) => {
  el.innerHTML = `${topbar()}<div class="card">${termsHTML().replace(/<label class="check">[\s\S]*$/, "")}
    <h3>Sources</h3><ul class="small">
      <li>14 CFR parts 107, 89 and 48 (eCFR, current as of December 9, 2026)</li>
      <li>Remote Pilot – sUAS Airman Certification Standards, FAA-S-ACS-10B</li>
      <li>Remote Pilot – sUAS Study Guide, FAA-G-8082-22</li>
      <li>Airman Knowledge Testing Supplement, FAA-CT-8080-2H (figures)</li>
      <li>FAA UAG sample questions (August 2021)</li>
      <li>Pilot's Handbook of Aeronautical Knowledge; Aeronautical Information Manual</li></ul></div>`;
  el.onclick = (e) => { if (e.target.closest("[data-act=back]")) back(); };
};

function backup() {
  const data = JSON.stringify({ app: "107ready", version: APP_VERSION, saved: new Date().toISOString(), state: S });
  const blob = new Blob([data], { type: "application/json" });
  const name = `107-ready-backup-${today()}.json`;
  const file = new File([blob], name, { type: "application/json" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: "107 Ready backup" }).catch(() => {});
  } else {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
}
function restoreBackup(file) {
  if (!file) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const obj = JSON.parse(rd.result);
      if (obj.app !== "107ready" || !obj.state) throw new Error("not a backup");
      if (!confirm("Replace the progress on this device with this backup?")) return;
      S = migrate(obj.state);
      save();
      toast("Backup restored");
      go("home", {}, { root: true });
    } catch (e) {
      toast("That file isn't a 107 Ready backup.");
    }
  };
  rd.readAsText(file);
}

/* ================================================================ updates (service worker) */
let swReg = null;
function checkUpdate() {
  if (!swReg) return toast(`Version ${APP_VERSION}. Updates install automatically when online.`);
  swReg.update()
    .then(() => toast(swReg.installing || swReg.waiting ? "Updating…" : `You have the latest version (${APP_VERSION}).`))
    .catch(() => toast("Couldn't check. Are you online?"));
}
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  let reloading = false;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then((reg) => {
    swReg = reg;
    reg.update().catch(() => {});
  }).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // A new version took over. Reload once, unless a test is open (it reloads next launch instead).
    if (!hadController || reloading || current.name === "test") return;
    reloading = true;
    location.reload();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && swReg) swReg.update().catch(() => {});
  });
}

/* ================================================================ start */
$("#tabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-tab]");
  if (b) tab(b.dataset.tab);
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && current.name === "test" && S.active && Date.now() >= S.active.deadline) finishTest(true);
});
if (S.active && Date.now() >= S.active.deadline) {
  current = { name: "home", args: {} };
  finishTest(true);
} else {
  render();
}
requireTerms();
