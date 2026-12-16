"use client";
import { RefObject, useEffect, useRef } from "react";

const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  " ",
]);

export const useKeyboardInput = (rootRef: RefObject<HTMLElement | null>) => {
  const keysRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const clearKeys = () => {
      keysRef.current = {};
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.target instanceof Node) || !root.contains(e.target)) return;
      keysRef.current[e.key] = true;
      const isButtonPress =
        e.target instanceof HTMLButtonElement && e.key === " ";
      if (SCROLL_KEYS.has(e.key) && !isButtonPress) e.preventDefault();
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key] = false;
    };

    const handleFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && root.contains(e.relatedTarget))
        return;
      clearKeys();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    root.addEventListener("focusout", handleFocusOut);
    window.addEventListener("blur", clearKeys);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
      root.removeEventListener("focusout", handleFocusOut);
      window.removeEventListener("blur", clearKeys);
    };
  }, [rootRef]);

  return keysRef;
};
