import { CollisionObject } from "@/features/game-objects/collision-objects";
import {
  getObjectSprite,
  SceneObject,
} from "@/features/game-objects/scene-objects";
import { CurrentScene } from "../state/types";
import { ObjectImages, SceneImages } from "./useImagePreloader";

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  images: SceneImages,
  currentScene: CurrentScene,
) {
  ctx.drawImage(images[currentScene.scene], 0, 0, canvas.width, canvas.height);
}

export function drawObjects(
  ctx: CanvasRenderingContext2D,
  images: ObjectImages,
  sceneObjects: SceneObject[],
  now: number = performance.now(),
) {
  sceneObjects.forEach((item) => {
    const image = images[getObjectSprite(item, now)];
    if (!image.complete || image.naturalWidth === 0) return;
    ctx.drawImage(image, item.x, item.y, item.width, item.height);
  });
}

export function drawCollisionObjects(
  ctx: CanvasRenderingContext2D,
  collisionObjects: CollisionObject[],
) {
  collisionObjects.forEach((item) => {
    ctx.fillStyle = item.colour;
    ctx.fillRect(item.x, item.y, item.width, item.height);
  });
}

export function drawInteractionObjects(
  ctx: CanvasRenderingContext2D,
  interactionObjects: CollisionObject[],
) {
  interactionObjects.forEach((item) => {
    ctx.fillStyle = item.colour;
    ctx.fillRect(item.x, item.y, item.width, item.height);
  });
}
