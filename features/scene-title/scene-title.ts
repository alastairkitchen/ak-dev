import { Scene } from "@/features/game-canvas/state/types";

export const SCENE_TITLE_DURATION_MS = 2500;

const HOUSE_TITLES: Partial<Record<Scene, string>> = {
  "ali-house": "Ali's House",
  "alex-house": "Alex's House",
};

export const getSceneTitle = (from: Scene, to: Scene): string | null =>
  from === "mallet-town" ? (HOUSE_TITLES[to] ?? null) : null;
