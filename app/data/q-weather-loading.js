/* Weather (UA.III, 5%) and Loading and Performance (UA.IV, 2%). Not yet proofread by a person. */
"use strict";
(function () {
  const Q = window.QB.add;

  /* ---------- UA.III.A Sources of Weather ---------- */
  Q("w001", "UA.III.A.K2", "(Refer to Figure 12.) What are the current conditions for Chicago Midway Airport (KMDW)?",
    ["Sky 700 feet overcast, visibility 1-1/2 SM, rain", "Sky 7,000 feet overcast, visibility 1-1/2 SM, heavy rain", "Sky 700 feet overcast, visibility 11, occasionally 2 SM, with rain"],
    "KMDW: 32005KT 1 1/2SM RA OVC007. Visibility 1½ statute miles, rain (no + so moderate), overcast at 700 feet (007 = 700 feet AGL).",
    "FAA-CT-8080-2H Figure 12", { fig: "fig12", src: "faa" });
  Q("w002", "UA.III.A.K2", "(Refer to Figure 12.) The wind direction and speed at KJFK is from",
    ["180° true at 4 knots", "180° magnetic at 4 knots", "040° true at 18 knots"],
    "18004KT: wind from 180° at 4 knots. METAR wind directions are referenced to true north.",
    "FAA-CT-8080-2H Figure 12", { fig: "fig12", src: "faa" });
  Q("w003", "UA.III.A.K2", "(Refer to Figure 12.) What is the wind at KINK?",
    ["From 110° at 12 knots, gusting to 18 knots", "From 120° at 11 knots, gusting to 18 knots", "From 110° at 18 knots, gusting to 12 knots"],
    "11012G18KT: from 110° true at 12 knots, gusts to 18 knots.",
    "FAA-CT-8080-2H Figure 12", { fig: "fig12" });
  Q("w004", "UA.III.A.K2", "(Refer to Figure 12.) What is causing the reduced visibility at KJFK?",
    ["Fog", "Mist", "Haze"],
    "FG is fog. BR (French 'brume') is mist, and HZ is haze. KJFK reports 1/2SM FG.",
    "FAA-CT-8080-2H Figure 12; AC 00-45", { fig: "fig12" });
  Q("w005", "UA.III.A.K2", "(Refer to Figure 12.) What are the sky conditions at KLAX?",
    ["Scattered clouds at 700 feet and at 25,000 feet", "Broken clouds at 700 feet, which is the ceiling", "Overcast at 2,500 feet with light rain"],
    "SCT007 SCT250: scattered at 700 feet and scattered at 25,000 feet AGL. BR (mist) is also reported.",
    "FAA-CT-8080-2H Figure 12", { fig: "fig12" });
  Q("w006", "UA.III.A.K2", "In a METAR, the group 'OVC007' means",
    ["overcast clouds with bases at 700 feet AGL", "overcast clouds with bases at 7,000 feet AGL", "7 eighths of the sky covered"],
    "Cloud heights are given in hundreds of feet above ground level. 007 = 700 feet.",
    "AC 00-45; Remote Pilot Study Guide ch. 3a");
  Q("w007", "UA.III.A.K2", "A ceiling is the height above ground of the lowest layer reported as",
    ["broken, overcast, or obscured (vertical visibility)", "scattered or broken, whichever is lower", "few or scattered, below 3,000 feet AGL"],
    "A ceiling is the lowest broken (BKN) or overcast (OVC) layer, or the vertical visibility (VV) into an obscuration.",
    "AC 00-45");
  Q("w008", "UA.III.A.K2", "METAR times are given in",
    ["Coordinated Universal Time (UTC, 'Z')", "local time, using a 24-hour clock", "local standard time, ignoring daylight saving"],
    "The time group (for example 121845Z) is the day of the month and the time in UTC (Zulu).",
    "AC 00-45");
  Q("w009", "UA.III.A.K3", "(Refer to Figure 15.) For KMEM, what is forecast from 2200Z on the 12th (FM122200)?",
    ["Wind 330° at 15 gusting 20 knots, visibility over 6 SM, broken 1,500 and overcast 2,500 feet", "Wind 330° at 20 knots, visibility 6 SM, and broken clouds at 15,000 feet", "Thunderstorms and rain with 1 SM visibility and an 800-foot overcast"],
    "FM122200 33015G20KT P6SM BKN015 OVC025. P6SM means visibility greater than 6 statute miles.",
    "FAA-CT-8080-2H Figure 15", { fig: "fig15" });
  Q("w010", "UA.III.A.K3", "(Refer to Figure 15.) In the KMEM TAF, what does 'PROB40 1220/1222 1SM TSRA OVC008CB' mean?",
    ["A 40% chance of thunderstorms and rain, 1 SM visibility and an 800-foot overcast with CB, 2000Z–2200Z", "Thunderstorms and rain are certain from 1220Z to 1222Z, with a 1,000-foot overcast", "A 40% chance that visibility will drop to 1 SM in rain showers after 2200Z on the 12th"],
    "PROB40 gives a 40 percent probability of the following conditions during the stated period, 2000Z to 2200Z on the 12th.",
    "FAA-CT-8080-2H Figure 15; AC 00-45", { fig: "fig15" });
  Q("w011", "UA.III.A.K3", "(Refer to Figure 15.) What is the valid period of the KMEM TAF?",
    ["From 1800Z on the 12th to 2400Z on the 13th", "From 1720Z on the 12th, when it was issued, to 1324Z on the 13th", "For 12 hours from issue"],
    "1218/1324 is the valid period: day 12 at 1800Z to day 13 at 2400Z. 121720Z is when it was issued.",
    "FAA-CT-8080-2H Figure 15", { fig: "fig15" });
  Q("w012", "UA.III.A.K3", "In a TAF, 'BECMG' means",
    ["a gradual change to the following conditions during the stated period", "temporary fluctuations lasting under an hour", "conditions change rapidly from the stated time"],
    "BECMG: becoming, a gradual change over the period. TEMPO: temporary fluctuations. FM: from, a rapid change at that time.",
    "AC 00-45");
  Q("w013", "UA.III.A.K3", "A Terminal Aerodrome Forecast (TAF) normally covers an area within",
    ["5 statute miles of the center of the airport runway complex", "25 statute miles of the airport, including nearby towns and smaller airports", "the whole state, divided into forecast zones"],
    "A TAF is a forecast for the area within 5 SM of the center of the airport's runway complex, usually for 24 or 30 hours.",
    "AC 00-45");
  Q("w014", "UA.III.A.K1", "Which is an official source of an aviation weather briefing?",
    ["Flight Service (1800wxbrief.com or 1-800-WX-BRIEF)", "A local television station's evening weather report", "A general-purpose weather app on your phone"],
    "Flight Service provides standard, abbreviated and outlook briefings. aviationweather.gov is another official source.",
    "AIM 7-1; Remote Pilot Study Guide ch. 3a");
  Q("w015", "UA.III.A.K1", "An outlook briefing is meant for a flight that departs",
    ["6 or more hours after the time of the briefing", "within 1 hour of the briefing, when conditions are most accurate", "only on the same day as the briefing"],
    "Request an outlook briefing when departure is 6 or more hours away; a standard briefing closer to the flight.",
    "AIM 7-1");
  Q("w016", "UA.III.A.K5", "ASOS and AWOS stations provide",
    ["automated, continuous weather observations at airports", "forecasts for the next 24 hours at the airport", "NOTAMs and TFRs for the area around the airport"],
    "Automated Surface and Weather Observing Systems report current weather such as wind, visibility, clouds, temperature, dew point and altimeter setting.",
    "AIM ch. 7");
  Q("w017", "UA.III.A.K4", "Which chart shows forecast significant weather such as fronts, freezing levels and turbulence?",
    ["Low-level significant weather (SIGWX) prognostic chart", "Sectional chart", "Winds and temperatures aloft forecast"],
    "Prog charts show forecast weather systems, fronts, freezing levels, turbulence and IFR/MVFR areas.",
    "AC 00-45");

  /* ---------- UA.III.B Effects of Weather ---------- */
  Q("w030", "UA.III.B.K1a", "What effect does high density altitude have on a small UA's propeller efficiency?",
    ["Propeller efficiency is decreased", "Propeller efficiency is increased", "Density altitude does not affect propeller efficiency"],
    "Thinner air at high density altitude reduces the propeller's thrust and the wing's lift, so performance decreases.",
    "Remote Pilot Study Guide ch. 3b; PHAK ch. 11", { src: "faa" });
  Q("w031", "UA.III.B.K1a", "Which conditions produce the highest density altitude?",
    ["High elevation, high temperature, high humidity", "Low elevation, low temperature, low humidity", "High elevation, low temperature, low humidity"],
    "Hot, high and humid conditions make air less dense, which raises density altitude and reduces performance.",
    "PHAK ch. 4");
  Q("w032", "UA.III.B.K1a", "How does high density altitude affect a multirotor drone?",
    ["The motors work harder, reducing flight time and climb performance", "It increases lift, so flight time and climb improve", "It has no effect, since multirotors have no wings"],
    "Less dense air means the rotors must spin faster to make the same lift, using more battery and reducing performance.",
    "Remote Pilot Study Guide ch. 3b");
  Q("w033", "UA.III.B.K1c", "What are characteristics of stable air?",
    ["Poor visibility and steady precipitation", "Good visibility and steady precipitation", "Poor visibility and intermittent precipitation"],
    "Stable air: stratiform clouds, smooth air, poor visibility from haze or fog, steady precipitation.",
    "Remote Pilot Study Guide ch. 3b", { src: "faa" });
  Q("w034", "UA.III.B.K1d", "What are characteristics of a moist, unstable air mass?",
    ["Turbulence and showery precipitation", "Poor visibility and smooth air", "Haze and smoke"],
    "Unstable air: cumuliform clouds, turbulence, showery precipitation, good visibility outside showers.",
    "Remote Pilot Study Guide ch. 3b", { src: "faa" });
  Q("w035", "UA.III.B.K1c", "A low-level temperature inversion with high relative humidity usually brings",
    ["smooth air, poor visibility, fog, haze or low clouds", "turbulence and showers", "strong gusty winds"],
    "An inversion traps moisture and pollution near the surface, giving smooth air with poor visibility.",
    "Remote Pilot Study Guide ch. 3b", { src: "faa" });
  Q("w036", "UA.III.B.K1e", "Which three conditions are needed for a thunderstorm to form?",
    ["Sufficient moisture, an unstable lapse rate, and a lifting force", "Cold temperatures, high pressure and calm wind", "Fog, rain and an inversion"],
    "Thunderstorms need sufficient water vapor, an unstable lapse rate and an initial lifting action.",
    "Remote Pilot Study Guide ch. 3b; PHAK ch. 12");
  Q("w037", "UA.III.B.K1e", "Which thunderstorm stage is characterized mainly by downdrafts?",
    ["Dissipating stage", "Cumulus stage, when the storm is building", "Mature stage, after precipitation begins"],
    "Cumulus: updrafts. Mature: precipitation begins, strongest updrafts and downdrafts. Dissipating: downdrafts.",
    "PHAK ch. 12");
  Q("w038", "UA.III.B.K1e", "Which thunderstorm stage begins when precipitation starts falling from the cloud base?",
    ["Mature stage", "Cumulus stage", "Dissipating stage"],
    "Rain at the surface marks the mature stage, when the storm is most intense.",
    "PHAK ch. 12");
  Q("w039", "UA.III.B.K1e", "A microburst's downdraft is typically",
    ["less than 1 mile across, with downdrafts up to 6,000 feet per minute, rarely lasting over 15 minutes", "about 10 miles across with gentle sinking air that lasts for several hours", "a gentle sinking of air on the leeward side of hills, lasting a few seconds"],
    "Microbursts are small, intense downdrafts, usually less than 1 mile in diameter, with downdrafts as strong as 6,000 fpm. An individual microburst seldom lasts longer than 15 minutes.",
    "AIM ch. 7");
  Q("w040", "UA.III.B.K1i", "Which conditions are favorable for radiation fog?",
    ["Clear skies, little or no wind, and a small temperature–dew point spread at night", "Strong winds and warm, moist air moving over colder water", "Moist air being pushed up a mountain slope by the wind"],
    "Radiation fog forms on clear, calm nights over land as the ground cools the air to its dew point.",
    "PHAK ch. 12");
  Q("w041", "UA.III.B.K1i", "Advection fog forms when",
    ["moist air moves over a colder surface", "the ground cools on clear, calm nights", "cold air moves over warm water"],
    "Advection fog is common in coastal areas when warm, moist air is blown over a cooler surface. It needs wind to form.",
    "PHAK ch. 12");
  Q("w042", "UA.III.B.K1i", "When the temperature and dew point are close together, you should expect",
    ["fog or low clouds", "clear skies and good visibility", "strong winds"],
    "A small temperature–dew point spread means the air is near saturation, so fog, mist and low clouds are likely.",
    "PHAK ch. 12");
  Q("w043", "UA.III.B.K1c", "The dew point is",
    ["the temperature at which air becomes saturated", "the temperature at which water freezes at a given pressure", "the amount of rain expected from clouds over the next hour"],
    "Air cooled to its dew point becomes saturated, and water vapor condenses into dew, fog or clouds.",
    "PHAK ch. 12");
  Q("w044", "UA.III.B.K1c", "Standard sea-level temperature and pressure are",
    ["15 °C and 29.92 inches of mercury", "0 °C and 30.00 inches of mercury", "20 °C and 29.92 inches of mercury"],
    "Standard atmosphere at sea level: 15 °C (59 °F) and 29.92 inHg (1013.2 hPa). Temperature drops about 2 °C per 1,000 feet.",
    "PHAK ch. 4");
  Q("w045", "UA.III.B.K1b", "When flying downwind of a large building on a windy day, expect",
    ["turbulence and possible downdrafts", "smooth air, because the building blocks the wind", "a steady updraft along the downwind side"],
    "Wind flowing over and around buildings and terrain creates mechanical turbulence on the downwind side.",
    "Remote Pilot Study Guide ch. 3b");
  Q("w046", "UA.III.B.K1b", "Wind flowing over a ridge or hill will typically cause",
    ["updrafts on the windward side and downdrafts with turbulence on the leeward side", "downdrafts on the windward side and smooth air on the leeward side", "rising air on both sides of the ridge, with no turbulence downwind"],
    "Air rises on the upwind (windward) side and sinks with turbulence on the downwind (leeward) side.",
    "PHAK ch. 12");
  Q("w047", "UA.III.B.K1d", "A cold front passing through an area usually brings",
    ["gusty winds, showers or thunderstorms, then clearing and cooler temperatures", "steady light rain and low clouds that last for several days afterward", "fog and calm winds, followed by warmer and more humid weather"],
    "Cold fronts move fast and can bring cumuliform clouds, showers, thunderstorms and gusty winds, followed by clearing and cooler air.",
    "PHAK ch. 12");
  Q("w048", "UA.III.B.K1d", "What is a front?",
    ["The boundary between two air masses of different temperature and moisture", "A line of thunderstorms ahead of a low-pressure area", "An area of low pressure where air rises and clouds form"],
    "A front is the boundary between air masses with different properties.",
    "PHAK ch. 12");
  Q("w049", "UA.III.B.K1g", "Structural icing requires",
    ["visible moisture and temperatures at or below freezing", "dry air and temperatures below 0 °C, with no visible moisture needed", "temperatures above 10 °C and high humidity near the ground"],
    "Ice forms on surfaces when the aircraft flies through visible moisture such as rain or cloud droplets at or below freezing.",
    "PHAK ch. 12");
  Q("w050", "UA.III.B.K1g", "Frost on a small UA's propellers or wings before flight",
    ["should be removed, because it disrupts airflow and reduces lift", "is harmless if it is thin, because propellers spin it off quickly", "improves lift slightly by making the wing surface smoother"],
    "Even a thin layer of frost roughens the surface, reducing lift and increasing drag. Remove it before flight.",
    "PHAK ch. 6");
  Q("w051", "UA.III.B.K1h", "Hail can be found",
    ["in and near thunderstorms, including in clear air several miles from the storm", "only in winter, when the freezing level is near the ground", "only directly beneath the storm, where the heaviest rain falls"],
    "Hail can fall from the anvil of a thunderstorm miles away from the main cell.",
    "AIM ch. 7");
  Q("w052", "UA.III.B.K1k", "If thunder can be heard, the remote pilot should assume",
    ["lightning is close enough to be a hazard and land the aircraft", "the storm is still too far away to matter as long as the sky overhead is clear", "it is safe to keep flying as long as the aircraft stays under 400 feet AGL"],
    "Lightning can strike miles from a storm. Hearing thunder means you are within striking distance.",
    "Remote Pilot Study Guide ch. 3b");
  Q("w053", "UA.III.B.K1f", "Tornadoes are most often associated with",
    ["severe thunderstorms", "stable air masses with smooth, steady winds", "radiation fog on clear, calm nights"],
    "Tornadoes form from violent thunderstorms. Avoid all severe thunderstorms by a wide margin.",
    "PHAK ch. 12");
  Q("w054", "UA.III.B.K1j", "Visibility for part 107 operations is measured",
    ["from the control station, at least 3 statute miles", "from the aircraft, at least 3 nautical miles in every direction", "at the nearest airport, at least 5 miles"],
    "Flight visibility is the average slant distance from the control station at which prominent objects can be seen; it must be at least 3 SM.",
    "14 CFR 107.51(c)");
  Q("w055", "UA.III.B.K1b", "A gust front can extend",
    ["many miles ahead of a thunderstorm, with sudden wind shifts", "only directly beneath the thunderstorm, where the heaviest rain is falling", "only behind the storm, after it passes, as the cold air settles in"],
    "Gust fronts from thunderstorm outflow can reach many miles ahead of the storm with sudden, strong wind changes.",
    "AIM ch. 7");

  /* ---------- UA.IV Loading and Performance ---------- */
  Q("l001", "UA.IV.A.K1a", "(Refer to Figure 2.) If an unmanned airplane weighs 33 pounds, about what weight must its structure support in a 30° banked turn while holding altitude?",
    ["38 pounds", "34 pounds", "47 pounds"],
    "The load factor at 30° bank is 1.154. 33 × 1.154 ≈ 38 pounds.",
    "FAA-CT-8080-2H Figure 2", { fig: "fig02", src: "faa" });
  Q("l002", "UA.IV.A.K1a", "(Refer to Figure 2.) What is the load factor in a level 60° banked turn?",
    ["2 G", "1.5 G", "1.154 G"],
    "At 60° bank the load factor is 2.0, so the structure supports twice the aircraft's weight.",
    "FAA-CT-8080-2H Figure 2", { fig: "fig02" });
  Q("l003", "UA.IV.A.K1a", "(Refer to Figure 2.) A 10-pound unmanned airplane is in a level 45° banked turn. About how much load must the wings support?",
    ["14 pounds", "10 pounds", "20 pounds"],
    "Load factor at 45° is 1.414. 10 × 1.414 ≈ 14 pounds.",
    "FAA-CT-8080-2H Figure 2", { fig: "fig02" });
  Q("l004", "UA.IV.A.K1a", "The load factor on an unmanned airplane's wings may increase any time",
    ["the airplane maneuvers other than in straight-and-level flight", "the CG moves aft", "the gross weight is reduced"],
    "Turns, pull-ups and turbulence increase load factor. Straight-and-level flight is 1 G.",
    "PHAK ch. 5", { src: "faa" });
  Q("l005", "UA.IV.A.K1b", "A stall occurs when the wing",
    ["exceeds its critical angle of attack", "exceeds its maximum speed", "exceeds its maximum operating weight"],
    "A wing stalls at its critical angle of attack, regardless of airspeed or weight.",
    "PHAK ch. 5", { src: "faa" });
  Q("l006", "UA.IV.A.K1b", "To make sure the CG limits are not exceeded, follow the loading instructions in the",
    ["Pilot's Operating Handbook or UAS flight manual", "Aeronautical Information Manual", "Aircraft Weight and Balance Handbook"],
    "The manufacturer's handbook or flight manual gives the loading limits for that specific aircraft.",
    "Remote Pilot Study Guide ch. 4", { src: "faa" });
  Q("l007", "UA.IV.A.K1a", "How does operating a small UA above its maximum weight affect performance?",
    ["Lower climb rate, shorter flight time, and less maneuverability", "Better stability in gusty wind, with no real downside", "Higher top speed, because the aircraft has more momentum"],
    "Overloading reduces climb performance and endurance, increases stall speed, and can damage the structure.",
    "Remote Pilot Study Guide ch. 4");
  Q("l008", "UA.IV.A.K1b", "Mounting a heavy camera far forward on a small UA moves the center of gravity forward. This can",
    ["make the aircraft harder to control and increase the power needed", "improve endurance, because the aircraft flies more efficiently nose-down", "have no effect, as long as the total weight stays under 55 pounds"],
    "A CG outside the manufacturer's limits changes stability and control and can make the aircraft uncontrollable. Keep payloads within the stated CG range.",
    "Remote Pilot Study Guide ch. 4");
  Q("l009", "UA.IV.A.K1b", "Why must a payload be firmly secured to a small UA?",
    ["A shifting payload moves the CG and can cause loss of control", "Loose payloads create extra drag, which increases lift and makes the aircraft climb", "Only to comply with the Remote ID rules, which require secured equipment"],
    "Before flight, the remote PIC must ensure any attached object is secure and does not adversely affect flight characteristics or controllability.",
    "14 CFR 107.49(e)");
  Q("l010", "UA.IV.A.K2", "Who is responsible for determining the performance of a small unmanned aircraft?",
    ["The remote pilot in command", "The manufacturer", "The owner or operator"],
    "The remote PIC must know the aircraft's performance and limits for the planned conditions.",
    "14 CFR 107.19, 107.49", { src: "faa" });
  Q("l011", "UA.IV.A.K2", "On a hot day at a high-elevation site, you should expect your small UA to",
    ["have reduced performance and shorter battery endurance", "perform better than at sea level, because warm air helps the motors", "perform the same as on a cold day, since multirotors aren't affected"],
    "High density altitude means less lift and thrust, so the aircraft works harder and endurance drops.",
    "Remote Pilot Study Guide ch. 8");
  Q("l012", "UA.IV.A.K1a", "As bank angle increases in a level turn, the stall speed",
    ["increases", "decreases", "stays the same"],
    "Higher load factor in steep turns raises stall speed in proportion to the square root of the load factor.",
    "PHAK ch. 5");
})();
