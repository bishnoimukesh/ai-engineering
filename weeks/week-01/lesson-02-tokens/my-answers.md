# Lesson 2: my answers

## Part 1: the puzzle

**p1.** Which pair of neighbouring letters appears most often?
- My answer: **"er", 11 times**. berry 3 + blueberry 2 + strawberry 2 + cherry 2 + her 2 = 11. Every copy of a word counts, not just each different word.

**p2.** (guess) After 8 merges, "strawberry" is 9 pieces.

**p3.** (guess) Can the model count the r's from the IDs? Yes, as it can index the pairs.

## Part 2: TODO 1, countPairs

```ts
const key = pairKey(word[i], word[i + 1]);
counts.set(key, (counts.get(key) ?? 0) + 1);
```

Top pairs: e r 11, r r 9, r y 9, r a 7, a w 7. Matches my p1.

## Part 3: TODO 2, mergePair

```ts
if (i + 1 < tokens.length && tokens[i] === a && tokens[i + 1] === b) {
  out.push(a + b);
  i += 2;
} else {
  out.push(tokens[i]);
  i += 1;
}
```

After 8 merges, "strawberry" is **2 tokens**: `straw | berry` (my p2 guess was 9). Merges build on earlier merges: e+r, er+r, err+y, b+erry.

The `i + 1 < tokens.length` check: in JS, `tokens[i + 1]` past the end is `undefined`, so the match is just false. No crash, and no infinite loop, because `i` always moves forward. The check makes "is there a next token?" explicit and is safe in stricter settings.

## Part 4: TODO 3, encode

```ts
for (const [a, b] of merges) {
  tokens = mergePair(tokens, a, b);
}
```

strawberry -> `straw | berry`, ids `[19, 17]`. straws -> `straw | s`. raspberry -> `ra | s | p | berry`, with `?` for "p".

## Part 5: explain it back

**q1.** Why do LLMs struggle to count the r's in "strawberry"?
- My answer: An LLM struggles because it processes text as tokens or subwords rather than individual characters, making exact counting difficult. To get 3, it needs to decompose "strawberry" into individual letters, scan each character, identify every `r`, and count them.
- Correction: the model can't decompose the IDs itself, because the letters are not in its input. It would need to have already learned, from training text, that token 19 ("straw") holds 1 r and token 17 ("berry") holds 2. That knowledge is fuzzy, so it can answer 2.
- My p3 guess ("yes, it can index the pairs") was wrong: the pairs only exist inside the tokenizer.

**q2.** Why did "p" get a `?`, and why do bytes fix it?
- My answer: "p" has no learned token ID, because the starting vocabulary only has letters from the training text. Starting from bytes fixes it because all 256 byte values are in the vocabulary from the beginning. Every character can be written as one or more bytes, so there is always a valid representation.
- Note: "p" appears nowhere in the training text, so it was never in the starting vocabulary.

**q3.** Tokenize "strawberries" by hand.
- My answer: **straw | b | err | i | e | s** (6 tokens). No "y", so err + y and b + erry never happen, and "berr" stays split as b | err.
- Bonus: "i" is not in the training text either, so its ID is `?`.

**q4.** Why does a rarely seen word cost more?
- My answer: Rare words cost more tokens because the tokenizer hasn't learned common merged patterns for them, so it breaks them into smaller pieces. Text full of rare words, code, names, or less-represented languages may use more tokens, increasing cost and reducing how much text fits in the context window.

**Lesson 2 passed.**
