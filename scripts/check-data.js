// Checks the question bank, lessons and flashcards for mistakes a person could easily miss.
// Run: node scripts/check-data.js   (exits with an error if anything is wrong)
const fs = require("fs");
const path = require("path");
const { APP, QB, META, LESSONS, FACTS } = require("./load");

const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
const tasks = new Set(META.tasks.map((t) => t.id));
const areas = new Set(META.areas.map((a) => a.id));

// Questions
const seen = new Set(), seenText = new Map();
for (const q of QB.list) {
  const where = `question ${q.id}`;
  if (seen.has(q.id)) err(`${where}: duplicate id`);
  seen.add(q.id);
  if (!/^UA\.(I|II|III|IV|V)\.[A-F]\.[KRS]\d+[a-z]?$/.test(q.acs)) err(`${where}: bad ACS code "${q.acs}"`);
  if (!tasks.has(q.task)) err(`${where}: task ${q.task} not in META.tasks`);
  if (!areas.has(q.area)) err(`${where}: area ${q.area} not in META.areas`);
  if (!q.q || q.q.length < 5) err(`${where}: question text missing`);
  if (!Array.isArray(q.a) || q.a.length !== 3) err(`${where}: needs exactly 3 choices`);
  else {
    if (q.a.some((c) => !c || !String(c).trim())) err(`${where}: empty choice`);
    if (new Set(q.a.map((c) => String(c).trim().toLowerCase())).size !== 3) err(`${where}: duplicate choices`);
    if (q.a.some((c) => /all of the above|none of the above|both a/i.test(c))) warn(`${where}: "all/none of the above" choice breaks when choices are shuffled`);
    // The real test doesn't reward "pick the longest answer", so neither should this bank.
    const lens = q.a.map((c) => String(c).length);
    if (q.src !== "faa" && lens[0] > 1.7 * Math.max(lens[1], lens[2])) warn(`${where}: correct answer is much longer than the wrong ones`);
  }
  if (!q.why || q.why.length < 15) err(`${where}: explanation missing`);
  if (!q.ref) err(`${where}: reference missing`);
  if (q.fig) {
    if (!META.figures[q.fig]) err(`${where}: figure ${q.fig} not in META.figures`);
    if (!fs.existsSync(path.join(APP, "fig", q.fig + ".jpg"))) err(`${where}: fig/${q.fig}.jpg not found`);
  }
  if (/Refer to Figure/i.test(q.q) && !q.fig) err(`${where}: mentions a figure but has no fig`);
  const key = q.q.trim().toLowerCase();
  if (seenText.has(key)) warn(`${where}: same question text as ${seenText.get(key)}`);
  seenText.set(key, q.id);
}
for (const f of Object.keys(META.figures)) {
  if (!fs.existsSync(path.join(APP, "fig", f + ".jpg"))) err(`figure ${f}: image missing`);
  if (!QB.list.some((q) => q.fig === f)) warn(`figure ${f}: no question uses it`);
}

// Enough questions to fill a full test, per area, and coverage of every task.
const counts = window.Engine.areaCounts(META, META.test.questions);
for (const a of META.areas) {
  const have = QB.list.filter((q) => q.area === a.id).length;
  if (have < counts[a.id] * 3) warn(`area ${a.id}: only ${have} questions for ${counts[a.id]} per test (want 3x for retakes)`);
}
for (const t of META.tasks) {
  const n = QB.list.filter((q) => q.task === t.id).length;
  if (!n) err(`task ${t.id}: no questions`);
  if (!LESSONS[t.id]) err(`task ${t.id}: no lesson`);
}
const faa = QB.list.filter((q) => q.src === "faa");
if (faa.length !== 46) warn(`FAA samples: ${faa.length} (the FAA published 46)`);

// Lessons and facts
for (const [id, L] of Object.entries(LESSONS)) {
  if (!tasks.has(id)) err(`lesson ${id}: not a task`);
  if (!L.refs || !L.sections || !L.sections.length) err(`lesson ${id}: missing refs or sections`);
  for (const s of L.sections || []) {
    for (const p of s.p) {
      const opens = (p.match(/<(b|i|em|strong)>/g) || []).length, closes = (p.match(/<\/(b|i|em|strong)>/g) || []).length;
      if (opens !== closes) err(`lesson ${id} "${s.h}": unbalanced tags`);
    }
  }
}
const factIds = new Set();
for (const f of FACTS) {
  if (f.length !== 4) err(`fact ${f[0]}: needs [id, task, front, back]`);
  if (factIds.has(f[0])) err(`fact ${f[0]}: duplicate id`);
  factIds.add(f[0]);
  if (!tasks.has(f[1])) err(`fact ${f[0]}: unknown task ${f[1]}`);
}

// Service worker lists every file the app needs offline.
const sw = fs.readFileSync(path.join(APP, "sw.js"), "utf8");
const html = fs.readFileSync(path.join(APP, "index.html"), "utf8");
for (const m of html.matchAll(/src="([^"]+)"/g)) if (!sw.includes("./" + m[1])) err(`sw.js: missing ${m[1]}`);
for (const f of Object.keys(META.figures)) if (!sw.includes(`./fig/${f}.jpg`)) err(`sw.js: missing fig/${f}.jpg`);
const appVer = fs.readFileSync(path.join(APP, "js/app.js"), "utf8").match(/APP_VERSION = "([^"]+)"/)[1];
const swVer = sw.match(/VERSION = "([^"]+)"/)[1];
if (appVer !== swVer) err(`version mismatch: app.js ${appVer}, sw.js ${swVer}`);

// Answer-choice patterns: the app's own questions should not be easier to guess than the FAA's.
function patterns(list) {
  const abs = /\b(always|never|only|all|any|must|no one|none|every)\b/i;
  let longest = 0, shortest = 0, absWrong = 0, absRight = 0, numN = 0, numMid = 0;
  for (const q of list) {
    const l = q.a.map((c) => c.length);
    if (l[0] > l[1] && l[0] > l[2]) longest++;
    if (l[0] < l[1] && l[0] < l[2]) shortest++;
    if (abs.test(q.a[1]) || abs.test(q.a[2])) absWrong++;
    if (abs.test(q.a[0])) absRight++;
    // Three plain numeric choices (a value plus a unit), e.g. "500 feet".
    const nums = q.a.map((c) => { const m = c.replace(/,/g, "").match(/^\D{0,3}(\d+(\.\d+)?)\s*[a-z°%' ]{0,24}(\([^)]*\))?$/i); return m ? +m[1] : null; });
    if (nums.every((v) => v !== null) && new Set(nums).size === 3) {
      numN++;
      if (nums[0] === [...nums].sort((a, b) => a - b)[1]) numMid++;
    }
  }
  const p = (x, n = list.length) => (n ? Math.round((100 * x) / n) : 0);
  return { n: list.length, longest: p(longest), shortest: p(shortest), absWrong: p(absWrong), absRight: p(absRight), numN, numMid: p(numMid, numN) };
}
const faaP = patterns(faa), appP = patterns(QB.list.filter((q) => q.src !== "faa"));
if (appP.longest > 55) err(`correct answer is the longest choice in ${appP.longest}% of the app's questions (FAA samples: ${faaP.longest}%); keep it at 55% or less`);
if (appP.shortest < 15) err(`correct answer is the shortest choice in only ${appP.shortest}% of the app's questions (FAA samples: ${faaP.shortest}%); keep it at 15% or more`);
if (appP.numMid > 45) warn(`numeric questions: the middle value is correct in ${appP.numMid}% (chance is 33%)`);
if (appP.absRight > appP.absWrong) warn(`absolute words appear more in correct answers (${appP.absRight}%) than wrong ones (${appP.absWrong}%)`);

// Report
const byArea = META.areas.map((a) => `${a.short} ${QB.list.filter((q) => q.area === a.id).length}`).join(", ");
console.log(`${QB.list.length} questions (${byArea}); ${QB.list.filter((q) => q.fig).length} with figures; ${faa.length} FAA samples; ${Object.keys(LESSONS).length} lessons; ${FACTS.length} flashcards.`);
const row = (name, x) => `  ${name.padEnd(13)} longest ${String(x.longest).padStart(2)}%  shortest ${String(x.shortest).padStart(2)}%  absolute word in wrong/right ${x.absWrong}%/${x.absRight}%  middle number right ${x.numMid}% of ${x.numN}`;
console.log("Answer-choice patterns (correct answer):\n" + row("FAA samples", faaP) + "\n" + row("App-written", appP));
warnings.forEach((w) => console.log("warning: " + w));
errors.forEach((e) => console.log("ERROR: " + e));
console.log(errors.length ? `${errors.length} error(s).` : "OK");
process.exit(errors.length ? 1 : 0);
