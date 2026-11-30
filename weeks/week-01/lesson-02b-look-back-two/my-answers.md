# Lesson 2b: my answers

## Part 1: the puzzle

**p1.** At temperature 0 with 2 words of context, starting from "the", what sentence comes out?
- My answer: **the cat sat on the mat**.
- Trace: `<start> the` -> cat, `the cat` -> sat (tie with ate, first seen), `cat sat` -> on, `sat on` -> the, `on the` -> mat (tie with rug, first seen), `the mat` -> `<end>`.
- In Lesson 1 (1 word of context) this looped forever. With 2 words, "on the" is different from "<start> the", so the loop is gone.
