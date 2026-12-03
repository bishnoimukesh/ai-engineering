# Week 1, Lesson 3: Embeddings

About 75 minutes of lesson, then notes.

| Part | What you do | Time |
|---|---|---|
| 1 | The puzzle: predict, no code | 10 min |
| 2 | TODO 1: count each word's neighbours | 10 min |
| 3 | TODO 2: dot product | 10 min |
| 4 | TODO 3: cosine similarity | 15 min |
| 5 | Explain it back | 20 min |

Answer in the chat as `p1: ...`, `q2: ...`, and add `sure` or `guess`. Run with `npm run lesson3`.

## The problem (from Lesson 2b, q4)

A table of counts treats "cat" and "dog" as two unrelated strings. It can't know that `the dog sat on the ___` should end like `the cat sat on the ___`. A real model needs a way to know that some words are alike.

The trick is old (the linguist J. R. Firth, 1957): **"You shall know a word by the company it keeps."** Words that show up in the same places tend to mean similar things.

## Words you need

- **Vector**: a list of numbers, like `[2, 0, 1]`. Each position is a **dimension**.
- **Embedding**: a vector that stands for a word (or token). Similar words get similar vectors.
- **Profile** (our word for today): a word's neighbours and how often each appeared. We turn it into a vector.
- **Dot product**: multiply two vectors position by position, then add it all up. Big when both vectors are big in the same places.
- **Cosine similarity**: how much two vectors point the same way, from 0 (nothing shared) to 1 (same direction) for our counts. It ignores length.

## Part 1: The puzzle (predict before any code)

Training sentences:

```
the cat sat on the mat        the dog sat on the rug
the cat ate the fish          the dog ate the bone
a cat slept on the rug        a dog slept on the mat
the bird ate the seed         a bird sat on the fence
```

- **p1.** The program will describe each word by its neighbours, then find the most similar word. Which word will it say is closest to "cat": **dog**, **bird**, **mat** or **ate**? Why?
- **p2.** Three 2-number vectors:

  ```
  y
  4 |       b
  3 |
  2 |   a
  1 |       c
  0 +---------- x
    0   1   2
  a = [1, 2]    b = [2, 4]    c = [2, 1]
  ```

  Is **a** more similar to **b** or to **c**? There are two fair ways to answer. Say which one you used.

## Part 2: TODO 1, count each word's neighbours

In `embeddings.ts`, fill in `buildProfiles`. For each word, add 1 to the word right before it (`L:`) and 1 to the word right after it (`R:`). It's the same `get ?? 0` + 1 pattern as every lesson so far.

Run it. Step 1 prints the profiles of "cat" and "dog". Step 2 prints them as vectors.

## Part 3: TODO 2, dot product

Fill in `dot`. Example: `dot([1, 2, 3], [4, 0, 1]) = 1*4 + 2*0 + 3*1 = 7`.

Run it. Step 3 checks your dot against 7, then compares cat with dog and with mat.

## Part 4: TODO 3, cosine similarity

Fill in `cosine`:

```
cosine(a, b) = dot(a, b) / (length(a) * length(b))
length(a)    = Math.sqrt(dot(a, a))
```

Dividing by the lengths removes size, so only direction is left. Run it. Step 4 lists the nearest words to cat, bird, mat and ate. Compare with your p1 and p2.

## Part 5: Explain it back

- **q1.** In your own words: what is an embedding, and why did "cat" and "dog" come out the same?
- **q2.** "mat", "fish", "bone" and "seed" all score 1.00 with each other. Does the program think a fish is a kind of mat? Why did this happen, and what would fix it?
- **q3.** By hand: `cosine([3, 0], [0, 5])`. What does that number mean for two words?
- **q4.** "the" appears 13 times, far more than any other word. Why would raw dot product make "the" look similar to almost everything, and how does cosine fix that?

## How this maps to a real LLM

| Our embeddings | A real LLM's embeddings |
|---|---|
| Counted from neighbours | Learned during training (the model adjusts the numbers until its predictions get better) |
| 25 numbers, mostly 0 | Hundreds to thousands of numbers, mostly not 0 |
| One vector per word | One vector per token (Lesson 2) |
| Close vectors mean similar words | Same idea |
| Cosine similarity | Same: used for search in Week 5 (vector search, RAG) |

## TypeScript you will meet

- **`"L:" + words[i - 1]`**: one string key that holds both the side and the word, so "the" before and "the" after are different dimensions.
- **`flatMap`**: maps each item to an array, then joins all the arrays into one.
- **`dims.map((d) => profile.get(d) ?? 0)`**: builds the vector in a fixed order, with 0 where the neighbour never appeared.
- **`Math.sqrt(x)`**: square root.
- **`as const`** on `[w, score]`: tells TypeScript it's a fixed pair (a tuple), not a loose array.
