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
