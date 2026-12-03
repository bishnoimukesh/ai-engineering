# Lesson 3: my answers

## Part 1: the puzzle

**p1.** Which word will the program say is closest to "cat"?
- My answer: **dog**. Cat and dog fill all 3 blanks (`the ___ sat`, `the ___ ate`, `a ___ slept`): they appear in the same sentence patterns and have similar neighbouring words.

**p2.** a = [1, 2], b = [2, 4], c = [2, 1]. Is a more similar to b or c?
- My answer: **by distance, c; by direction, b**.
- Distance a-c is about 1.41, a-b about 2.24. But b is exactly 2 x a, so it points the same way. Cosine judges by direction.

## Part 2: TODO 1, buildProfiles

```ts
profile.set(before, (profile.get(before) ?? 0) + 1);
profile.set(after, (profile.get(after) ?? 0) + 1);
profiles.set(words[i], profile);
```

cat and dog have identical profiles: `L:the 2, R:sat 1, R:ate 1, L:a 1, R:slept 1`.

## Part 3: TODO 2, dot

```ts
let sum = 0;
for (let i = 0; i < a.length; i++) {
  sum += a[i] * b[i];
}
return sum;
```

dot(cat, dog) = 8, dot(cat, mat) = 4. Only positions where both are non-zero add anything: cat and dog share 5 neighbours, cat and mat share only `L:the` (2 x 2 = 4).

## Part 4: TODO 3, cosine

```ts
const dotProduct = dot(a, b);
const lengthA = Math.sqrt(dot(a, a));
const lengthB = Math.sqrt(dot(b, b));
return dotProduct / (lengthA * lengthB);
```

Nearest words: cat -> dog 1.00, bird 0.88, mat 0.50. bird -> cat 0.88, dog 0.88. mat -> rug, fish, bone, seed all 1.00. Matches my p1 (dog) and p2 (direction: [1,2] and [2,4] score 1.00).

## Part 5: explain it back

**q1.** What is an embedding, and why did cat and dog score 1.00?
- My answer: An embedding is a list of numbers that represents a word based on the words around it. Cat and dog scored 1.00 because they appeared in the same sentence patterns and had identical neighbouring-word patterns, so their vectors point in exactly the same direction.
- Note: ours are counted from neighbours. A real LLM learns its embedding numbers during training, but the idea "similar words, similar vectors" is the same.

**q2.** mat, rug, fish, bone and seed all score 1.00. Does the program think a fish is a kind of mat?
- My answer: They all score 1.00 because their vectors point in exactly the same direction; like p2, cosine measures direction, not distance (fish [1, 1] is half of mat [2, 2]). The program isn't wrong: it only knows the neighbour patterns it was given, not what the words mean. More context would help, like a wider window that sees the words before the neighbours.
- Note: with 2 words to the left, fish comes after "ate the" and mat after "on the", so they would split. More varied training data helps too.

**q3.** cosine([3, 0], [0, 5]) by hand.
- My answer: dot = 3x0 + 0x5 = 0. Lengths: sqrt(9) = 3 and sqrt(25) = 5. Cosine = 0 / (3 x 5) = **0**. The vectors are perpendicular: no directional similarity.
- For words: 0 means they share no neighbours at all.

**q4.** Why would raw dot product make "the" look similar to almost everything, and how does cosine fix it?
- My answer: "the" has large numbers in its vector, which produce large dot products with almost any word. Cosine divides by both vector lengths, so it compares direction rather than magnitude, just like in p2.

**Lesson 3 passed.**
