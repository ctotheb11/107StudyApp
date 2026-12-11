/* Airspace Classification and Operating Requirements (UA.II) — 20% of the test.
   Chart questions use figures from FAA-CT-8080-2H. Answers were read from the figures. Not yet proofread by a person. */
"use strict";
(function () {
  const Q = window.QB.add;

  /* ---------- Task A. Airspace Classification ---------- */
  Q("a001", "UA.II.A.K1a", "On a sectional chart, Class B airspace is shown by",
    ["solid blue lines", "solid magenta lines", "dashed blue lines"],
    "Class B: solid blue. Class C: solid magenta. Class D: dashed blue. Class E surface area: dashed magenta.",
    "Sectional Chart Legend; Remote Pilot Study Guide ch. 2");
  Q("a002", "UA.II.A.K1b", "On a sectional chart, Class C airspace is shown by",
    ["solid magenta lines", "solid blue lines", "dashed magenta lines"],
    "Class C airspace is outlined with solid magenta lines, with ceilings and floors in hundreds of feet MSL.",
    "Sectional Chart Legend");
  Q("a003", "UA.II.A.K1c", "On a sectional chart, Class D airspace is shown by",
    ["dashed blue lines", "dashed magenta lines", "solid blue lines"],
    "Class D airspace is outlined by a dashed blue line. The ceiling is shown in a dashed blue box in hundreds of feet MSL.",
    "Sectional Chart Legend");
  Q("a004", "UA.II.A.K1d", "A dashed magenta line around an airport shows",
    ["Class E airspace that begins at the surface", "Class D airspace around a part-time tower", "a Military Operations Area that is active today"],
    "A dashed magenta line marks a Class E surface area, which requires ATC authorization for part 107 operations.",
    "Sectional Chart Legend; 14 CFR 107.41");
  Q("a005", "UA.II.A.K1d", "A faded magenta (vignette) band on a sectional chart shows where",
    ["Class E airspace begins at 700 feet AGL", "Class E airspace begins at 1,200 feet AGL", "Class G airspace ends at 14,500 feet MSL"],
    "The magenta vignette marks where Class E starts at 700 feet AGL. A blue vignette marks where Class E starts at 1,200 feet AGL. Below those floors is Class G.",
    "Sectional Chart Legend");
  Q("a006", "UA.II.A.K1e", "Inside a magenta-shaded area away from any airport surface area, the airspace from the surface to 700 feet AGL is",
    ["Class G, and no ATC authorization is needed", "Class E, and ATC authorization is needed to fly there", "Class D, because it surrounds a nearby towered airport"],
    "Inside the magenta vignette, Class E starts at 700 feet AGL. Below 700 feet it is Class G, so part 107 flights under 400 feet need no authorization.",
    "Sectional Chart Legend; 14 CFR 107.41");
  Q("a007", "UA.II.A.K1b", "Class C airspace around an airport usually consists of",
    ["a 5 NM surface area and a 10 NM shelf from about 1,200 feet AGL, both to about 4,000 feet AGL", "a single 10 NM ring from the surface to 10,000 feet MSL, with no shelf", "a 3 NM ring from the surface to 2,500 feet AGL, with a 10 NM shelf above it"],
    "Class C typically has a 5 NM core from the surface to 4,000 feet above the airport and a 10 NM shelf from 1,200 feet AGL up. Altitudes are charted in MSL.",
    "AIM 3-2-4; Remote Pilot Study Guide ch. 2");
  Q("a008", "UA.II.A.K1c", "Class D airspace typically extends from the surface to about",
    ["2,500 feet above the airport elevation", "4,000 feet above the airport elevation", "1,200 feet AGL"],
    "Class D generally extends from the surface to 2,500 feet above the airport, charted in MSL in a dashed blue box.",
    "AIM 3-2-5");
  Q("a009", "UA.II.A.K1c", "A dashed blue box on a sectional chart with the number [-30] inside Class D airspace means the ceiling is",
    ["up to but not including 3,000 feet MSL", "3,000 feet AGL", "at and including 3,000 feet MSL"],
    "A minus sign before the number means 'up to but not including' that altitude, in hundreds of feet MSL.",
    "Sectional Chart Legend");
  Q("a010", "UA.II.A.K1d", "Unless designated otherwise, Class E airspace extends up to but not including",
    ["18,000 feet MSL", "14,500 feet MSL", "10,000 feet MSL"],
    "Class E is controlled airspace that is not Class A, B, C or D. It extends up to but not including 18,000 feet MSL, where Class A begins.",
    "AIM 3-2-6");
  Q("a011", "UA.II.A.K1", "Class A airspace begins at",
    ["18,000 feet MSL", "14,500 feet MSL", "10,000 feet MSL"],
    "Class A extends from 18,000 feet MSL up to and including FL 600. It is not charted on sectionals and is far above part 107 limits.",
    "AIM 3-2-2");
  Q("a012", "UA.II.A.K1a", "Class B airspace surrounds",
    ["the nation's busiest airports", "airports with an operating control tower and radar approach control", "airports with a part-time control tower"],
    "Class B surrounds the busiest airports, usually from the surface to 10,000 feet MSL, shaped like an upside-down wedding cake.",
    "AIM 3-2-3");
  Q("a013", "UA.II.A.K1d", "The floor of Class E airspace inside a blue-shaded (vignette) area is",
    ["1,200 feet AGL", "700 feet AGL, as with the magenta shading", "the surface, like the dashed magenta line"],
    "A blue vignette marks Class E that starts at 1,200 feet AGL. Below that is Class G.",
    "Sectional Chart Legend");
  Q("a014", "UA.II.A.K2", "A Military Operations Area (MOA) is airspace where",
    ["military training happens; flight is not prohibited, but check if it is active and stay alert", "all non-military flight is prohibited whenever the area is shown on the chart", "flight requires ATC authorization at all times, like Class B airspace"],
    "MOAs separate military training from IFR traffic. VFR and drone flights are not prohibited, but pilots should check whether the MOA is active and use extreme caution.",
    "AIM 3-4-5");
  Q("a015", "UA.II.A.K2", "Flight in a prohibited area such as P-56 over Washington, D.C. is",
    ["not allowed for any aircraft without permission", "allowed below 400 feet AGL if you stay away from buildings", "allowed with an ATC authorization through LAANC"],
    "Prohibited areas ban flight for security or national welfare reasons. Small UA may not operate there without permission.",
    "AIM 3-4-2; 14 CFR 107.45");
  Q("a016", "UA.II.A.K2", "A restricted area contains",
    ["unusual, often invisible hazards to aircraft, such as artillery firing or guided missiles", "wildlife refuges and national parks where low flight disturbs animals", "a high volume of pilot training or an unusual type of aerial activity"],
    "Restricted areas contain hazards like artillery, aerial gunnery or missiles. Flight requires permission from the using or controlling agency when active.",
    "AIM 3-4-3; 14 CFR 107.45");
  Q("a017", "UA.II.A.K2", "A warning area is airspace",
    ["extending from 3 NM outward from the U.S. coast, containing activity that may be hazardous", "over national parks and wilderness areas, where low flight is discouraged", "where military pilots train at low level, shown by gray lines on the chart"],
    "Warning areas are like restricted areas but are over international waters beyond 3 NM, so the U.S. cannot prohibit flight there. They contain hazardous activity.",
    "AIM 3-4-4");
  Q("a018", "UA.II.A.K2", "An alert area is shown on a chart to inform pilots of",
    ["a high volume of pilot training or an unusual type of aerial activity", "a missile or artillery range where flight is prohibited without permission", "a TFR around the President or Vice President"],
    "Alert areas contain a high volume of pilot training or unusual aerial activity. All operations there are allowed, but pilots must be especially alert.",
    "AIM 3-4-6");
  Q("a019", "UA.II.A.K2", "Controlled firing areas are",
    ["not charted, because the activity stops when an aircraft approaches", "charted with magenta hatching and active only on weekdays", "the same as restricted areas, and require permission to enter"],
    "Controlled firing area activity is suspended immediately when spotter aircraft, radar or ground lookouts see an aircraft approaching, so they are not charted.",
    "AIM 3-4-8");
  Q("a020", "UA.II.A.K3", "A Military Training Route labeled 'VR1667' (four digits) is flown",
    ["at or below 1,500 feet AGL", "above 1,500 feet AGL on every segment of the route", "only at night, when civil traffic is light"],
    "MTRs with four-digit numbers have no segment above 1,500 feet AGL. Three-digit routes have one or more segments above 1,500 feet AGL. VR = visual rules, IR = instrument rules.",
    "AIM 3-5-2");
  Q("a021", "UA.II.A.K3", "Why should a remote pilot be cautious near a Military Training Route?",
    ["Military aircraft may fly at very low altitudes and speeds over 250 knots", "MTRs are restricted areas that are closed to all civil aircraft", "MTRs require ATC authorization for any flight below 1,500 feet"],
    "Military aircraft on MTRs can fly low and fast, often over 250 knots, which leaves little time to see and avoid.",
    "AIM 3-5-2");
  Q("a022", "UA.II.A.K3", "A TFR for a major sporting event in a stadium usually restricts airspace",
    ["within 3 NM of the stadium up to 3,000 feet AGL, from 1 hour before to 1 hour after the event", "within 1 NM up to 1,000 feet AGL, but only while the event is underway", "within 10 NM up to 18,000 feet MSL for the whole day of the event"],
    "Stadium TFRs apply within 3 NM and below 3,000 feet AGL from 1 hour before the scheduled start to 1 hour after the event ends, for qualifying events.",
    "14 CFR 99.7; FAA sporting event TFR NOTAM");
  Q("a023", "UA.II.A.K3", "Where can you find out whether a TFR is in effect before flying?",
    ["By checking NOTAMs, such as through a Flight Service briefing or an FAA-approved app", "On the current sectional chart, which shows all TFRs in blue dashed lines", "In the Chart Supplement, which lists TFRs for each airport"],
    "TFRs are issued as NOTAMs. Check them through Flight Service (1800wxbrief.com), FAA NOTAM sources, or FAA-approved apps such as B4UFLY providers.",
    "14 CFR 107.47; AIM 5-1-3");
  Q("a024", "UA.II.A.K3", "Airport Advisory Areas are",
    ["areas within 10 SM of airports with a Flight Service Station but no operating control tower", "Class D surface areas around airports with an operating control tower", "areas around military bases where drones need permission to fly"],
    "An airport advisory area extends 10 SM from an airport where an FSS is located but no tower is operating. The FSS provides advisories.",
    "AIM 3-5-1");
  Q("a025", "UA.II.A.K3", "Parachute jumping areas are listed in",
    ["the Chart Supplement, and frequently used sites are marked on sectional charts", "the Aeronautical Information Manual, in a table by state", "NOTAMs only, because jump sites change too often to chart"],
    "Parachute jump areas appear in the Chart Supplement, and those in use frequently are shown on sectional charts with a parachute symbol.",
    "AIM 3-5-4");
  Q("a026", "UA.II.A.K4", "Which airspace is uncontrolled?",
    ["Class G", "Class E", "Class D"],
    "Class G is uncontrolled. ATC has no authority over flights there, and part 107 operations need no ATC authorization.",
    "AIM 3-3-1");
  Q("a027", "UA.II.A.K3", "National Security UAS Flight Restrictions are established under",
    ["14 CFR 99.7, special security instructions, and apply over certain sensitive sites", "14 CFR 91.137, temporary flight restrictions in the vicinity of disaster areas", "local ordinances, which cities and counties publish for parks and public buildings"],
    "Under 99.7 the FAA restricts drone flights over certain critical facilities. Violators may face enforcement or interception.",
    "14 CFR 99.7");
  Q("a028", "UA.II.A.K3", "A TFR is issued over a disaster site under 14 CFR 91.137. Your company wants aerial footage for a news story. You",
    ["must not fly in the TFR unless you meet its conditions or the official in charge authorizes it", "may fly, because news coverage of disasters is exempt from 91.137 TFRs", "may fly below 400 feet AGL without permission, since TFRs protect manned aircraft"],
    "Disaster TFRs restrict all aircraft except those allowed by the NOTAM, such as relief aircraft. Drone pilots must comply and obtain any authorization the NOTAM requires.",
    "14 CFR 91.137, 107.47");

  /* ---------- Task B. Operational Requirements ---------- */
  Q("a040", "UA.II.B.K2", "ATC authorization to fly in Class D airspace allows you to",
    ["fly only under the terms of the authorization, such as a maximum altitude and area", "fly anywhere in the Class D up to 400 feet AGL for the rest of the day", "fly in the Class D without following the other part 107 operating rules"],
    "An airspace authorization has its own limits (altitude, area, time). All other part 107 rules still apply.",
    "14 CFR 107.41; FAA DroneZone");
  Q("a041", "UA.II.B.K2", "UAS Facility Maps show",
    ["the maximum altitudes near airports where the FAA may authorize part 107 flights without more analysis", "the locations of all registered drone pilots near airports, updated every 56 days", "airport traffic patterns and runway headings, to help drone pilots avoid manned traffic"],
    "UAS Facility Maps show grid altitudes for authorizations in controlled airspace. LAANC approvals are limited to those altitudes.",
    "FAA UAS Facility Maps");
  Q("a042", "UA.II.B.K3", "You plan to fly 2 miles from a non-towered airport in Class G airspace. You should",
    ["avoid the traffic pattern and monitor the CTAF for manned aircraft", "call the airport manager for authorization", "get LAANC authorization"],
    "No ATC authorization is needed in Class G, but you must not interfere with airport traffic. Monitoring the CTAF helps you know where manned aircraft are.",
    "14 CFR 107.43; Remote Pilot Study Guide ch. 7");
  Q("a043", "UA.II.B.K5", "A remote pilot can get NOTAMs through",
    ["a Flight Service briefing such as 1800wxbrief.com", "the sectional chart legend and its special use airspace table", "the local airport's website, which lists all active NOTAMs"],
    "NOTAMs are available from Flight Service (1800wxbrief.com or 1-800-WX-BRIEF) and the FAA NOTAM system.",
    "AIM 5-1-3");
  Q("a044", "UA.II.B.K5", "Temporary Flight Restrictions are announced through",
    ["NOTAMs", "the Chart Supplement", "advisory circulars"],
    "TFRs are issued as Flight Data Center (FDC) NOTAMs.",
    "AIM 3-5-3");
  Q("a045", "UA.II.B.K4b", "Why should a remote pilot avoid flying beneath unmanned balloons?",
    ["The balloon's suspension cable or payload could be hit or may fall", "Balloons create strong downdrafts", "Balloons always fly in restricted areas"],
    "Unmanned free balloons and tethered balloons have cables and payloads that are hard to see. Avoid flying beneath them.",
    "AIM ch. 7");
  Q("a046", "UA.II.B.K4f", "Why should you avoid flying near smokestacks and cooling towers?",
    ["Thermal plumes can cause turbulence and loss of control", "They are restricted areas shown on sectional charts", "They block GPS signals and cause a loss of position"],
    "Thermal plumes from stacks and cooling towers can cause sudden turbulence, reduced visibility and icing.",
    "AIM ch. 7");
  Q("a047", "UA.II.B.K4g", "A major hazard when flying near power lines is",
    ["wires are hard to see and may not be marked, especially against a busy background", "power lines attract lightning, even in clear weather", "power lines are always inside restricted airspace"],
    "Wires and guy wires are very hard to see. Plan around them and keep a safe distance.",
    "AIM ch. 7");
  Q("a048", "UA.II.B.K4e", "If a laser illuminates you or your aircraft during flight, you should",
    ["report it to the FAA or law enforcement as soon as possible", "continue the flight and ignore it, since lasers can't harm a small UA", "report it only if the drone is damaged or the camera sensor is burned"],
    "Laser illumination should be reported to ATC or the FAA. Lasers can cause temporary blindness and distraction.",
    "AIM ch. 7");
  Q("a049", "UA.II.B.K4d", "Precipitation static (P-static) can",
    ["cause interference with radio communication and navigation signals", "make the aircraft heavier by collecting a charge on its surface", "cause ice to form on the propellers in dry air"],
    "P-static is a static discharge from aircraft surfaces in precipitation or dust. It can disrupt radio and control links.",
    "AIM ch. 7");
  Q("a050", "UA.II.B.K6", "What equipment should a remote pilot have when operating at night?",
    ["Anti-collision lights on the aircraft and a way to see the controls without ruining night vision", "A transponder, so that air traffic control can see the aircraft on radar at night", "A two-way radio tuned to the nearest tower, because all night flights need contact with ATC"],
    "Night operations require anti-collision lights visible 3 SM. Dim red or low-level lighting helps keep night vision.",
    "14 CFR 107.29; AC 107-2A");
  Q("a051", "UA.II.B.K7", "Towers more than 200 feet AGL are generally",
    ["lighted or marked, but guy wires may extend far from the tower and are hard to see", "unlit to save power, since manned aircraft at night must avoid them by charts alone", "all reported by NOTAM, since they are too new to appear on sectional charts"],
    "Obstructions above 200 feet AGL are usually lit or marked. Guy wires are a hazard, extending well beyond the tower.",
    "AIM ch. 7; AC 70/7460-1");
  Q("a052", "UA.II.B.K8", "Which ground hazard is often not lighted at night?",
    ["Unmarked wires and short towers under 200 feet", "Tall television towers more than 1,000 feet AGL", "Runway edges at airports with an operating control tower"],
    "Short structures and wires often have no lights, so scout the area in daylight before a night flight.",
    "AC 107-2A");
  Q("a053", "UA.II.B.K9", "At night you see a manned aircraft's steady red and green position lights side by side, with the green light on your left and the red light on your right. The aircraft is",
    ["flying toward you", "flying away from you", "crossing from left to right"],
    "Red is on the aircraft's left wingtip and green on its right. When an aircraft faces you, its left side is on your right, so red on your right and green on your left means it is heading toward you.",
    "PHAK ch. 17; AIM 4-3-23");
  Q("a054", "UA.II.B.K9", "At night you see only a steady white light on a manned aircraft. The aircraft is most likely",
    ["moving away from you", "headed directly toward you at low altitude", "on the ground with its engine running"],
    "The white position light is on the tail. Seeing only the white light means the aircraft is heading away from you.",
    "PHAK ch. 17");
  Q("a055", "UA.II.B.K10", "Anti-collision lights on a small UA flying at night must be visible for at least",
    ["3 statute miles", "1 statute mile", "2 statute miles"],
    "Night and civil-twilight operations require anti-collision lights visible for at least 3 statute miles with a flash rate sufficient to avoid a collision.",
    "14 CFR 107.29");
  Q("a056", "UA.II.B.K1", "Which is a part 107 weather minimum?",
    ["3 statute miles visibility from the control station", "1,000-foot ceiling", "5 miles visibility in Class G airspace"],
    "Part 107 requires 3 SM visibility from the control station, 500 feet below and 2,000 feet horizontally from clouds.",
    "14 CFR 107.51");
  Q("a057", "UA.II.B.K4a", "Which is a common causal factor in aircraft accidents?",
    ["Failure to see and avoid other aircraft and obstacles", "Too much preflight planning, which leads to rushed flights", "Flying in calm winds, which makes pilots less alert"],
    "Many accidents involve failure to see and avoid, poor preflight planning, and pressure to complete the flight.",
    "AIM ch. 7; Remote Pilot Study Guide ch. 10");
  Q("a058", "UA.II.B.K4c", "A manned pilot asks another aircraft to do an emergency airborne inspection of their landing gear. As a remote pilot you should",
    ["not attempt it; keep clear of manned aircraft", "fly close to the aircraft to help inspect the landing gear", "climb above 400 feet AGL to get a better view and assist"],
    "Small UA must yield to all aircraft and must not create a collision hazard. Emergency airborne inspections are for manned aircraft coordinated with ATC.",
    "14 CFR 107.37; AIM ch. 7");

  /* ---------- Chart questions (FAA-CT-8080-2H figures) ---------- */
  Q("c001", "UA.II.A.K1b", "(Refer to Figure 23, area 3.) What is the floor of the Savannah Class C airspace at the shelf area (outer circle)?",
    ["1,300 feet MSL", "1,300 feet AGL", "1,700 feet MSL"],
    "The outer circle is labeled 41 over 13: ceiling 4,100 feet MSL, floor 1,300 feet MSL. Charted Class C altitudes are MSL.",
    "FAA-CT-8080-2H Figure 23", { fig: "fig23", src: "faa" });
  Q("c002", "UA.II.A.K1b", "(Refer to Figure 23.) What is the ceiling of the Savannah Class C airspace?",
    ["4,100 feet MSL", "4,100 feet AGL", "1,300 feet MSL"],
    "Both rings are labeled with 41 on top, meaning the ceiling is 4,100 feet MSL. The inner ring goes down to the surface (SFC).",
    "FAA-CT-8080-2H Figure 23", { fig: "fig23" });
  Q("c003", "UA.II.A.K1b", "(Refer to Figure 20, area 1.) Norfolk International Airport is in which class of airspace?",
    ["Class C", "Class B", "Class D"],
    "The solid magenta rings labeled 'NORFOLK CLASS C' with 40 over SFC and 40 over 12 show Class C airspace.",
    "FAA-CT-8080-2H Figure 20", { fig: "fig20" });
  Q("c004", "UA.II.A.K1b", "(Refer to Figure 20, area 1.) What are the floor and ceiling of the inner (surface) area of the Norfolk Class C airspace?",
    ["Surface to 4,000 feet MSL", "1,200 feet MSL to 4,000 feet MSL", "Surface to 4,000 feet AGL"],
    "The inner ring is labeled 40 over SFC: from the surface up to 4,000 feet MSL.",
    "FAA-CT-8080-2H Figure 20", { fig: "fig20" });
  Q("c005", "UA.II.B.K4b", "(Refer to Figure 20, area 3.) With ATC authorization, you are flying about 4 SM southeast of Elizabeth City Regional Airport (ECG). What hazard is indicated in that area?",
    ["An unmarked balloon on a cable up to 3,008 feet MSL", "An unmarked balloon on a cable up to 3,008 feet AGL", "High-density military operations"],
    "The caution box reads 'UNMARKED BALLOON ON CABLE TO 3008' MSL. CHECK NOTAMS.'",
    "FAA-CT-8080-2H Figure 20", { fig: "fig20", src: "faa" });
  Q("c006", "UA.II.A.K1c", "(Refer to Figure 20, area 3.) The dashed blue line around Elizabeth City Regional (ECG) shows",
    ["Class D airspace", "Class E airspace from 700 feet AGL", "a restricted area"],
    "A dashed blue line is Class D. The airport data shows 'CT – 120.5' with a star, a part-time tower; see NOTAMs/Directory for Class D effective hours.",
    "FAA-CT-8080-2H Figure 20; Chart Legend", { fig: "fig20" });
  Q("c007", "UA.II.A.K2", "(Refer to Figure 21.) You are hired to inspect crops in the Devils Lake West MOA, east of area 2. How would you find out if the MOA is active?",
    ["Refer to the chart legend (the special use airspace tabulation on the chart)", "Look it up in the small UAS database", "Refer to the Military Operations Directory"],
    "Times of use for MOAs are listed in the special use airspace table printed on the sectional chart, and you can also contact Flight Service.",
    "FAA-CT-8080-2H Figure 21", { fig: "fig21", src: "faa" });
  Q("c008", "UA.II.A.K1d", "(Refer to Figure 26, area 4.) You are hired to inspect a tower under construction near Jamestown Regional (JMS), at about 46.9N and 98.6W. What must you get before flying there?",
    ["Authorization from ATC", "Authorization from the military", "Authorization from the National Park Service"],
    "Area 4 is inside the dashed magenta line around JMS, a Class E surface area. Part 107 requires ATC authorization there.",
    "FAA-CT-8080-2H Figure 26; 14 CFR 107.41", { fig: "fig26", src: "faa" });
  Q("c009", "UA.II.A.K3", "(Refer to Figure 59, area 2.) The chart shows a gray line labeled 'VR1667, VR1617, VR1638, and VR1668.' Could this present a hazard to small UA operations?",
    ["Yes, these are Military Training Routes flown at or below 1,500 feet AGL", "No, all military operations will be above 400 feet", "Yes, the route provides traffic separation for manned aircraft"],
    "VR routes with four digits are Military Training Routes with no segment above 1,500 feet AGL, so fast military jets may be at low altitude.",
    "FAA-CT-8080-2H Figure 59; AIM 3-5-2", { fig: "fig59", src: "faa" });
  Q("c010", "UA.II.A.K1b", "(Refer to Figure 59.) What is the floor of the Toledo Class C airspace outer shelf south of Toledo Express?",
    ["2,000 feet MSL", "2,000 feet AGL", "4,700 feet MSL"],
    "The shelf is labeled 47 over 20: ceiling 4,700 feet MSL, floor 2,000 feet MSL.",
    "FAA-CT-8080-2H Figure 59", { fig: "fig59" });
  Q("c011", "UA.II.A.K1d", "(Refer to Figure 26, area 2.) The airspace at the surface over Cooperstown Airport (S32) is",
    ["Class G; Class E begins at 700 feet AGL inside the magenta shading", "Class D, because the airport has a control tower and a ring around it", "Class E from the surface, shown by the dashed magenta line around it"],
    "Cooperstown has a magenta vignette but no dashed magenta surface area, so Class E begins at 700 feet AGL and the airspace below is Class G.",
    "FAA-CT-8080-2H Figure 26; Chart Legend", { fig: "fig26" });
  Q("c012", "UA.II.A.K2", "(Refer to Figure 26.) What kind of airspace is R-5401, near the top of the figure?",
    ["A restricted area; you need permission from the using or controlling agency to enter", "A Military Operations Area; you may enter, but should be alert for military aircraft", "A warning area; it lies over international waters, so U.S. rules don't apply"],
    "'R-' identifies restricted areas. The chart notes 'For information on R-5402 and R-5403 call 1-800-972-8824.' Small UA need permission to enter.",
    "FAA-CT-8080-2H Figure 26; 14 CFR 107.45", { fig: "fig26" });
  Q("c013", "UA.II.A.K2", "(Refer to Figure 20.) The airspace labeled W-50A, W-50B and W-50C off the Virginia coast is",
    ["warning areas", "restricted areas", "Military Operations Areas"],
    "'W-' identifies warning areas: airspace beyond 3 NM from the coast with activity that may be hazardous to aircraft.",
    "FAA-CT-8080-2H Figure 20; AIM 3-4-4", { fig: "fig20" });
  Q("c014", "UA.II.B.K5", "(Refer to Figure 20, area 5.) How would a remote PIC 'CHECK NOTAMS' as noted in the CAUTION box about the unmarked balloon?",
    ["Get a briefing from an online source such as 1800wxbrief.com", "Use the B4UFLY app", "Call the FAA district office"],
    "NOTAMs are available through a Flight Service briefing, online at 1800wxbrief.com or by phone at 1-800-WX-BRIEF.",
    "FAA-CT-8080-2H Figure 20; AIM 5-1-3", { fig: "fig20", src: "faa" });
  Q("c015", "UA.II.A.K1b", "(Refer to Figure 23.) The text 'CTC SAVANNAH APP WITHIN 20 NM ON 118.4 354.0' tells manned pilots",
    ["to contact Savannah Approach within 20 NM, which covers the Class C outer area", "that the Class C airspace itself extends 20 NM from the airport", "that drones must stay at least 20 NM away from Savannah airport"],
    "Class C outer areas (about 20 NM) are where pilots are expected to contact approach control. The Class C airspace itself is the 5 and 10 NM rings.",
    "FAA-CT-8080-2H Figure 23; AIM 3-2-4", { fig: "fig23" });
  Q("c016", "UA.II.A.K2", "(Refer to Figure 23.) Area 4 is near which special use airspace to the west?",
    ["The Bulldog B MOA", "Restricted area R-3005", "Warning area W-50"],
    "The Bulldog B and C MOAs lie just west of area 4. Check whether the MOA is active before flying nearby.",
    "FAA-CT-8080-2H Figure 23", { fig: "fig23" });
})();
