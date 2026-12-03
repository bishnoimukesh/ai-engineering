# Attention

Week 1, Lesson 4. 2026-12-03.

## In one line

Each word scores every word in its context, turns the scores into weights with softmax, and blends their vectors, so the same word can mean different things.

## Words

- **Attention**: look at every word in the context, weigh each by relevance, blend their vectors.
- **Score**: relevance, here the dot product of two vectors.
- **Softmax**: e^score for each, divided by the total. All weights positive, adding up to 1.
- **Weighted sum**: add up `weight * vector` for every word.
- **Transformer**: the network design inside GPT and Claude, built from stacked attention steps.

## What I built (in `attention.ts`)

- `scores`: `vectors.map((v) => dot(focus, v))`.
- `softmax`: `Math.exp`, total with `reduce`, divide.
- `weightedSum`: nested loops, `out[j] += weights[i] * vectors[i][j]`.

## What I learned

- "bank" = [1, 1, 0] in both sentences before attention (cosine 1.00).
- In "the river bank": scores 0, 3, 2, weights 0.04, 0.71, 0.26, new bank [2.38, 0.26, 0.04] (nature). In "the money bank": [0.26, 2.38, 0.04] (money). The two banks: cosine 0.22.
- In my own words: attention lets each word look at the other words in its sentence and give more weight to the relevant ones. The two banks ended up different because one paid more attention to "river" and the other to "money".
- `e^score`, not score / total: scores can be 0 or negative, and e^x is always positive. It also makes high scores stand out.
- softmax([0, 0, 0]) = [0.33, 0.33, 0.33]. Doubling the scores makes the top weight go up (0.71 -> 0.88). Temperature divides the scores before softmax: this is the same maths as Lesson 1's temperature.
- "the" scored 0 but still got 0.04: attention turns words down, never fully off.
- A fixed 2-word window misses "river" in "the bank by the river was steep". Attention weighs the whole context. When writing text, each token only looks back, so later tokens combine "bank" and "river".

## Real transformers add

- Query, key and value versions of each vector, many layers, many heads, learned dimensions.
