// Level catalogue for Lantern Row. Coordinates live in the shared
// 560 x 420 picture space both panels are drawn in; x/y is the centre of
// a difference and r is how forgiving a click there may be.
export const PICTURE_W = 560;
export const PICTURE_H = 420;

export const LEVELS = [
  {
    id: "lantern-row",
    name: "Lantern Row",
    place: "A night-market lane strung with paper lanterns",
    seconds: 180,
    hints: 3,
    diffs: [
      { id: "moon", x: 492, y: 52, r: 30, label: "The moon wears a crescent in the twin" },
      { id: "lantern-teal", x: 150, y: 96, r: 27, label: "One lantern changed from coral to teal" },
      { id: "lantern-gone", x: 402, y: 84, r: 27, label: "A gold lantern is missing from the string" },
      { id: "sign", x: 96, y: 196, r: 34, label: "The noodle sign lost its steam curls" },
      { id: "cat", x: 318, y: 330, r: 30, label: "The market cat moved to the other crate" },
      { id: "umbrella", x: 452, y: 238, r: 36, label: "The parasol turned from red to violet" },
      { id: "dumplings", x: 206, y: 300, r: 32, label: "A dumpling vanished from the steamer" },
    ],
  },
  {
    id: "harbor-dawn",
    name: "Harbor at First Light",
    place: "Fishing boats, gulls and a striped lighthouse",
    seconds: 190,
    hints: 3,
    diffs: [
      { id: "sun", x: 96, y: 74, r: 32, label: "The sun shrank behind a cloud bank" },
      { id: "lighthouse-band", x: 478, y: 150, r: 32, label: "A lighthouse stripe changed colour" },
      { id: "gull", x: 300, y: 66, r: 28, label: "One gull flew out of the flock" },
      { id: "sail", x: 190, y: 216, r: 38, label: "The big sail gained a gold patch" },
      { id: "buoy", x: 392, y: 330, r: 28, label: "The buoy swapped red for green" },
      { id: "flag", x: 336, y: 168, r: 28, label: "The harbour flag points the other way" },
      { id: "crates", x: 84, y: 344, r: 32, label: "A fish crate is missing from the pier" },
      { id: "reflection", x: 252, y: 366, r: 34, label: "A boat reflection lost its mast line" },
    ],
  },
  {
    id: "glasshouse",
    name: "Glasshouse Morning",
    place: "A botanical dome of palms, orchids and mist",
    seconds: 200,
    hints: 3,
    diffs: [
      { id: "dome-pane", x: 404, y: 70, r: 32, label: "One glass pane turned amber" },
      { id: "butterfly", x: 140, y: 128, r: 28, label: "A butterfly changed from blue to orange" },
      { id: "orchid", x: 452, y: 252, r: 30, label: "An orchid bloom is missing" },
      { id: "palm-frond", x: 226, y: 104, r: 36, label: "The tall palm lost a frond" },
      { id: "watering-can", x: 330, y: 352, r: 30, label: "The watering can turned copper" },
      { id: "frog", x: 118, y: 336, r: 28, label: "The pond frog hopped to a new lily" },
      { id: "signpost", x: 282, y: 262, r: 30, label: "The plant label shows a different leaf" },
      { id: "mist", x: 492, y: 356, r: 34, label: "A mist sprinkler stopped spraying" },
    ],
  },
  {
    id: "alpine-village",
    name: "Alpine Village",
    place: "Snowy chalets under a cable car and pine ridge",
    seconds: 210,
    hints: 3,
    diffs: [
      { id: "cable-car", x: 356, y: 92, r: 34, label: "The cable car turned from red to blue" },
      { id: "chimney-smoke", x: 128, y: 168, r: 30, label: "Chimney smoke curls the other way" },
      { id: "window", x: 238, y: 258, r: 28, label: "One chalet window went dark" },
      { id: "pine-snow", x: 478, y: 214, r: 34, label: "A pine lost its cap of snow" },
      { id: "sled", x: 168, y: 356, r: 32, label: "The sled changed from wood to crimson" },
      { id: "snowman-scarf", x: 420, y: 330, r: 30, label: "The snowman's scarf changed colour" },
      { id: "peak-flag", x: 84, y: 66, r: 28, label: "A summit flag appeared on the peak" },
      { id: "lamp", x: 312, y: 300, r: 28, label: "The village lamp is unlit in the twin" },
      { id: "footprints", x: 262, y: 384, r: 32, label: "Footprints in the snow stop early" },
    ],
  },
  {
    id: "oasis-camp",
    name: "Oasis Caravan Camp",
    place: "Tents, palms and camels around a desert pool",
    seconds: 220,
    hints: 3,
    diffs: [
      { id: "tent-stripe", x: 150, y: 238, r: 38, label: "A tent stripe changed from teal to rust" },
      { id: "camel-saddle", x: 402, y: 262, r: 36, label: "The lead camel's saddle blanket changed" },
      { id: "palm-dates", x: 482, y: 132, r: 32, label: "A cluster of dates is missing" },
      { id: "jar", x: 262, y: 348, r: 28, label: "One clay jar lost its painted band" },
      { id: "bird", x: 96, y: 84, r: 28, label: "A desert bird joined the sky" },
      { id: "pool-lily", x: 336, y: 366, r: 30, label: "A pool flower opened in the twin" },
      { id: "rug", x: 196, y: 330, r: 34, label: "The camp rug pattern flipped" },
      { id: "sun-disc", x: 452, y: 56, r: 30, label: "The sun gained a ring of haze" },
      { id: "lantern-post", x: 66, y: 292, r: 28, label: "The camp lantern went out" },
    ],
  },
  {
    id: "coral-reef",
    name: "Coral Reef Dive",
    place: "A diver, a turtle and a garden of coral fans",
    seconds: 240,
    hints: 4,
    diffs: [
      { id: "turtle-shell", x: 392, y: 150, r: 40, label: "The turtle's shell pattern changed" },
      { id: "clownfish", x: 150, y: 262, r: 30, label: "A clownfish is missing from the anemone" },
      { id: "diver-tank", x: 226, y: 128, r: 34, label: "The diver's tank changed colour" },
      { id: "bubbles", x: 282, y: 66, r: 30, label: "A bubble trail lost its biggest bubble" },
      { id: "starfish", x: 96, y: 366, r: 30, label: "The starfish turned from orange to pink" },
      { id: "coral-fan", x: 478, y: 300, r: 36, label: "A coral fan changed from violet to gold" },
      { id: "seahorse", x: 330, y: 300, r: 28, label: "The seahorse faces the other way" },
      { id: "anchor", x: 452, y: 382, r: 32, label: "The old anchor lost its rope" },
      { id: "jellyfish", x: 84, y: 110, r: 32, label: "A jellyfish drifted into the scene" },
      { id: "ray", x: 250, y: 356, r: 38, label: "The ray on the sand gained spots" },
    ],
  },
];

export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
}
