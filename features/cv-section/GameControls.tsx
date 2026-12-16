"use client";
import type { PointerEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/store";
import {
  activateTextBoxConfirmSelection,
  textBoxIsOpenSelector,
} from "@/store/appSlice";
import { Keycap } from "@/features/shared";
import { GAME_ROOT_ID } from "@/features/game-canvas/const";

type Control = {
  name: string;
  key: string;
  labels: [string, string];
  spoken: string;
};

const CONTROLS: Control[] = [
  {
    name: "Move up",
    key: "ArrowUp",
    labels: ["↑", "W"],
    spoken: "Arrow Up or W",
  },
  {
    name: "Move down",
    key: "ArrowDown",
    labels: ["↓", "S"],
    spoken: "Arrow Down or S",
  },
  {
    name: "Move left",
    key: "ArrowLeft",
    labels: ["←", "A"],
    spoken: "Arrow Left or A",
  },
  {
    name: "Move right",
    key: "ArrowRight",
    labels: ["→", "D"],
    spoken: "Arrow Right or D",
  },
  {
    name: "Interact",
    key: "Enter",
    labels: ["Enter", "Space"],
    spoken: "Enter or Space",
  },
];

const sendKey = (type: "keydown" | "keyup", key: string) => {
  const root = document.getElementById(GAME_ROOT_ID);
  if (!root) return;
  if (type === "keydown") root.focus({ preventScroll: true });
  root.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true }));
};

export function GameControls() {
  const dispatch = useDispatch<AppDispatch>();
  const textBoxIsOpen = useSelector(textBoxIsOpenSelector);

  const press = (key: string) => (e: PointerEvent) => {
    e.preventDefault();
    if (key === "Enter" && textBoxIsOpen) {
      dispatch(activateTextBoxConfirmSelection());
      return;
    }
    sendKey("keydown", key);
  };

  const release = (key: string) => (e: PointerEvent) => {
    e.preventDefault();
    sendKey("keyup", key);
  };

  return (
    <ul className="max-w-[310px]">
      {CONTROLS.map(({ name, key, labels, spoken }) => (
        <li key={name}>
          <button
            type="button"
            tabIndex={-1}
            aria-label={`${name}: ${spoken}`}
            onPointerDown={press(key)}
            onPointerUp={release(key)}
            onPointerLeave={release(key)}
            onPointerCancel={release(key)}
            className="group flex min-h-[60px] w-full touch-none items-center gap-4 rounded-md text-left select-none"
          >
            <span className="flex w-[152px] shrink-0 items-center gap-1.5 pb-0.5">
              <Keycap label={labels[0]} />
              <span className="font-mono text-sm text-muted-foreground">/</span>
              <Keycap label={labels[1]} />
            </span>
            <span className="text-sm text-muted-foreground group-hover:text-foreground">
              {name}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
