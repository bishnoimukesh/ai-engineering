// Week 1, Lesson 4: attention, the intuition, from scratch.
// Run it:  npm run lesson4
// Fill in the three TODO(human) parts, one at a time. Run after each one.

// ---------- Hand-made embeddings ----------
// 3 dimensions, each with a meaning we picked ourselves:
//   [ nature, money, grammar ]
// (A real model learns hundreds of dimensions, and they don't have names.)
const embeddings = new Map<string, number[]>([
  ["the", [0, 0, 1]],
  ["river", [3, 0, 0]],
  ["money", [0, 3, 0]],
  ["bank", [1, 1, 0]], // half nature, half money: the word alone is ambiguous
]);

// Your dot product from Lesson 3.
function dot(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
  return sum;
}

function cosine(a: number[], b: number[]): number {
  return dot(a, b) / (Math.sqrt(dot(a, a)) * Math.sqrt(dot(b, b)));
}

// ---------- TODO 1: scores ----------
// How relevant is each word in the sentence to the `focus` word?
// Score = dot(focus vector, word vector). One score per word, in sentence order.
//   scores([1,1,0], [[0,0,1], [3,0,0], [1,1,0]])  ->  [0, 3, 2]
export function scores(focus: number[], vectors: number[][]): number[] {
  // TODO(human): 1 line with .map(), using dot().
  return vectors.map((v) => dot(focus, v));
  // throw new Error("TODO(human): scores");
}

// ---------- TODO 2: softmax ----------
// Turn any scores (even negative ones) into weights that are all positive and add up to 1.
//   1. e^score for each score:  Math.exp(score)
//   2. divide each by the total of step 1
//   softmax([0, 0])  ->  [0.5, 0.5]
export function softmax(xs: number[]): number[] {
  // TODO(human): 3 to 4 lines.
  const expScores = xs.map((x) => Math.exp(x));
  const total = expScores.reduce((sum, val) => sum + val, 0);
  return expScores.map((x) => x / total);
  // throw new Error("TODO(human): softmax");
}

// ---------- TODO 3: weighted sum ----------
// Blend the word vectors together, using the weights.
//   weightedSum([0.25, 0.75], [[4, 0], [0, 4]])  ->  [1, 3]
// Start with a vector of zeros, then for every word add weight * vector, position by position.
export function weightedSum(weights: number[], vectors: number[][]): number[] {
  const out: number[] = new Array(vectors[0].length).fill(0); // [0, 0, 0]
  // TODO(human): 2 nested loops (words, then positions). 3 to 5 lines.
  for (let i = 0; i < vectors.length; i++) {
    for (let j = 0; j < vectors[i].length; j++) {
      out[j] += weights[i] * vectors[i][j];
    }
  }
  return out;
  //throw new Error("TODO(human): weightedSum");
}

// ---------- Given: one attention step for one word ----------
function attend(sentence: string[], focusWord: string) {
  const vectors = sentence.map((w) => embeddings.get(w)!);
  const focus = embeddings.get(focusWord)!;
  const s = scores(focus, vectors);
  const w = softmax(s);
  const updated = weightedSum(w, vectors);
  return { s, w, updated };
}

const fmt = (xs: number[]) => "[" + xs.map((x) => x.toFixed(2)).join(", ") + "]";

// ---------- Run the experiments ----------
function main() {
  const sentences = [
    ["the", "river", "bank"],
    ["the", "money", "bank"],
  ];
  console.log(`\nBefore attention, "bank" is ${fmt(embeddings.get("bank")!)} in BOTH sentences.`);

  const results: number[][] = [];
  for (const sentence of sentences) {
    console.log(`\n== "${sentence.join(" ")}": how "bank" looks at each word ==`);
    let r;
    try {
      r = attend(sentence, "bank");
    } catch (e) {
      console.log("  " + (e as Error).message);
      return;
    }
    sentence.forEach((word, i) => {
      console.log(`  ${word.padEnd(6)} score ${r.s[i].toFixed(2).padStart(5)}   weight ${r.w[i].toFixed(2)}`);
    });
    console.log(`  -> new "bank" = ${fmt(r.updated)}   [nature, money, grammar]`);
    results.push(r.updated);
  }

  console.log("\n== Did the two banks become different? ==");
  const before = embeddings.get("bank")!;
  console.log(`  cosine(bank, bank) before attention: ${cosine(before, before).toFixed(2)}`);
  console.log(`  cosine(river bank, money bank) after: ${cosine(results[0], results[1]).toFixed(2)}`);
  console.log(`  cosine(river bank, river): ${cosine(results[0], embeddings.get("river")!).toFixed(2)}`);
  console.log(`  cosine(money bank, money): ${cosine(results[1], embeddings.get("money")!).toFixed(2)}`);
}

main();
