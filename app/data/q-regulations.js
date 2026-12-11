/* Regulations (UA.I) — 48% of the test.
   Format: Q(id, acsCode, question, [correct, wrong, wrong], explanation, reference, extra)
   The correct answer is always written first; the app shuffles the choices.
   Written from the current text of 14 CFR parts 107, 89 and 48 (eCFR, 9 Dec 2026). Not yet proofread by a person. */
"use strict";
(function () {
  const Q = window.QB.add;

  /* ---------- Task A. General ---------- */
  Q("r001", "UA.I.A.K1", "Which operation is covered by 14 CFR part 107?",
    ["A 20-pound quadcopter used to photograph a house for a real estate listing", "A 60-pound agricultural sprayer drone used to treat crops for hire", "A moored balloon used for advertising above a car dealership"],
    "Part 107 covers civil small unmanned aircraft under 55 pounds. Aircraft of 55 pounds or more need other approval, and moored balloons, kites and rockets fall under part 101.",
    "14 CFR 107.1, 107.3");
  Q("r002", "UA.I.A.K2", "Under part 107, a small unmanned aircraft is one that weighs",
    ["less than 55 pounds on takeoff, including everything on board or attached", "55 pounds or less, not counting the payload", "less than 55 pounds empty, without batteries"],
    "The weight limit is less than 55 pounds at takeoff, and it includes everything on board or otherwise attached: batteries, cameras and payload.",
    "14 CFR 107.3");
  Q("r003", "UA.I.A.K2", "Who is the remote pilot in command?",
    ["The person directly responsible for and the final authority on the operation", "Whoever is holding the controller at the moment", "The owner of the small unmanned aircraft"],
    "The remote PIC holds a remote pilot certificate and has final authority and responsibility for the operation, even when someone else is manipulating the controls.",
    "14 CFR 107.3, 107.19");
  Q("r004", "UA.I.A.K2", "What is a visual observer (VO)?",
    ["A person who assists the remote PIC and the person manipulating the controls in seeing and avoiding other air traffic and hazards", "A certificated remote pilot who takes over if the PIC loses sight of the aircraft", "An FAA inspector who watches commercial drone operations"],
    "A visual observer is designated by the remote PIC to help see and avoid other aircraft and objects. A VO does not need a remote pilot certificate.",
    "14 CFR 107.3, 107.33");
  Q("r005", "UA.I.A.K2", "Which best describes the control station of a small UAS?",
    ["The interface the remote pilot uses to control the flight path of the small UA", "The location where the aircraft is stored, charged and inspected between flights", "The ATC facility that issued the airspace authorization for the flight"],
    "A control station is the interface (for example a handheld controller or tablet) the remote pilot uses to control the flight path.",
    "14 CFR 107.3");
  Q("r006", "UA.I.A.K3", "What can happen if a person makes a fraudulent or intentionally false entry on an application for a remote pilot certificate?",
    ["The FAA can deny the application or suspend or revoke any certificate or waiver held", "Nothing, as long as the person later passes the knowledge test", "The person must retake the knowledge test after 14 days"],
    "Falsification, reproduction or alteration of an application, certificate or record is grounds to deny an application or to suspend or revoke a certificate or waiver.",
    "14 CFR 107.5");
  Q("r007", "UA.I.A.K4", "Within how many days must a remote PIC report a qualifying small UAS accident to the FAA?",
    ["10 calendar days", "30 calendar days", "10 business days"],
    "An accident involving serious injury, loss of consciousness, or qualifying property damage must be reported to the FAA within 10 calendar days of the operation.",
    "14 CFR 107.9");
  Q("r008", "UA.I.A.K4", "Which event must be reported to the FAA within 10 days?",
    ["A person on the ground loses consciousness after being struck by the drone", "The drone is destroyed in a crash on an empty field", "The drone damages a fence and the repair costs $300"],
    "Report serious injury or any loss of consciousness, or damage to property other than the drone itself unless the repair (or fair market value if a total loss) is $500 or less. Damage to the drone alone is not reportable.",
    "14 CFR 107.9");
  Q("r009", "UA.I.A.K4", "Your drone hits a parked car, and the repair estimate is $650. Is an FAA report required?",
    ["Yes, within 10 calendar days, because damage to property other than the drone is over $500", "No, because no one was injured and a parked car is not an aircraft", "Only if the car's owner files a police report within 10 days of the accident"],
    "Damage to property other than the small UA must be reported unless the cost of repair (or fair market value if a total loss) is $500 or less.",
    "14 CFR 107.9(b)");
  Q("r010", "UA.I.A.K4", "Damage to the small unmanned aircraft itself must be reported to the FAA when",
    ["never by itself; only injuries and damage to other property must be reported", "the repair or replacement cost of the aircraft itself is more than $500", "the aircraft is damaged beyond repair, regardless of any other damage"],
    "Part 107 accident reporting counts damage to property other than the small unmanned aircraft. Destroying your own drone is not by itself reportable.",
    "14 CFR 107.9");
  Q("r011", "UA.I.A.K5", "Who may ask a remote pilot to present their remote pilot certificate and identification?",
    ["The FAA, NTSB, TSA, or any Federal, State, or local law enforcement officer", "Only an FAA inspector who presents official FAA identification", "Any person on the ground who is near the operation and concerned about it"],
    "A remote PIC must have the certificate in their physical possession (or readily accessible) and present it on request of the FAA, NTSB, TSA, or any Federal, State or local law enforcement officer.",
    "14 CFR 107.7(a)");
  Q("r012", "UA.I.A.K5", "When the FAA asks to inspect or test a small UAS used in part 107 operations, the remote PIC, owner or operator must",
    ["make the small UAS available for inspection or testing", "only provide records; the aircraft does not have to be shown", "comply only if the FAA has a warrant"],
    "On request, the remote PIC, owner or operator must allow the FAA to test or inspect the small UAS, the remote PIC, the person manipulating the controls, the VO, and any required records.",
    "14 CFR 107.7(b)");
  Q("r013", "UA.I.A.K7", "A remote pilot must keep documents required by part 107 so that they can",
    ["be presented to the FAA on request", "be mailed to the FAA every 24 months", "be posted at the operating site"],
    "Documents such as the remote pilot certificate and any waiver used in the operation must be available to present to the FAA on request.",
    "14 CFR 107.7");

  /* ---------- Task B. Operating Rules ---------- */
  Q("r020", "UA.I.B.K1", "A small unmanned aircraft flown under part 107 that weighs 0.4 pounds",
    ["must be registered, because aircraft flown under part 107 must be registered regardless of weight", "does not need to be registered because it is under 0.55 pounds", "needs registration only when flown over people"],
    "The 0.55-pound exception applies only to aircraft flown exclusively for recreation under 49 U.S.C. 44809. Any small UA operated under part 107 must be registered.",
    "14 CFR 107.13, 48.15");
  Q("r021", "UA.I.B.K1", "How long is a Certificate of Aircraft Registration for a small UA valid?",
    ["3 years", "1 year", "2 years"],
    "A small UA registration expires 3 years after the date of issue unless renewed. The fee is $5 per aircraft for part 107 aircraft.",
    "14 CFR 48.100(c)");
  Q("r022", "UA.I.B.K1", "Where must the registration number be displayed on a small unmanned aircraft?",
    ["Legibly on an external surface of the aircraft", "Inside the battery compartment, where it is protected", "On the controller only, next to the pilot's certificate"],
    "The unique identifier must be legible, securely affixed, and displayed on an external surface of the small unmanned aircraft.",
    "14 CFR 48.205");
  Q("r023", "UA.I.B.K1", "After changing your mailing address, how soon must you update your small UA registration?",
    ["Within 14 calendar days", "Within 30 days of the change", "Before the aircraft's next flight under part 107"],
    "The holder of a Certificate of Aircraft Registration must update changed information within 14 calendar days using the online registration system.",
    "14 CFR 48.115");
  Q("r024", "UA.I.B.K2", "Before each flight, who must check that the small UAS is in a condition for safe operation?",
    ["The remote pilot in command", "The aircraft owner or the operator's maintenance staff", "The manufacturer, through a firmware self-check"],
    "No person may operate a civil small UAS unless it is in a condition for safe operation. The remote PIC must check this before each flight.",
    "14 CFR 107.15, 107.49");
  Q("r025", "UA.I.B.K2", "During preflight you find a cracked propeller. What should you do?",
    ["Replace it before flight; the aircraft is not in a condition for safe operation", "Fly carefully and replace it afterward, as long as the crack is small", "Fly below 100 feet AGL until a replacement propeller arrives"],
    "A small UAS must be in a condition for safe operation before flight. A damaged propeller makes the aircraft unsafe.",
    "14 CFR 107.15");
  Q("r026", "UA.I.B.K3", "You know you have a medical condition that would interfere with safe operation of a small UAS. You may",
    ["not act as remote PIC, visual observer, or person manipulating the controls", "act as visual observer only", "fly only if another certificated pilot is present"],
    "No person may act as remote PIC, VO, or person manipulating the controls if they know or have reason to know of a physical or mental condition that would interfere with safe operation.",
    "14 CFR 107.17");
  Q("r027", "UA.I.B.K4", "When must the remote pilot in command be designated?",
    ["Before or during the flight", "When the waiver is issued", "Only before the first flight of the day"],
    "A remote PIC must be designated before or during the flight of the small unmanned aircraft.",
    "14 CFR 107.19(a)");
  Q("r028", "UA.I.B.K4a", "A person without a remote pilot certificate may manipulate the flight controls of a small UAS under part 107 if",
    ["they are directly supervised by a remote PIC who can immediately take direct control", "they have passed TRUST, the recreational drone safety test, within the last 2 years", "the aircraft weighs less than 0.55 pounds and stays below 200 feet AGL"],
    "A non-certificated person may manipulate the controls only under the direct supervision of a remote PIC who has the ability to immediately take direct control of the aircraft.",
    "14 CFR 107.12(a)(2), 107.19");
  Q("r029", "UA.I.B.K4", "Who is responsible for making sure that a small UAS operation does not pose an undue hazard to people, aircraft or property?",
    ["The remote pilot in command", "The visual observer", "The person who hired the remote pilot"],
    "The remote PIC must ensure the operation will not pose an undue hazard to other people, aircraft or property in the event of a loss of control.",
    "14 CFR 107.19(c)");
  Q("r030", "UA.I.B.K5", "During an in-flight emergency the remote PIC may",
    ["deviate from any part 107 rule to the extent necessary to meet that emergency", "deviate only from altitude limits", "not deviate from any rule without ATC approval"],
    "In an in-flight emergency requiring immediate action, the remote PIC may deviate from any rule of part 107 to the extent necessary to meet that emergency.",
    "14 CFR 107.21(a)");
  Q("r031", "UA.I.B.K5", "After deviating from a part 107 rule during an in-flight emergency, the remote PIC must",
    ["send a written report to the FAA if the FAA asks for one", "file a report with the NTSB within 10 days of the deviation, in every case", "notify ATC within 24 hours, even if the flight was in Class G airspace"],
    "A remote PIC who deviates from a rule during an emergency must, upon request of the FAA, send a written report of that deviation.",
    "14 CFR 107.21(b)");
  Q("r032", "UA.I.B.K6a", "Operating a small UAS in a careless or reckless manner so as to endanger life or property is",
    ["prohibited by part 107", "allowed with a waiver", "allowed in Class G airspace only"],
    "No person may operate a small UAS in a careless or reckless manner so as to endanger the life or property of another. This rule cannot be waived.",
    "14 CFR 107.23(a)");
  Q("r033", "UA.I.B.K6b", "May a remote pilot drop an object from a small unmanned aircraft?",
    ["Yes, if it does not create an undue hazard to persons or property", "No, dropping any object is prohibited under part 107", "Only with an FAA waiver for the dropping of objects"],
    "Part 107 prohibits allowing an object to be dropped in a manner that creates an undue hazard to persons or property. A safe drop is permitted.",
    "14 CFR 107.23(b)");
  Q("r034", "UA.I.B.K7", "Under what condition may you operate a small UAS from a moving car?",
    ["Only over a sparsely populated area", "Only if the car is moving under 15 mph", "Never without a waiver"],
    "Operation from a moving land or water vehicle is allowed only over a sparsely populated area, and not to carry another's property for compensation. Operation from a moving aircraft is prohibited.",
    "14 CFR 107.25");
  Q("r035", "UA.I.B.K7", "Operating a small UAS from a moving aircraft is",
    ["prohibited unless waived", "allowed over sparsely populated areas", "allowed if a visual observer is on board"],
    "No person may operate a small UAS from a moving aircraft. Operation from a moving land or water vehicle is allowed only over a sparsely populated area.",
    "14 CFR 107.25");
  Q("r036", "UA.I.B.K8", "How long after drinking alcohol must a person wait before acting as a crewmember of a small UAS?",
    ["8 hours", "12 hours", "24 hours"],
    "Part 107 applies 14 CFR 91.17: no acting as a crewmember within 8 hours after consuming alcohol, while under the influence, or with a blood alcohol concentration of 0.04 or more.",
    "14 CFR 107.27, 91.17");
  Q("r037", "UA.I.B.K8", "A person may not act as a crewmember of a small UAS with a blood or breath alcohol concentration of",
    ["0.04 or greater", "0.08 or greater", "0.02 or greater"],
    "Under 14 CFR 91.17, the limit for crewmembers is an alcohol concentration of 0.04 or greater.",
    "14 CFR 107.27, 91.17");
  Q("r038", "UA.I.B.K8", "Which statement is correct about alcohol and part 107 operations?",
    ["Even after 8 hours, you may not fly if you are still under the influence", "After 8 hours you may fly regardless of how you feel", "The alcohol rules apply only to the remote PIC, not the visual observer"],
    "All three conditions apply: 8 hours since drinking, not under the influence, and below 0.04. They apply to every crewmember, including the VO.",
    "14 CFR 107.27, 91.17");
  Q("r039", "UA.I.B.K9", "Under part 107, what is required to fly at night?",
    ["Anti-collision lights visible for 3 statute miles, and a remote PIC who passed the current test or training", "A night waiver from the FAA, plus anti-collision lights visible for at least 3 statute miles", "Navigation lights visible for 1 statute mile and a visual observer for the whole flight"],
    "Night operations are allowed without a waiver if the aircraft has anti-collision lights visible for at least 3 SM with a sufficient flash rate, and the remote PIC completed the updated test or training after April 6, 2021.",
    "14 CFR 107.29(a)");
  Q("r040", "UA.I.B.K24", "In the contiguous United States, civil twilight in the evening is the period",
    ["from official sunset until 30 minutes after official sunset", "from 30 minutes before sunset until sunset", "from official sunset until 1 hour after"],
    "Except in Alaska, civil twilight is the 30 minutes before official sunrise and the 30 minutes after official sunset.",
    "14 CFR 107.29(c)");
  Q("r041", "UA.I.B.K24", "What is required to fly during civil twilight?",
    ["Anti-collision lighting visible for at least 3 statute miles", "A waiver for civil twilight operations", "Nothing; civil twilight counts as daylight"],
    "Operations during civil twilight require lighted anti-collision lights visible for at least 3 SM with a flash rate sufficient to avoid a collision.",
    "14 CFR 107.29(b)");
  Q("r042", "UA.I.B.K25", "May the remote PIC turn off the anti-collision lights during a night flight?",
    ["No; the intensity may be reduced if that is safer, but the lights may not be turned off", "Yes, if no manned aircraft are close enough to see the lights", "Yes, when operating below 200 feet AGL in Class G airspace"],
    "The remote PIC may reduce the intensity of the anti-collision lighting in the interest of safety, but may not extinguish it.",
    "14 CFR 107.29(a)(2)");
  Q("r043", "UA.I.B.K10", "Visual line of sight under part 107 means the aircraft must be seen",
    ["with vision unaided by any device other than corrective lenses", "with binoculars if needed", "through the first-person-view camera feed"],
    "The remote PIC and person manipulating the controls (or a visual observer) must be able to see the aircraft with vision unaided by any device other than corrective lenses.",
    "14 CFR 107.31");
  Q("r044", "UA.I.B.K10", "Who must be able to see the unmanned aircraft throughout the flight?",
    ["The remote PIC and the person manipulating the controls, or a visual observer", "Only the person manipulating the controls, at all times during the flight", "Only a visual observer, who then reports the aircraft's position by radio"],
    "Either the remote PIC and person manipulating the controls, or a VO, must maintain visual line of sight. Even with a VO, the PIC and manipulator must be able to see the aircraft when needed.",
    "14 CFR 107.31");
  Q("r045", "UA.I.B.K10", "Flying with first-person-view (FPV) goggles is allowed under part 107 when",
    ["a visual observer keeps the aircraft in visual line of sight", "the video link has less than one second of delay and the pilot is certificated", "the aircraft weighs under 0.55 pounds and stays below 200 feet AGL"],
    "FPV does not satisfy the visual-line-of-sight rule. A visual observer must keep the aircraft in sight with unaided vision.",
    "14 CFR 107.31, 107.33");
  Q("r046", "UA.I.B.K11", "If a visual observer is used, the remote PIC must ensure that",
    ["the PIC, the person manipulating the controls and the VO keep effective communication", "the VO holds a remote pilot certificate and has passed the knowledge test", "the VO stays within 100 feet of the PIC so they can talk without radios"],
    "When a VO is used, the remote PIC, the person manipulating the controls and the VO must maintain effective communication with each other at all times.",
    "14 CFR 107.33");
  Q("r047", "UA.I.B.K11", "Is a visual observer required for part 107 operations?",
    ["No, a VO is optional", "Yes, for all commercial operations", "Yes, when flying above 200 feet AGL"],
    "A visual observer is optional. If one is used, the requirements of 107.33 apply.",
    "14 CFR 107.33");
  Q("r048", "UA.I.B.K12", "How many small unmanned aircraft may one person operate at the same time under part 107 without a waiver?",
    ["One", "Two, if a visual observer is used", "Any number in Class G airspace"],
    "A person may not act as remote PIC or manipulate the controls of more than one small UAS at the same time. This rule can be waived.",
    "14 CFR 107.35");
  Q("r049", "UA.I.B.K13", "Carrying hazardous material on a small unmanned aircraft is",
    ["prohibited, and the rule is not on the list of waivable regulations", "allowed with a waiver", "allowed if the material weighs less than 1 pound"],
    "A small UA may not carry hazardous material as defined in 49 CFR 171.8. Section 107.36 is not on the list of rules that can be waived.",
    "14 CFR 107.36, 107.205");
  Q("r050", "UA.I.B.K14", "A small unmanned aircraft must yield the right of way to",
    ["all other aircraft, airborne vehicles and launch and reentry vehicles", "only manned aircraft that are in distress", "other drones only when they are below it"],
    "Each small UA must yield the right of way to all aircraft, airborne vehicles, and launch and reentry vehicles.",
    "14 CFR 107.37(a)");
  Q("r051", "UA.I.B.K14", "Yielding the right of way means the small unmanned aircraft must",
    ["give way, and not pass over, under or ahead of the other aircraft unless well clear", "climb above the other aircraft so the manned pilot can pass safely below", "hold its position in a hover until the other aircraft lands or leaves"],
    "Yielding means giving way to the other aircraft or vehicle and not passing over, under or ahead of it unless well clear.",
    "14 CFR 107.37(a)");
  Q("r052", "UA.I.B.K15", "Without meeting the requirements of a category in subpart D, a small UA may fly over a person only if that person is",
    ["directly participating in the operation, or under a covered structure or in a stationary vehicle that offers reasonable protection", "standing at least 50 feet from the flight path and aware that the drone is operating nearby", "a spectator who has been told about the flight and has agreed to the drone flying over them"],
    "Operations over human beings must follow subpart D unless the person is directly participating, or is under a covered structure or inside a stationary vehicle that can provide reasonable protection from a falling drone.",
    "14 CFR 107.39");
  Q("r053", "UA.I.B.K16", "To fly in Class B, C or D airspace, or in Class E airspace designated for an airport, a remote pilot must have",
    ["prior authorization from Air Traffic Control", "a waiver from the FAA", "two-way radio contact with the control tower"],
    "No one may operate a small UA in Class B, C, or D airspace or within the lateral boundaries of the surface area of Class E airspace designated for an airport without prior ATC authorization.",
    "14 CFR 107.41");
  Q("r054", "UA.I.B.K16", "How can a remote pilot get near real-time ATC authorization to fly in controlled airspace near many airports?",
    ["Through LAANC (Low Altitude Authorization and Notification Capability)", "By calling the control tower 10 minutes before takeoff", "By filing a flight plan with Flight Service"],
    "LAANC gives near real-time authorization at or below the altitudes shown on UAS Facility Maps. Other requests go through FAA DroneZone.",
    "14 CFR 107.41; FAA LAANC");
  Q("r055", "UA.I.B.K16", "Which airspace requires no ATC authorization for part 107 operations?",
    ["Class G", "Class E surface area for an airport", "Class D"],
    "Class G airspace is uncontrolled, and part 107 operations there need no ATC authorization. Class E starting at 700 or 1,200 feet AGL also needs none, but the Class E surface area for an airport does.",
    "14 CFR 107.41");
  Q("r056", "UA.I.B.K17", "When flying near an airport, a remote pilot must",
    ["not interfere with operations and traffic patterns at that airport", "stay at least 5 miles from the airport", "contact the airport manager before every flight"],
    "No person may operate a small UA in a manner that interferes with operations and traffic patterns at any airport, heliport or seaplane base.",
    "14 CFR 107.43");
  Q("r057", "UA.I.B.K18", "May a small UA fly in a restricted area?",
    ["Only with permission from the using or controlling agency", "Yes, as long as it stays below 400 feet AGL and away from the restricted area's center", "Never, even with permission from the military"],
    "No person may operate a small UA in prohibited or restricted areas unless that person has permission from the using or controlling agency.",
    "14 CFR 107.45");
  Q("r058", "UA.I.B.K19", "A Temporary Flight Restriction (TFR) is in effect over a wildfire. A remote pilot",
    ["must comply with the TFR and may not fly in the area unless authorized", "may fly below 400 feet AGL, since TFRs only apply to manned aircraft", "may fly if the footage helps news coverage of the fire"],
    "Remote pilots must comply with flight restrictions in NOTAMs, including disaster-area TFRs under 14 CFR 91.137. Flying near wildfires can ground firefighting aircraft.",
    "14 CFR 107.47, 91.137");
  Q("r059", "UA.I.B.K20", "Before flight, the remote PIC must assess the operating environment, including",
    ["local weather, airspace and flight restrictions, people and property on the surface, and other ground hazards", "local weather and the location of the nearest airport only, since other hazards are assessed in flight", "airspace restrictions only; weather and ground hazards are the visual observer's responsibility"],
    "The preflight assessment must consider local weather, local airspace and flight restrictions, the location of persons and property on the surface, and other ground hazards.",
    "14 CFR 107.49(a)");
  Q("r060", "UA.I.B.K20", "Before flight, the remote PIC must make sure that all persons directly participating in the operation are informed about",
    ["operating conditions, emergency and contingency procedures, roles and responsibilities, and potential hazards", "the aircraft's serial number, registration number and the date of its last maintenance", "the remote PIC's certificate number, and the expiration date of the PIC's recurrent training"],
    "107.49 requires the remote PIC to brief all direct participants on operating conditions, emergency procedures, contingency procedures, roles and responsibilities, and potential hazards.",
    "14 CFR 107.49(b)");
  Q("r061", "UA.I.B.K20", "Which preflight action is required by part 107?",
    ["Making sure there is enough power for the small UAS to operate for the intended time", "Filing a flight plan with Flight Service for any flight longer than 30 minutes", "Calling Flight Service for a standard briefing within 2 hours of the flight"],
    "Before flight the remote PIC must ensure control links work, there is enough power for the intended operation, and any object attached or carried is secure and does not affect flight characteristics.",
    "14 CFR 107.49(c)-(e)");
  Q("r062", "UA.I.B.K21a", "What is the maximum groundspeed allowed for a small unmanned aircraft?",
    ["87 knots (100 mph)", "100 knots (115 mph)", "60 knots (69 mph)"],
    "The groundspeed may not exceed 87 knots (100 miles per hour).",
    "14 CFR 107.51(a)");
  Q("r063", "UA.I.B.K21b", "What is the maximum altitude for a small UA, unless it is near a structure?",
    ["400 feet above ground level", "400 feet above mean sea level", "500 feet above ground level"],
    "A small UA may not fly higher than 400 feet AGL unless it is within a 400-foot radius of a structure and no higher than 400 feet above the structure's top.",
    "14 CFR 107.51(b)");
  Q("r064", "UA.I.B.K21b", "You are inspecting a 650-foot AGL cell tower. What is the highest you may fly?",
    ["1,050 feet AGL, while within a 400-foot radius of the tower", "400 feet AGL, since no part 107 flight may go higher without a waiver", "650 feet AGL, the height of the tower, while within 400 feet of it"],
    "Within a 400-foot radius of a structure, you may fly up to 400 feet above the structure's immediate uppermost limit: 650 + 400 = 1,050 feet AGL.",
    "14 CFR 107.51(b)");
  Q("r065", "UA.I.B.K21b", "While inspecting a 300-foot tower, you must stay",
    ["within 400 feet horizontally of the tower to fly above 400 feet AGL", "within 200 feet of the tower at all times", "below the top of the tower"],
    "The structure allowance only applies while the aircraft is within a 400-foot radius of the structure. Farther away, 400 feet AGL is the limit.",
    "14 CFR 107.51(b)");
  Q("r066", "UA.I.B.K21c", "What is the minimum flight visibility for part 107 operations?",
    ["3 statute miles, as observed from the control station", "3 nautical miles, as measured from the aircraft's position", "1 statute mile in Class G airspace, and 3 statute miles elsewhere"],
    "Minimum flight visibility is 3 statute miles as observed from the location of the control station.",
    "14 CFR 107.51(c)");
  Q("r067", "UA.I.B.K21d", "What is the minimum distance a small UA must stay below clouds?",
    ["500 feet", "1,000 feet", "2,000 feet"],
    "The small UA must remain at least 500 feet below the cloud and at least 2,000 feet horizontally from the cloud.",
    "14 CFR 107.51(d)");
  Q("r068", "UA.I.B.K21d", "What horizontal distance from clouds must a small UA maintain?",
    ["2,000 feet", "1,000 feet", "1 statute mile"],
    "Part 107 cloud clearance: 500 feet below and 2,000 feet horizontally.",
    "14 CFR 107.51(d)");
  Q("r069", "UA.I.B.K21d", "The ceiling is overcast at 700 feet AGL. What is the highest you may fly?",
    ["200 feet AGL", "400 feet AGL", "500 feet AGL"],
    "You must stay 500 feet below the clouds: 700 − 500 = 200 feet AGL.",
    "14 CFR 107.51(d)");
  Q("r070", "UA.I.B.K22", "To act as remote PIC of a small UAS under part 107, a person must",
    ["hold a remote pilot certificate with a small UAS rating", "hold a private pilot certificate or a higher grade of pilot certificate", "have a current FAA medical certificate of at least third class"],
    "A person must hold a remote pilot certificate with a small UAS rating (or be directly supervised by someone who does) to manipulate the controls. No medical certificate is required.",
    "14 CFR 107.12");
  Q("r071", "UA.I.B.K23", "Can an autonomous (pre-programmed) flight be conducted under part 107?",
    ["Yes, if the remote PIC can intervene and all part 107 rules, including VLOS, are met", "No, a human must manually fly the aircraft at all times under part 107", "Only with a waiver, since automated flight counts as beyond line of sight"],
    "Automated operations are allowed, but the remote PIC must be able to change the flight path or take control, and every part 107 rule still applies.",
    "Remote Pilot Study Guide; 14 CFR 107.19");
  Q("r072", "UA.I.B.K26", "Under part 107, carrying another person's property for compensation with a small UA is allowed if",
    ["the total weight including the property is under 55 pounds and all other part 107 rules are met", "the drone has an FAA cargo waiver and the property is carried outside the aircraft", "the property weighs less than 5 pounds and the pilot holds a commercial pilot certificate"],
    "Part 107 allows carrying property for compensation when the aircraft plus property weighs under 55 pounds and the flight meets the other rules. No waiver of 107.25 or 107.31 is issued for carrying another's property for hire.",
    "14 CFR 107.3, 107.25, 107.31, 107.205");
  Q("r073", "UA.I.B.K27", "May a small UA operated under part 107 be equipped with an ATC transponder?",
    ["No, unless otherwise authorized by the Administrator", "Yes, because it improves safety for manned aircraft near airports", "Yes, but only when the aircraft is flown above 400 feet AGL"],
    "Part 107 prohibits operating a small UA with a transponder on unless otherwise authorized by the Administrator.",
    "14 CFR 107.52");
  Q("r074", "UA.I.B.K28", "May ADS-B Out be used on a small UA operated under part 107?",
    ["No, unless otherwise authorized by the Administrator", "Yes, because ADS-B Out meets the Remote ID requirements", "Yes, when operating with an authorization in Class B airspace"],
    "ADS-B Out may not be operated on a small UA under part 107 unless otherwise authorized, and it cannot be used to meet Remote ID.",
    "14 CFR 107.53, 89.125");

  /* ---------- Task C. Remote Pilot Certificate ---------- */
  Q("r080", "UA.I.C.K3", "What is the minimum age to get a remote pilot certificate with a small UAS rating?",
    ["16 years", "14 years", "18 years"],
    "An applicant must be at least 16 years old, able to read, speak, write and understand English, not know of a disqualifying medical condition, and demonstrate aeronautical knowledge.",
    "14 CFR 107.61");
  Q("r081", "UA.I.C.K3", "Which is an eligibility requirement for a remote pilot certificate?",
    ["Being able to read, speak, write and understand English", "Holding at least a third-class medical certificate from an FAA examiner", "Being a United States citizen or a lawful permanent resident"],
    "107.61 requires English proficiency (with medical-condition exceptions), age 16, no known disqualifying condition, and the aeronautical knowledge test or training. Citizenship is not required.",
    "14 CFR 107.61");
  Q("r082", "UA.I.C.K3", "After passing the knowledge test and applying, the temporary remote pilot certificate is valid for",
    ["120 calendar days", "60 calendar days", "1 year"],
    "A temporary remote pilot certificate is issued for up to 120 calendar days while the permanent certificate is processed (after TSA security vetting).",
    "14 CFR 107.64");
  Q("r083", "UA.I.C.K4", "To keep exercising remote pilot privileges, a remote pilot must complete recurrent training or pass a knowledge test within the previous",
    ["24 calendar months", "12 calendar months", "36 calendar months"],
    "Aeronautical knowledge recency: within the previous 24 calendar months, pass the initial test or complete the FAA's free online recurrent training.",
    "14 CFR 107.65");
  Q("r084", "UA.I.C.K4", "How does a remote pilot meet the recurrent knowledge requirement today?",
    ["Complete the FAA's free online recurrent training (ALC-677) on FAASafety.gov", "Retake the knowledge test at a testing center", "Fly 3 supervised flights every 90 days"],
    "Since 2021, remote pilots stay current by completing free online recurrent training every 24 calendar months.",
    "14 CFR 107.65; FAASafety.gov ALC-677");
  Q("r085", "UA.I.C.K1", "A remote pilot is convicted of a federal or state drug offense. The FAA may",
    ["deny an application for up to 1 year after the conviction, or suspend or revoke the certificate", "do nothing, because drug convictions affect only manned pilots' certificates", "require the remote pilot to retake the knowledge test within 60 days"],
    "A drug conviction is grounds to deny an application for up to 1 year after the final conviction, or to suspend or revoke a remote pilot certificate.",
    "14 CFR 107.57");
  Q("r086", "UA.I.C.K2", "Refusing a law enforcement officer's request to take an alcohol test while acting as a crewmember is grounds for",
    ["denial of an application for up to 1 year, or suspension or revocation of the remote pilot certificate", "a warning letter for a first refusal; certificate action applies only to a second refusal", "a 30-day suspension of the remote pilot certificate, with no effect on any pending application"],
    "Refusing to submit to an alcohol test or to furnish results is grounds for denying an application for up to 1 year after the refusal, or suspending or revoking the certificate.",
    "14 CFR 107.59");
  Q("r087", "UA.I.C.K3", "How long after moving must a remote pilot notify the FAA of a new permanent mailing address to keep using their certificate?",
    ["30 days", "14 days", "60 days"],
    "A remote pilot who changes their permanent mailing address may not exercise the privileges of the certificate after 30 days from the move unless they have notified the FAA.",
    "14 CFR 107.77(b)");
  Q("r088", "UA.I.C.K3", "A person who fails the remote pilot knowledge test may retest after",
    ["14 days", "30 days", "7 days"],
    "An applicant who fails the initial knowledge test must wait 14 calendar days before retesting.",
    "14 CFR 107.71");

  /* ---------- Task D. Waivers ---------- */
  Q("r090", "UA.I.D.K1", "Which part 107 rule can be waived?",
    ["107.31, visual line of sight", "107.36, carriage of hazardous material", "107.27, alcohol or drugs"],
    "Waivable rules include 107.25, 107.29 lighting, 107.31, 107.33, 107.35, 107.37(a), 107.39, 107.41, 107.51 and 107.145. Hazardous material and alcohol rules are not on the list.",
    "14 CFR 107.205");
  Q("r091", "UA.I.D.K1", "Which regulation is NOT on the list of rules that may be waived?",
    ["107.23, hazardous operation (careless or reckless)", "107.35, operating multiple small UAS at the same time", "107.51, operating limitations for small unmanned aircraft, such as altitude and speed"],
    "107.23 (careless or reckless operation, dropping objects) is not waivable. 107.35 and 107.51 are.",
    "14 CFR 107.205");
  Q("r092", "UA.I.D.K1", "How should a remote pilot request a part 107 waiver?",
    ["Submit a request through FAA DroneZone explaining how the operation can be conducted safely", "Call the nearest Flight Standards District Office and request it by phone", "Ask the local control tower, which approves waivers for its airspace"],
    "Waiver requests are submitted online (FAA DroneZone) with a complete description of the operation and why it can be done safely. The FAA recommends applying at least 90 days ahead.",
    "14 CFR 107.200; FAA DroneZone");
  Q("r093", "UA.I.D.K1", "A certificate of waiver is issued when the FAA finds that the proposed operation",
    ["can be safely conducted under the terms of the waiver", "is for a government agency such as police or fire services", "has paid the waiver fee and the pilot has 2 years' experience"],
    "The FAA issues a certificate of waiver if it finds the proposed operation can be safely conducted under the terms of that waiver.",
    "14 CFR 107.200");
  Q("r094", "UA.I.D.K1", "A waiver of the visual-line-of-sight rule will never be issued to allow",
    ["the carriage of property of another for compensation or hire", "inspection of power lines in remote areas", "search and rescue operations"],
    "107.205 says no waiver of 107.25 or 107.31 will be issued to allow carriage of property of another by aircraft for compensation or hire.",
    "14 CFR 107.205");

  /* ---------- Task E. Operations Over People ---------- */
  Q("r100", "UA.I.E.K3a", "Which small UA qualifies for Category 1 operations over people?",
    ["One weighing 0.55 pounds or less with everything on board, with no exposed parts that would lacerate skin", "Any aircraft under 2 pounds, as long as it has propeller guards installed", "One listed by its manufacturer on a Declaration of Compliance for Category 1"],
    "Category 1: 0.55 pounds or less on takeoff and throughout the flight, including everything attached, with no exposed rotating parts that would lacerate human skin. No Declaration of Compliance is needed.",
    "14 CFR 107.110");
  Q("r101", "UA.I.E.K3b", "A Category 2 small UA must not cause an injury equal to or greater than that caused by a transfer of",
    ["11 foot-pounds of kinetic energy from a rigid object", "25 foot-pounds of kinetic energy from a rigid object", "55 foot-pounds of kinetic energy from a rigid object"],
    "Category 2 limit: 11 foot-pounds. Category 3 limit: 25 foot-pounds.",
    "14 CFR 107.120(a)");
  Q("r102", "UA.I.E.K3c", "A Category 3 small UA must not cause an injury equal to or greater than that caused by a transfer of",
    ["25 foot-pounds of kinetic energy from a rigid object", "11 foot-pounds of kinetic energy from a rigid object", "50 foot-pounds of kinetic energy from a rigid object"],
    "Category 3 limit: 25 foot-pounds. Category 2 limit: 11 foot-pounds.",
    "14 CFR 107.130(a)");
  Q("r103", "UA.I.E.K3c", "Which restriction applies to Category 3 operations but not Category 2?",
    ["No operations over open-air assemblies, and flight over people only at a closed site or without sustained flight over them", "The aircraft must have an airworthiness certificate and be flown by a pilot with a waiver", "A visual observer is required, and the aircraft must stay at least 50 feet above people"],
    "Category 3 may never fly over open-air assemblies, and may fly over people only within a closed or restricted-access site with everyone on notice, or without sustained flight over people (unless they are participating or protected).",
    "14 CFR 107.125");
  Q("r104", "UA.I.E.K3d", "What does a small UA need to conduct Category 4 operations over people?",
    ["An airworthiness certificate under part 21, operated within its operating limitations", "A Declaration of Compliance accepted by the FAA and a Category 4 label", "A weight of 0.55 pounds or less and a parachute recovery system"],
    "Category 4 requires an airworthiness certificate under part 21 and operation in accordance with the approved operating limitations, which must not prohibit flight over people.",
    "14 CFR 107.140");
  Q("r105", "UA.I.E.K13", "Before conducting a Category 2 operation, the remote PIC must make sure the small UA is",
    ["listed on an FAA-accepted Declaration of Compliance and labeled as eligible for Category 2", "registered in the Category 2 database by the remote PIC", "inspected by an FAA inspector"],
    "Category 2 (and 3) aircraft must be eligible, listed on an FAA-accepted Declaration of Compliance for that category, and labeled with that category.",
    "14 CFR 107.115(a)");
  Q("r106", "UA.I.E.K13", "Who submits a Declaration of Compliance (DoC) for a Category 2 or 3 small UA?",
    ["The applicant who produced, designed or modified the aircraft, usually the manufacturer", "The remote pilot, before each operation over people, through FAA DroneZone", "The FAA, after it tests the aircraft at an approved test site"],
    "The applicant (manufacturer, or whoever designed or modified the aircraft) submits the DoC to the FAA for acceptance. The remote PIC checks that the aircraft is listed on an accepted DoC.",
    "14 CFR 107.160");
  Q("r107", "UA.I.E.K13", "The FAA has rescinded the Declaration of Compliance for your drone model. You",
    ["may not use that aircraft for Category 2 or 3 operations over people while the declaration is rescinded", "may keep flying over people until the manufacturer issues a fix", "may fly it over people only at night"],
    "No person may operate a small UA identified on a rescinded DoC (for operations over people) while it is rescinded.",
    "14 CFR 107.160(d)(1)");
  Q("r108", "UA.I.E.K13", "A Declaration of Compliance shows that a small UA meets the requirements for",
    ["Category 2 or Category 3 operations over people", "Category 1 operations over people", "Category 4 operations over people"],
    "DoCs are used for Category 2 and 3. Category 1 needs no DoC (weight and no exposed parts), and Category 4 needs an airworthiness certificate.",
    "14 CFR 107.160");
  Q("r109", "UA.I.E.K13", "Which information is included in a Declaration of Compliance?",
    ["The make, model and serial number or range of serial numbers, and the means of compliance used", "The remote pilot's certificate number and the date of the pilot's last recurrent training", "The locations where the aircraft will be flown over people and the dates of each flight"],
    "A DoC includes the applicant's name and contact information, the aircraft make, model and serial numbers, whether it is initial or amended, and the accepted means of compliance used.",
    "14 CFR 107.160(a)");
  Q("r110", "UA.I.E.K15", "A means of compliance used to show that a small UA meets the Category 2 or 3 injury limits must consist of",
    ["test, analysis, or inspection", "a flight demonstration for an FAA inspector", "the manufacturer's written statement only"],
    "To meet 107.120(a) or 107.130(a), a means of compliance must consist of test, analysis, or inspection, and must be accepted by the FAA.",
    "14 CFR 107.155");
  Q("r111", "UA.I.E.K10", "The Category 2 or 3 label on your drone is missing. Before flying over people you must",
    ["label it in English so the label is legible, prominent and stays on for the flight, showing the right category", "contact the manufacturer for a replacement aircraft, because a label can't be added after sale", "file a new Declaration of Compliance for the aircraft, since the old one is no longer valid"],
    "If a Category 2 or 3 label is damaged, destroyed or missing, the remote PIC must label the aircraft in English with the correct category before operating over people.",
    "14 CFR 107.135");
  Q("r112", "UA.I.E.K6", "Under Category 1, 2 or 3, a small UA may fly over people inside moving vehicles if",
    ["it stays within a closed or restricted-access site with everyone on notice, or does not sustain flight over the vehicles", "the vehicles are moving at less than 25 miles per hour and the drone stays behind them", "the drone stays at least 50 feet above the vehicles and does not pass over the drivers"],
    "Over moving vehicles: remain within or over a closed or restricted-access site where everyone in the vehicles is on notice, or do not maintain sustained flight over moving vehicles.",
    "14 CFR 107.145");
  Q("r113", "UA.I.E.K1", "Sustained flight over an open-air assembly of people under Category 1, 2 or 4 is allowed only if the aircraft",
    ["meets the Remote ID requirements of part 89 (standard Remote ID or a broadcast module)", "is flown below 50 feet AGL with a visual observer watching the crowd at all times", "carries a parachute recovery system accepted by the FAA for flight over people"],
    "Categories 1, 2 and 4 may conduct sustained flight over open-air assemblies only if the operation meets part 89 Remote ID requirements (89.110 or 89.115(a)). Category 3 may not fly over open-air assemblies at all.",
    "14 CFR 107.110(b), 107.115(b), 107.140(a)(2)");
  Q("r114", "UA.I.E.K2", "To fly over people at night, the remote PIC must",
    ["meet the night rules, including anti-collision lights, in addition to the category rules", "get a waiver for night operations over people from FAA DroneZone", "use a Category 4 aircraft, since Categories 1 to 3 are daytime only"],
    "Operations over people at night are permitted when both the category requirements and the night rules of 107.29 (training and 3-SM anti-collision lighting) are met.",
    "14 CFR 107.29, Subpart D");
  Q("r115", "UA.I.E.K7", "If you modify a Category 2 drone in a way the remote pilot operating instructions do not allow, the aircraft",
    ["may no longer be eligible for Category 2 operations", "becomes a Category 3 aircraft, which has fewer restrictions", "only needs a new label showing the change made"],
    "Operating instructions list modifications that keep eligibility. Other modifications can make the aircraft no longer meet the category, unless someone submits a new DoC.",
    "14 CFR 107.120(b)(2)");
  Q("r116", "UA.I.E.K9", "Who must make the remote pilot operating instructions for a Category 2 drone available when it is sold?",
    ["The applicant who submitted the Declaration of Compliance", "The remote pilot who first buys and registers the aircraft", "The FAA, which posts them on its DroneZone website"],
    "The DoC applicant must make operating instructions available upon sale or transfer of the aircraft, or use by someone else.",
    "14 CFR 107.120(b)(2)");
  Q("r117", "UA.I.E.K8", "What is a closed- or restricted-access site?",
    ["A site where access is controlled so only people told a drone may fly over them are present", "Any area posted with 'no trespassing' signs or fenced on at least three sides", "A site covered by a TFR, so that manned aircraft are kept out during the flight"],
    "Category 3 and moving-vehicle operations allow flights over people within a closed or restricted-access site where everyone inside is on notice that a small UA may fly over them.",
    "14 CFR 107.125(c), 107.145(b)");
  Q("r118", "UA.I.E.K14", "Records of maintenance for a Category 4 small UA must be kept for",
    ["1 year from when the work is completed, or until the work is repeated or superseded", "2 years from when the work is completed, or until the aircraft is sold", "the life of the aircraft, and they must transfer to any new owner"],
    "Maintenance records for a Category 4 aircraft must be kept 1 year or until the work is repeated or superseded. Life-limited parts, inspection status and AD records transfer with the aircraft.",
    "14 CFR 107.140(c)");
  Q("r119", "UA.I.E.K4", "When selecting an operational area for flight over people, the remote PIC should",
    ["choose an area and flight path that minimize risk to people, considering the category's limits", "fly directly over the crowd, because a straight path reduces the time spent over people", "pick an area only after takeoff, when you can see where people are gathered"],
    "The remote PIC must select an operating area and plan the flight so the operation complies with the category's limits (no sustained flight over people, closed sites, open-air assemblies).",
    "14 CFR Subpart D; AC 107-2A");
  Q("r120", "UA.I.E.K16", "Kinetic energy limits for Categories 2 and 3 measure",
    ["the severity of injury compared with impact from a rigid object", "the battery's stored energy if it catches fire", "the aircraft's top speed in level flight"],
    "The category limits compare the injury the aircraft could cause with that caused by a transfer of 11 or 25 foot-pounds of kinetic energy from a rigid object.",
    "14 CFR 107.120, 107.130");
  Q("r121", "UA.I.E.K17", "Which requirement applies to Category 1, 2 and 3 aircraft?",
    ["No exposed rotating parts that would lacerate human skin on impact", "A parachute recovery system that deploys if control is lost", "A weight of 0.55 pounds or less, including any payload"],
    "All three categories prohibit exposed rotating parts that would lacerate human skin. Only Category 1 has the 0.55-pound limit.",
    "14 CFR 107.110, 107.120, 107.130");
  Q("r122", "UA.I.E.K12", "If you build or modify your own small UA to fly Category 2 operations, you must",
    ["submit your own Declaration of Compliance to the FAA using an accepted means of compliance", "have it inspected by an FAA-certificated mechanic before each operation over people", "fly it only under Category 1 rules, because home-built aircraft can't use Category 2"],
    "Anyone who produces, designs or modifies an aircraft for Category 2 or 3 may submit a DoC, using an FAA-accepted means of compliance, and must meet labeling and support requirements.",
    "14 CFR 107.120(b), 107.160");
  Q("r123", "UA.I.E.K11", "A drone's Category 2 eligibility depends on an optional propeller guard. When flying Category 2, the remote PIC must",
    ["install the components and configuration the operating instructions require for that category", "remove all optional parts so the aircraft matches the weight in its Declaration of Compliance", "decide whether to use the guard, since optional parts don't affect the aircraft's category"],
    "Operating instructions describe required components and configurations for each declared category. The aircraft must be flown in the configuration that meets the category.",
    "14 CFR 107.120(b)(2), 107.150");
  Q("r124", "UA.I.E.K3", "A small UA with variable modes may be eligible for more than one category of operations over people only if",
    ["the remote PIC cannot inadvertently switch between modes or configurations", "it carries a separate label for each category it may fly", "it weighs less than 0.55 pounds in its heaviest configuration"],
    "Variable mode or configuration aircraft may be eligible for more than one category as long as the remote PIC cannot switch modes by accident.",
    "14 CFR 107.150");

  /* ---------- Task F. Remote ID ---------- */
  Q("r130", "UA.I.F.K1", "From when to when must a standard Remote ID unmanned aircraft broadcast its message elements?",
    ["From takeoff to shutdown", "Only while above 200 feet AGL", "Only in controlled airspace"],
    "Standard Remote ID aircraft must broadcast the required message elements from takeoff to shutdown.",
    "14 CFR 89.110(a)(1)");
  Q("r131", "UA.I.F.K1", "Your standard Remote ID drone stops broadcasting during a flight. You must",
    ["land as soon as practicable", "return to the takeoff point at the end of the planned flight", "climb to regain the signal"],
    "The person manipulating the controls must land as soon as practicable if the aircraft is no longer broadcasting.",
    "14 CFR 89.110(a)(2)");
  Q("r132", "UA.I.F.K2", "A drone without built-in Remote ID can comply by using",
    ["a Remote ID broadcast module, while keeping the aircraft in visual line of sight", "a smartphone app that reports its location to the FAA over the internet", "ADS-B Out, which broadcasts its position to manned aircraft"],
    "A broadcast module listed on an FAA-accepted DoC meets Remote ID, but the person manipulating the controls must be able to see the aircraft at all times. ADS-B Out cannot be used.",
    "14 CFR 89.115(a), 89.125");
  Q("r133", "UA.I.F.K2", "Where can an unmanned aircraft without any Remote ID equipment be flown?",
    ["Within an FAA-recognized identification area (FRIA), in visual line of sight", "Anywhere below 400 feet AGL in Class G airspace, away from airports", "Nowhere, since every flight must broadcast Remote ID"],
    "Aircraft without Remote ID may fly only within an FAA-recognized identification area, staying within its boundaries and in visual line of sight.",
    "14 CFR 89.115(b)");
  Q("r134", "UA.I.F.K6", "Which information does a standard Remote ID aircraft broadcast?",
    ["Its ID, the position and altitude of the aircraft and control station, velocity, time and emergency status", "The remote pilot's name and phone number, so people nearby can contact them", "The pilot's certificate number, the aircraft's weight and the purpose of the flight"],
    "Standard Remote ID broadcasts the UA identity (serial number or session ID), aircraft and control station latitude, longitude and geometric altitude, velocity, time mark and emergency status.",
    "14 CFR 89.305");
  Q("r135", "UA.I.F.K6", "What location does a Remote ID broadcast module send instead of the control station location?",
    ["The takeoff location of the unmanned aircraft", "The remote pilot's home address from the registration", "The location of the nearest airport, for ATC awareness"],
    "Broadcast modules send the aircraft position and altitude, velocity, and the latitude, longitude and altitude of the takeoff location.",
    "14 CFR 89.315");
  Q("r136", "UA.I.F.K1", "Where must the serial number of a standard Remote ID aircraft be listed?",
    ["On the Certificate of Aircraft Registration, or a notice of identification, before the operation", "On the remote pilot certificate, next to the pilot's certificate number", "On the Declaration of Compliance only, which the manufacturer files with the FAA"],
    "The Certificate of Aircraft Registration must include the serial number of the standard Remote ID aircraft (or of the broadcast module).",
    "14 CFR 89.110(b)(4), 89.115(a)(1)(ii)");
  Q("r137", "UA.I.F.K4", "Can ADS-B Out be used to meet the Remote ID requirement?",
    ["No", "Yes, if it is a 1090 MHz unit", "Yes, for aircraft over 0.55 pounds"],
    "ADS-B Out equipment cannot be used to comply with Remote ID.",
    "14 CFR 89.125");
  Q("r138", "UA.I.F.K3", "The FAA may authorize operation without Remote ID when the flight is",
    ["solely for aeronautical research or to show compliance with regulations", "for a news organization covering a breaking event in a public place", "at night, when the broadcast could interfere with anti-collision lights"],
    "The Administrator may authorize operations without Remote ID where the operation is solely for aeronautical research or to show compliance with regulations.",
    "14 CFR 89.120");
  Q("r139", "UA.I.F.K1", "Before takeoff with a Remote ID broadcast module, the person manipulating the controls must",
    ["make sure the broadcast module is functioning", "notify the nearest airport that a broadcast module is in use", "turn the module off until the aircraft is safely airborne"],
    "Before takeoff, the person manipulating the controls must ensure the broadcast module is functioning.",
    "14 CFR 89.115(a)(3)");
  Q("r140", "UA.I.F.K7", "Standard Remote ID aircraft and broadcast modules must carry a label indicating",
    ["that they are Remote ID compliant, and which type", "the remote pilot's phone number and registration number", "the maximum altitude the aircraft may be flown under part 107"],
    "Producers must label standard Remote ID aircraft and broadcast modules in English to indicate that they are Remote ID compliant and whether they are standard or a broadcast module.",
    "14 CFR 89.510, 89.520");
  Q("r141", "UA.I.F.K5", "Who uses Remote ID information to identify an unmanned aircraft?",
    ["The FAA, national security agencies and law enforcement; the public can receive the broadcast", "Only the drone manufacturer, which shares the data with the FAA on request", "Only air traffic controllers, who see the broadcast on their radar displays"],
    "Remote ID broadcast messages can be received by anyone with a compatible device. Linking the serial number or session ID to the owner is limited to the FAA and authorized officials.",
    "14 CFR part 89; FAA Remote ID");
})();
