# Context of two words

Week 1, Lesson 2b (part 1, the puzzle). 2026-11-30.

## In one line

If the model looks back 2 words instead of 1, it can tell the start of a sentence from the middle, and the temperature 0 loop goes away.

## Words

- **Context**: the words the model looks at to predict the next one. Lesson 1 used 1 word. Lesson 2b uses 2.
- **Context length**: how far back the model looks. Real LLMs look back thousands of tokens (the context window).
- **Sliding window**: after each new word, the oldest word in the context drops out and the new word comes in.
- **`<start>`**: a fake word before every sentence, so the first word also has 2 words before it.

## What I worked out

With 2 words of context, temperature 0 from "the":

```
<start> the -> cat     (cat 2, dog 1)
the cat     -> sat     (tie with ate, first seen)
cat sat     -> on
sat on      -> the
on the      -> mat     (tie with rug, first seen)
the mat     -> <end>
```

Result: **the cat sat on the mat**. In Lesson 1 this was my first wrong answer. With 1 word of context, "the" in the middle looked the same as "the" at the start, so it looped. With 2 words, "on the" and "<start> the" are different contexts.

## What tripped me up

- Reading a word that comes two steps later instead of the very next one ("cat sat" -> I said "the", but it's "on").
- Rows got easier when I looked at one context at a time, with the sentence and an arrow under it.

## Still open

- p2 guess: fewer NEW sentences at temperature 1, about 4 of 10. Check in Step 3.
