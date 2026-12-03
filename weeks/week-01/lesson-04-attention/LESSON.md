# Week 1, Lesson 4: Attention (the intuition)

About 75 minutes of lesson, then notes. Last lesson of Week 1.

| Part | What you do | Time |
|---|---|---|
| 1 | The puzzle: predict, no code | 10 min |
| 2 | TODO 1: scores | 10 min |
| 3 | TODO 2: softmax | 15 min |
| 4 | TODO 3: weighted sum | 15 min |
| 5 | Explain it back | 20 min |

Answer in the chat as `p1: ...`, `q2: ...`, and add `sure` or `guess`. Run with `npm run lesson4`.

## The problem

In Lesson 3, every word got one fixed vector. But some words change meaning with their neighbours:

```
the river bank     -> the side of a river
the money bank     -> a place that keeps money
```

A fixed embedding gives "bank" the same vector in both. The model needs a way for "bank" to look at the other words in its sentence and shift its meaning towards the ones that matter.

That is **attention**. It's the core of the **transformer**, the design behind GPT, Claude and other LLMs (from the 2017 paper "Attention Is All You Need").

## Words you need

- **Attention**: each word looks at every word in the context, decides how relevant each one is, and blends in their vectors by that amount.
- **Score**: how relevant one word is to another. Here, the dot product of their vectors (Lesson 3).
- **Softmax**: turns any list of scores into weights that are all positive and add up to 1, like the odds in Lesson 1.
- **Weight**: how much attention one word gets. All weights for one word add up to 1.
- **Weighted sum**: blend vectors together, each one multiplied by its weight.
- **Transformer**: the kind of neural network inside modern LLMs. It's built from many attention steps stacked on top of each other.

## Our hand-made embeddings

3 dimensions that we named ourselves: `[nature, money, grammar]`.

```
the    [0, 0, 1]
river  [3, 0, 0]
money  [0, 3, 0]
bank   [1, 1, 0]   <- half nature, half money: ambiguous on its own
```

## Part 1: The puzzle (predict before any code)

- **p1.** In "the river bank", "bank" scores each word with a dot product. Work out the 3 scores: `dot(bank, the)`, `dot(bank, river)`, `dot(bank, bank)`. Which word will "bank" pay the most attention to?
- **p2.** After attention, "bank" becomes a blend of the words it looked at. In "the river bank", will the new "bank" lean towards **nature**, **money**, or stay **half and half**? And in "the money bank"?

## Part 2: TODO 1, scores

In `attention.ts`, fill in `scores`: one dot product per word, using `.map()`. Run it. It stops at softmax, but check that your scores match p1.

## Part 3: TODO 2, softmax

Fill in `softmax`:

```
1. e^score for each score      Math.exp(score)
2. add them all up
3. divide each one by the total
```

Why `e^score` and not just score / total, like the odds in Lesson 1? Scores can be 0 or negative, and you can't have a negative weight. `e^x` is always positive, and it makes big scores stand out more.

## Part 4: TODO 3, weighted sum

Fill in `weightedSum`. For every word, add `weight * vector` into `out`, position by position:

```
weights [0.25, 0.75],  vectors [[4, 0], [0, 4]]
  word 0: out += 0.25 * [4, 0] = [1, 0]
  word 1: out += 0.75 * [0, 4] = [0, 3]
  result: [1, 3]
```

Run it. You'll see the new "bank" in both sentences, and whether the two banks became different.

## Part 5: Explain it back

- **q1.** In your own words: what does attention do to "bank", and why did the two banks end up different?
- **q2.** By hand: `softmax([0, 0, 0])`. Then: what happens to the weights if every score is doubled (`[0, 6, 4]` instead of `[0, 3, 2]`)? Which Lesson 1 setting does this remind you of?
- **q3.** "the" got almost no attention (weight 0.04). Why, from the vectors? Why is that useful?
- **q4.** Lesson 2b used a fixed window of 2 words. Attention looks at every word in the context, and weights them. Why is that better than a fixed window?

## How this maps to a real LLM

| Our attention | A real transformer |
|---|---|
| Uses each vector directly to score and blend | First turns each vector into 3 versions: a **query** (what am I looking for?), a **key** (what do I offer?) and a **value** (what do I pass on?) |
| One attention step | Many steps stacked (layers), and several in parallel (heads) |
| 3 hand-named dimensions | Hundreds to thousands of learned dimensions |
| 3-word sentence | Every token in the context window |
| Words can look at all words | When writing text, each token only looks at tokens before it |
| Softmax for attention weights | Softmax also makes the final next-token odds, and temperature divides the scores before it |

## TypeScript you will meet

- **`vectors.map((v) => ...)`**: one result per item, in the same order.
- **`Math.exp(x)`**: e to the power x (e is about 2.718).
- **`.reduce((a, b) => a + b, 0)`**: adds up an array, starting from 0.
- **`new Array(n).fill(0)`**: an array of `n` zeros.
- **Nested loops**: an outer loop over words, an inner loop over positions in each vector.
