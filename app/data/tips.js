/* Helpful test tips: strategy for the UAG knowledge test and the answer-choice patterns
   found in the FAA's 46 published sample questions.
   The pattern figures come from scripts/check-data.js's analysis of those samples. The FAA publishes
   no answer key, so they rest on this app's answers to the samples, and 46 questions is a small sample. */
window.TIPS = {
  intro: "Know the material first. These tips help when you're stuck between two answers, not instead of studying.",
  sections: [
    {
      h: "Patterns in the FAA's answer choices",
      note: "From the FAA's 46 published sample questions. With three choices, any pattern that's right more than 1 time in 3 is a lean; none of these is a rule.",
      items: [
        {
          title: "The longest answer is right a little more often than chance",
          stat: "Correct answer was the longest choice in 48% of samples (chance: 33%). It was the shortest in 24%.",
          tip: "A slight lean, not a strategy. The longest answer is wrong more than half the time, so use it only as a last tiebreaker. Correct answers are often longer because they include the exact condition from the rule, so read that condition and check it.",
        },
        {
          title: "Absolute words show up more in wrong answers",
          stat: "Words like \"always\", \"never\", \"only\", \"all\", \"any\", \"every\", \"must\" or \"none\" appeared in a wrong choice in 22% of samples, and in the correct choice in 9%.",
          tip: "An answer that says something always or never happens deserves a second look. But some rules really are absolute: you may fly in a restricted area only with permission, and you may never turn off the anti-collision lights at night.",
        },
        {
          title: "Wrong answers often swap one detail",
          stat: "3 of the 46 samples offer the right number twice with a different reference: 1,300 ft MSL vs. AGL, 3,008 ft MSL vs. AGL, and 180° true vs. magnetic. The one with the right reference was correct each time.",
          tip: "When two choices look the same, find the one word that differs. Chart altitudes in airspace labels are MSL; obstruction heights in parentheses are AGL. METAR and TAF winds are true north. Visibility is in statute miles.",
        },
        {
          title: "The right number is in the wrong rule",
          stat: "Part 107 is full of numbers that look alike: 400 ft, 500 ft, 2,000 ft, 3 SM, 10 days, 14 days, 30 days, 24 months, 120 days.",
          tip: "Distractors often borrow a real number from a different rule: 500 ft below clouds vs. 2,000 ft horizontally, 10 days to report an accident vs. 14 days to update registration vs. 30 days to report a new address. Drill these in Quick Facts.",
        },
        {
          title: "Too few number questions to trust a \"middle value\" pattern",
          stat: "Only 5 samples have three numbers to choose from. The middle value was right in 3 of them, which is too few to mean anything.",
          tip: "Don't guess by position. Know the numbers. The app's own number questions put the right value in the middle about a third of the time, as chance would.",
        },
      ],
    },
    {
      h: "How to take the test",
      items: [
        {
          title: "Answer every question",
          tip: "A blank counts as wrong, the same as a wrong answer. If time is running out, guess.",
        },
        {
          title: "You have plenty of time",
          tip: "2 hours for 65 questions is almost 2 minutes each. Most people finish early. Take a first pass, flag anything slow (charts, METARs), then come back.",
        },
        {
          title: "5 questions don't count, and you can't tell which",
          tip: "60 are scored and 5 are unscored trial questions mixed in. If a question looks unfamiliar, it may be one of those. Do your best and move on.",
        },
        {
          title: "Read the last line of the question twice",
          tip: "Watch for NOT, EXCEPT and \"which is NOT on the list\". Then read every choice before you pick one; \"best\" questions often have two partly right answers.",
        },
        {
          title: "Eliminate first",
          tip: "Cross off anything you know is wrong. Going from three choices to two turns a 33% guess into a 50% guess.",
        },
        {
          title: "Chart questions: find the number, then read the legend",
          tip: "Find the area number on the figure first. You get the testing supplement booklet, including the chart legend (Legend 1). Since October 26, 2026, some questions use images of current sectional charts, so know the symbols, not just the supplement's figures.",
        },
        {
          title: "Weights tell you where the points are",
          tip: "Regulations are 48% of the test (about 29 questions) and Operations 25% (about 15). Weather is 5% and Loading 2%. Spend your study time to match.",
        },
        {
          title: "Know the most-missed topic",
          tip: "The FAA reports that more than 70% of test takers miss questions on the Declaration of Compliance (operations over people, Categories 2 and 3). Study › Operations Over People covers it.",
        },
      ],
    },
    {
      h: "Practicing in this app",
      items: [
        {
          title: "The app's questions don't give answers away",
          tip: "The app's own questions are balanced to match the FAA samples: the right answer is the longest choice about half the time and the shortest about a quarter of the time. You can't score well here by guessing from length, so your practice scores reflect what you know.",
        },
        {
          title: "Aim for 80% before test day",
          tip: "70% passes. Practice-test scores of 80% or more, on tests you haven't seen, leave a margin for nerves and new questions.",
        },
      ],
    },
  ],
};
