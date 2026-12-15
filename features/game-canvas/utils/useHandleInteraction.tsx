import { CollisionObject } from "@/features/game-objects/collision-objects";
import { currentInteractionCooldownUntil } from "../state/gameState";
import { Player } from "../state/types";
import { wouldCollide } from "./would-collide";
import { useDispatch } from "react-redux";
import { openInteraction } from "../../../store/appSlice";
import { AppDispatch } from "@/store";

export const useHandleInteraction = () => {
  const dispatch = useDispatch<AppDispatch>();

  const handleInteraction = (
    keys: Record<string, boolean>,
    player: Player,
    interactionObjects: CollisionObject[],
  ) => {
    if (
      currentInteractionCooldownUntil.value &&
      Date.now() < currentInteractionCooldownUntil.value
    ) {
      return;
    }

    if (keys["Enter"] || keys[" "]) {
      const { isColliding, collidingObject } = wouldCollide(
        player.x,
        player.y,
        interactionObjects,
        player,
      );
      if (
        isColliding &&
        collidingObject?.interaction?.playerDirectionToActivate ===
          player.direction
      ) {
        dispatch(openInteraction(collidingObject.interaction));
      }
    }
  };

  return { handleInteraction };
};
