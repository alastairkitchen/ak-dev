"use client";
import { useEffect, useState } from "react";
import { useSetupCanvas } from "./useSetupCanvas";
import { player } from "./state/gameState";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "./const";
import { TextBox } from "@/features/text-box/TextBox";
import { ProgressBanner } from "@/features/progress-banner/ProgressBanner";
import { MobileControls } from "@/features/mobile-controls/MobileControls";
import { useDispatch, useSelector } from "react-redux";
import {
  gameModeSelector,
  introIsOpenSelector,
  openIntroTextBox,
} from "@/store/appSlice";

export const GameCanvas: React.FC = () => {
  const dispatch = useDispatch();
  const { canvasRef, rect, keysRef } = useSetupCanvas();
  const [update, setUpdate] = useState(true);
  const gameMode = useSelector(gameModeSelector);
  const introIsOpen = useSelector(introIsOpenSelector);

  useEffect(() => {
    const INTRO_MESSAGE =
      "Hi my name is Ali, welcome to my interactive CV game! Use the keyboard to control the player and interact with the world to find all of the CV sections. Go explore my house or check out my friend Alex's house. Once you have found all 5 collect a special prize on my pc.";

    dispatch(
      openIntroTextBox({
        header: "Welcome!",
        content: INTRO_MESSAGE,
      }),
    );

    if (canvasRef.current) {
      canvasRef.current.style.width = "100%";
    }
  }, []);

  return (
    <>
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

      <div
        tabIndex={0}
        className="relative mb-10 w-full overflow-hidden rounded-md border border-white/40"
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
