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
} as const;

export type ObjectSprite = keyof typeof OBJECT_IMAGE_SRC;

export type SceneObject = {
  sprite: ObjectSprite;
  x: number;
  y: number;
  width: number;
  height: number;
  frames?: ObjectSprite[];
  frameMs?: number;
};

const DEFAULT_FRAME_MS = 160;

export function getObjectSprite(item: SceneObject, now: number): ObjectSprite {
  if (!item.frames || item.frames.length === 0) return item.sprite;
  const frameMs = item.frameMs ?? DEFAULT_FRAME_MS;
  const index = Math.floor(now / frameMs) % item.frames.length;
  return item.frames[index];
}
