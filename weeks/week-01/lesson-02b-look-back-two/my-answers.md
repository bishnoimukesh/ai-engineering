# Lesson 2b: my answers

## Part 1: the puzzle

**p1.** At temperature 0 with 2 words of context, starting from "the", what sentence comes out?
- My answer: **the cat sat on the mat**.
- Trace: `<start> the` -> cat, `the cat` -> sat (tie with ate, first seen), `cat sat` -> on, `sat on` -> the, `on the` -> mat (tie with rug, first seen), `the mat` -> `<end>`.
- In Lesson 1 (1 word of context) this looped forever. With 2 words, "on the" is different from "<start> the", so the loop is gone.

**p2.** (guess) At temperature 1, more, fewer or the same number of NEW sentences than Lesson 1's 9 of 10?
- My guess: **fewer, about 4 NEW**. Each tie ("sat or ate", "mat or rug") is a chance for a new sentence.

## Part 2: TODO 1, train2

```ts
const key = contextKey(words[i - 2], words[i - 1]);
const inner = counts.get(key) ?? new Map<string, number>();
inner.set(next, (inner.get(next) ?? 0) + 1);
counts.set(key, inner);
```

## Part 3: TODO 2, slide the window

```ts
prev = current;
current = next;
```

Temperature 0: `the cat sat on the mat` (matches p1).
Temperature 1: **6 of 10 NEW** (Lesson 1: 9 of 10). My p2 guess was fewer, about 4: the direction was right.

## Part 4: explain it back

**q1.** Why did the temperature 0 loop from Lesson 1 disappear?
- My answer: Lesson 2b sees the two-word context "on the", which predicts "mat" rather than "cat". Lesson 1 sees only "the", which predicts "cat", creating the repeating loop.

**q2.** Every sentence the 2-word model can write from "the", and how many are NEW?
- My answer: 6 sentences, **3 NEW**.
  - the cat sat on the mat (seen)
  - the cat sat on the rug (NEW)
  - the cat ate the fish (seen)
  - the cat ate the bone (NEW)
  - the dog sat on the mat (NEW)
  - the dog sat on the rug (seen)
- Note: the forks are not fully independent: "the dog" only leads to "sat".

**q3.** Looking back 5 words with the same 4 sentences: what would the model mostly do?
- My answer: It would mostly memorize and reproduce the training sentences. With almost every 5-word context appearing only once, it has very few alternative words to choose from and struggles to generate new combinations.

**q4.** What does a real model need instead of a table of counts?
- My answer (guess, right): embeddings (vector representations) that capture relationships and similarities between words, so it can recognize that "cat" and "dog" are related and share patterns. That lets it generalize to contexts it has never seen, instead of needing exact table matches.

**Lesson 2b passed.**
