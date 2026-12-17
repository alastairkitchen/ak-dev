"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { subscribeToSceneChange } from "@/features/game-canvas/state/gameState";
import { getSceneTitle, SCENE_TITLE_DURATION_MS } from "./scene-title";

type ShownTitle = { text: string; id: number };

export const SceneTitle: React.FC = () => {
  const [title, setTitle] = useState<ShownTitle | null>(null);

  useEffect(
    () =>
      subscribeToSceneChange((from, to) => {
        const text = getSceneTitle(from, to);
        setTitle(text ? { text, id: Date.now() } : null);
      }),
    [],
  );

  useEffect(() => {
    if (!title) return;
    const timeout = setTimeout(() => setTitle(null), SCENE_TITLE_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [title]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none absolute inset-x-0 top-6 flex justify-center"
    >
      <AnimatePresence>
        {title && (
          <motion.p
            key={title.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="rounded-[6px] border-[3px] border-black bg-game-banner px-6 py-2 font-sans text-2xl font-bold tracking-tight text-game-purple"
          >
            {title.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
