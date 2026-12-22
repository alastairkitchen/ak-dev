import { ObjectSprite, SceneObject } from "..";

const FLOWER_FRAMES: ObjectSprite[] = [
  "flowerbed-1",
  "flowerbed-2",
  "flowerbed-3",
  "flowerbed-4",
  "flowerbed-5",
  "flowerbed-6",
];

type WindStep = { sway: number } | { rest: number };

const WIND: WindStep[] = [
  { rest: 1800 },
  { sway: 260 },
  { sway: 180 },
  { sway: 140 },
  { sway: 140 },
  { sway: 200 },
  { sway: 280 },
  { rest: 900 },
  { sway: 220 },
  { sway: 300 },
  { rest: 2600 },
  { sway: 240 },
  { sway: 160 },
  { sway: 120 },
  { sway: 120 },
  { sway: 120 },
  { sway: 180 },
  { sway: 260 },
  { rest: 1300 },
  { sway: 200 },
  { sway: 240 },
  { sway: 320 },
];

const flowerTimeline = WIND.flatMap((step) =>
  "rest" in step
    ? [{ sprite: FLOWER_FRAMES[0], ms: step.rest }]
    : FLOWER_FRAMES.map((sprite) => ({ sprite, ms: step.sway })),
);

const flowerbed: SceneObject = {
  sprite: "flowerbed-1",
  frames: flowerTimeline.map((step) => step.sprite),
  frameMs: flowerTimeline.map((step) => step.ms),
  x: 160,
  y: 384,
  width: 128,
  height: 32,
};

export const malletTownSceneObjects = [flowerbed];
