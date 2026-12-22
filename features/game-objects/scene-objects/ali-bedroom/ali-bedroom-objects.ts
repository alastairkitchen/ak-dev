import { SceneObject } from "..";

// Desk -------------------------------------------------

const deskComputer: SceneObject = {
  sprite: "computer-blue",
  x: 196,
  y: 354,
  width: 64,
  height: 32,
};

const coffeeCup: SceneObject = {
  sprite: "red-cup",
  x: 156,
  y: 354,
  width: 32,
  height: 32,
};

const plant: SceneObject = {
  sprite: "plant-tall",
  x: 575,
  y: 65,
  width: 32,
  height: 64,
};

const pizza: SceneObject = {
  sprite: "pizza",
  x: 520,
  y: 230,
  width: 32,
  height: 32,
};

const fan: SceneObject = {
  sprite: "fan-1",
  frames: ["fan-1", "fan-2", "fan-3", "fan-4"],
  frameMs: 160,
  x: 523,
  y: 78,
  width: 14,
  height: 12,
};

export const aliBedroomSceneObjects = [
  deskComputer,
  coffeeCup,
  plant,
  pizza,
  fan,
];
