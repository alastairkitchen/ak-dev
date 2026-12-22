"use client";
import { useEffect, useState } from "react";
import { useSetupCanvas } from "./useSetupCanvas";
import { CANVAS_HEIGHT, CANVAS_WIDTH, DEBUG_GAME, GAME_ROOT_ID } from "./const";
import { TextBox } from "@/features/text-box/TextBox";
import { ProgressBanner } from "@/features/progress-banner/ProgressBanner";
import { MobileControls } from "@/features/mobile-controls/MobileControls";
import { SceneTitle } from "@/features/scene-title/SceneTitle";
import { useSelector } from "react-redux";
import { gameModeSelector, introIsOpenSelector } from "@/store/appSlice";
import { cn } from "@/lib/utils";
import { player } from "./state/gameState";

export const GameCanvas: React.FC<{ className?: string }> = ({ className }) => {
  const { canvasRef, rootRef, rect, keysRef } = useSetupCanvas();
  const [update, setUpdate] = useState(true);
  const gameMode = useSelector(gameModeSelector);
  const introIsOpen = useSelector(introIsOpenSelector);

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.style.width = "100%";
    }
  }, []);

  return (
    <>
      {DEBUG_GAME && (
        <div inert>
          <div>{player.x}</div>
          <div>{player.y}</div>

          <p className="mt-2">
            <strong>Rectangle:</strong> x: {Math.round(rect.x)}, y:{" "}
            {Math.round(rect.y)}, width: {Math.round(rect.width)}, height:{" "}
            {Math.round(rect.height)}
          </p>
          <button onClick={() => setUpdate(!update)}>update</button>
        </div>
      )}

      <div
        ref={rootRef}
        id={GAME_ROOT_ID}
        tabIndex={0}
        role="application"
        aria-label="CV Quest game. Use arrow keys or WASD to move, Enter or Space to interact. Press Tab to leave."
        className={cn(
          "relative w-full overflow-hidden outline-none focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-primary",
          className,
        )}
        style={{ maxWidth: CANVAS_WIDTH }}
      >
        <div className="relative">
          <canvas
            ref={canvasRef}
            height={CANVAS_HEIGHT}
            width={CANVAS_WIDTH}
            style={{
              filter: introIsOpen ? "blur(3px)" : "none",
              transition: "filter 0.3s ease",
            }}
          ></canvas>

          <SceneTitle />
          <TextBox />
          <ProgressBanner
            inert={gameMode === "text-box"}
            style={{
              filter: introIsOpen ? "blur(3px)" : "none",
              transition: "filter 0.3s ease",
            }}
          />
        </div>
        <MobileControls keysRef={keysRef} />
      </div>
    </>
  );
};

export { CANVAS_HEIGHT, CANVAS_WIDTH };
