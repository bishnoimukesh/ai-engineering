# Week 1 review

Friday light review, about 1 hour: 6 quick questions (one per idea, all new examples), then the Week 1 system design question.

Answer in the chat as `r1: ...`, and add `sure` or `guess`.

## Quick questions

**r1. Odds (Lesson 1).** The training text is `a red car`, `a red bus`, `a blue car`. After "red", what are the odds of "car"? After "a", what are the odds of "red"?

**r2. Temperature 0 (Lesson 1).** `pickTop` gets `Map { "sun" => 3, "rain" => 3, "snow" => 1 }`. Which word does it return, and why?

**r3. BPE (Lesson 2).** The training text is `low low lower`. Which pair is merged first?
- a) `o w`
- b) `l o`
- c) `e r`
- d) `w e`

**r4. Two words of context (Lesson 2b).** The training text is `I like tea`, `I like coffee`, `you like tea`. At temperature 0, with 2 words of context, start from "I". What sentence comes out?

**r5. Cosine (Lesson 3).** What is `cosine([2, 0], [5, 0])`? What is `cosine([1, 1], [1, 0])`, to 2 decimal places?

**r6. Softmax (Lesson 4).** A word scores two others `[0, 2]`. Which one gets more attention, and roughly what weight (to 2 decimal places)?

## System design question

**An online shop wants AI-written product descriptions for its 50,000 products.** Each product has a name, a category, and a spec table (size, material, price, and so on). Today, writers take about 10 minutes per product.

Design the system. Using only Week 1 ideas, answer:

1. **Hallucination.** How could the model invent a wrong spec (a "waterproof" jacket that isn't)? What would you put in the request so it sticks to the real facts? How would you catch the ones that slip through?
2. **Temperature.** What temperature would you use, and why? What goes wrong at 0, and what goes wrong at 1?
3. **Tokens and cost.** The API charges per token. Roughly how would you estimate the cost of 50,000 descriptions? What makes one product cost more than another (think Lesson 2)?
4. **Context.** Some products have a 200-row spec table. What problem might that cause, and what would you do about it?
5. **The rollout.** How would you start small and check quality before running all 50,000?

Write 2 to 4 sentences per part, as `sd1: ...` to `sd5: ...`. There is no single right answer: I'll push back on anything that would break in production.
