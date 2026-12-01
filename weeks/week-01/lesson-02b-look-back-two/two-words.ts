// Week 1, Lesson 2b: the Lesson 1 model, but it looks back 2 words instead of 1.
// Run it:  npm run lesson2b
// Fill in the two TODO(human) parts. Run after each one.

const corpus: string[] = [
  "the cat sat on the mat",
  "the dog sat on the rug",
  "the cat ate the fish",
  "a dog ate the bone",
];

const START = "<start>"; // a fake word before every sentence, so the first word also has 2 words before it
const END = "<end>";

// The context is now the 2 previous words, joined into one string key: "on the".
// counts.get("on the") -> Map { "mat" => 1, "rug" => 1 }
type Counts = Map<string, Map<string, number>>;
const contextKey = (w1: string, w2: string) => `${w1} ${w2}`;

// ---------- TODO 1: training with 2 words of context ----------
export function train2(sentences: string[]): Counts {
  const counts: Counts = new Map();
  for (const sentence of sentences) {
    const words = [START, ...sentence.split(" "), END];
    // Start at i = 2, so words[i - 2] and words[i - 1] always exist.
    for (let i = 2; i < words.length; i++) {
      const next = words[i];
      // TODO 1 (done): count `next` after the 2 words before it.
      const key = contextKey(words[i - 2], words[i - 1]);
      const inner = counts.get(key) ?? new Map<string, number>();
      inner.set(next, (inner.get(next) ?? 0) + 1);
      counts.set(key, inner);
    }
  }
  return counts;
}

// ---------- Given: your pickers from Lesson 1 ----------
function pickTop(options: Map<string, number>): string {
  let best = "";
  let bestCount = -1;
  for (const [word, count] of options) {
    if (count > bestCount) {
      best = word;
      bestCount = count;
    }
  }
  return best;
}

function pickByOdds(options: Map<string, number>, random: () => number): string {
  let total = 0;
  for (const count of options.values()) total += count;
  let point = random() * total;
  for (const [word, count] of options) {
    point -= count;
    if (point < 0) return word;
  }
  return [...options.keys()].at(-1)!;
}

// ---------- TODO 2: generate with a sliding window of 2 words ----------
export function generate2(
  counts: Counts,
  firstWord: string,
  pick: (options: Map<string, number>) => string,
  maxWords = 12,
): string {
  const out = [firstWord];
  let prev = START; // the word 2 back
  let current = firstWord; // the word 1 back
  while (out.length < maxWords) {
    const options = counts.get(contextKey(prev, current));
    if (!options) break;
    const next = pick(options);
    if (next === END) break;
    out.push(next);
    // TODO(human): slide the window one word forward.
    // After this, `prev` and `current` must be the last 2 words of `out`. 2 lines.
    // Careful with the order.
    throw new Error("TODO(human): slide the window");
  }
  return out.join(" ");
}

// ---------- Given: a repeatable "random" (same as Lesson 1) ----------
function seededRandom(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Run the experiments ----------
function main() {
  const counts = train2(corpus);

  console.log("\n== Step 1: what follows each context? ==");
  if (counts.size === 0) {
    console.log("  No counts yet. Finish TODO 1.");
    return;
  }
  for (const ctx of [`${START} the`, "the cat", "on the", "ate the"]) {
    const options = counts.get(ctx);
    const shown = options ? [...options].map(([w, n]) => `${w} ${n}`).join(", ") : "(never seen)";
    console.log(`  "${ctx}"`.padEnd(18) + `-> ${shown}`);
  }

  console.log("\n== Step 2: temperature 0 ==");
  try {
    console.log("  " + generate2(counts, "the", pickTop));
  } catch (e) {
    console.log("  " + (e as Error).message);
    return;
  }

  console.log("\n== Step 3: temperature 1, 10 tries ==");
  const random = seededRandom(42);
  let fresh = 0;
  for (let i = 0; i < 10; i++) {
    const s = generate2(counts, "the", (o) => pickByOdds(o, random));
    const isNew = !corpus.includes(s);
    if (isNew) fresh++;
    console.log(`  ${isNew ? "NEW " : "seen"}  ${s}`);
  }
  console.log(`  -> ${fresh} of 10 are NEW (Lesson 1, looking back 1 word: 9 of 10)`);
}

main();
