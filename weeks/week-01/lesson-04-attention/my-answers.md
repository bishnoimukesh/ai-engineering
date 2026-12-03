# Lesson 4: my answers

## Part 1: the puzzle

**p1.** Scores for "bank" in "the river bank".
- My answer: dot(bank, the) = **0**, dot(bank, river) = **3**, dot(bank, bank) = **2**. Bank pays the most attention to **river**, because its score is highest.

**p2.** Which way does the new "bank" lean?
- My answer: in "the river bank" it leans towards **nature**, in "the money bank" towards **money**, because that word has the strongest score. The context changes the meaning of the same word by changing which other words it pays attention to.

## Parts 2 to 4: TODO 1, 2, 3

```ts
// scores
return vectors.map((v) => dot(focus, v));

// softmax
const expScores = xs.map((x) => Math.exp(x));
const total = expScores.reduce((sum, val) => sum + val, 0);
return expScores.map((x) => x / total);

// weightedSum
for (let i = 0; i < vectors.length; i++) {
  for (let j = 0; j < vectors[i].length; j++) {
    out[j] += weights[i] * vectors[i][j];
  }
}
return out;
```

Weights in "the river bank": the 0.04, river 0.71, bank 0.26. New bank: [2.38, 0.26, 0.04] (nature). In "the money bank": [0.26, 2.38, 0.04] (money). The two banks went from cosine 1.00 to 0.22. Matches my p1 and p2.

## Part 5: explain it back

**q1.** What does attention do to "bank", and why did the two banks end up different?
- My answer: Attention lets each word look at the other words in its sentence and give more weight to the relevant ones. The two banks ended up different because one paid more attention to "river" and the other to "money", which changed their vectors to reflect the meaning of each sentence.

**q2.** softmax([0, 0, 0]), and what happens if every score is doubled?
- My answer: softmax([0, 0, 0]) = **[0.33, 0.33, 0.33]**: equal scores share attention equally. Doubling to [0, 6, 4] makes river's weight **go up** from 0.71 (to about 0.88), because softmax makes larger differences stand out more. This is like temperature in Lesson 1: lower temperature makes the distribution sharper.
- Note: real LLMs divide scores by the temperature before softmax. Doubling the scores is the same as temperature 0.5.

**q3.** Why did "the" get almost no attention, and why is that useful?
- My answer: its vector [0, 0, 1] has no overlapping dimensions with bank [1, 1, 0], so their dot product is 0. That's useful because attention focuses on words like "river" that give meaningful context, so the model can work out which meaning of "bank" is intended.
- Note: a score of 0 still gives e^0 = 1 in softmax, so "the" gets a small weight (0.04), never exactly 0.

**q4.** Why is attention better than a fixed 2-word window? ("the bank by the river was steep")
- My answer: "river" tells us that "bank" means the side of a river. A 2-word window looking at "the bank" would miss "river", but attention can look across the whole context and give "river" a higher weight because it is relevant.
- Correction: here "river" comes after "bank". In a model that writes text, each token only looks back, so "bank" can't see "river" at first. But later tokens ("was", "steep") look back at both "bank" and "river", so the meaning is still put together. A 2-word window never could.

**Lesson 4 passed. Week 1 done.**
