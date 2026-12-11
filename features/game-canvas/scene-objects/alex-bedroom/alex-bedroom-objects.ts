import { SceneObject } from "..";

// Desk -------------------------------------------------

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

export const alexBedroomSceneObjects = [deskComputer, pizza, coffee, plantPot];
