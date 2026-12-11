# Part 107 Study App: research notes (11 Dec 2026)

## 1. How our earlier apps were built (the pattern to reuse)

Looked at PatrolStudyApp (+ PatrolStudyApp-web), SchoolStudyApp (Math Stars) and HealthLog.

- **Plain HTML/CSS/JavaScript PWA**, no framework and no build step for the app itself.
  Installs on the iPhone from Safari (Share → Add to Home Screen) and works offline.
- **Files:** `index.html`, `app.js` (screens + logic), data files (`questions.js`, `lessons.js`),
  `styles.css`, `sw.js`, `manifest.webmanifest`, icons.
- **Self-updating:** `sw.js` is network-first with a cached copy offline. Bump `APP_VERSION` in
  `app.js` **and** `VERSION` in `sw.js` on every release; the app reloads once when a new
  version installs. `migrate()` fills new settings into old saved data so progress is never wiped.
- **Storage:** everything in `localStorage` on the phone. No accounts, no server.
  Backup / restore to a file in Settings (HealthLog, Math Stars).
- **Hosting:** GitHub Pages (public repo, or a private source repo plus a public `-web` repo).
- **Study features that worked:** Leitner spaced repetition (boxes 1, 2, 4, 7, 14 days),
  daily review, timed full-length test that matches the real exam, retakes with all-new
  questions, per-skill miss tracking ("Lessons for you", "Mistakes to review"), short lessons
  with practice questions per skill, saved/flagged decks, progress screen.
- **Content quality:** PatrolStudyApp ties every entry to an official source and runs an
  automated check (`build-data`) plus a vetting report; nothing is marked verified until a
  person proofreads it. A first-launch disclaimer must be acknowledged.

## 2. The real test (Unmanned Aircraft General – Small, "UAG")

**Verified against the official PSI/FAA UAG Candidate Information Bulletin (effective
29 Sep 2025) and the FAA Airman Testing Community Advisories (Aug 2025, Oct 2026, Nov 2026).**

| Item | Fact |
|---|---|
| Questions | 60 scored + 5 unscored validation questions (65 on screen) |
| Format | Multiple choice, pick the one best answer (3 choices), at a PSI testing center |
| Time | 120 minutes |
| Pass | 70 % correct (42 of 60) |
| Reference | Testing supplement **FAA-CT-8080-2H** is still handed out; no removal date set yet |
| Eligibility | Age 16+, read/speak/understand English; FTN from IACRA first; no endorsement needed |
| Fail | Wait 14 days to retest (AIM 11-5) |
| Currency | Pass the test or complete free online recurrent training every 24 calendar months (14 CFR 107.65; FAASafety.gov ALC-677, or ALC-515 for current Part 61 pilots) |
| 2025 results | 73,914 tests taken, **82.96 % pass rate, average score 79.31 %** (FAA CY2025 statistics) |
| Cost | About $175 (secondary sources; PSI sets it) |

### Blueprint since 29 Sep 2025 (official)
The ACS blueprint (FAA-S-ACS-10B) is obsolete for weighting; PSI's bulletin replaced it after a
2025 job-task analysis. Topics and subject matter did not change.

| Area | ACS code | Weight | ≈ Questions of 60 |
|---|---|---|---|
| Regulations | UA.I | 48 % | 29 |
| Airspace Classification and Operating Requirements | UA.II | 20 % | 12 |
| Weather | UA.III | 5 % | 3 |
| Loading and Performance | UA.IV | 2 % | 1 |
| Operations | UA.V | 25 % | 15 |

### Chart images since 26 Oct 2026 (official)
"The Instrument Rating Airplane (IRA) and Unmanned Aircraft General-Small (UAG) tests began
featuring image-based questions not included in the test supplements ... images from the
latest Sectional Charts" (ATCA Oct and Nov 2026). The FAA will not preview them. It is
moving all figures into the questions and will retire the printed supplements later, with
ample notice. On-screen measuring tools may be added.

### Most-missed topic (official)
FAA's Frequently Missed ACS Codes reports list one UAG code missed more than 70 % of the
time, every quarter from Q2 2024 to Q2 2025: **UA.I.E.K13, Declaration of Compliance (DoC)**
for operations over people (75.9–78.6 % missed). Operations over people (107 Subpart D)
needs extra depth in the app.

### Coming up
PSI launches a new test-taker portal on 26 Jan 2027; no testing 23–25 Jan 2027.

## 3. Syllabus (ACS knowledge areas, still the topic list)

1. **Regulations** – Part 107 applicability; remote pilot certificate, PIC, VO, person
   manipulating controls; registration (Part 48) and Remote ID (Part 89); limits: 55 lb,
   400 ft AGL (or within 400 ft of a structure), 100 mph / 87 kt, 3 SM visibility,
   500 ft below / 2,000 ft horizontal from clouds; VLOS; daylight / civil twilight / night with
   anti-collision light visible 3 SM; operations over people Categories 1–4 and moving
   vehicles; one aircraft at a time; no operating from moving vehicle except sparsely
   populated area; hazardous materials; alcohol/drugs (8 hr, 0.04); accident report to FAA
   within 10 days (serious injury, loss of consciousness, or >$500 damage to property other
   than the UA); preflight; waivers (107.205) and authorizations (LAANC / DroneZone);
   showing certificate on request; change of address in 30 days; recurrent every 24 months.
2. **Airspace** – Classes A, B, C, D, E, G; special-use (prohibited, restricted, warning,
   MOA, alert, controlled firing areas); other areas (TFRs, NOTAMs, stadiums, NSUFRs, MTRs,
   parachute areas); sectional chart reading: lat/long, airport data blocks, MSL vs AGL
   obstacle heights, Maximum Elevation Figures, CTAF/UNICOM, tower frequencies, airspace
   floors/ceilings.
3. **Weather** – Sources (METAR, TAF, aviation weather briefings); effects on performance;
   density altitude; wind, gusts, turbulence; atmospheric stability, temperature/dew point,
   fog, thunderstorms, microbursts, fronts, icing.
4. **Loading & performance** – Weight and balance, center of gravity, load factor in turns
   (e.g. 60° bank = 2 G), stall, effects of density altitude and temperature.
5. **Operations** – Radio phraseology and traffic patterns; airport operations; ADM and
   CRM (hazardous attitudes and antidotes, IMSAFE, PAVE, DECIDE); physiology (dehydration,
   heatstroke, vision, scanning, night vision, drugs); emergency procedures and lost link;
   flyaways; battery/lithium safety; maintenance and inspections; night operations and
   illusions.

## 4. Sources for question content (all public domain unless noted)

- **Official study reference: Remote Pilot – sUAS Study Guide, FAA-G-8082-22 (Aug 2016)**,
  https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf .
  Still the FAA's current edition, but it predates the 2021 rule changes (night operations,
  operations over people, Remote ID / Part 89, recurrent training). For regulations, use the
  current 14 CFR text instead of the guide.
- FAA UAG sample questions (Aug 2021) and the FAA-CT-8080-2H supplement figures
  (2H is still listed as current on https://www.faa.gov/training_testing/testing/supplements).
- Remote Pilot ACS FAA-S-ACS-10B (topic list and task codes).
- 14 CFR Parts 107, 89, 48 (eCFR); Remote Pilot sUAS Study Guide (FAA-G-8082-22);
  Pilot's Handbook of Aeronautical Knowledge (FAA-H-8083-25C); Aeronautical Information
  Manual; Aviation Weather Handbook (FAA-H-8083-28).
- Current VFR sectional charts (FAA Aeronautical Information Services, every 56 days).
- Do **not** copy questions from commercial prep sites or ASA/Gleim books (copyrighted).

## 5. Downloaded sources (in `source/faa/`)

Plain text of the public-domain FAA documents, for writing and checking questions:
14 CFR Parts 107, 89 and 48 (eCFR, current as of 9 Dec 2026), the Remote Pilot Study Guide,
the UAS ACS, the FAA UAG sample questions and the 2025–2026 testing advisories. The PSI
bulletin is not stored (PSI copyright). The testing supplement PDF (176 MB) is not stored;
download it from the FAA when building chart questions.

Still to confirm: the $175 fee, and Part 108 (BVLOS), which is proposed but not final and
does not change the Part 107 test today.

## Sources
- PSI UAG Candidate Information Bulletin (eff. 29 Sep 2025): https://media.psiexams.com/faa/UAG_Information_Bulletin.pdf
- FAA ATCA Oct 2026: https://www.faa.gov/training_testing/testing/ATCA_October_2026.pdf
- FAA ATCA Nov 2026 special edition: https://www.faa.gov/training_testing/testing/November_2026_Special_Edition_ATCA.pdf
- FAA test statistics (2025 volume and pass rates, missed ACS codes): https://www.faa.gov/data_research/aviation_data_statistics/test_statistics
- 14 CFR Part 107: https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107
- FAA ACS page and UAS ACS: https://www.faa.gov/training_testing/testing/acs , https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf
- FAA Community Advisory Aug 2025: https://www.faa.gov/training_testing/testing/community_advisory_August_2025.pdf
- FAA UAG sample questions: https://www.faa.gov/sites/faa.gov/files/training_testing/testing/test_questions/uag_questions.pdf
- AIM 11-5 (testing, 14-day retest, recurrent): https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap11_section_5.html
- ALC-677 recurrent course: https://www.faasafety.gov/gslac/ALC/course_content.aspx?cID=677
- 60 + 5 unscored: https://dronelaunchacademy.com/resources/how-many-questions-are-on-the-part-107-test/
- Sep 2025 weights: https://part107hq.com/practice/regulations/ , https://aceyour107.com/
- Oct 2026 chart questions: https://dronexl.co/2026/10/09/faa-part-107-test-chart-questions-october-26/ , https://www.thedroneu.com/blog/part-107-test-changes-2026/
- Part 108 NPRM: https://www.federalregister.gov/documents/2025/08/07/2025-14992/normalizing-unmanned-aircraft-systems-beyond-visual-line-of-sight-operations
