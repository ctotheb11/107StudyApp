/* Operations (UA.V) — 25% of the test. Not yet proofread by a person. */
"use strict";
(function () {
  const Q = window.QB.add;

  /* ---------- UA.V.A Radio Communications ---------- */
  Q("o001", "UA.V.A.K2", "What is a Common Traffic Advisory Frequency (CTAF)?",
    ["The frequency pilots use to announce position and intentions at an airport without an operating tower", "The frequency of the nearest approach control, used to request clearance into Class C", "The frequency used for continuous recorded weather broadcasts at towered airports"],
    "At non-towered airports (or when the tower is closed) pilots self-announce on the CTAF. A remote pilot can monitor it to know where manned traffic is.",
    "AIM 4-1-9");
  Q("o002", "UA.V.A.K2", "On a sectional chart, how is the CTAF shown in an airport data block?",
    ["By a white C in a solid magenta or blue circle after the frequency", "By the frequency printed inside a dashed magenta box next to the airport", "By the letter F after the frequency, which stands for frequency"],
    "The ⓒ symbol follows the CTAF frequency in the airport data block.",
    "Sectional Chart Legend");
  Q("o003", "UA.V.A.K3", "While monitoring a CTAF you hear a pilot report 'left downwind for runway 36.' Where is the aircraft relative to the runway?",
    ["West of the runway, flying south", "East of the runway, flying north", "West of the runway, flying north"],
    "Runway 36 points north. On downwind the aircraft flies the opposite direction (south). In a left pattern the runway is on the pilot's left, so heading south, the runway is to the east: the aircraft is west of it.",
    "AIM 4-3-3; Remote Pilot Study Guide ch. 11");
  Q("o004", "UA.V.A.K3", "A pilot announces on the CTAF: 'Midfield left downwind runway 13.' Where is the aircraft?",
    ["Northeast of the runway, flying parallel to it toward the northwest", "Southwest of the runway, flying parallel to it toward the southeast", "Directly over the middle of the runway, crossing it at a right angle"],
    "Runway 13 points southeast (130°). Downwind is flown on 310°. In a left pattern the runway is on the pilot's left, which puts the aircraft to the northeast (east) of the runway.",
    "AIM 4-3-3");
  Q("o005", "UA.V.A.K3", "Which radio call means a manned aircraft is about to land?",
    ["'Final, runway two-seven'", "'Crosswind, runway two-seven'", "'Upwind, runway two-seven'"],
    "The final leg is the path aligned with the runway just before landing. Expect manned aircraft to be low on final.",
    "AIM 4-3-2");
  Q("o006", "UA.V.A.K4", "UNICOM is",
    ["a non-government radio station that may give airport information at airports without a tower", "an FAA weather broadcast that repeats the current METAR for the airport", "a military frequency used to coordinate traffic in Military Operations Areas"],
    "UNICOM is a private advisory station, often operated by the airport FBO. At non-towered airports the UNICOM is often also the CTAF.",
    "AIM 4-1-9");
  Q("o007", "UA.V.A.K5", "ATIS is",
    ["a continuous recorded broadcast of airport information, such as weather and active runway", "a type of transponder that reports altitude to air traffic control", "air traffic control's emergency frequency, monitored at all times"],
    "Automatic Terminal Information Service broadcasts noncontrol information. Each update gets a new phonetic letter.",
    "AIM 4-1-13");
  Q("o008", "UA.V.A.K6", "A manned aircraft with registration N1234X may identify itself on the radio as",
    ["'November one two three four X-ray'", "'Number one thousand two hundred thirty-four X'", "'One two three four X'"],
    "Call signs use the phonetic alphabet. 'N' is said 'November', and digits are spoken individually.",
    "AIM 4-2-4");
  Q("o009", "UA.V.A.K7", "In the phonetic alphabet, the letters 'B' and 'P' are",
    ["Bravo and Papa", "Baker and Peter", "Beta and Pi"],
    "ICAO phonetic alphabet: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.",
    "AIM 4-2-7");
  Q("o010", "UA.V.A.K8", "How should an altitude of 4,500 feet MSL be stated on the radio?",
    ["'Four thousand five hundred'", "'Forty-five hundred'", "'Four point five'"],
    "Altitudes below 18,000 feet are stated by separating the thousands and hundreds: 'four thousand five hundred.'",
    "AIM 4-2-9");
  Q("o011", "UA.V.A.K8", "How is the number 9 pronounced in radio communications?",
    ["'Niner'", "'Nine', said clearly and slowly", "'Nina', to avoid confusion with 'five'"],
    "The digit 9 is pronounced 'niner' to avoid confusion with the German 'nein'.",
    "AIM 4-2-8");
  Q("o012", "UA.V.A.K8", "A pilot reports traffic at '2 o'clock.' Where is the traffic?",
    ["Ahead and to the right, about 60° right of the aircraft's nose", "Behind and to the left, about 60° left of the aircraft's tail", "Directly to the right, 90° from the aircraft's nose"],
    "Clock positions are relative to the aircraft's nose: 12 is straight ahead, 3 is directly right. 2 o'clock is about 60° to the right.",
    "AIM 4-1-15");
  Q("o013", "UA.V.A.K1", "At an airport with an operating control tower, manned pilots",
    ["must get clearance from the tower to take off and land", "self-announce their positions on the CTAF instead of talking to the tower", "do not need to use radios in the pattern"],
    "Towered airports control takeoffs and landings. A drone flying in that Class D (or higher) airspace needs prior ATC authorization.",
    "AIM 4-3-2; 14 CFR 107.41");
  Q("o014", "UA.V.A.K2", "(Refer to Figure 22, area 2.) At Coeur d'Alene, which frequency should be used as the CTAF to monitor airport traffic?",
    ["122.8 MHz", "122.05 MHz", "135.075 MHz"],
    "The data block 'COEUR D'ALENE-BOYINGTON (COE) AWOS-3 135.075 … 122.8 ⓒ' shows 122.8 as the CTAF. 135.075 is the AWOS.",
    "FAA-CT-8080-2H Figure 22", { fig: "fig22", src: "faa" });
  Q("o015", "UA.V.A.K3", "(Refer to Figure 26, area 2.) While monitoring the Cooperstown CTAF you hear an aircraft announce 'midfield left downwind to runway 13.' Where is the aircraft relative to the runway?",
    ["East", "South", "West"],
    "Downwind for runway 13 is flown on about 310°. In a left pattern the runway is on the pilot's left, so the aircraft is northeast, generally east, of the runway.",
    "FAA-CT-8080-2H Figure 26; AIM 4-3-3", { fig: "fig26", src: "faa" });
  Q("o016", "UA.V.A.K2", "(Refer to Figure 26, area 2.) What is the CTAF for Cooperstown Airport (S32)?",
    ["122.9 MHz", "118.75 MHz", "122.8 MHz"],
    "The data block reads 'COOPERSTOWN (S32) AWOS-3 118.75, 1424 *L 35 122.9 ⓒ'. The CTAF is 122.9. 118.75 is the AWOS.",
    "FAA-CT-8080-2H Figure 26", { fig: "fig26" });
  Q("o017", "UA.V.A.K2", "(Refer to Figure 26, area 4.) What is the CTAF for Jamestown Regional (JMS)?",
    ["123.0 MHz", "118.425 MHz", "122.8 MHz"],
    "'JAMESTOWN RGNL (JMS) ASOS 118.425, 1500 L 65 123.0 ⓒ'. 123.0 is the CTAF; 118.425 is the ASOS.",
    "FAA-CT-8080-2H Figure 26", { fig: "fig26" });
  Q("o018", "UA.V.A.K5", "(Refer to Figure 20, area 1.) What is the ATIS frequency for Norfolk International?",
    ["127.15 MHz", "120.8 MHz", "116.9 MHz"],
    "The data block lists 'CT – 120.8' (tower) and 'ATIS 127.15'. 116.9 is the Norfolk VORTAC.",
    "FAA-CT-8080-2H Figure 20", { fig: "fig20" });

  /* ---------- UA.V.B Airport Operations ---------- */
  Q("o030", "UA.V.B.K4", "The standard direction of turns in an airport traffic pattern is",
    ["left, unless the chart or Chart Supplement shows right traffic", "right, unless the chart or Chart Supplement shows left traffic", "toward the nearest town, to keep traffic away from open fields"],
    "Standard patterns use left turns. Right traffic is shown on charts as 'RP' followed by the runway numbers, and in the Chart Supplement.",
    "AIM 4-3-3");
  Q("o031", "UA.V.B.K4", "In the traffic pattern, the leg flown parallel to the landing runway in the opposite direction is the",
    ["downwind leg", "base leg", "crosswind leg"],
    "Pattern legs: departure/upwind, crosswind, downwind (parallel, opposite direction), base, and final.",
    "AIM 4-3-2");
  Q("o032", "UA.V.B.K3", "Runway 9 is aligned with a magnetic heading of about",
    ["090°", "009°", "900°"],
    "Runway numbers are the magnetic heading rounded to the nearest 10° with the last zero dropped: runway 9 ≈ 090°, runway 27 ≈ 270°.",
    "AIM 2-3-3");
  Q("o033", "UA.V.B.K3", "A sign with white letters on a red background at an airport is a",
    ["mandatory instruction sign", "direction sign showing the way to a taxiway", "location sign showing which taxiway you are on"],
    "Red signs with white text are mandatory instructions, such as runway holding positions. Yellow on black are location signs; black on yellow are direction signs.",
    "AIM 2-3-8");
  Q("o034", "UA.V.B.K3", "Runway hold-short markings consist of",
    ["two solid yellow lines and two dashed yellow lines across the taxiway", "a single solid white line across the taxiway, with white letters", "red and white stripes painted across the runway threshold"],
    "Aircraft hold on the side with the solid lines. Remote pilots operating at airports should understand these markings.",
    "AIM 2-3-5");
  Q("o035", "UA.V.B.K8", "A rotating beacon flashing white and green identifies",
    ["a lighted land airport", "a lighted water airport (seaplane base)", "a lighted heliport"],
    "White/green: land airport. White/yellow: water airport. Green/yellow/white: heliport. Dual-peaked white between green: military airport.",
    "AIM 2-1-9");
  Q("o036", "UA.V.B.K8", "A rotating beacon flashing white and yellow identifies",
    ["a lighted water airport (seaplane base)", "a heliport with lighting for night use", "a military airport with a control tower"],
    "Water airports use alternating white and yellow beacons.",
    "AIM 2-1-9");
  Q("o037", "UA.V.B.K8", "During the day, an airport rotating beacon operating in Class D airspace may mean",
    ["the weather is below basic VFR minimums (ceiling under 1,000 feet or visibility under 3 miles)", "the airport is closed to all traffic until the beacon is turned off", "the control tower is closed and the airport is now Class G airspace"],
    "A beacon on during daylight in Class B, C, D or E surface areas often indicates the weather is below basic VFR minimums.",
    "AIM 2-1-9");
  Q("o038", "UA.V.B.K5", "A Security Identification Display Area (SIDA) is",
    ["an area at an airport where people must display proper identification", "a no-drone zone around stadiums during events", "a restricted area shown on a sectional chart"],
    "SIDAs are airport areas requiring continuous display of security identification. A remote pilot at an airport must follow its security rules.",
    "AIM ch. 2");
  Q("o039", "UA.V.B.K6b", "The most comprehensive information on a given airport is found in the",
    ["Chart Supplement (formerly the Airport/Facility Directory)", "NOTAMs", "Terminal Area Chart"],
    "The Chart Supplement lists runways, frequencies, lighting, services, traffic pattern direction and remarks for each public airport.",
    "AIM 9-1-4", { src: "faa" });
  Q("o040", "UA.V.B.K6a", "On a sectional chart, an obstruction labeled 1843 above (299) means",
    ["the top is 1,843 feet MSL and it is 299 feet tall above the ground", "the top is 1,843 feet AGL, and the base is 299 feet above sea level", "the top is 299 feet MSL, and the ground there is 1,843 feet MSL"],
    "Obstruction heights: the bold number is the top in MSL; the number in parentheses is the height above ground (AGL).",
    "Sectional Chart Legend");
  Q("o041", "UA.V.B.K6a", "(Refer to Figure 26, area 3.) The obstruction just east of area 3 is labeled 1843 over (299). How tall is it above the ground?",
    ["299 feet AGL", "1,843 feet AGL", "1,544 feet AGL"],
    "The number in parentheses is the AGL height: 299 feet. The top is at 1,843 feet MSL.",
    "FAA-CT-8080-2H Figure 26; Chart Legend", { fig: "fig26" });
  Q("o042", "UA.V.B.K6a", "On a sectional chart, 'UC' next to an obstruction means",
    ["under construction or reported, and the position and height may not be verified", "unlit and charted, so pilots should avoid it at night", "unusual conditions, such as guy wires or nearby power lines"],
    "UC means the obstruction is under construction or reported but not verified.",
    "Sectional Chart Legend");
  Q("o043", "UA.V.B.K6a", "What do the large numbers in each quadrangle of a sectional chart (such as 2⁹) show?",
    ["The Maximum Elevation Figure, here 2,900 feet MSL", "The airspace floor, 2,900 feet AGL", "The minimum safe altitude for drones"],
    "The Maximum Elevation Figure (MEF) is in thousands and hundreds of feet MSL and clears the highest terrain or obstacle in that quadrangle.",
    "Sectional Chart Legend");
  Q("o044", "UA.V.B.K6a", "(Refer to Figure 21.) Which airport is located at about 47°40'N latitude and 101°26'W longitude?",
    ["Garrison Airport", "Mercer County Regional Airport", "Semshenko Airport"],
    "Find 48°N and 101°W on the chart. 47°40' is 20 minutes south of 48°, and 101°26' is 26 minutes west of 101°. That point is Garrison (D05).",
    "FAA-CT-8080-2H Figure 21", { fig: "fig21", src: "faa" });
  Q("o045", "UA.V.B.K6a", "(Refer to Figure 26.) What does the line of latitude at area 4 measure?",
    ["Degrees north and south of the equator", "Degrees east and west of the Prime Meridian", "Degrees east and west of Greenwich, England"],
    "Latitude lines run east–west and measure distance north or south of the equator. Longitude measures east or west of the Prime Meridian.",
    "FAA-CT-8080-2H Figure 26", { fig: "fig26", src: "faa" });
  Q("o046", "UA.V.B.K6a", "(Refer to Figure 20, area 5.) What is the elevation of First Flight Airport (FFA)?",
    ["12 feet MSL", "30 feet MSL", "122 feet MSL"],
    "The data block 'FIRST FLIGHT (FFA) 12 – 30 122.9' shows elevation 12 feet, longest runway 3,000 feet, and CTAF 122.9.",
    "FAA-CT-8080-2H Figure 20; Chart Legend", { fig: "fig20" });
  Q("o047", "UA.V.B.K6a", "In an airport data block, '1424 *L 35' means",
    ["elevation 1,424 feet MSL, lighting with limitations, longest runway 3,500 feet", "runway 14/24, lighted, with a runway 35 feet wide", "elevation 1,424 feet AGL, with a 35-knot crosswind limit"],
    "Elevation in feet MSL, then lighting ('*L' = lighting limitations, see Chart Supplement), then the longest runway in hundreds of feet.",
    "Sectional Chart Legend");
  Q("o048", "UA.V.B.K1", "On a sectional chart, a magenta airport symbol means the airport",
    ["has no control tower", "has an operating control tower", "is a private airport not open to the public"],
    "Blue airport symbols indicate a control tower; magenta symbols indicate no tower.",
    "Sectional Chart Legend");
  Q("o049", "UA.V.B.K1", "On a sectional chart, 'Pvt' or the letter R in a circle indicates",
    ["a private airport (an R in a circle is a private-use landing area)", "a restricted area, which you need permission to enter", "a radio facility such as a VOR that pilots navigate by"],
    "Private airports are labeled (Pvt). The R in a circle marks private-use or restricted landing areas, where manned aircraft may be operating.",
    "Sectional Chart Legend");
  Q("o050", "UA.V.B.K1", "On a sectional chart, an anchor symbol at an airport indicates",
    ["a seaplane base", "a marina where floatplanes may dock", "a lighthouse used as a visual checkpoint"],
    "Seaplane bases are shown with an anchor symbol.",
    "Sectional Chart Legend");
  Q("o051", "UA.V.B.K2", "When flying near a towered airport with ATC authorization, a remote pilot should",
    ["be able to monitor and understand ATC communications if required", "transmit on the tower frequency to announce the drone", "ignore manned traffic"],
    "Remote pilots should understand tower communications so they know where manned traffic is. Unnecessary transmissions on tower frequencies should be avoided.",
    "Remote Pilot Study Guide ch. 7");
  Q("o052", "UA.V.B.K7", "If your small UA collides with a bird, the collision should be",
    ["reported to the FAA Wildlife Strike Database", "reported to the NTSB within 10 days, like any accident", "not reported, since birds are not aircraft or property"],
    "The FAA encourages reporting all wildlife strikes. Birds of prey sometimes attack drones.",
    "AIM ch. 7");
  Q("o053", "UA.V.B.K7", "To reduce the risk of bird strikes, a remote pilot should",
    ["avoid flying near known bird concentrations such as wildlife refuges, landfills and nesting areas", "fly toward the birds to scare them away from the area before continuing the mission", "fly low over open water and fields, since birds rarely gather in those places"],
    "Avoid areas where birds concentrate and give birds plenty of room. Some birds, especially birds of prey, will attack drones.",
    "AIM ch. 7");

  /* ---------- UA.V.C Emergency Procedures ---------- */
  Q("o060", "UA.V.C.K1", "Who is responsible for briefing participants on emergency procedures before a part 107 operation?",
    ["The remote PIC", "The lead visual observer", "The FAA inspector-in-charge"],
    "Before flight, the remote PIC must make sure everyone directly participating knows the emergency and contingency procedures.",
    "14 CFR 107.49(b)", { src: "faa" });
  Q("o061", "UA.V.C.K1", "To avoid a collision with a manned airplane, your small UA climbed above 600 feet AGL. To whom must you report the deviation?",
    ["To the FAA, upon request", "To Air Traffic Control", "To the NTSB"],
    "A remote PIC who deviates from a rule in an emergency must send a written report to the FAA if asked.",
    "14 CFR 107.21", { src: "faa" });
  Q("o062", "UA.V.C.K3", "Most small UAS have a 'return to home' function that activates when",
    ["the control link is lost", "the battery is fully charged", "GPS is lost"],
    "On lost link, many aircraft automatically climb to a preset altitude and return to the home point. Set an RTH altitude that clears obstacles.",
    "Remote Pilot Study Guide ch. 5");
  Q("o063", "UA.V.C.K3", "Before flight, why should the return-to-home altitude be checked?",
    ["So the aircraft clears obstacles like trees and buildings on its way back", "Because the FAA requires a 400-foot return altitude", "So it stays in Class G airspace on the way back"],
    "If the RTH altitude is too low, the aircraft may hit obstacles. If too high, it could exceed limits or enter controlled airspace.",
    "Remote Pilot Study Guide ch. 5");
  Q("o064", "UA.V.C.K3", "During a fly-away, the remote PIC should",
    ["follow the planned emergency procedure, and contact ATC if it may enter controlled airspace", "chase the aircraft by car so it stays within visual line of sight", "turn off the controller so the aircraft's return-to-home feature engages"],
    "Plan for loss of control. If a fly-away may affect controlled airspace or other aircraft, notify ATC immediately.",
    "Remote Pilot Study Guide ch. 5");
  Q("o065", "UA.V.C.K4", "If a small UA loses its GPS signal in flight, it will often",
    ["switch to a mode without position hold and drift with the wind", "land immediately in the same spot it was hovering", "return home automatically using its GPS position"],
    "Without GPS, many aircraft switch to attitude (ATTI) mode, which does not hold position. The pilot must fly manually and correct for drift.",
    "Remote Pilot Study Guide ch. 5");
  Q("o066", "UA.V.C.K5", "Many small UAS use the 2.4 GHz and 5.8 GHz bands. Compared with 2.4 GHz, 5.8 GHz signals",
    ["have shorter range and are more easily blocked by obstacles", "travel farther through buildings and trees", "never get interference"],
    "Higher frequencies carry more data but have shorter range and penetrate obstacles less. 2.4 GHz is also crowded with Wi-Fi and other devices.",
    "Remote Pilot Study Guide ch. 5");
  Q("o067", "UA.V.C.K5", "What can cause interference with a small UA's control link?",
    ["Wi-Fi, other radio transmitters, power lines and metal structures", "Clear skies and low humidity, which let radio signals travel too far", "Cold temperatures, which slow the aircraft's radio receiver"],
    "Radio frequency interference from other transmitters and structures can degrade or break the control link.",
    "Remote Pilot Study Guide ch. 5");
  Q("o068", "UA.V.C.K2", "A lithium battery is swollen ('puffy'). You should",
    ["not use or charge it, and dispose of it properly", "fly it once more on a short flight, then replace it", "charge it at a lower rate until the swelling goes down"],
    "Swelling indicates internal damage that can lead to thermal runaway and fire.",
    "Remote Pilot Study Guide ch. 5; FAA SAFO 15010");
  Q("o069", "UA.V.C.K2b", "Which is a safe practice for charging lithium batteries?",
    ["Charge on a nonflammable surface, attended, using the correct charger", "Charge overnight inside a vehicle", "Charge immediately after a flight while still hot"],
    "Use the manufacturer's charger, let batteries cool before charging, and never leave them unattended.",
    "Remote Pilot Study Guide ch. 5");
  Q("o070", "UA.V.C.K2a", "When traveling on a passenger airliner with spare lithium drone batteries, they should be",
    ["carried in carry-on baggage with terminals protected", "packed in checked baggage, where the cargo hold can contain a fire", "fully charged and loose in a bag, so they are ready to use on arrival"],
    "Spare lithium batteries must go in carry-on baggage, protected from short circuit, so a fire can be noticed and handled by the crew.",
    "49 CFR 175.10; FAA PackSafe");
  Q("o071", "UA.V.C.K2d", "What is thermal runaway in a lithium battery?",
    ["A self-sustaining reaction where heat causes more heat, possibly leading to fire", "Normal warming of the battery during flight, which is not a concern", "A battery losing its charge quickly in cold weather"],
    "Damage, overcharging or short circuits can trigger thermal runaway, which is hard to extinguish.",
    "FAA SAFO 15010; Remote Pilot Study Guide ch. 5");
  Q("o072", "UA.V.C.K2c", "Cold temperatures affect lithium batteries by",
    ["reducing capacity and voltage, which shortens flight time", "increasing flight time, because cold air is denser and gives more lift to the props", "having no effect at all, as long as the battery was fully charged before takeoff"],
    "Cold batteries deliver less power and can sag in voltage under load. Keep them warm before flight and plan shorter flights.",
    "Remote Pilot Study Guide ch. 5");
  Q("o073", "UA.V.C.K6", "Before flying over people, the remote PIC's emergency plan should include",
    ["a flight path and contingency plan that prevents sustained flight over people if control is lost", "nothing beyond the normal preflight briefing, since the aircraft is already eligible", "a parachute for the aircraft and a first-aid kit for the people below"],
    "Plan the operation so that a failure or loss of control will not create an undue hazard to people.",
    "14 CFR 107.19, Subpart D");
  Q("o074", "UA.V.C.K7", "A procedure specific to night operations is to",
    ["survey the area in daylight to find obstacles that will be hard to see at night", "fly faster to finish sooner", "turn off the anti-collision light to see better"],
    "Daylight site surveys reveal wires, trees and other hazards that are invisible at night.",
    "AC 107-2A");

  /* ---------- UA.V.D Aeronautical Decision-Making ---------- */
  Q("o080", "UA.V.D.K4", "Which hazardous attitude is shown by a remote pilot who takes risks to impress others?",
    ["Macho", "Impulsivity", "Invulnerability"],
    "Macho: 'I can do it.' Antidote: 'Taking chances is foolish.'",
    "PHAK ch. 2; Remote Pilot Study Guide ch. 10", { src: "faa" });
  Q("o081", "UA.V.D.K4", "A station manager tells a remote pilot to 'fly first, ask questions later.' Which hazardous attitude does this show?",
    ["Impulsivity", "Machismo", "Invulnerability"],
    "Impulsivity: 'Do something quickly!' Antidote: 'Not so fast. Think first.'",
    "PHAK ch. 2", { src: "faa" });
  Q("o082", "UA.V.D.K4", "What is the antidote for the 'anti-authority' hazardous attitude?",
    ["'Follow the rules. They are usually right.'", "'It could happen to me. Accidents happen to careful pilots too.'", "'Not so fast. Think first.'"],
    "Anti-authority: 'Don't tell me.' Antidote: 'Follow the rules.'",
    "PHAK ch. 2");
  Q("o083", "UA.V.D.K4", "A remote pilot thinks 'accidents happen to other people, not me.' This is the hazardous attitude of",
    ["Invulnerability", "Resignation, or 'What's the use?'", "Macho, or 'I can do it'"],
    "Invulnerability: 'It won't happen to me.' Antidote: 'It could happen to me.'",
    "PHAK ch. 2");
  Q("o084", "UA.V.D.K4", "A remote pilot loses link and thinks 'What's the use, there's nothing I can do.' This is",
    ["Resignation", "Impulsivity", "Anti-authority"],
    "Resignation: 'What's the use?' Antidote: 'I'm not helpless. I can make a difference.'",
    "PHAK ch. 2");
  Q("o085", "UA.V.D.K2", "When adapting Crew Resource Management (CRM) to small UAS operations, CRM should be used",
    ["in all phases of the operation", "in the flight portion only", "for communications only"],
    "CRM is the effective use of all available resources (people, equipment, information) throughout planning, flight and post-flight.",
    "Remote Pilot Study Guide ch. 6", { src: "faa" });
  Q("o086", "UA.V.D.K1", "A news station's remote pilot has had several near misses and two accidents. What would improve the station's safety culture?",
    ["Recognize hazardous attitudes and situations, and develop standard operating procedures that emphasize safety", "Allow no more than five crashes in 6 months", "Make no changes, since some accidents are unavoidable"],
    "Good ADM and a safety culture use SOPs, training and risk management to break the accident chain.",
    "Remote Pilot Study Guide ch. 10", { src: "faa" });
  Q("o087", "UA.V.D.K1", "To prevent the final 'link' in the accident chain, a remote pilot should apply",
    ["risk management", "Crew Resource Management only", "a Safety Management System"],
    "Risk management identifies hazards and reduces risk before it leads to an accident.",
    "Remote Pilot Study Guide ch. 10", { src: "faa" });
  Q("o088", "UA.V.D.K5", "The PAVE checklist helps the remote pilot identify risks in four areas:",
    ["Pilot, Aircraft, enVironment, External pressures", "Plan, Act, Verify, Evaluate: the four steps of every flight operation", "Power, Altitude, Visibility, Equipment"],
    "PAVE: Pilot-in-command, Aircraft, enVironment, External pressures.",
    "PHAK ch. 2; Risk Management Handbook");
  Q("o089", "UA.V.D.K1", "The DECIDE model of decision-making begins with",
    ["Detecting that a change has occurred", "Doing the best action available", "Deciding whether to continue"],
    "DECIDE: Detect, Estimate, Choose, Identify, Do, Evaluate.",
    "PHAK ch. 2");
  Q("o090", "UA.V.D.K3", "Situational awareness for a remote pilot means",
    ["accurately perceiving and understanding everything that affects the flight: aircraft, people, airspace, weather", "keeping your eyes on the aircraft at all times and ignoring the controller screen", "knowing the battery level and the distance to the home point throughout the flight"],
    "Situational awareness is an accurate understanding of all factors affecting safety before, during and after the flight.",
    "PHAK ch. 2");
  Q("o091", "UA.V.D.K1b", "Which practice helps with task management during a complex operation?",
    ["Assigning clear roles, like a VO handling traffic watch, and planning tasks before flight", "Doing everything yourself, so that no one else adds confusion during the flight", "Adding tasks during flight as they come up, so planning doesn't delay takeoff"],
    "Spreading the workload and planning ahead prevents task saturation.",
    "Remote Pilot Study Guide ch. 6");
  Q("o092", "UA.V.D.K1a", "Effective team communication between a remote PIC and visual observer includes",
    ["agreed phrases and signals, and confirming that messages were understood", "only hand signals, since radios can be distracting during flight", "saving questions until after landing to avoid distracting the remote PIC"],
    "Crews should agree on standard phrases, use clear communication, and confirm understanding.",
    "14 CFR 107.33; Remote Pilot Study Guide ch. 6");
  Q("o093", "UA.V.D.K5", "Risk is assessed by considering",
    ["the likelihood of an event and the severity of its outcome", "only the cost of replacing the drone and its camera if the aircraft is lost", "only the weather forecast for the flight, since weather causes most accidents"],
    "A risk assessment matrix combines likelihood and severity to rate risk.",
    "PHAK ch. 2; Risk Management Handbook");
  Q("o094", "UA.V.D.K1", "Which is an example of an external pressure on a remote pilot?",
    ["A client insisting the job be finished today despite worsening weather", "A low battery that forces the remote pilot to land early", "Gusty winds that make the aircraft harder to control"],
    "External pressures such as deadlines, clients and pride can push pilots into poor decisions.",
    "PHAK ch. 2");
  Q("o095", "UA.V.D.K3", "Complacency is most likely during",
    ["routine, repetitive operations", "a pilot's first few flights with a new aircraft", "emergencies, when the pilot is under stress"],
    "Familiar, repeated tasks can lead to complacency and missed checks. Use checklists every time.",
    "PHAK ch. 2");

  /* ---------- UA.V.E Physiology ---------- */
  Q("o100", "UA.V.E.K5", "After a 15-hour drive, a remote pilot feels fatigue. Fatigue can be recognized",
    ["as being in an impaired state", "easily by an experienced pilot", "by the ability to overcome sleep deprivation"],
    "Fatigue impairs judgment like alcohol does. Pilots are often poor judges of their own fatigue.",
    "Remote Pilot Study Guide ch. 9", { src: "faa" });
  Q("o101", "UA.V.E.K2", "Which statement about alcohol is true?",
    ["Judgment and decision-making can be impaired by even small amounts of alcohol", "A small amount of alcohol improves vision", "Drinking water speeds up the removal of alcohol"],
    "The body removes alcohol at a fixed rate; nothing speeds it up. Even small amounts impair judgment.",
    "Remote Pilot Study Guide ch. 9", { src: "faa" });
  Q("o102", "UA.V.E.K3", "Before flying after taking an over-the-counter antihistamine, a remote pilot should",
    ["consider its side effects, such as drowsiness, and not fly if impaired", "take more so you're sure it works before flying", "fly only at night, when there is less traffic"],
    "Many OTC medications, including antihistamines and decongestants, can cause drowsiness or other effects that impair safe operation.",
    "Remote Pilot Study Guide ch. 9; 14 CFR 107.17");
  Q("o103", "UA.V.E.K4", "Symptoms of hyperventilation include",
    ["dizziness, tingling in the fingers and toes, and lightheadedness", "a slow heart rate, deep breathing and warm skin", "improved vision and a feeling of alertness"],
    "Hyperventilation is excessive breathing, often from stress. Slow the breathing rate, talk aloud, or breathe into a bag.",
    "PHAK ch. 17");
  Q("o104", "UA.V.E.K4", "To correct hyperventilation, a person should",
    ["slow the breathing rate, for example by talking aloud", "breathe faster and deeper to raise the oxygen level in the blood", "drink caffeine to stay alert until the symptoms go away on their own"],
    "Slowing breathing restores the carbon dioxide balance.",
    "PHAK ch. 17");
  Q("o105", "UA.V.E.K1", "On a hot day, which is an early symptom of dehydration?",
    ["Headache, fatigue and dizziness", "Feeling cold and shivering", "Improved concentration and alertness"],
    "Drink water regularly, take breaks in the shade, and watch for headache, cramps and dizziness.",
    "PHAK ch. 17; Remote Pilot Study Guide ch. 9");
  Q("o106", "UA.V.E.K1", "Heatstroke is",
    ["a life-threatening condition when the body cannot control its temperature", "a minor sunburn that can be treated after the flight", "a risk only for manned pilots in closed cockpits"],
    "Heatstroke follows untreated heat exhaustion and requires immediate medical attention.",
    "PHAK ch. 17");
  Q("o107", "UA.V.E.K5", "Which describes acute stress?",
    ["An immediate reaction to a real or perceived threat", "Long-term stress from ongoing problems at home or work", "Stress that improves performance no matter how long it lasts"],
    "Acute stress is short-term and immediate; chronic stress builds over time and can be dangerous for flight.",
    "PHAK ch. 17");
  Q("o108", "UA.V.E.K6", "What is the most effective way to scan the sky for traffic?",
    ["Systematically focus on different segments of the sky for short intervals", "Concentrate on movement in peripheral vision", "Continuously sweep the sky from right to left"],
    "The eyes need to stop and focus. Scan in segments of about 10°, looking at each for about 1 second.",
    "AIM 8-1-6", { src: "faa" });
  Q("o109", "UA.V.E.K6", "An aircraft on a collision course with you will appear to",
    ["have no apparent movement but grow larger", "move quickly across your field of view while staying the same size", "change color"],
    "A target that stays in the same spot relative to you while getting bigger is on a collision course.",
    "AIM 8-1-8");
  Q("o110", "UA.V.E.K8", "How long does it take for the eyes to fully adapt to darkness?",
    ["About 30 minutes", "About 5 minutes", "About 2 hours"],
    "Full dark adaptation takes about 30 minutes. A bright light can ruin it instantly.",
    "PHAK ch. 17", { src: "faa" });
  Q("o111", "UA.V.E.K8", "At night, the best way to see a dim object is to",
    ["look slightly to the side of it (off-center viewing)", "stare directly at it, since the center of the eye sees best at night", "use a bright white flashlight first to help your eyes find it"],
    "The center of the eye has a night blind spot. Looking 5 to 10 degrees off center uses the rods, which see better in the dark.",
    "PHAK ch. 17");
  Q("o112", "UA.V.E.K9", "Staring at a single light against a dark background can make it seem to move. This illusion is",
    ["autokinesis", "false horizon", "spatial disorientation from the leans"],
    "Autokinesis makes a stationary light appear to move after a few seconds of staring. Keep your eyes moving.",
    "PHAK ch. 17");
  Q("o113", "UA.V.E.K9", "A sloping cloud bank or lights on the ground mistaken for the horizon is called",
    ["false horizon", "autokinesis", "flicker vertigo"],
    "False horizon illusions can make it hard to judge the aircraft's attitude at night.",
    "PHAK ch. 17");
  Q("o114", "UA.V.E.K7", "The IMSAFE checklist helps a pilot evaluate",
    ["personal fitness: Illness, Medication, Stress, Alcohol, Fatigue, Emotion", "the aircraft's condition: Instruments, Motors, Structure, Antenna, Frame, Electrics", "the weather: Icing, Mist, Storms, Altitude, Fog, Elevation"],
    "Use IMSAFE before every flight to check your own fitness.",
    "PHAK ch. 2");
  Q("o115", "UA.V.E.K6", "Empty-field myopia occurs when",
    ["there is nothing to focus on, such as a hazy sky, and the eyes relax to a short focal distance", "a pilot wears polarized sunglasses, which hide the aircraft against the sky", "a pilot looks at bright lights, and the eyes take time to adapt to the dark"],
    "In featureless conditions the eyes focus only a few feet ahead. Focus on a distant object periodically.",
    "AIM 8-1-6");
  Q("o116", "UA.V.E.K2", "How quickly does the body remove alcohol?",
    ["At a fixed rate that coffee, cold showers or water can't speed up", "Faster after drinking coffee, which speeds up metabolism", "Faster after sleeping for 2 hours, which resets the body"],
    "Alcohol is metabolized at a fixed rate. Only time removes it.",
    "PHAK ch. 17");

  /* ---------- UA.V.F Maintenance and Inspection ---------- */
  Q("o120", "UA.V.F.K1", "When should the operator of a small UA set up a scheduled maintenance protocol?",
    ["When the manufacturer does not provide a maintenance schedule", "Never; small UA do not need maintenance schedules", "Only when the FAA requires it after an accident"],
    "Follow the manufacturer's schedule. If there is none, establish one based on use and experience.",
    "Remote Pilot Study Guide ch. 12", { src: "faa" });
  Q("o121", "UA.V.F.K2", "Who is responsible for inspecting the small UAS to make sure it is in a condition for safe operation?",
    ["The remote pilot in command", "The visual observer", "The owner of the small UAS"],
    "The remote PIC must check that the small UAS is in a condition for safe operation before each flight.",
    "14 CFR 107.15, 107.49", { src: "faa" });
  Q("o122", "UA.V.F.K3", "Which practice helps prevent battery failure in flight?",
    ["Inspect batteries for damage, track their charge cycles, and land with a reserve", "Always fly batteries until empty to keep them conditioned", "Store batteries fully charged for months so they are ready"],
    "Battery health, cycle tracking and landing reserves reduce the chance of in-flight power loss.",
    "Remote Pilot Study Guide ch. 12");
  Q("o123", "UA.V.F.K4", "Why should a remote pilot keep maintenance records?",
    ["They help track trends, recurring problems and part replacements, and the FAA may ask for them", "They must be mailed to the FAA every year to keep the registration current", "They replace the preflight inspection when the aircraft was serviced recently"],
    "Records of maintenance, repairs and component replacement help identify problems and support safe operation.",
    "Remote Pilot Study Guide ch. 12");
  Q("o124", "UA.V.F.K5", "Who may perform maintenance on a small UAS operated under part 107 (other than Category 4)?",
    ["The remote pilot or another person, following the manufacturer's instructions", "Only an FAA-certificated mechanic with a powerplant rating", "Only the manufacturer or its authorized service center"],
    "Part 107 does not require a certificated mechanic. Follow the manufacturer's guidance. Category 4 aircraft have specific maintenance rules.",
    "Remote Pilot Study Guide ch. 12; 14 CFR 107.140");
  Q("o125", "UA.V.F.K6", "A preflight inspection before a night flight should include",
    ["checking that the anti-collision lights work and are visible", "removing the anti-collision lights to save weight and extend battery life", "only checking the battery, since lights are optional when flying alone"],
    "Before a night flight, verify the anti-collision lighting functions and meets the 3-SM visibility requirement.",
    "14 CFR 107.29; AC 107-2A");
  Q("o126", "UA.V.F.K7", "Before a Category 2 operation, the remote PIC should check the manufacturer's",
    ["Declaration of Compliance acceptance, label and operating instructions", "advertising materials, which list the categories the aircraft can fly", "warranty, which voids if the aircraft flies over people"],
    "The aircraft must be listed on an FAA-accepted DoC, labeled for the category, and operated per the remote pilot operating instructions.",
    "14 CFR 107.115, 107.120");
  Q("o127", "UA.V.F.K2", "A preflight inspection should be",
    ["systematic, following a checklist, covering airframe, propellers, motors, batteries, link and payload", "done once a week if the aircraft has been stored indoors between flights", "skipped for short flights under 5 minutes, since there is little risk"],
    "Use a checklist every time so items aren't missed.",
    "Remote Pilot Study Guide ch. 12; 14 CFR 107.49");
})();
