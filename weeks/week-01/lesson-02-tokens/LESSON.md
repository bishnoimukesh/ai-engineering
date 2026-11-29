# Week 1, Lesson 2: Tokens

About 75 minutes of lesson, then notes.

| Part | What you do | Time |
|---|---|---|
| 1 | The puzzle: predict, no code | 10 min |
| 2 | TODO 1: count pairs | 10 min |
| 3 | TODO 2: merge a pair | 20 min |
| 4 | TODO 3: tokenize a new word | 10 min |
| 5 | Explain it back | 15 min |

Answer in the chat as `p1: ...`, `q2: ...`, and add `sure` or `guess`. Run with `npm run lesson2`.

## Words you need

- **Token**: the piece of text an LLM reads or writes in one step. In Lesson 1, one token was one word. In real LLMs, a token is often a piece of a word, like `straw` or `berry`.
- **Tokenizer**: the program that splits text into tokens before the model sees it, and joins tokens back into text after.
- **Vocabulary**: the fixed list of every token the tokenizer knows.
- **Token ID**: the position of a token in the vocabulary, a plain number. The model never sees text, only these numbers.
- **BPE (byte pair encoding)**: a way to build the vocabulary. Start from single letters. Find the most common pair of neighbouring tokens, merge it into one new token, and repeat.
- **Merge**: one step of BPE. The pair `e` + `r` becomes the new token `er`.

## Part 1: The puzzle (predict before any code)

A well-known failure: ask an LLM "how many r's are in strawberry?" and it often answers **2**. A human sees 3 at a glance. Today you find out why.

This is the text the tokenizer learns from:

| word | times |
|---|---|
| straw | 3 |
| raw | 2 |
| berry | 3 |
| blueberry | 2 |
| strawberry | 2 |
| cherry | 2 |
| her | 2 |

- **p1.** BPE starts from single letters. Which pair of neighbouring letters appears most often in this text, and how many times? Pairs stay inside a word.
- **p2.** After 8 merges, how many tokens do you think "strawberry" will be split into?
- **p3.** The model receives "strawberry" as a short list of numbers, like `[19, 17]`. Can it count the r's from that? Why or why not?

## Part 2: TODO 1, count pairs

In `bpe.ts`, fill in `countPairs`. It's the same pattern as `train()` in Lesson 1, but the key is a pair. Run it. Step 1 prints the top 5 pairs. Compare with your p1.

## Part 3: TODO 2, merge a pair

Fill in `mergePair`. Walk the tokens left to right with an index `i`:

```
tokens:  b   e   r   r   y          merge e + r
         i=0 -> "b" is not "e"  -> push "b",  i = 1
         i=1 -> "e","r" match   -> push "er", i = 3
         i=3 -> "r" then "y"    -> push "r",  i = 4
         i=4 -> "y" (last one)  -> push "y",  i = 5, stop
result:  b   er  r   y
```

Careful: `tokens[i + 1]` doesn't exist on the last token. Check that `i + 1` is still inside the array.

Run it. Step 2 prints all 8 merges and how "strawberry" changes after each one. Compare with your p2.

## Part 4: TODO 3, tokenize a new word

Fill in `encode`: apply every learned merge to a new word, in the order they were learned. Run it. Step 3 tokenizes 3 words, and Step 4 shows what the model sees. Compare with your p3.

## Part 5: Explain it back

- **q1.** In your own words: why do LLMs struggle to count the r's in "strawberry"?
- **q2.** "raspberry" got a `?` for one token. Why? Real tokenizers (like GPT-2's) start from bytes, not letters. Why does that fix it?
- **q3.** Without running it, how many tokens will "strawberries" be? Write them out. Then add it to the list in Step 3 and check.
- **q4.** APIs charge per token. Two words have the same number of letters. Why might the one the tokenizer rarely saw cost more?

## How this maps to a real LLM

| Our tokenizer | A real tokenizer |
|---|---|
| 8 merges | tens of thousands of merges |
| Starts from letters | Starts from bytes, so any text works |
| Trained on 16 words | Trained on a huge amount of text |
| Splits on spaces first | Also splits on spaces, punctuation and more first |
| Same idea: merge the most common pair, repeat | Same idea |

## TypeScript you will meet

- **`[..."straw"]`**: spreading a string gives an array of its characters: `["s","t","r","a","w"]`.
- **`` `${a} ${b}` ``**: a template literal. It builds a string with values inside.
- **Why the pair is a string**: a `Map` compares array keys by reference, so `["e","r"]` and another `["e","r"]` are two different keys. The string `"e r"` is the same key every time.
- **`const [a, b] = top.split(" ")`**: splits `"e r"` into `["e","r"]` and unpacks both at once.
- **`Pair | undefined`**: a union type. The value is either a `Pair` or `undefined`.
- **`new Set(array)`**: keeps each value only once. `[...new Set(x)]` turns it back into an array.
- **`while (i < tokens.length)`**: a loop where you move `i` yourself, so you can step by 1 or by 2.
