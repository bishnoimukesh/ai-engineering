# Tokens and BPE

Week 1, Lesson 2. 2026-11-29.

## In one line

An LLM doesn't read letters. A tokenizer cuts text into tokens, and the model only sees their ID numbers.

## Words

- **Token**: the piece of text an LLM reads or writes in one step, often part of a word (`straw`, `berry`).
- **Tokenizer**: the program that cuts text into tokens before the model sees it.
- **Vocabulary**: the fixed list of every token the tokenizer knows.
- **Token ID**: a token's position in the vocabulary, a plain number.
- **BPE (byte pair encoding)**: build the vocabulary by starting from single letters (or bytes), merging the most common neighbouring pair, and repeating.
- **Context window**: the maximum number of tokens a model can read at once.

## What I built (in `bpe.ts`)

- `countPairs`: counts neighbouring pairs inside each word. Same pattern as Lesson 1's `train`, with a string key `"e r"`.
- `mergePair`: walks left to right, glues `a` followed by `b`, steps `i` by 2 after a merge and by 1 otherwise.
- `encode`: applies every learned merge to a new word, in the order learned.

## What I learned

- The first merge was "er" (11 times), the most common pair.
- Merges build on merges (e+r, er+r, err+y, b+erry), so 8 merges took "strawberry" from 10 letters to 2 tokens: `straw | berry`. I guessed 9.
- The model sees `[19, 17]`, not letters. To count 3 r's it would need to have memorized that token 19 has 1 r and token 17 has 2. That's why LLMs often say 2. (My guess "it can index the pairs" was wrong: the pairs only exist inside the tokenizer.)
- A letter that's not in the training text has no ID (`?`). Starting from all 256 bytes fixes that, so any text can be tokenized.
- In my own words: rare words cost more tokens because the tokenizer hasn't learned merges for them, so it breaks them into smaller pieces. Code, names and less-represented languages use more tokens, cost more, and fill the context window faster.

## What tripped me up

- Again, forgetting that repeats count: I first counted 5 words with "er" instead of 11 copies.
- I thought the missing `i + 1` check would cause an infinite loop. In JS, reading past the end gives `undefined`, and `i` always moves forward, so the loop still ends.

## TypeScript

- `[..."straw"]` spreads a string into its characters.
- A Map compares array keys by reference, so the pair key is the string `"e r"`, not `["e", "r"]`.
- `while` with a manual `i` lets you step by 1 or 2.
