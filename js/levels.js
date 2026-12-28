// Level data. See docs/SPEC.md §4 (Level Roster) and §6 (Maze and Level Data).
//
// Map symbols:
//   #  wall          .  floor        S  player start
//   *  item          D  locked door  T  Christmas tree (goal)
//   E  enemy spawn

export const LEVELS = [
  {
    id: 1,
    character: "Mouse",
    characterIcon: "🐭",
    item: "Cheese",
    itemIcon: "🧀",
    enemy: "Cat",
    enemyIcon: "🐱",
    timeLimit: 60, // seconds: 60 + 10 × (level − 1)
    enemySpeed: 2, // tiles per second (placeholder value)
    map: [
      "###############",
      "#S..........*.#",
      "#.###.#.###.#.#",
      "#.#*..#...#.#.#",
      "#.#.#####.#.#.#",
      "#...#.....#...#",
      "###.#.###.###.#",
      "#*.....E#.....#",
      "#######D#######",
      "#.....T.......#",
      "###############",
    ],
    enemyPaths: [[[1, 7], [7, 7]]], // waypoints [col, row]; patrols back and forth
  },
];
