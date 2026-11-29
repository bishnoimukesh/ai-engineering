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
