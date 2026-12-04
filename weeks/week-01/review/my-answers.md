# Week 1 review: my answers

**r1.** After "red", odds of "car" = **1/2** (car once, bus once). After "a", odds of "red" = **2/3**.

**r2.** `pickTop` on `sun 3, rain 3, snow 1` returns **sun**. It's a tie, and `>` keeps the first word: `3 > 3` is false, so "rain" never replaces "sun".

**r3.** **b) `l o`**. "lo" and "ow" both appear 3 times: a tie, and "l o" is seen first.

**r4.** With 2 words of context from "I": **I like tea**.
- Note: "I like" is followed by tea once and coffee once ("you like tea" is a different context), so it is a tie, and "tea" wins as the first seen.

**r5.** cosine([2, 0], [5, 0]) = **1.00** (same direction). cosine([1, 1], [1, 0]) = 1 / sqrt(2) = **0.71**.

**r6.** Scores [0, 2]: the second word gets more attention, weights about **0.12 and 0.88** (7.39 / 8.39).

**Week 1 quick review done.**
