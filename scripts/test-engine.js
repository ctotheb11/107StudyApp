// Tests for the study engine (spaced repetition, test building and scoring).
// Run: node scripts/test-engine.js
const assert = require("assert");
const { QB, META, Engine: E } = require("./load");

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log("ok   " + name); }
  catch (e) { console.log("FAIL " + name + "\n     " + e.message); process.exitCode = 1; }
}
function seeded(seed) { // small deterministic random generator
  return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
}
const fresh = () => ({ q: {}, answers: [], days: {}, mistakes: [], tests: [] });

test("full test area counts match the PSI blueprint (29/12/3/1/15)", () => {
  const c = E.areaCounts(META, 60);
  assert.deepStrictEqual([c["UA.I"], c["UA.II"], c["UA.III"], c["UA.IV"], c["UA.V"]], [29, 12, 3, 1, 15]);
});
test("area counts always add up", () => {
  for (const n of [1, 5, 10, 20, 33, 60]) {
    const c = E.areaCounts(META, n);
    assert.strictEqual(Object.values(c).reduce((a, b) => a + b, 0), n);
  }
});
test("buildTest: 60 unique questions with the right area mix", () => {
  const items = E.buildTest(fresh(), QB.list, META, 60, seeded(1));
  assert.strictEqual(items.length, 60);
  assert.strictEqual(new Set(items.map((i) => i.id)).size, 60);
  const by = {};
  items.forEach((i) => { const a = QB.byId[i.id].area; by[a] = (by[a] || 0) + 1; });
  assert.deepStrictEqual(by, E.areaCounts(META, 60));
  items.forEach((i) => { assert.deepStrictEqual([...i.order].sort(), [0, 1, 2]); assert.strictEqual(i.pick, null); });
});
test("buildTest: a retake prefers questions not on the last test", () => {
  const s = fresh();
  const t1 = E.buildTest(s, QB.list, META, 60, seeded(2));
  t1.forEach((i) => { E.recordAnswer(s, i.id, true, "test", "2026-12-01"); s.q[i.id].lastTest = "2026-12-01"; });
  const t2 = E.buildTest(s, QB.list, META, 60, seeded(3));
  const overlap = t2.filter((i) => t1.some((j) => j.id === i.id)).length;
  // Every area has enough questions for two tests without repeats.
  assert.strictEqual(overlap, 0, `overlap ${overlap}`);
});
test("scoreTest counts pick 0 as right and blanks as wrong", () => {
  const items = E.buildTest(fresh(), QB.list, META, 20, seeded(4));
  items.forEach((it, k) => { it.pick = k < 15 ? 0 : k < 18 ? 1 : null; });
  const sc = E.scoreTest(items, QB, META);
  assert.strictEqual(sc.right, 15);
  assert.strictEqual(sc.total, 20);
  assert.strictEqual(Object.values(sc.byArea).reduce((a, [, n]) => a + n, 0), 20);
});
test("Leitner boxes: right moves up with growing intervals, wrong resets to tomorrow", () => {
  const s = fresh();
  const id = QB.list[0].id;
  E.recordAnswer(s, id, true, "learn", "2026-12-01");
  assert.strictEqual(s.q[id].box, 1); assert.strictEqual(s.q[id].due, "2026-12-02");
  E.recordAnswer(s, id, true, "learn", "2026-12-02");
  assert.strictEqual(s.q[id].box, 2); assert.strictEqual(s.q[id].due, "2026-12-05");
  E.recordAnswer(s, id, false, "learn", "2026-12-05");
  assert.strictEqual(s.q[id].box, 1); assert.strictEqual(s.q[id].due, "2026-12-06");
  assert.strictEqual(s.mistakes[0], id);
  assert.strictEqual(s.days["2026-12-05"].n, 1);
});
test("dailyReview: due cards first, then new ones up to the daily limit", () => {
  const s = fresh();
  const a = QB.list[0].id, b = QB.list[1].id;
  E.recordAnswer(s, a, false, "learn", "2026-12-01");
  E.recordAnswer(s, b, true, "learn", "2026-12-01");
  const plan = E.dailyReview(s, QB.list, META, 10, "2026-12-02");
  assert.ok(plan.due.includes(a) && plan.due.includes(b));
  assert.strictEqual(plan.fresh.length, 10);
  assert.ok(!plan.fresh.includes(a));
});
test("readiness needs enough answers, then weights by area", () => {
  const s = fresh();
  assert.strictEqual(E.readiness(s, QB.list, META).enough, false);
  QB.list.forEach((q) => E.recordAnswer(s, q.id, q.area !== "UA.I", "learn", "2026-12-01"));
  const r = E.readiness(s, QB.list, META);
  assert.ok(r.enough);
  assert.ok(Math.abs(r.score - (1 - META.areas.find((a) => a.id === "UA.I").weight)) < 1e-9, String(r.score));
});
test("streak counts consecutive study days", () => {
  const s = fresh();
  ["2026-12-08", "2026-12-09", "2026-12-10"].forEach((d) => E.recordAnswer(s, QB.list[0].id, true, "learn", d));
  assert.strictEqual(E.streak(s, "2026-12-10"), 3);
  assert.strictEqual(E.streak(s, "2026-12-11"), 3);
  assert.strictEqual(E.streak(s, "2026-12-12"), 0);
});
test("dates: addDays and daysBetween across month ends", () => {
  assert.strictEqual(E.addDays("2026-12-30", 3), "2027-01-02");
  assert.strictEqual(E.daysBetween("2026-12-30", "2027-01-02"), 3);
});
console.log(`${passed} passed`);
