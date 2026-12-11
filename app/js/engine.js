/* Study engine: question bank, spaced repetition, test building, scoring, readiness.
   No page code here, so it runs in the browser and in Node (scripts/test-engine.js). */
"use strict";
(function (root) {
  /* ---------------------------------------------------------------- question bank */
  const QB = {
    list: [],
    byId: {},
    add(id, acs, q, choices, why, ref, extra) {
      if (QB.byId[id]) throw new Error("Duplicate question id " + id);
      const parts = acs.split(".");
      const item = Object.assign({
        id, acs, q, a: choices, why, ref,
        area: parts.slice(0, 2).join("."),
        task: parts.slice(0, 3).join("."),
      }, extra || {});
      QB.list.push(item);
      QB.byId[id] = item;
      return item;
    },
  };

  /* ---------------------------------------------------------------- small helpers */
  function dateStr(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function addDays(ds, n) {
    const [y, m, d] = ds.split("-").map(Number);
    return dateStr(new Date(y, m - 1, d + n));
  }
  function daysBetween(a, b) {
    const [y1, m1, d1] = a.split("-").map(Number);
    const [y2, m2, d2] = b.split("-").map(Number);
    return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
  }
  function shuffle(arr, rnd) {
    rnd = rnd || Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  // Order in which to show a question's three choices. Index 0 in the data is always the correct one.
  function choiceOrder(rnd) { return shuffle([0, 1, 2], rnd); }

  /* ---------------------------------------------------------------- spaced repetition (Leitner) */
  // Box 0 = new. After a right answer move up one box; after a wrong answer go back to box 1 (due tomorrow).
  const INTERVALS = [0, 1, 3, 7, 14, 30]; // days until due, by box
  const MASTERED_BOX = 4;

  function recordAnswer(state, id, ok, mode, today) {
    today = today || dateStr();
    const c = state.q[id] || (state.q[id] = { box: 0, due: today, right: 0, wrong: 0, first: today });
    if (ok) {
      c.right++;
      c.box = Math.min(c.box + 1, INTERVALS.length - 1);
    } else {
      c.wrong++;
      c.box = 1;
    }
    c.due = addDays(today, ok ? INTERVALS[c.box] : 1);
    c.last = today;
    state.answers.push({ d: today, id, ok: ok ? 1 : 0, m: mode });
    if (state.answers.length > 4000) state.answers.splice(0, state.answers.length - 4000);
    const day = state.days[today] || (state.days[today] = { n: 0, ok: 0 });
    day.n++;
    if (ok) day.ok++;
    if (!ok) {
      state.mistakes = (state.mistakes || []).filter((x) => x !== id);
      state.mistakes.unshift(id);
      state.mistakes.length = Math.min(state.mistakes.length, 50);
    }
  }

  // Due cards first (oldest due first), then new cards spread by blueprint weight.
  function dailyReview(state, bank, meta, newPerDay, today) {
    today = today || dateStr();
    const due = bank.filter((q) => state.q[q.id] && state.q[q.id].box > 0 && state.q[q.id].due <= today)
      .sort((a, b) => state.q[a.id].due.localeCompare(state.q[b.id].due));
    const introducedToday = Object.values(state.q).filter((c) => c.first === today).length;
    const room = Math.max(0, newPerDay - introducedToday);
    const fresh = pickNew(state, bank, meta, room);
    return { due: due.map((q) => q.id), fresh: fresh.map((q) => q.id) };
  }

  function pickNew(state, bank, meta, n) {
    if (n <= 0) return [];
    const pools = {};
    meta.areas.forEach((a) => { pools[a.id] = shuffle(bank.filter((q) => q.area === a.id && !state.q[q.id])); });
    const out = [];
    const used = {};
    meta.areas.forEach((a) => { used[a.id] = 0; });
    while (out.length < n) {
      // Choose the area that is furthest behind its share.
      let best = null, bestGap = -Infinity;
      meta.areas.forEach((a) => {
        if (!pools[a.id].length) return;
        const gap = a.weight * (out.length + 1) - used[a.id];
        if (gap > bestGap) { bestGap = gap; best = a.id; }
      });
      if (!best) break;
      out.push(pools[best].pop());
      used[best]++;
    }
    return out;
  }

  function stats(state, bank) {
    let seen = 0, mastered = 0;
    bank.forEach((q) => {
      const c = state.q[q.id];
      if (!c) return;
      seen++;
      if (c.box >= MASTERED_BOX) mastered++;
    });
    return { total: bank.length, seen, mastered };
  }

  /* ---------------------------------------------------------------- tests */
  // Split n questions across areas by weight (largest remainder), e.g. 60 → 29/12/3/1/15.
  function areaCounts(meta, n) {
    if (n === meta.test.questions) {
      const out = {};
      meta.areas.forEach((a) => { out[a.id] = a.count; });
      return out;
    }
    const raw = meta.areas.map((a) => ({ id: a.id, x: a.weight * n }));
    const out = {};
    let total = 0;
    raw.forEach((r) => { out[r.id] = Math.floor(r.x); total += out[r.id]; });
    raw.sort((a, b) => (b.x - Math.floor(b.x)) - (a.x - Math.floor(a.x)));
    for (let i = 0; total < n; i = (i + 1) % raw.length) { out[raw[i].id]++; total++; }
    return out;
  }

  // Prefer questions never used in a test, then the ones used longest ago. Spread picks across tasks.
  function buildTest(state, bank, meta, n, rnd) {
    rnd = rnd || Math.random;
    const counts = areaCounts(meta, n);
    const ids = [];
    meta.areas.forEach((a) => {
      const pool = shuffle(bank.filter((q) => q.area === a.id), rnd);
      const lastUsed = (q) => (state.q[q.id] && state.q[q.id].lastTest) || "";
      // Tiers by when a question was last on a test ("" = never), oldest first.
      const tiers = {};
      pool.forEach((q) => { (tiers[lastUsed(q)] = tiers[lastUsed(q)] || []).push(q); });
      let taken = 0;
      for (const tier of Object.keys(tiers).sort()) {
        // Round-robin over tasks within a tier so one task does not take the whole area.
        const byTask = {};
        tiers[tier].forEach((q) => { (byTask[q.task] = byTask[q.task] || []).push(q); });
        const tasks = shuffle(Object.keys(byTask), rnd);
        while (taken < counts[a.id] && tasks.some((t) => byTask[t].length)) {
          for (const t of tasks) {
            if (taken >= counts[a.id]) break;
            if (byTask[t].length) { ids.push(byTask[t].shift().id); taken++; }
          }
        }
        if (taken >= counts[a.id]) break;
      }
    });
    shuffle(ids, rnd);
    return ids.map((id) => ({ id, order: choiceOrder(rnd), pick: null, flag: false }));
  }

  function scoreTest(items, bank, meta) {
    const byArea = {};
    meta.areas.forEach((a) => { byArea[a.id] = [0, 0]; });
    let right = 0;
    items.forEach((it) => {
      const q = bank.byId ? bank.byId[it.id] : bank.find((x) => x.id === it.id);
      const ok = it.pick === 0;
      byArea[q.area][1]++;
      if (ok) { byArea[q.area][0]++; right++; }
    });
    return { right, total: items.length, pct: items.length ? right / items.length : 0, byArea };
  }

  /* ---------------------------------------------------------------- readiness */
  // Estimated test score: recent accuracy in each area, weighted like the real test.
  function readiness(state, bank, meta) {
    const area = {};
    bank.forEach((q) => { area[q.id] = q.area; });
    const recent = {};
    meta.areas.forEach((a) => { recent[a.id] = []; });
    for (let i = state.answers.length - 1; i >= 0; i--) {
      const ans = state.answers[i];
      const ar = area[ans.id];
      if (ar && recent[ar].length < 40) recent[ar].push(ans.ok);
    }
    let est = 0, weightSeen = 0, answered = 0;
    const perArea = {};
    meta.areas.forEach((a) => {
      const r = recent[a.id];
      answered += r.length;
      const acc = r.length ? r.reduce((s, x) => s + x, 0) / r.length : null;
      perArea[a.id] = { acc, n: r.length };
      if (acc !== null) { est += a.weight * acc; weightSeen += a.weight; }
    });
    // Areas with no answers yet count as 50% so the estimate is not inflated early on.
    const missing = 1 - weightSeen;
    const score = est + missing * 0.5;
    const enough = answered >= 40 && meta.areas.every((a) => a.weight < 0.1 || perArea[a.id].n >= 5);
    return { score, perArea, answered, enough };
  }

  function taskAccuracy(state, bank) {
    const out = {};
    const task = {};
    bank.forEach((q) => { task[q.id] = q.task; });
    for (let i = state.answers.length - 1; i >= 0; i--) {
      const ans = state.answers[i];
      const t = task[ans.id];
      if (!t) continue;
      const o = out[t] || (out[t] = { n: 0, ok: 0, recentMiss: 0 });
      if (o.n >= 30) continue;
      o.n++;
      o.ok += ans.ok;
    }
    return out;
  }

  // Lessons for you: tasks ranked by recent misses, weighted by how much of the test the area is.
  function weakTasks(state, bank, meta, today) {
    today = today || dateStr();
    const task = {};
    bank.forEach((q) => { task[q.id] = q; });
    const miss = {};
    state.answers.forEach((a) => {
      if (a.ok || !task[a.id]) return;
      if (daysBetween(a.d, today) > 30) return;
      const t = task[a.id].task;
      miss[t] = (miss[t] || 0) + 1;
    });
    const weight = {};
    meta.areas.forEach((a) => { weight[a.id] = a.weight; });
    return Object.keys(miss)
      .map((t) => ({ task: t, misses: miss[t], rank: miss[t] * (0.5 + weight[t.split(".").slice(0, 2).join(".")]) }))
      .sort((a, b) => b.rank - a.rank);
  }

  function streak(state, today) {
    today = today || dateStr();
    let n = 0;
    let d = state.days[today] && state.days[today].n ? today : addDays(today, -1);
    while (state.days[d] && state.days[d].n > 0) { n++; d = addDays(d, -1); }
    return n;
  }

  const Engine = {
    QB, INTERVALS, MASTERED_BOX,
    dateStr, addDays, daysBetween, shuffle, choiceOrder,
    recordAnswer, dailyReview, pickNew, stats,
    areaCounts, buildTest, scoreTest, readiness, taskAccuracy, weakTasks, streak,
  };
  root.QB = QB;
  root.Engine = Engine;
  if (typeof module !== "undefined") module.exports = Engine;
})(typeof window !== "undefined" ? window : globalThis);
