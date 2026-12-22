import { SceneObject } from "..";

// Left table -------------------------------------------

const leftTableBook: SceneObject = {
  sprite: "book-red",
  x: 160,
  y: 392,
  width: 32,
  height: 32,
};

// Fireplace --------------------------------------------

const fireplaceFire: SceneObject = {
  sprite: "alex-fire-1",
  frames: [
    "alex-fire-1",
    "alex-fire-2",
    "alex-fire-3",
    "alex-fire-4",
    "alex-fire-5",
    "alex-fire-6",
  ],
  frameMs: [170, 210, 140, 190, 150, 220],
  x: 244,
  y: 74,
  width: 24,
  height: 10,
};

export const alexHouseSceneObjects = [leftTableBook, fireplaceFire];
