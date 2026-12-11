/* FAA UAG sample questions (FAA, 8/10/2021) not already included elsewhere with src "faa".
   The FAA publishes these without an answer key; the answers and explanations here are the app's. Public domain text. */
"use strict";
(function () {
  const Q = window.QB.add;
  Q("f002", "UA.I.B.K16", "According to 14 CFR part 107, how may a remote pilot operate an unmanned aircraft in Class C airspace?",
    ["The remote pilot must have prior authorization from the Air Traffic Control (ATC) facility having jurisdiction over that airspace", "The remote pilot must monitor the Air Traffic Control (ATC) frequency from launch to recovery", "The remote pilot must contact the Air Traffic Control (ATC) facility after launching the unmanned aircraft"],
    "Class B, C, D and Class E surface areas require prior ATC authorization.",
    "14 CFR 107.41", { src: "faa" });
  Q("f003", "UA.II.A.K1b", "According to 14 CFR part 107, the remote pilot in command (PIC) of a small unmanned aircraft planning to operate within Class C airspace",
    ["is required to receive ATC authorization", "must use a visual observer", "is required to file a flight plan"],
    "Prior ATC authorization is required in Class C airspace. No flight plan or visual observer is required.",
    "14 CFR 107.41", { src: "faa" });
  Q("f027", "UA.I.B.K9", "According to 14 CFR part 107, what is required to operate a small UA within 30 minutes after official sunset?",
    ["Use of anti-collision lights", "Must be operated in a rural area", "Use of a transponder"],
    "The 30 minutes after sunset is civil twilight, which requires anti-collision lights visible for 3 SM.",
    "14 CFR 107.29(b)", { src: "faa" });
  Q("f034", "UA.I.B.K1", "According to 14 CFR part 48, when would a small UA owner not be permitted to register it?",
    ["If the owner is less than 13 years of age", "All persons must register their small UA", "If the owner does not have a valid United States driver's license"],
    "An owner under 13 cannot register; a person at least 13 must register it for them.",
    "14 CFR 48.25", { src: "faa" });
  Q("f035", "UA.I.B.K1", "According to 14 CFR part 48, when must a person register a small UA with the Federal Aviation Administration?",
    ["All civilian small UAs weighing greater than .55 pounds must be registered regardless of its intended use", "When the small UA is used for any purpose other than as a model aircraft", "Only when the operator will be paid for commercial services"],
    "Small UA over 0.55 pounds must be registered whatever the use. Under part 107, all small UA must be registered.",
    "14 CFR 48.15", { src: "faa" });
  Q("f040", "UA.I.B.K25", "When may a remote pilot reduce the intensity of an aircraft's lights during a night flight?",
    ["When it is in the interest of safety to dim the aircraft's lights", "At no time may the lights of an sUAS be reduced in intensity at night", "When a manned aircraft is in the vicinity of the sUAS"],
    "The remote PIC may reduce intensity, but not turn off the lights, when it is in the interest of safety.",
    "14 CFR 107.29(a)(2)", { src: "faa" });
  Q("f041", "UA.I.F.K1", "What must a person, who is manipulating the controls of a small unmanned aircraft, do if the standard remote identification fails during a flight?",
    ["Land the aircraft as soon as practicable", "Notify the nearest FAA Air Traffic facility", "Activate the aircraft's navigation lights"],
    "If standard Remote ID stops broadcasting, land as soon as practicable.",
    "14 CFR 89.110(a)(2)", { src: "faa" });
  Q("f042", "UA.I.B.K1", "Where must a small unmanned aircraft's serial number be listed when using either standard remote identification or a broadcast module?",
    ["The Certificate of Aircraft Registration", "The aircraft's Document of Compliance", "The manufacturer's Method of Compliance"],
    "The serial number of the standard Remote ID aircraft, or of the broadcast module, must be on the Certificate of Aircraft Registration.",
    "14 CFR 89.110(b)(4), 89.115(a)(1)(ii)", { src: "faa" });
  Q("f044", "UA.I.E.K3a", "To conduct Category 1 operations, a remote pilot in command must use a small unmanned aircraft that weighs",
    ["0.55 pounds or less", "0.65 pounds or less", "0.75 pounds or less"],
    "Category 1: 0.55 pounds or less, including everything on board, with no exposed rotating parts that would lacerate skin.",
    "14 CFR 107.110", { src: "faa" });
  Q("f045", "UA.I.E.K3d", "Which Category of small unmanned aircraft must have an airworthiness certificate issued by the FAA?",
    ["4", "3", "2"],
    "Category 4 requires an airworthiness certificate under part 21.",
    "14 CFR 107.140", { src: "faa" });
  Q("f046", "UA.II.A.K3", "Your surveying company is a title sponsor for a race team at the Indianapolis 500. To promote your new aerial surveying department, you decide to video part of the race using a small UA. The FAA has issued a Temporary Flight Restriction (TFR) for the race in the area you plan to fly. In this situation",
    ["the TFR applies to all aircraft; you may not fly in the area without a Certificate of Waiver or Authorization", "you may fly your drone in the TFR since your company is sponsoring a team at the race", "flying your drone is allowed if you notify all non-participating people of the closed course UA operation"],
    "TFRs apply to all aircraft, including drones. Sponsorship does not exempt you.",
    "14 CFR 107.47, 99.7", { src: "faa" });
})();
