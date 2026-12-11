# 107 Ready ✈︎

A phone app for studying for the FAA **Part 107 Remote Pilot** knowledge test (the "UAG" test at PSI).
It is built like our other phone apps: a plain HTML/CSS/JavaScript web app (PWA) that installs on an iPhone from Safari, works offline and updates itself. No accounts; nothing is sent anywhere.

**Status:** working app, version 1.3.0. 346 questions, 17 lessons and 85 flashcards, written from the current regulations and FAA publications and checked automatically. **None of it has been proofread by a person yet.** See "Content and proofreading" below.

## What's in it

- **Home:** an estimated test score ring (your last 40 answers in each area, weighted like the real test; it appears after 40 answers), a study streak, a test-date countdown, and **Lessons for you** (the topics you missed most in the last 30 days).
- **Daily Review:** spaced repetition (Leitner boxes). Missed questions come back later in the same session and again tomorrow; known ones come back after 3, 7, 14, then 30 days. New questions (10 a day by default) are mixed in by the real test's topic weights. Every answer shows right away with an explanation and its source (e.g. "14 CFR 107.39").
- **Practice tests, built like the real one:**
  - **Full test: 60 questions, 2 hours, 70% to pass.** Questions are split by the current PSI weights: Regulations 29, Airspace 12, Weather 3, Loading 1, Operations 15.
  - **Mini test:** 20 questions in 40 minutes, same mix.
  - Three choices per question, in shuffled order. No answers until you submit. Flag questions, jump around with the question grid, change answers.
  - The timer runs on the real clock: leaving or closing the app doesn't pause it, and the test submits itself when time runs out. An unfinished test resumes where you left off.
  - **Retakes get new questions:** each test uses the questions that have gone longest without appearing on a test (the bank covers several full tests before anything repeats).
  - Results: pass/fail, score by area, and every missed question with the right answer, explanation and source. One tap turns the misses into a practice set.
- **Helpful test tips** (Study, Tests and More): the answer-choice patterns in the FAA's 46 sample questions, with how much to trust each (the longest answer is right 48% of the time vs. 33% by chance; absolute words like "always/never/only" are in wrong answers 22% vs. right 9%; wrong answers that swap MSL/AGL or true/magnetic; look-alike numbers), and test-day strategy.
- **Study tab:** the 5 areas and 17 topics of the FAA's Airman Certification Standards, each with a short lesson, practice questions, flashcards and your recent accuracy. Also: **Mistakes to review**, **Saved** (starred) questions, the **FAA's 46 published sample questions** (original wording), **Chart Lab** (36 sectional chart and figure questions) and **Flashcards**.
- **Chart Lab and figures:** questions use the real figures from the FAA testing supplement (FAA-CT-8080-2H), the booklet you get at the test center. Tap a figure to open it full screen; zoom with + / − or double-tap.
- **Flashcards:** two kinds of card. **Key facts:** 85 short cards for the numbers to memorize (400 feet, 100 mph, 3 SM / 500 / 2,000, 10 days / $500, 24 calendar months…). **Question cards:** one card for every practice question (346), built from the question bank so new questions get a card automatically: the question on the front (with a button to open its figure), and the answer, explanation and source on the back. Each kind has an **All** deck and one deck per test area; there's a **Saved** deck across both, and each topic page opens a deck with that topic's cards. In a deck, tap the card to flip it. A bar that's always on screen has **Prev / Next** (or swipe, or the arrow keys), **Save**, **Got it, hide** (removes it from every deck; **Hidden cards** on the deck screen lets you put it back), and **Shuffle** (tap again to return to the original order).
- **Progress:** estimated score by area, questions seen and mastered, a 14-day activity strip, practice-test scores, and accuracy for every topic.
- **More:** test date, new questions per day, About the test, disclaimer and sources, backup and restore, check for updates, reset.
- **Disclaimer on first launch:** the app stays locked until the user checks the box and taps "I Acknowledge" (asked again if the terms version changes). It says the app is not affiliated with the FAA or PSI, the questions are original study questions (except the marked FAA samples), the FAA publishes no answer key so those answers are the app's, and the content hasn't been proofread by a person.

## The test this matches (verified December 2026)

| | |
|---|---|
| Test | Unmanned Aircraft General – Small (UAG), at PSI testing centers |
| Format | 60 scored + 5 unscored questions, 120 minutes, 70% to pass, 3 choices each |
| Weights (since Sep 29, 2025) | Regulations 48%, Operations 25%, Airspace 20%, Weather 5%, Loading & Performance 2% |
| Since Oct 26, 2026 | Some questions use images from **current sectional charts** that aren't in the supplement |
| 2025 results | 73,914 tests, 83% passed, average score 79% |

Sources and details: [docs/RESEARCH.md](docs/RESEARCH.md).

## Install on iPhone

1. Open the app's web address in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open **107 Ready** from the Home Screen. It works offline after the first open (the chart figures are saved too, about 4 MB).

## Publishing

The app is the `app/` folder. `.github/workflows/pages.yml` publishes it to GitHub Pages whenever `main` changes, after running the checks below. One-time setup: repository **Settings → Pages → Source: GitHub Actions**.

To publish an update:
1. Change the files.
2. Bump the version in **both** `app/js/app.js` (`APP_VERSION`) and `app/sw.js` (`VERSION`). `check-data.js` fails if they don't match.
3. Run the checks, then merge to `main`. Phones pick up the new version the next time the app is opened online. Saved progress is never wiped: `migrate()` in `app.js` fills in new fields for older saved data.

## Run locally and check

```
cd app && python3 -m http.server 8000     # open http://localhost:8000
node scripts/check-data.js                # validates every question, lesson, flashcard and figure
node scripts/test-engine.js               # tests spaced repetition, test building and scoring
```

`check-data.js` checks: unique ids, exactly 3 choices with no duplicates, valid ACS codes that map to a topic, an explanation and a source on every question, every figure exists and is listed in `sw.js`, every topic has questions and a lesson, enough questions in every area for retakes, and matching versions. It also compares the answer-choice patterns of the app's own questions with the FAA samples and fails if the correct answer is the longest choice in more than 55% of questions or the shortest in under 15% (the FAA samples: 48% and 24%), so new questions can't make the bank guessable.

## Files

| File | What it does |
|---|---|
| `app/index.html` | Page shell, iPhone home-screen tags |
| `app/js/engine.js` | Study engine: question bank, spaced repetition, test builder (blueprint weights), scoring, estimated score. No screen code, so it runs in Node for tests |
| `app/js/app.js` | Screens and app logic: Home, Study, lessons, learn sessions, timed tests, results, flashcards, figure viewer, Progress, More, backup, updates |
| `app/css/app.css` | Look (light and dark mode) |
| `app/data/meta.js` | Test format, the 5 areas with weights, the 17 topics, figure titles |
| `app/data/q-*.js` | Questions by area. Format: `Q(id, ACS code, question, [correct, wrong, wrong], explanation, source, {fig, src})`. The correct answer is always written first; the app shuffles the order on screen |
| `app/data/q-faa-samples.js` | FAA sample questions not covered elsewhere (others carry `src: "faa"` in their area file) |
| `app/data/lessons.js`, `app/data/facts.js` | Topic lessons and flashcards |
| `app/data/tips.js` | Helpful test tips |
| `app/fig/` | Figures from FAA-CT-8080-2H (public domain), cropped |
| `app/sw.js` | Offline support and automatic updates (network first; figures from the saved copy) |
| `app/manifest.webmanifest`, `app/icons/` | App name and icons for the Home Screen |
| `source/faa/` | Text of the official sources the content was written from (14 CFR parts 107, 89, 48 as of Dec 9, 2026; the ACS; the FAA study guide; FAA sample questions; testing advisories) |
| `docs/RESEARCH.md` | Research notes: how the test is built, sources, what changed |

## Content and proofreading

- Every question has an ACS code (e.g. `UA.I.B.K3`), an explanation and a source to check it against. Regulation answers were checked against the eCFR text in `source/faa/`. Chart answers were checked against the figures.
- The FAA publishes its 46 sample questions but **no answer key**; the answers and explanations here are the app's own.
- **Answer-choice balance:** the app's own questions match the FAA samples' patterns: the correct answer is the longest choice in 47% (FAA 48%) and the shortest in 23% (FAA 24%), and on number questions the middle value is right about a third of the time. Wrong answers were rewritten to be plausible and similar in length.
- **Review, December 2026:** every question was re-read and checked against the eCFR text and the figures. Fixed: night position lights (an aircraft flying toward you shows red on *your right*; the question, lesson and flashcard had it reversed), microburst downdrafts (up to 6,000 fpm, not more), bird-strike advice (the answer said to descend while the explanation said birds dive), "up to 1 year" for refusing an alcohol test, the outlook briefing time (6 or more hours), a wrong answer that was partly true (same-state delivery), and six citations (107.12(a)(2), 107.71, 107.140(c), AIM ch. 7).
- Still to do before relying on it: **a person should proofread every question**, starting with Regulations (48% of the test) and the FAA samples.
- The real test now shows images from current sectional charts. The app's chart questions use the supplement's figures; reading any sectional is the same skill, but practicing with a current chart (free from faa.gov) helps too.
