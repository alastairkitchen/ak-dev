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
} as const;

export type ObjectSprite = keyof typeof OBJECT_IMAGE_SRC;

export type SceneObject = {
  sprite: ObjectSprite;
  x: number;
  y: number;
  width: number;
  height: number;
};
