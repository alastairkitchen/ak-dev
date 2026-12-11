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

export const aliBedroomSceneObjects = [deskComputer, coffeeCup, plant, pizza];
