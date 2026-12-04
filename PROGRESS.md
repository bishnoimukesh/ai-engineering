# My progress

- Started: 2026-11-23 (Monday)
- Last session: 2026-12-04 (Friday)
- Now: Week 2, Lesson 1 (the raw Claude API) - not started
- Next: Week 1 review and system design question, alongside Week 2

## Session log

- 2026-11-23 Mon: set up the repo, read the Lesson 1 puzzle.
- 2026-11-24 Tue: linked the repo to Claude. p1: "cat" (right), "1/2" then "6" then "7, 2/7" (right on redo 2). p2: told after 6 tries. Wrapped up; note in `notes/2026-11-24-next-word-odds-and-temperature-0.md`.
- 2026-11-25 Wed: explain-back done with a new case (2 sentences needed, a tie is not enough). p3 told. TODO 1 written and running. TODO 2 done (`>` keeps the first on a tie). TODO 3 done: 9 of 10 sentences NEW.
- 2026-11-26 Thu (00:45): q1 done after two misses. Wrapped up; note in `notes/2026-11-25-sampling-temperature-1-and-hallucination.md`.
- 2026-11-28 Sat: q2 done (first used 0.8 x 3, fixed to 0.8 x 4 = 3.2, "a"). q3 and q4 done. Lesson 1 passed.
- 2026-11-29 Sun: started Lesson 2. Week 1 review and system design question moved to next week. L2 p1 done ("er", 11). p2, p3 guessed. TODO 1, 2, 3 done (strawberry = straw | berry). q1 to q4 done. Lesson 2 passed. Wrapped up; note in `notes/2026-11-29-tokens-and-bpe.md`.
- 2026-11-30 Mon: started Lesson 2b. p1 done, traced row by row (slipped on "cat sat" -> on and "sat on" -> the, then got it). p2 guessed. Wrapped up; note in `notes/2026-11-30-context-of-two-words.md`.
- 2026-12-02 Wed (00:16): TODO 1 (`train2`) and TODO 2 done. 6 of 10 NEW (guessed about 4). q1 to q4 done. Lesson 2b passed.
- 2026-12-03 Thu: started Lesson 3. p1, p2 right first try. TODO 1, 2, 3 done (cat -> dog 1.00, bird 0.88). q1 to q4 done. Lesson 3 passed, every answer right first try. Started Lesson 4. p1, p2 right first try. TODO 1, 2, 3 done (banks: cosine 1.00 -> 0.22). q1 to q4 done. Lesson 4 passed. Week 1 lessons done. Wrapped up; notes in `notes/2026-12-02-more-context-fewer-inventions.md`, `notes/2026-12-03-embeddings.md`, `notes/2026-12-03-attention.md`.
- 2026-12-04 Fri: Week 1 review, r1 to r3 done (r2 needed a reminder of the `>` tie rule).
- 2026-12-05 Sat (00:46): r4 to r6 done. Week 1 quick review done.

## Where I stopped

- Week 1 lessons all passed: 1, 2, 2b, 3, 4.
- Week 1 quick review done (r1 to r6, `weeks/week-01/review/`).
- Next: the Week 1 system design question (product descriptions, in `weeks/week-01/review/REVIEW.md`).
- Then, Saturday (building day): Week 2, the raw Claude API (messages, system prompt, streaming, context window, cost).

## Timetable

- Mon to Thu: one 2-hour evening session (about 75 minutes of lesson, then notes)
- Fri: about 1 hour of review
- Sat: building day, 4 to 5 hours
- Sun: weekly review, writing if I want

## Week 1: tokens, embeddings, attention, sampling and temperature

- Lesson 1: what is an LLM (next-word counts, temperature 0 and 1, hallucination) - passed 2026-11-28
- Lesson 2: tokens (BPE tokenizer from scratch, "strawberry") - passed 2026-11-29
- Lesson 2b: look back 2 words instead of 1 - passed 2026-12-02
- Lesson 3: embeddings - passed 2026-12-03
- Lesson 4: attention (the intuition) - passed 2026-12-03
- System design question: moved to next week (with Week 2)
- Week 1 review: moved to next week (with Week 2)

## Roadmap

- Phase 1 (weeks 1 to 4): How LLMs work
- Phase 2 (weeks 5 to 8): Retrieval and evals
- Phase 3 (weeks 9 to 12): Agents in production

## Misconceptions to revisit

- L2 p1: counted 5 (different words with "er") instead of 11 (every copy). Same pattern as L1 p1: forgetting that repeats count. Fixed with a times x 1 table.

- L1 q1: twice said "cat" and the end-words were tied after "the" (they are 2 vs 1). Mixed it up with the sat/ate tie after "cat". Fixed by tracing `pickTop` by hand. Re-check: read the counts before applying the tie rule.

- L1 p1: gave the odds of "cat" after "the" as 1/2. Maybe divided by the number of sentences (4), not by the number of times "the" is followed by a word (7). Then missed the "the" in sentence 4, which starts with "a". Fixed: 2/7.
- L1 p2: temperature 0 sentence given as "the cat sat on the mat", which is a training sentence. Possible model: the generator remembers whole sentences. It only looks back 1 word, so after the second "the" it picks the top word after "the" again.
