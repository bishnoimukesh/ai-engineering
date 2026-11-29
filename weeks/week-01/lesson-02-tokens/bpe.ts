// Week 1, Lesson 2: a BPE tokenizer from scratch.
// Run it:  npm run lesson2
// Fill in the three TODO(human) parts, one at a time. Run after each one.

// ---------- The training text ----------
// The tokenizer learns which letter pairs are common in this text.
const text =
  "straw straw straw raw raw berry berry berry blueberry blueberry " +
  "strawberry strawberry cherry cherry her her";

// How many merges to learn. Each merge adds one new token to the vocabulary.
const NUM_MERGES = 8;

// A pair of neighbouring tokens, stored as one string: "e r" means "e" then "r".
// Why a string and not ["e", "r"]? Map compares array keys by reference,
// so two separate ["e", "r"] arrays would be two different keys.
type Pair = string;
const pairKey = (a: string, b: string): Pair => `${a} ${b}`;

// ---------- TODO 1: count neighbouring pairs ----------
// `words` is every word, split into its current tokens:
//   [["s","t","r","a","w"], ["r","a","w"], ...]
// Return how often each neighbouring pair appears, across all words.
// Pairs never cross a word boundary: "straw" "straw" does not make the pair "w s".
export function countPairs(words: string[][]): Map<Pair, number> {
  const counts = new Map<Pair, number>();
  for (const word of words) {
    for (let i = 0; i < word.length - 1; i++) {
      // TODO 1 (done): add 1 to the count of the pair (word[i], word[i + 1]).
      const key = pairKey(word[i], word[i + 1]);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return counts;
}

// ---------- Given: the most frequent pair ----------
// This is your pickTop from Lesson 1: `>` keeps the first pair on a tie.
function topPair(counts: Map<Pair, number>): Pair | undefined {
  let best: Pair | undefined;
  let bestCount = 0;
  for (const [pair, count] of counts) {
    if (count > bestCount) {
      best = pair;
      bestCount = count;
    }
  }
  return best;
}

// ---------- TODO 2: merge one pair inside a word ----------
// Replace every "a" followed by "b" with one token "a" + "b".
//   mergePair(["b","e","r","r","y"], "e", "r")  ->  ["b","er","r","y"]
//   mergePair(["r","r","r"], "r", "r")          ->  ["rr","r"]   (left to right, no overlap)
export function mergePair(tokens: string[], a: string, b: string): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < tokens.length) {
    // TODO 2 (done): merge `a` followed by `b`, else keep the token. Step by 2 or 1.
    if (i + 1 < tokens.length && tokens[i] === a && tokens[i + 1] === b) {
      out.push(a + b);
      i += 2;
    } else {
      out.push(tokens[i]);
      i += 1;
    }
  }
  return out;
}

// ---------- Given: training ----------
// Start from single letters. Repeat: count pairs, merge the top pair everywhere.
export function train(text: string, numMerges: number): [string, string][] {
  let words = text.split(" ").map((w) => [...w]); // [..."straw"] -> ["s","t","r","a","w"]
  const merges: [string, string][] = [];
  for (let step = 1; step <= numMerges; step++) {
    const counts = countPairs(words);
    const top = topPair(counts);
    if (!top) break;
    const [a, b] = top.split(" ");
    merges.push([a, b]);
    words = words.map((w) => mergePair(w, a, b));
    const sample = words.find((w) => w.join("") === "strawberry")!;
    console.log(
      `  merge ${step}: ${a} + ${b} -> ${a + b}`.padEnd(32) +
        `(seen ${counts.get(top)}x)   strawberry = ${sample.join(" | ")}`,
    );
  }
  return merges;
}

// ---------- TODO 3: tokenize a new word ----------
// Split the word into letters, then apply every learned merge, in the order learned.
export function encode(word: string, merges: [string, string][]): string[] {
  let tokens = [...word];
  // TODO 3 (done): apply every learned merge, in the order learned.
  for (const [a, b] of merges) {
    tokens = mergePair(tokens, a, b);
  }
  return tokens;
}

// ---------- Run the experiments ----------
function main() {
  console.log("\n== Step 1: pair counts on single letters (top 5) ==");
  const letters = text.split(" ").map((w) => [...w]);
  const first = countPairs(letters);
  if (first.size === 0) {
    console.log("  No counts yet. Finish TODO 1.");
    return;
  }
  [...first]
    .sort((x, y) => y[1] - x[1])
    .slice(0, 5)
    .forEach(([pair, n]) => console.log(`  ${pair.padEnd(5)} ${n}`));

  console.log("\n== Step 2: learn the merges ==");
  let merges: [string, string][];
  try {
    merges = train(text, NUM_MERGES);
  } catch (e) {
    console.log("  " + (e as Error).message);
    return;
  }

  // The vocabulary: every single letter, then every merged token, each with an ID number.
  const vocab = [...new Set([...text.replace(/ /g, "")])].sort();
  for (const [a, b] of merges) vocab.push(a + b);
  const idOf = new Map(vocab.map((tok, id) => [tok, id] as const));

  console.log("\n== Step 3: tokenize words ==");
  for (const word of ["strawberry", "straws", "raspberry"]) {
    const tokens = encode(word, merges);
    const ids = tokens.map((t) => idOf.get(t) ?? "?");
    console.log(`  ${word.padEnd(11)} tokens: ${tokens.join(" | ").padEnd(24)} ids: [${ids.join(", ")}]`);
  }

  console.log("\n== Step 4: what the model sees ==");
  const tokens = encode("strawberry", merges);
  console.log(`  You see:       strawberry  (${[..."strawberry"].filter((c) => c === "r").length} r's)`);
  console.log(`  The model sees: [${tokens.map((t) => idOf.get(t)).join(", ")}]`);
}

main();
