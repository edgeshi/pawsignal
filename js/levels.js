const decodeSets = [
    [0, 2, 1],
    [5, 5, 5],
    [6, 3, 6],
    [7, 7, 1],
    [4, 0, 4],
  ],
  decodeAnswers = [0, 2, 6, 6, 7, 3, 4, 5];
const scenarioZones = [
  [
    ["Class", "busy classroom", "moves away", 2],
    ["Recess", "toys nearby", "keeps playing", 0],
    ["After School", "familiar person", "comes closer", 1],
  ],
  [
    ["Play Area", "toys nearby", "keeps playing", 0],
    ["New Park", "new dogs nearby", "moves away", 2],
    ["Break Area", "familiar person", "comes closer", 1],
  ],
  [
    ["Bus", "crowded", "moves away", 2],
    ["Park", "toys nearby", "keeps playing", 0],
    ["Home", "owner nearby", "comes closer", 1],
  ],
  [
    ["Morning", "owner nearby", "comes closer", 1],
    ["Walk", "toys nearby", "keeps playing", 0],
    ["Evening", "busy room", "moves away", 2],
  ],
  [
    ["Waiting Room", "new sounds", "moves away", 2],
    ["Checkup", "familiar caregiver", "comes closer", 1],
    ["Recovery", "favorite toy", "keeps playing", 0],
  ],
];
