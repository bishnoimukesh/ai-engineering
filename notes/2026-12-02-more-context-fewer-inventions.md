# More context, fewer inventions

Week 1, Lesson 2b (parts 2 to 4). 2026-12-02. Written at the 2026-12-03 wrap-up.

## In one line

Looking back 2 words made the model stop looping and invent less nonsense, but looking back too far makes it only copy.

## What I built (in `two-words.ts`)

- `train2`: same as Lesson 1's `train`, but the key is the 2 words before `next`: `contextKey(words[i - 2], words[i - 1])`.
- The sliding window: `prev = current; current = next;`. The order matters: the other way round makes both hold the same word, and the context is never found.

## What I learned

- In my own words: Lesson 2b sees the two-word context "on the", which predicts "mat" rather than "cat". Lesson 1 sees only "the", which predicts "cat", creating the repeating loop.
- Temperature 1 gave 6 of 10 NEW (Lesson 1: 9 of 10). I guessed fewer, about 4.
- The 2-word model can write only 6 sentences in total, and 3 of them are NEW. All of them are sensible.
- Looking back 5 words: the model would mostly memorize and reproduce the training sentences. That is **overfitting**: copying the training data instead of finding patterns that carry over.
- A table of counts can't use long contexts (almost every one is "never seen"). In my own words: the model needs embeddings that capture similarities between words, so it can generalize to contexts it has never seen.

| Context | Result |
|---|---|
| 1 word | endless sentences, lots of nonsense |
| 2 words | 6 sentences, 3 NEW, all sensible |
| 5 words | copies the training data |
| real LLMs | long context + embeddings + attention: generalizes |
