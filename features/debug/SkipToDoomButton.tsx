"use client";

import { useDispatch } from "react-redux";
import { Button } from "@/components/ui/button";
import { DEBUG_GAME } from "@/features/game-canvas/const";
import type { AppDispatch } from "@/store";
import { skipToDoom } from "@/store/appSlice";

export function SkipToDoomButton() {
  const dispatch = useDispatch<AppDispatch>();

  if (!DEBUG_GAME) return null;

  return (
    <Button variant="outline" size="sm" onClick={() => dispatch(skipToDoom())}>
      Skip to Doom (debug)
    </Button>
  );
}
