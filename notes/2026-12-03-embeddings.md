# Embeddings

Week 1, Lesson 3. 2026-12-03.

## In one line

Describe each word by the company it keeps, as a vector. Words with similar neighbours get vectors that point the same way.

## Words

- **Vector**: a list of numbers. Each position is a **dimension**.
- **Embedding**: a vector that stands for a word (or token). Similar words, similar vectors.
- **Dot product**: multiply position by position, then add up. Only positions where both are non-zero count.
- **Cosine similarity**: dot product divided by both lengths. Measures direction only, 0 to 1 for our counts.
- **Magnitude**: a vector's length, `Math.sqrt(dot(a, a))`.

## What I built (in `embeddings.ts`)

- `buildProfiles`: for each word, count the word before (`L:`) and after (`R:`).
- `dot` and `cosine`.

## What I learned

- In my own words: an embedding is a list of numbers that represents a word based on the words around it. Cat and dog scored 1.00 because they had identical neighbour patterns, so their vectors point in exactly the same direction.
- cat -> dog 1.00, bird 0.88, mat 0.50. The program was never told what a cat is.
- Distance and direction can disagree: [1, 2] is nearer to [2, 1], but points the same way as [2, 4]. For words, direction is what matters, because length only says how often a word appeared.
- mat, rug, fish, bone and seed all scored 1.00: same neighbour pattern, not the same meaning. A wider window ("ate the" vs "on the") or more data would split them.
- cosine([3, 0], [0, 5]) = 0: no shared neighbours at all.
- Raw dot product favours big vectors (like "the", seen 13 times). Cosine divides by the lengths, so it compares direction, not magnitude.
- Real LLMs learn their embeddings during training: hundreds to thousands of numbers per token. Cosine similarity comes back in Week 5 (vector search).
