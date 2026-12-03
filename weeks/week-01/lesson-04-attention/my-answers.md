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
