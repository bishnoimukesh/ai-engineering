// Week 1, Lesson 3: embeddings from scratch.
// Run it:  npm run lesson3
// Fill in the three TODO(human) parts, one at a time. Run after each one.

// ---------- The training data ----------
// Lesson 1's sentences, plus a few more, so cat, dog and bird show up in similar places.
const corpus: string[] = [
  "the cat sat on the mat",
  "the dog sat on the rug",
  "the cat ate the fish",
  "the dog ate the bone",
  "a cat slept on the rug",
  "a dog slept on the mat",
  "the bird ate the seed",
  "a bird sat on the fence",
];

// ---------- The idea ----------
// Describe each word by its neighbours: which words come right before it (L:)
// and right after it (R:), and how often.
//   "cat" -> { "L:the": 2, "L:a": 1, "R:sat": 1, "R:ate": 1, "R:slept": 1 }
// Two words with similar neighbours get similar descriptions.
type Profile = Map<string, number>;

// ---------- TODO 1: count each word's neighbours ----------
export function buildProfiles(sentences: string[]): Map<string, Profile> {
  const profiles = new Map<string, Profile>();
  for (const sentence of sentences) {
    const words = ["<start>", ...sentence.split(" "), "<end>"];
    // Skip the fake words: only real words get a profile.
    for (let i = 1; i < words.length - 1; i++) {
      const profile = profiles.get(words[i]) ?? new Map<string, number>();
      const before = "L:" + words[i - 1];
      const after = "R:" + words[i + 1];
      // TODO(human): add 1 to `before` and add 1 to `after` in `profile`,
      // then store `profile` back in `profiles` under words[i]. 3 lines.
      profile.set(before, (profile.get(before) ?? 0) + 1);
      profile.set(after, (profile.get(after) ?? 0) + 1);
      profiles.set(words[i], profile);
    }
  }
  return profiles;
}

// ---------- Given: turn profiles into vectors ----------
// A vector is just a list of numbers. Every word gets one number per possible
// neighbour ("dimension"), in the same fixed order, with 0 where it never happened.
function toVectors(profiles: Map<string, Profile>): { dims: string[]; vectors: Map<string, number[]> } {
  const dims = [...new Set([...profiles.values()].flatMap((p) => [...p.keys()]))].sort();
  const vectors = new Map<string, number[]>();
  for (const [word, profile] of profiles) {
    vectors.set(word, dims.map((d) => profile.get(d) ?? 0));
  }
  return { dims, vectors };
}

// ---------- TODO 2: dot product ----------
// Multiply the two vectors position by position, then add it all up.
//   dot([1, 2, 3], [4, 0, 1])  =  1*4 + 2*0 + 3*1  =  7
// Both vectors have the same length.
export function dot(a: number[], b: number[]): number {
  // TODO(human): 2 to 4 lines.
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += a[i] * b[i];
  }
  return sum;
  // throw new Error("TODO(human): dot");
}

// ---------- TODO 3: cosine similarity ----------
// How much two vectors point the same way, from -1 to 1 (our counts are never
// negative, so 0 to 1 here). It ignores length: [1, 2] and [2, 4] score 1.
//   cosine(a, b) = dot(a, b) / (length(a) * length(b))
//   length(a)    = Math.sqrt(dot(a, a))
export function cosine(a: number[], b: number[]): number {
  // TODO(human): 1 to 3 lines, using your dot().
  const dotProduct = dot(a, b);
  const lengthA = Math.sqrt(dot(a, a));
  const lengthB = Math.sqrt(dot(b, b));
  return dotProduct / (lengthA * lengthB);
}

// ---------- Run the experiments ----------
function main() {
  const profiles = buildProfiles(corpus);

  console.log("\n== Step 1: the neighbours of 'cat' and 'dog' ==");
  if (profiles.size === 0) {
    console.log("  No profiles yet. Finish TODO 1.");
    return;
  }
  for (const w of ["cat", "dog"]) {
    const shown = [...profiles.get(w)!].map(([k, n]) => `${k} ${n}`).join(", ");
    console.log(`  ${w.padEnd(4)} ${shown}`);
  }

  const { dims, vectors } = toVectors(profiles);
  console.log(`\n== Step 2: as vectors (${dims.length} numbers each) ==`);
  for (const w of ["cat", "dog", "mat"]) console.log(`  ${w.padEnd(4)} [${vectors.get(w)!.join(", ")}]`);

  console.log("\n== Step 3: dot products ==");
  try {
    console.log(`  dot([1,2,3], [4,0,1]) = ${dot([1, 2, 3], [4, 0, 1])}   (should be 7)`);
    console.log(`  dot(cat, dog)         = ${dot(vectors.get("cat")!, vectors.get("dog")!)}`);
    console.log(`  dot(cat, mat)         = ${dot(vectors.get("cat")!, vectors.get("mat")!)}`);
  } catch (e) {
    console.log("  " + (e as Error).message);
    return;
  }

  console.log("\n== Step 4: nearest words by cosine ==");
  try {
    console.log(`  cosine([1,2], [2,4]) = ${cosine([1, 2], [2, 4]).toFixed(2)}   (should be 1.00)`);
    for (const target of ["cat", "bird", "mat", "ate"]) {
      const ranked = [...vectors.keys()]
        .filter((w) => w !== target)
        .map((w) => [w, cosine(vectors.get(target)!, vectors.get(w)!)] as const)
        .sort((x, y) => y[1] - x[1])
        .slice(0, 4);
      console.log(`  ${target.padEnd(5)} -> ${ranked.map(([w, c]) => `${w} ${c.toFixed(2)}`).join(",  ")}`);
    }
  } catch (e) {
    console.log("  " + (e as Error).message);
  }
}

main();
