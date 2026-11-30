# Week 1, Lesson 2b: Look back 2 words

About 45 minutes. Short lesson: one change to your Lesson 1 model, and a lot to see.

| Part | What you do | Time |
|---|---|---|
| 1 | The puzzle: predict, no code | 10 min |
| 2 | TODO 1: train with 2 words of context | 10 min |
| 3 | TODO 2: slide the window | 10 min |
| 4 | Explain it back | 15 min |

Answer in the chat as `p1: ...`, `q2: ...`, and add `sure` or `guess`. Run with `npm run lesson2b`.

## Words you need

- **Context**: the words the model looks at to predict the next one. In Lesson 1, the context was 1 word. Today it's 2.
- **Context length**: how many words (or tokens) back the model looks. Real LLMs look back thousands of tokens. That limit is the **context window** from Lesson 2.
- **Sliding window**: after each new word, the context moves one step forward. The oldest word drops out and the new word comes in.
- **`<start>`**: a fake word placed before every sentence, so the first real word also has 2 words before it.

## The change

Lesson 1 asked: "after **the**, what comes next?"
Lesson 2b asks: "after **on the**, what comes next?"

Same training sentences:

```
the cat sat on the mat
the dog sat on the rug
the cat ate the fish
a dog ate the bone
```

## Part 1: The puzzle (predict before any code)

- **p1.** At temperature 0, start from "the". The model now looks at the 2 previous words. What sentence comes out? (In Lesson 1 it was `the cat sat on the cat sat on the cat sat on`.)
- **p2.** At temperature 1, Lesson 1 gave 9 NEW sentences out of 10. With 2 words of context, will you get more NEW sentences, fewer, or about the same? Why?

## Part 2: TODO 1, train with 2 words of context

In `two-words.ts`, fill in `train2`. It's your Lesson 1 `train`, but the key is the 2 words before `next`: `contextKey(words[i - 2], words[i - 1])`.

Run it. Step 1 prints what follows 4 different contexts.

## Part 3: TODO 2, slide the window

In `generate2`, after a new word is added, move the window forward:

```
before:   prev = "sat"   current = "on"     next = "the"
after:    prev = "on"    current = "the"
```

Two lines. The order matters: try it the wrong way round once and see what happens.

Run it. Step 2 is the temperature 0 sentence (check p1). Step 3 is 10 temperature 1 sentences, with a count of NEW ones (check p2).

## Part 4: Explain it back

- **q1.** In your own words: why did the temperature 0 loop disappear?
- **q2.** List every sentence this model can write starting from "the". How many are NEW (in none of the 4 training sentences)?
- **q3.** Imagine looking back 5 words instead of 2, with the same 4 training sentences. Most 5-word contexts were seen only once. What would the model mostly do?
- **q4.** Real LLMs look back thousands of tokens. A table of counts can't work for that: almost every long context would be "(never seen)". What does a real model need instead?

## How this maps to a real LLM

| Our model | A real LLM |
|---|---|
| Looks back 1 or 2 words | Looks back thousands of tokens |
| Table of counts: an unseen context means no answer | Neural network: can handle contexts it never saw (Lessons 3 and 4) |
| More context means more copying | More context, plus huge training data, gives fluent text that isn't just copying |

## TypeScript you will meet

- **`[START, ...sentence.split(" "), END]`**: spread the words between the two fake words.
- **`let prev = START; let current = firstWord;`**: two variables that move together. Updating them in the wrong order makes both hold the same word.
