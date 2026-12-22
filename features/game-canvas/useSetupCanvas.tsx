"use client";
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import {
  gameModeSelector,
  interactionCooldownUntilSelector,
} from "@/store/appSlice";
import { useUpdatePlayer } from "./utils/useUpdatePlayer";
import { useHandleInteraction } from "./utils/useHandleInteraction";
import { useDrawerPlayer } from "./utils/useDrawerPlayer";
import { useKeyboardInput } from "./utils/useKeyboardInput";
import { useImagePreloader } from "./utils/useImagePreloader";
import {
  drawBackground,
  drawObjects,
  drawCollisionObjects,
  drawInteractionObjects,
} from "./utils/drawScene";
import { useCollisionDebug } from "./debug/useCollisionDebug";
import { DEBUG_GAME } from "./const";
import { SCENE_OBJECTS } from "@/features/game-objects/scene-objects/scene-objects";
import { malletTownCollisionObjects } from "@/features/game-objects/collision-objects/mallet-town/mallet-town-objects";
import { malletTownInteractionObjects } from "@/features/game-objects/interaction-objects/mallet-town/mallet-town-objects";
import {
  player,
  collisionObjects,
  interactionObjects,
  currentScene,
  currentGameMode,
  currentInteractionCooldownUntil,
} from "./state/gameState";

const MAX_FRAME_SECONDS = 0.05;

export const useSetupCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const { drawPlayer } = useDrawerPlayer();
  const { updatePlayer } = useUpdatePlayer();
  const { handleInteraction } = useHandleInteraction();
  const keysRef = useKeyboardInput(rootRef);
  const images = useImagePreloader();

  const {
    rect,
    debugInteraction,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    drawDebugOverlay,
  } = useCollisionDebug(canvasRef);

  const gameMode = useSelector(gameModeSelector);
  const interactionCooldownUntil = useSelector(
    interactionCooldownUntilSelector,
  );

  useEffect(() => {
    currentGameMode.mode = gameMode;
  }, [gameMode]);

  useEffect(() => {
    currentInteractionCooldownUntil.value = interactionCooldownUntil;
  }, [interactionCooldownUntil]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (collisionObjects.length === 0) {
      collisionObjects.push(...malletTownCollisionObjects);
    }
    if (interactionObjects.length === 0) {
      interactionObjects.push(...malletTownInteractionObjects);
    }

    let frameId = 0;
    let lastTime: number | null = null;

    let mouseMoveTimeoutId: ReturnType<typeof setTimeout> | null = null;

    const debouncedMouseMove = (e: MouseEvent) => {
      if (mouseMoveTimeoutId === null) {
        mouseMoveTimeoutId = setTimeout(() => {
          handleMouseMove(e);
          mouseMoveTimeoutId = null;
        }, 50);
      }
    };

    if (DEBUG_GAME) {
      canvas.addEventListener("mousedown", handleMouseDown);
      canvas.addEventListener("mousemove", debouncedMouseMove);
      canvas.addEventListener("mouseup", handleMouseUp);
      canvas.addEventListener("mouseleave", handleMouseUp);
    }

    function gameLoop(time: number) {
      if (!ctx || !canvas) return;
      const deltaSeconds =
        lastTime === null
          ? 0
          : Math.min((time - lastTime) / 1000, MAX_FRAME_SECONDS);
      lastTime = time;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBackground(ctx, canvas, images.scenes, currentScene);
      drawObjects(ctx, images.objects, SCENE_OBJECTS[currentScene.scene]);
      updatePlayer(
        canvas,
        keysRef.current,
        player,
        collisionObjects,
        deltaSeconds,
      );
      handleInteraction(keysRef.current, player, interactionObjects);
      drawPlayer(ctx, keysRef.current, player);
      drawCollisionObjects(ctx, collisionObjects);
      drawInteractionObjects(ctx, interactionObjects);
      if (DEBUG_GAME) drawDebugOverlay(ctx);
      frameId = requestAnimationFrame(gameLoop);
    }

    frameId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(frameId);
      if (DEBUG_GAME) {
        canvas.removeEventListener("mousedown", handleMouseDown);
        canvas.removeEventListener("mousemove", debouncedMouseMove);
        canvas.removeEventListener("mouseup", handleMouseUp);
        canvas.removeEventListener("mouseleave", handleMouseUp);
      }
    };
  }, [debugInteraction, rect, images]);

  return { canvasRef, rootRef, rect, keysRef };
};
