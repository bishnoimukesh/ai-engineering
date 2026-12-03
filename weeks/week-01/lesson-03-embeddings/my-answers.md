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
