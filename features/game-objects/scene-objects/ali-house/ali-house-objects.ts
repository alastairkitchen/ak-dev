import { SceneObject } from "..";

// Book desk (left table) -------------------------------

const bookDeskBook: SceneObject = {
  sprite: "book-blue",
  x: 128,
  y: 206,
  width: 32,
  height: 32,
};

// Fireplace --------------------------------------------

const fireplaceFire: SceneObject = {
  sprite: "fire-1",
  frames: ["fire-1", "fire-2", "fire-3", "fire-4", "fire-5", "fire-6"],
  frameMs: [180, 140, 200, 160, 220, 150],
  x: 404,
  y: 92,
  width: 22,
  height: 6,
};

export const aliHouseSceneObjects = [bookDeskBook, fireplaceFire];
