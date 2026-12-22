// Decorative objects drawn on top of a scene background (books, plants, ...).
// Collision for the furniture they sit on lives in collision-objects/.

export const OBJECT_IMAGE_SRC = {
  "book-blue": "/objects/book-blue.png",
  "book-red": "/objects/book-red.png",
  "computer-blue": "/objects/computer-blue.png",
  "computer-orange": "/objects/computer-orange.png",
  "red-cup": "/objects/red-cup.png",
  mug: "/objects/mug.png",
  pizza: "/objects/pizza.png",
  "plant-pot": "/objects/plant-pot.png",
  "plant-tall": "/objects/plant-tall.png",
  "flowerbed-1": "/objects/flowerbed/flowerbed-1.png",
  "flowerbed-2": "/objects/flowerbed/flowerbed-2.png",
  "flowerbed-3": "/objects/flowerbed/flowerbed-3.png",
  "flowerbed-4": "/objects/flowerbed/flowerbed-4.png",
  "flowerbed-5": "/objects/flowerbed/flowerbed-5.png",
  "flowerbed-6": "/objects/flowerbed/flowerbed-6.png",
  "fire-1": "/objects/fireplace/fire-1.png",
  "fire-2": "/objects/fireplace/fire-2.png",
  "fire-3": "/objects/fireplace/fire-3.png",
  "fire-4": "/objects/fireplace/fire-4.png",
  "fire-5": "/objects/fireplace/fire-5.png",
  "fire-6": "/objects/fireplace/fire-6.png",
  "alex-fire-1": "/objects/fireplace/alex-fire-1.png",
  "alex-fire-2": "/objects/fireplace/alex-fire-2.png",
  "alex-fire-3": "/objects/fireplace/alex-fire-3.png",
  "alex-fire-4": "/objects/fireplace/alex-fire-4.png",
  "alex-fire-5": "/objects/fireplace/alex-fire-5.png",
  "alex-fire-6": "/objects/fireplace/alex-fire-6.png",
  "fan-1": "/objects/fan/fan-1.png",
  "fan-2": "/objects/fan/fan-2.png",
  "fan-3": "/objects/fan/fan-3.png",
  "fan-4": "/objects/fan/fan-4.png",
} as const;

export type ObjectSprite = keyof typeof OBJECT_IMAGE_SRC;

export type SceneObject = {
  sprite: ObjectSprite;
  x: number;
  y: number;
  width: number;
  height: number;
  frames?: ObjectSprite[];
  frameMs?: number | number[];
};

const DEFAULT_FRAME_MS = 160;

export function getObjectSprite(item: SceneObject, now: number): ObjectSprite {
  const { frames, frameMs = DEFAULT_FRAME_MS } = item;
  if (!frames || frames.length === 0) return item.sprite;

  if (typeof frameMs === "number") {
    return frames[Math.floor(now / frameMs) % frames.length];
  }

  const durations = frames.map((_, i) => frameMs[i] ?? DEFAULT_FRAME_MS);
  const total = durations.reduce((sum, ms) => sum + ms, 0);
  let t = now % total;
  for (let i = 0; i < frames.length; i++) {
    if (t < durations[i]) return frames[i];
    t -= durations[i];
  }
  return frames[frames.length - 1];
}
