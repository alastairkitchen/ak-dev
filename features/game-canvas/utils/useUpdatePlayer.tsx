import { CollisionObject } from "@/features/game-objects/collision-objects";
import { currentGameMode, movementInputLock } from "../state/gameState";
import { Player } from "../state/types";
import { wouldCollide } from "./would-collide";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";

const MOVEMENT_KEYS = [
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "w",
  "a",
  "s",
  "d",
];

// Returns a check for keys that count as held this frame. Keys held
// during a scene change stay blocked until the player lets go.
export const getHeldKeyCheck = (keys: Record<string, boolean>) => {
  const { blockedKeys } = movementInputLock;

  if (movementInputLock.pending) {
    movementInputLock.pending = false;
    blockedKeys.clear();
    MOVEMENT_KEYS.forEach((key) => {
      if (keys[key]) blockedKeys.add(key);
    });
  }

  blockedKeys.forEach((key) => {
    if (!keys[key]) blockedKeys.delete(key);
  });

  return (key: string) => !!keys[key] && !blockedKeys.has(key);
};

export const useUpdatePlayer = () => {
  const dispatch = useDispatch<AppDispatch>();

  const updatePlayer = (
    canvas: HTMLCanvasElement | null,
    keys: Record<string, boolean>,
    player: Player,
    collisionObjects: CollisionObject[],
    deltaSeconds: number,
  ) => {
    if (!canvas || currentGameMode.mode !== "game") return;

    player.dx = 0;
    player.dy = 0;

    const isHeld = getHeldKeyCheck(keys);
    const step = player.speed * deltaSeconds;

    if (isHeld("ArrowUp") || isHeld("w")) {
      player.dy = -step;
      player.direction = "up";
    }
    if (isHeld("ArrowDown") || isHeld("s")) {
      player.dy = step;
      player.direction = "down";
    }
    if (isHeld("ArrowLeft") || isHeld("a")) {
      player.dx = -step;
      player.direction = "left";
    }
    if (isHeld("ArrowRight") || isHeld("d")) {
      player.dx = step;
      player.direction = "right";
    }

    const newX = player.x + player.dx;
    const newY = player.y + player.dy;

    // Check horizontal movement
    let finalX = newX;
    let finalY = newY;

    // if (wouldCollide(newX, player.y, collisionObjects)) {
    //   finalX = player.x; // Don't move horizontally if it would cause collision
    // }

    // // Check vertical movement
    // if (wouldCollide(player.x, newY, collisionObjects)) {
    //   finalY = player.y; // Don't move vertically if it would cause collision
    // }

    const { isColliding, collidingObject } = wouldCollide(
      finalX,
      finalY,
      collisionObjects,
      player,
    );

    collidingObject?.onBump?.(dispatch);

    // Check diagonal movement (both x and y changed)
    if (isColliding) {
      // If both movements would cause collision, don't move at all
      finalX = player.x;
      finalY = player.y;
    }

    // Apply the movement
    player.x = finalX;
    player.y = finalY;

    // Clamp position to canvas bounds
    // player.x = Math.max(0, Math.min(canvas.width - player.size, player.x));
    // player.y = Math.max(0, Math.min(canvas.height - player.size, player.y));
  };

  return { updatePlayer };
};
