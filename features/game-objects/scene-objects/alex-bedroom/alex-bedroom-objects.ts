import { SceneObject } from "..";

const deskComputer: SceneObject = {
  sprite: "computer-orange",
  x: 445,
  y: 350,
  width: 64,
  height: 32,
};

const pizza: SceneObject = {
  sprite: "pizza",
  x: 510,
  y: 350,
  width: 32,
  height: 32,
};

const coffee: SceneObject = {
  sprite: "mug",
  x: 185,
  y: 225,
  width: 32,
  height: 32,
};

const plantPot: SceneObject = {
  sprite: "plant-pot",
  x: 128,
  y: 98,
  width: 32,
  height: 32,
};

const fan: SceneObject = {
  sprite: "fan-1",
  frames: ["fan-1", "fan-2", "fan-3", "fan-4"],
  frameMs: 160,
  x: 107,
  y: 78,
  width: 14,
  height: 12,
};

export const alexBedroomSceneObjects = [
  deskComputer,
  pizza,
  coffee,
  plantPot,
  fan,
];
