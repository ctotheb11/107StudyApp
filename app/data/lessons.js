/* Short lessons, one per ACS task. Written from 14 CFR parts 107, 89, 48, the Remote Pilot Study Guide (FAA-G-8082-22),
   the AIM and the PHAK. Not yet proofread by a person. */
"use strict";
window.LESSONS = {
  "UA.I.A": {
    refs: "14 CFR 107.1–107.9",
    sections: [
      { h: "Who part 107 covers", p: [
        "Civil small unmanned aircraft: <b>under 55 pounds</b> at takeoff, including everything on board or attached.",
        "Not covered: model aircraft flown only for recreation under 49 U.S.C. 44809, moored balloons, kites, rockets and unmanned free balloons (part 101), public aircraft operations, and air carrier operations.",
      ]},
      { h: "Key definitions", p: [
        "<b>Remote pilot in command (PIC):</b> holds a remote pilot certificate with a small UAS rating and has final authority and responsibility for the operation.",
        "<b>Person manipulating the flight controls:</b> may be someone without a certificate, only if directly supervised by a remote PIC who can take over immediately.",
        "<b>Visual observer (VO):</b> helps see and avoid other aircraft and hazards. Optional. Needs no certificate.",
        "<b>Control station:</b> the interface the pilot uses to control the aircraft's flight path.",
      ]},
      { h: "Showing documents and inspections", p: [
        "Present your remote pilot certificate and ID on request of the <b>FAA, NTSB, TSA, or any Federal, State or local law enforcement officer</b>.",
        "Allow the FAA to inspect or test the small UAS, the crew and records on request.",
        "Falsifying, reproducing or altering a certificate or record is grounds to deny an application or suspend or revoke a certificate.",
      ]},
      { h: "Accident reporting (107.9)", p: [
        "Report to the FAA within <b>10 calendar days</b> if the operation caused:",
        "• <b>Serious injury</b> to any person or any <b>loss of consciousness</b>, or",
        "• Damage to <b>property other than the drone</b>, unless the repair cost (or fair market value if a total loss) is <b>$500 or less</b>.",
        "Damage only to your own drone is not reportable.",
      ]},
    ],
  },
  "UA.I.B": {
    refs: "14 CFR 107.11–107.53",
    sections: [
      { h: "Operating limits (107.51)", p: [
        "Groundspeed: <b>87 knots (100 mph)</b> maximum.",
        "Altitude: <b>400 feet AGL</b>, or within a <b>400-foot radius</b> of a structure up to <b>400 feet above its top</b>.",
        "Visibility: <b>3 statute miles</b> from the control station.",
        "Clouds: <b>500 feet below</b> and <b>2,000 feet horizontally</b>.",
      ]},
      { h: "Seeing the aircraft", p: [
        "<b>Visual line of sight (107.31):</b> the PIC and person manipulating the controls, or a VO, must see the aircraft with unaided vision (corrective lenses only). FPV goggles alone do not count.",
        "<b>Visual observer (107.33):</b> if used, the PIC, manipulator and VO must keep effective communication.",
        "<b>One aircraft at a time (107.35)</b> per pilot unless waived.",
      ]},
      { h: "Night and twilight (107.29)", p: [
        "Night flight is allowed without a waiver if the remote PIC completed the updated test or training <b>after April 6, 2021</b> and the aircraft has <b>anti-collision lights visible for 3 SM</b>.",
        "Civil twilight (30 minutes before sunrise and after sunset, outside Alaska) also requires the 3-SM anti-collision lights.",
        "You may <b>dim</b> the lights for safety but never turn them off.",
      ]},
      { h: "Airspace and restrictions", p: [
        "<b>Class B, C, D and the Class E surface area</b> of an airport need <b>prior ATC authorization</b> (LAANC or FAA DroneZone). Class G needs none.",
        "Do not interfere with airport traffic patterns (107.43).",
        "Prohibited or restricted areas: only with permission of the using or controlling agency (107.45).",
        "Comply with TFRs and other NOTAM restrictions (107.47).",
      ]},
      { h: "People, vehicles and right of way", p: [
        "Yield the right of way to <b>all</b> aircraft, airborne vehicles and launch or reentry vehicles (107.37).",
        "Over people: only under subpart D categories, or over people directly participating or under a covered structure or stationary vehicle (107.39).",
        "From a moving land or water vehicle: only over <b>sparsely populated areas</b>. Never from a moving aircraft (107.25).",
      ]},
      { h: "Crew rules", p: [
        "Alcohol: <b>8 hours</b> bottle to throttle, not under the influence, below <b>0.04</b> (107.27, 91.17). Applies to every crewmember.",
        "No flying with a known medical condition that would interfere with safety (107.17). No medical certificate is required.",
        "No careless or reckless operation, and no dropping objects that create an undue hazard (107.23).",
        "No hazardous materials (107.36), not waivable. No transponder or ADS-B Out unless authorized (107.52, 107.53).",
        "In an in-flight emergency you may deviate as needed; send a written report <b>if the FAA asks</b> (107.21).",
      ]},
      { h: "Registration (part 48)", p: [
        "Every small UA flown under part 107 must be registered, whatever its weight. $5, valid <b>3 years</b>.",
        "Registration number on an <b>external surface</b>. Update changes within <b>14 days</b>. Owner must be <b>13 or older</b>.",
      ]},
      { h: "Preflight (107.49)", p: [
        "Assess local weather, airspace and flight restrictions, people and property on the surface, and ground hazards.",
        "Brief all participants on operating conditions, emergency and contingency procedures, roles and hazards.",
        "Check the control link, enough power for the flight, and that any payload is secure.",
      ]},
    ],
  },
  "UA.I.C": {
    refs: "14 CFR 107.57–107.79",
    sections: [
      { h: "Eligibility (107.61)", p: [
        "At least <b>16 years</b> old.",
        "Able to read, speak, write and understand English.",
        "Not know of a physical or mental condition that would interfere with safe operation.",
        "Pass the initial knowledge test (or, for current part 61 pilots, the online training).",
      ]},
      { h: "Getting the certificate", p: [
        "Get an FTN in IACRA, pass the test at a PSI testing center (60 questions, 2 hours, 70%), then apply in IACRA.",
        "TSA security vetting, then a <b>temporary certificate valid up to 120 days</b> until the permanent card arrives.",
        "Failed the test? Wait <b>14 days</b> to retest.",
      ]},
      { h: "Staying current (107.65)", p: [
        "Within the previous <b>24 calendar months</b>: pass the test or complete the FAA's <b>free online recurrent training</b> (ALC-677 on FAASafety.gov; ALC-515 for current part 61 pilots).",
      ]},
      { h: "Drugs, alcohol and address changes", p: [
        "Drug conviction: application can be denied for <b>1 year</b> after conviction, or certificate suspended or revoked (107.57).",
        "Refusing an alcohol test: denial for 1 year, or suspension or revocation (107.59).",
        "Moved? Notify the FAA within <b>30 days</b> or you can't use the certificate (107.77).",
      ]},
    ],
  },
  "UA.I.D": {
    refs: "14 CFR 107.200–107.205",
    sections: [
      { h: "Waivers", p: [
        "The FAA issues a certificate of waiver when the applicant shows the operation can be <b>safely conducted</b> under its terms.",
        "Apply online through FAA DroneZone; the FAA recommends at least 90 days ahead.",
      ]},
      { h: "Rules that can be waived (107.205)", p: [
        "107.25 moving vehicle · 107.29 night/twilight lighting · 107.31 VLOS · 107.33 visual observer · 107.35 multiple aircraft · 107.37(a) yielding right of way · 107.39 over people · 107.41 airspace · 107.51 operating limits · 107.145 moving vehicles.",
        "No waiver of 107.25 or 107.31 to carry another's property for compensation.",
      ]},
      { h: "Cannot be waived", p: [
        "Careless or reckless operation (107.23), alcohol and drugs (107.27), hazardous materials (107.36), registration, and other rules not on the list.",
      ]},
    ],
  },
  "UA.I.E": {
    refs: "14 CFR 107.100–107.165",
    sections: [
      { h: "The four categories", p: [
        "<b>Category 1:</b> 0.55 lb or less including everything attached; no exposed rotating parts that would lacerate skin. No Declaration of Compliance needed.",
        "<b>Category 2:</b> injury no worse than a <b>11 ft-lb</b> rigid-object impact; no exposed lacerating parts; no safety defects; on an FAA-accepted <b>Declaration of Compliance (DoC)</b>; labeled Category 2.",
        "<b>Category 3:</b> injury no worse than <b>25 ft-lb</b>; same DoC and label rules; plus operating limits below.",
        "<b>Category 4:</b> an <b>airworthiness certificate</b> (part 21) and operating limitations that don't prohibit flight over people.",
      ]},
      { h: "Category 3 limits", p: [
        "Never over <b>open-air assemblies</b>.",
        "Over people only within a <b>closed or restricted-access site</b> with everyone on notice, or with <b>no sustained flight</b> over people (unless they are participating or protected under a structure or in a stationary vehicle).",
      ]},
      { h: "Declaration of Compliance (the most-missed topic on the test)", p: [
        "Submitted by the <b>applicant who produced, designed or modified</b> the aircraft (usually the manufacturer), not the pilot.",
        "Used for <b>Categories 2 and 3 only</b>.",
        "Shows the aircraft meets the injury limits using an <b>FAA-accepted means of compliance</b> (test, analysis or inspection).",
        "Includes the applicant's name and contact details, make, model, serial number(s), and the means of compliance used.",
        "The FAA can <b>rescind</b> a DoC. You may not fly a rescinded aircraft over people while it is rescinded.",
        "The applicant keeps supporting data for 2 years and must provide operating instructions when the aircraft is sold or transferred.",
        "Pilot's job: confirm the aircraft is on an accepted DoC, carries the category label, and is configured per the operating instructions.",
      ]},
      { h: "Labels, modifications and modes", p: [
        "Missing or damaged label? The remote PIC must relabel it in English with the correct category before flying over people.",
        "Unapproved modifications can end the aircraft's eligibility.",
        "Variable modes are allowed only if the pilot can't switch modes by accident.",
      ]},
      { h: "Open-air assemblies and moving vehicles", p: [
        "Categories 1, 2 and 4: sustained flight over open-air assemblies only with <b>Remote ID</b> compliance.",
        "Over people in moving vehicles (Categories 1–3): stay within a closed or restricted-access site with everyone on notice, or no sustained flight over moving vehicles.",
      ]},
    ],
  },
  "UA.I.F": {
    refs: "14 CFR part 89",
    sections: [
      { h: "Three ways to comply", p: [
        "<b>Standard Remote ID aircraft:</b> built-in broadcast from <b>takeoff to shutdown</b>.",
        "<b>Broadcast module:</b> add-on for older aircraft. The pilot must keep the aircraft in <b>visual line of sight</b>.",
        "<b>FRIA:</b> fly without Remote ID only inside an FAA-recognized identification area, in VLOS.",
      ]},
      { h: "If it stops broadcasting", p: [
        "Land <b>as soon as practicable</b>.",
        "Check a broadcast module is working before takeoff.",
      ]},
      { h: "What is broadcast", p: [
        "Standard: aircraft ID (serial number or session ID), aircraft and <b>control station</b> position and altitude, velocity, time mark, emergency status.",
        "Broadcast module: module serial number, aircraft position and altitude, velocity, and the <b>takeoff location</b> (instead of the control station).",
      ]},
      { h: "Other rules", p: [
        "List the aircraft's (or module's) <b>serial number on the Certificate of Aircraft Registration</b>.",
        "<b>ADS-B Out cannot</b> be used for Remote ID.",
        "Exceptions only for aeronautical research or showing compliance, if the FAA authorizes.",
      ]},
    ],
  },
  "UA.II.A": {
    refs: "AIM ch. 3; Sectional Chart Legend",
    sections: [
      { h: "Controlled airspace on the chart", p: [
        "<b>Class B:</b> solid blue lines. Busiest airports, about surface to 10,000 MSL.",
        "<b>Class C:</b> solid magenta. 5 NM core from the surface and 10 NM shelf, to about 4,000 feet above the airport. Labels like <b>41/13</b> mean ceiling 4,100 MSL, floor 1,300 MSL.",
        "<b>Class D:</b> dashed blue. Surface to about 2,500 feet above the airport, ceiling in a dashed box. [-30] means up to but not including 3,000 MSL.",
        "<b>Class E surface area:</b> dashed magenta. Needs authorization.",
        "<b>Class E at 700 AGL:</b> faded magenta band. <b>At 1,200 AGL:</b> faded blue band. Below them is <b>Class G</b>.",
        "<b>Class A:</b> 18,000 MSL and up; not charted.",
      ]},
      { h: "Special use airspace", p: [
        "<b>Prohibited (P-):</b> no flight. <b>Restricted (R-):</b> invisible hazards; permission needed when active.",
        "<b>Warning (W-):</b> beyond 3 NM offshore. <b>MOA:</b> military training; not prohibited, check if active.",
        "<b>Alert (A-):</b> heavy training activity. <b>Controlled firing areas:</b> not charted.",
        "MOA and restricted area times are in the special use airspace table on the chart.",
      ]},
      { h: "Other airspace", p: [
        "<b>Military Training Routes:</b> 4 digits (VR1667) = at or below 1,500 AGL; 3 digits = some segments above 1,500 AGL.",
        "<b>TFRs</b> (by NOTAM): disasters (91.137), VIP/presidential (91.141), sporting events and security (99.7). Stadium TFR: 3 NM, 3,000 AGL, 1 hour before to 1 hour after.",
        "Airport advisory areas, parachute jump areas, national security UAS flight restrictions.",
      ]},
    ],
  },
  "UA.II.B": {
    refs: "14 CFR 107.41, 107.29; AIM ch. 7",
    sections: [
      { h: "Authorizations", p: [
        "<b>LAANC:</b> near real-time authorization up to UAS Facility Map altitudes.",
        "<b>FAA DroneZone:</b> other authorizations and waivers.",
        "Authorizations have their own limits, and every other part 107 rule still applies.",
      ]},
      { h: "NOTAMs and briefings", p: [
        "Get NOTAMs and TFRs from Flight Service: <b>1800wxbrief.com</b> or 1-800-WX-BRIEF.",
      ]},
      { h: "Hazards", p: [
        "Balloon cables, wires and guy wires, thermal plumes from stacks and cooling towers, laser illumination (report it), and P-static radio interference.",
        "Towers over 200 feet are usually lit; shorter ones and wires often are not. Scout night sites in daylight.",
      ]},
      { h: "Lights at night", p: [
        "Manned aircraft: <b>red</b> on the left wing, <b>green</b> on the right, <b>white</b> on the tail.",
        "Red on <b>your right</b> and green on <b>your left</b> = coming toward you (its left wing is on your right). Only white = going away.",
        "Your drone: anti-collision lights visible <b>3 SM</b>.",
      ]},
    ],
  },
  "UA.III.A": {
    refs: "AC 00-45; Remote Pilot Study Guide ch. 3a",
    sections: [
      { h: "METAR decoding", p: [
        "Example: <b>KMDW 121856Z 32005KT 1 1/2SM RA OVC007 17/16 A2980</b>",
        "Station · day and time in UTC (Zulu) · wind from 320° <b>true</b> at 5 knots · visibility 1½ SM · rain · overcast at <b>700 feet AGL</b> · temperature 17 °C / dew point 16 °C · altimeter 29.80.",
        "G = gusts (11012G18KT). Weather codes: RA rain, SN snow, FG fog, BR mist, HZ haze, TS thunderstorm, + heavy, − light.",
        "Sky cover: FEW, SCT, BKN, OVC. A <b>ceiling</b> is the lowest BKN, OVC or VV layer.",
      ]},
      { h: "TAF", p: [
        "Forecast for <b>5 SM</b> around the airport, usually 24–30 hours.",
        "<b>FM</b> = from (rapid change) · <b>BECMG</b> = becoming (gradual) · <b>TEMPO</b> = temporary · <b>PROB40</b> = 40% chance.",
        "<b>P6SM</b> = more than 6 SM. 1218/1324 = valid from day 12 at 1800Z to day 13 at 2400Z.",
      ]},
      { h: "Sources", p: [
        "Flight Service (1800wxbrief.com, 1-800-WX-BRIEF): standard, abbreviated and outlook (6+ hours ahead) briefings.",
        "aviationweather.gov, ASOS/AWOS automated observations, prog charts (SIGWX).",
      ]},
    ],
  },
  "UA.III.B": {
    refs: "PHAK ch. 4 and 12; Remote Pilot Study Guide ch. 3b",
    sections: [
      { h: "Density altitude", p: [
        "<b>Hot, high and humid</b> = high density altitude = thin air.",
        "Less lift and thrust, lower propeller efficiency, shorter battery endurance.",
        "Standard sea level: 15 °C and 29.92 inHg.",
      ]},
      { h: "Stability", p: [
        "<b>Stable:</b> smooth air, stratus clouds, poor visibility, steady precipitation, fog and haze. Inversions are stable.",
        "<b>Unstable:</b> cumulus clouds, turbulence, showers, good visibility.",
      ]},
      { h: "Thunderstorms", p: [
        "Need <b>moisture, instability and lift</b>.",
        "Stages: <b>cumulus</b> (updrafts) → <b>mature</b> (rain begins, strongest) → <b>dissipating</b> (downdrafts).",
        "Microbursts: under 1 mile, downdrafts up to 6,000 fpm, about 15 minutes. Gust fronts, hail and lightning extend miles from the storm.",
      ]},
      { h: "Fog and moisture", p: [
        "Dew point: temperature at which air is saturated. Small spread = fog or low clouds likely.",
        "<b>Radiation fog:</b> clear, calm nights over land. <b>Advection fog:</b> moist air moving over a cooler surface, with wind.",
        "Icing needs visible moisture at or below freezing. Remove frost before flight.",
      ]},
      { h: "Wind", p: [
        "Expect turbulence and downdrafts downwind of buildings and ridges.",
        "Cold fronts: gusty winds, showers, then clearing and cooler.",
      ]},
    ],
  },
  "UA.IV.A": {
    refs: "PHAK ch. 5 and 10; Remote Pilot Study Guide ch. 4 and 8",
    sections: [
      { h: "Load factor", p: [
        "Level turn load factors: <b>30° = 1.154</b>, <b>45° = 1.414</b>, <b>60° = 2.0</b>.",
        "Load = weight × load factor. A 33-lb airplane at 30° bank ≈ 38 lb.",
        "Any maneuver other than straight-and-level increases load factor, and stall speed rises with it.",
        "A wing stalls when it exceeds its <b>critical angle of attack</b>.",
      ]},
      { h: "Weight and balance", p: [
        "Follow the manufacturer's flight manual for weight and CG limits.",
        "Overweight: slower climb, shorter endurance, less maneuverability, possible structural damage.",
        "CG out of limits makes the aircraft hard or impossible to control. Secure payloads so they can't shift.",
        "The <b>remote PIC</b> is responsible for knowing the aircraft's performance.",
      ]},
    ],
  },
  "UA.V.A": {
    refs: "AIM ch. 4",
    sections: [
      { h: "Frequencies", p: [
        "<b>CTAF:</b> where pilots self-announce at non-towered airports; shown with ⓒ in the data block.",
        "<b>UNICOM:</b> private advisory station, often also the CTAF. <b>ATIS:</b> recorded airport information.",
        "AWOS/ASOS frequencies are weather, not CTAF.",
      ]},
      { h: "Position reports", p: [
        "Pattern legs: upwind, crosswind, <b>downwind</b> (parallel, opposite the landing direction), base, final.",
        "Standard patterns turn <b>left</b>: on downwind the runway is on the pilot's left.",
        "Runway 13 left downwind: flying 310°, runway to the left (southwest), so the aircraft is <b>northeast</b> (east) of the runway.",
      ]},
      { h: "Phraseology", p: [
        "Phonetic alphabet: Alfa, Bravo, Charlie… November, Oscar, Papa… X-ray, Yankee, Zulu.",
        "9 is 'niner'. 4,500 is 'four thousand five hundred'. Call sign N1234X: 'November one two three four X-ray'.",
        "Clock positions: 12 o'clock is straight ahead, 3 o'clock is right.",
      ]},
    ],
  },
  "UA.V.B": {
    refs: "AIM ch. 2 and 4; Sectional Chart Legend",
    sections: [
      { h: "Reading airport data", p: [
        "Blue airport = control tower; magenta = no tower. 'CT – 118.3 ★' = tower, star means part-time.",
        "Example: '1424 *L 35 122.9 ⓒ' = elevation 1,424 MSL · lighting with limitations · longest runway 3,500 ft · CTAF 122.9.",
        "(Pvt) = private. Anchor = seaplane base. RP = right traffic pattern for listed runways.",
      ]},
      { h: "Obstacles and elevations", p: [
        "Obstruction: <b>bold number = top in MSL</b>, <b>(number) = height AGL</b>. UC = under construction.",
        "Maximum Elevation Figure: big numbers like 2⁹ = 2,900 MSL in that quadrangle.",
        "Latitude: north/south of the equator. Longitude: east/west of the Prime Meridian. Each degree = 60 minutes.",
      ]},
      { h: "Airport markings, signs and lights", p: [
        "Runway numbers = magnetic heading ÷ 10 (runway 9 ≈ 090°).",
        "Red signs with white text = mandatory. Hold-short lines: two solid and two dashed yellow.",
        "Beacons: white-green land airport, white-yellow water airport, green-yellow-white heliport. A daytime beacon may mean below VFR minimums.",
        "SIDA: airport area requiring ID display.",
        "The <b>Chart Supplement</b> has the most complete airport information.",
      ]},
      { h: "Wildlife", p: [
        "Avoid bird habitats; report wildlife strikes to the FAA.",
      ]},
    ],
  },
  "UA.V.C": {
    refs: "Remote Pilot Study Guide ch. 5",
    sections: [
      { h: "Planning", p: [
        "The <b>remote PIC</b> briefs everyone on emergency procedures before flight.",
        "After an emergency deviation, a written report is due only if the FAA asks.",
      ]},
      { h: "Lost link, fly-aways and GPS", p: [
        "Lost link usually triggers return-to-home. Set an RTH altitude above obstacles.",
        "Fly-away toward controlled airspace or traffic: notify ATC.",
        "GPS loss: the aircraft may switch to attitude mode and drift with the wind. Fly it manually.",
        "2.4 GHz: longer range, crowded. 5.8 GHz: shorter range, blocked more easily.",
      ]},
      { h: "Lithium batteries", p: [
        "Swollen or damaged: do not use. Risk of <b>thermal runaway</b> and fire.",
        "Charge attended, on a nonflammable surface, with the right charger, after the battery cools.",
        "Spare batteries go in <b>carry-on</b> bags with terminals protected, never checked bags.",
        "Cold reduces capacity and flight time.",
      ]},
    ],
  },
  "UA.V.D": {
    refs: "PHAK ch. 2; Remote Pilot Study Guide ch. 6 and 10",
    sections: [
      { h: "Five hazardous attitudes and antidotes", p: [
        "<b>Anti-authority</b> 'Don't tell me' → Follow the rules; they are usually right.",
        "<b>Impulsivity</b> 'Do it quickly' → Not so fast. Think first.",
        "<b>Invulnerability</b> 'It won't happen to me' → It could happen to me.",
        "<b>Macho</b> 'I can do it' (showing off) → Taking chances is foolish.",
        "<b>Resignation</b> 'What's the use?' → I'm not helpless.",
      ]},
      { h: "Tools", p: [
        "<b>CRM:</b> use all resources (people, equipment, information) in <b>all phases</b>.",
        "<b>PAVE:</b> Pilot, Aircraft, enVironment, External pressures.",
        "<b>DECIDE:</b> Detect, Estimate, Choose, Identify, Do, Evaluate.",
        "<b>Risk management</b> breaks the last link in the accident chain. Risk = likelihood × severity.",
        "Situational awareness; task management; watch for complacency on routine jobs.",
      ]},
    ],
  },
  "UA.V.E": {
    refs: "PHAK ch. 17; AIM ch. 8",
    sections: [
      { h: "Fitness for flight", p: [
        "<b>IMSAFE:</b> Illness, Medication, Stress, Alcohol, Fatigue, Emotion.",
        "Fatigue is an impaired state, and pilots judge it poorly in themselves.",
        "Alcohol leaves the body at a fixed rate; nothing speeds it up. OTC medications like antihistamines can cause drowsiness.",
        "Dehydration and heatstroke: drink water, rest in shade.",
        "Hyperventilation: dizziness and tingling; slow your breathing or talk aloud.",
      ]},
      { h: "Vision", p: [
        "Scan in short segments (about 10°, 1 second each).",
        "Collision course: no apparent motion, but growing larger.",
        "Empty-field myopia: focus on a distant object now and then.",
        "Night: <b>30 minutes</b> to fully adapt to dark; use off-center viewing; avoid bright white light.",
        "Illusions: <b>autokinesis</b> (a stared-at light seems to move), <b>false horizon</b>.",
      ]},
    ],
  },
  "UA.V.F": {
    refs: "14 CFR 107.15, 107.49; Remote Pilot Study Guide ch. 12",
    sections: [
      { h: "Maintenance and inspection", p: [
        "The <b>remote PIC</b> must check the aircraft is in a condition for safe operation before every flight.",
        "Follow the manufacturer's maintenance schedule; if there is none, set up your own.",
        "No mechanic certificate is required (except Category 4 rules).",
        "Keep records to track problems, repairs and parts.",
        "Use a checklist. Track battery cycles. Before night flights, check anti-collision lights.",
        "Category 2/3: check the DoC, label and operating instructions.",
      ]},
    ],
  },
};
