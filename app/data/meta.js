/* Test blueprint and curriculum.
   Areas and weights: PSI UAG Candidate Information Bulletin, effective 29 Sep 2025 (60 scored questions).
   Tasks: Remote Pilot – sUAS Airman Certification Standards, FAA-S-ACS-10B. */
"use strict";
window.META = {
  test: { questions: 60, minutes: 120, pass: 0.7 },
  areas: [
    { id: "UA.I", short: "Regulations", name: "Regulations", weight: 0.48, count: 29, color: "#2F6FDE" },
    { id: "UA.II", short: "Airspace", name: "Airspace Classification and Operating Requirements", weight: 0.2, count: 12, color: "#B0177F" },
    { id: "UA.III", short: "Weather", name: "Weather", weight: 0.05, count: 3, color: "#0E9488" },
    { id: "UA.IV", short: "Loading", name: "Loading and Performance", weight: 0.02, count: 1, color: "#C27A0E" },
    { id: "UA.V", short: "Operations", name: "Operations", weight: 0.25, count: 15, color: "#6D4AD6" },
  ],
  tasks: [
    { id: "UA.I.A", name: "General", blurb: "Who Part 107 applies to, definitions, accident reports, FAA inspections" },
    { id: "UA.I.B", name: "Operating Rules", blurb: "Limits, VLOS, visual observers, night, airspace authorization, preflight" },
    { id: "UA.I.C", name: "Remote Pilot Certificate", blurb: "Eligibility, drugs and alcohol, recurrent training, address changes" },
    { id: "UA.I.D", name: "Waivers", blurb: "What can and cannot be waived and how to apply" },
    { id: "UA.I.E", name: "Operations Over People", blurb: "Categories 1–4, Declaration of Compliance, moving vehicles" },
    { id: "UA.I.F", name: "Remote ID", blurb: "Standard Remote ID, broadcast modules, FRIAs, message elements" },
    { id: "UA.II.A", name: "Airspace Classification", blurb: "Classes B, C, D, E, G, special-use airspace, MTRs, TFRs" },
    { id: "UA.II.B", name: "Airspace Requirements", blurb: "Authorizations, NOTAMs, flight hazards, lighting at night" },
    { id: "UA.III.A", name: "Sources of Weather", blurb: "METAR, TAF, briefings, ASOS/AWOS" },
    { id: "UA.III.B", name: "Weather Effects", blurb: "Density altitude, stability, fronts, thunderstorms, fog" },
    { id: "UA.IV.A", name: "Loading and Performance", blurb: "Weight, balance, center of gravity, load factor" },
    { id: "UA.V.A", name: "Radio Communications", blurb: "CTAF, UNICOM, ATIS, phraseology, phonetic alphabet" },
    { id: "UA.V.B", name: "Airport Operations", blurb: "Traffic patterns, runway markings, chart symbols, Chart Supplement" },
    { id: "UA.V.C", name: "Emergency Procedures", blurb: "Lost link, fly-aways, GPS loss, lithium batteries" },
    { id: "UA.V.D", name: "Decision-Making (ADM/CRM)", blurb: "Hazardous attitudes, CRM, risk management, situational awareness" },
    { id: "UA.V.E", name: "Physiology", blurb: "Fatigue, stress, alcohol, medication, vision, night illusions" },
    { id: "UA.V.F", name: "Maintenance and Inspection", blurb: "Preflight, maintenance schedules, records" },
  ],
  figures: {
    fig02: { title: "Figure 2. Load Factor Chart" },
    fig12: { title: "Figure 12. Aviation Routine Weather Reports (METAR)" },
    fig15: { title: "Figure 15. Terminal Aerodrome Forecasts (TAF)" },
    fig20: { title: "Figure 20. Sectional Chart Excerpt (Norfolk, VA)" },
    fig21: { title: "Figure 21. Sectional Chart Excerpt (Minot, ND)" },
    fig22: { title: "Figure 22. Sectional Chart Excerpt (Coeur d'Alene, ID)" },
    fig23: { title: "Figure 23. Sectional Chart Excerpt (Savannah, GA)" },
    fig26: { title: "Figure 26. Sectional Chart Excerpt (Jamestown, ND)" },
    fig59: { title: "Figure 59. Sectional Chart Excerpt" },
  },
};
