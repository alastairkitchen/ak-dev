export const CANVAS_WIDTH = 704;
export const CANVAS_HEIGHT = 576;

export const DEBUG_GAME = process.env.DEBUG_GAME === "true";

export const GAME_ROOT_ID = "game-root";

export const isInGameRoot = (target: EventTarget | null) =>
  target instanceof Node &&
  !!document.getElementById(GAME_ROOT_ID)?.contains(target);
