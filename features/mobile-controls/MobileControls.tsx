"use client";
import { RefObject } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/store";
import {
  activateTextBoxConfirmSelection,
  advanceTextBox,
  retreatTextBoxChunk,
  setTextBoxConfirmSelection,
  textBoxIsOpenSelector,
  textBoxStepSelector,
} from "@/store/appSlice";
import { Keycap } from "@/features/shared";

type MobileControlsProps = {
  keysRef: RefObject<Record<string, boolean>>;
};

const LEGEND = [
  { symbol: "↑", name: "Move up" },
  { symbol: "↓", name: "Move down" },
  { symbol: "←", name: "Move left" },
  { symbol: "→", name: "Move right" },
  { symbol: "Enter", name: "Interact" },
];

const KEY_BUTTON_CLASS =
  "group flex touch-none items-start justify-center select-none";

export const MobileControls: React.FC<MobileControlsProps> = ({ keysRef }) => {
  const dispatch = useDispatch<AppDispatch>();
  const textBoxIsOpen = useSelector(textBoxIsOpenSelector);
  const textBoxStep = useSelector(textBoxStepSelector);

  const release = (key: string) => (e: React.PointerEvent) => {
    e.preventDefault();
    keysRef.current[key] = false;
  };

  const directionButton = (
    key: string,
    symbol: string,
    name: string,
    gridColumn: number,
    gridRow: number,
    onTextBoxPress?: () => void,
  ) => (
    <button
      type="button"
      tabIndex={-1}
      aria-label={name}
      onPointerDown={(e) => {
        e.preventDefault();
        if (textBoxIsOpen && onTextBoxPress) {
          onTextBoxPress();
          return;
        }
        keysRef.current[key] = true;
      }}
      onPointerUp={release(key)}
      onPointerLeave={release(key)}
      onPointerCancel={release(key)}
      style={{ gridColumn, gridRow }}
      className={KEY_BUTTON_CLASS}
    >
      <Keycap label={symbol} />
    </button>
  );

  const pressInteraction = (e: React.PointerEvent) => {
    e.preventDefault();
    if (textBoxIsOpen) {
      dispatch(activateTextBoxConfirmSelection());
      return;
    }
    keysRef.current["Enter"] = true;
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 px-[15px] py-3 select-none [-webkit-touch-callout:none] md:hidden">
        <div className="z-10 grid shrink-0 grid-cols-[repeat(3,60px)] grid-rows-[repeat(3,56px)] md:grid-cols-[repeat(3,46px)] md:grid-rows-[repeat(3,53px)]">
          {directionButton("ArrowUp", "↑", "Move up", 2, 1, () =>
            textBoxStep === "confirm"
              ? dispatch(setTextBoxConfirmSelection("yes"))
              : dispatch(retreatTextBoxChunk()),
          )}
          {directionButton("ArrowLeft", "←", "Move left", 1, 2)}
          {directionButton("ArrowRight", "→", "Move right", 3, 2)}
          {directionButton("ArrowDown", "↓", "Move down", 2, 3, () =>
            textBoxStep === "confirm"
              ? dispatch(setTextBoxConfirmSelection("no"))
              : dispatch(advanceTextBox()),
          )}
        </div>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Interact"
          onPointerDown={pressInteraction}
          onPointerUp={release("Enter")}
          onPointerLeave={release("Enter")}
          onPointerCancel={release("Enter")}
          className={KEY_BUTTON_CLASS}
        >
          <Keycap label="Enter" />
        </button>
      </div>

      <div className="flex items-center px-[15px] py-3">
        <ul
          aria-hidden="true"
          className="grid gap-1 font-mono text-xs text-muted-foreground"
        >
          {LEGEND.map(({ symbol, name }) => (
            <li key={name} className="flex gap-2">
              <span className="w-10 text-foreground">{symbol}</span>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
