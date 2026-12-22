"use client";
import { RefObject, useEffect, useRef } from "react";
import { Keycap } from "@/features/shared";

type DoomKey = {
  label: string;
  name: string;
  code: number;
  gridColumn: number;
  gridRow: number;
};

const ARROW_KEYS: DoomKey[] = [
  { label: "↑", name: "Move up", code: 265, gridColumn: 2, gridRow: 1 },
  { label: "←", name: "Move left", code: 263, gridColumn: 1, gridRow: 2 },
  { label: "→", name: "Move right", code: 262, gridColumn: 3, gridRow: 2 },
  { label: "↓", name: "Move down", code: 264, gridColumn: 2, gridRow: 3 },
];

const MENU_KEYS: DoomKey[] = [
  { label: "Enter", name: "Select", code: 257, gridColumn: 1, gridRow: 1 },
  { label: "Esc", name: "Menu", code: 256, gridColumn: 2, gridRow: 1 },
];

const ACTION_KEYS: DoomKey[] = [
  { label: "Fire", name: "Fire", code: 341, gridColumn: 1, gridRow: 1 },
  {
    label: "Use",
    name: "Use (doors)",
    code: 32,
    gridColumn: 2,
    gridRow: 1,
  },
  { label: "A", name: "Strafe left", code: 65, gridColumn: 1, gridRow: 2 },
  { label: "D", name: "Strafe right", code: 68, gridColumn: 2, gridRow: 2 },
];

const KEY_BUTTON_CLASS =
  "group flex touch-none items-start justify-center select-none [-webkit-touch-callout:none]";

type DoomTouchControlsProps = {
  gameRef: RefObject<HTMLIFrameElement | null>;
  playing: boolean;
};

export const DoomTouchControls: React.FC<DoomTouchControlsProps> = ({
  gameRef,
  playing,
}) => {
  const heldPointers = useRef(new Map<number, number>());

  const sendKey = (code: number, pressed: boolean) => {
    gameRef.current?.contentWindow?.postMessage(
      { type: "doom-key", code, pressed },
      window.location.origin,
    );
  };

  useEffect(() => {
    const held = heldPointers.current;
    const game = gameRef.current;
    return () => {
      held.forEach((code) =>
        game?.contentWindow?.postMessage(
          { type: "doom-key", code, pressed: false },
          window.location.origin,
        ),
      );
      held.clear();
    };
  }, [gameRef, playing]);

  const press =
    (code: number) => (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      heldPointers.current.set(e.pointerId, code);
      sendKey(code, true);
    };

  const release = (e: React.PointerEvent<HTMLButtonElement>) => {
    const code = heldPointers.current.get(e.pointerId);
    if (code === undefined) return;
    heldPointers.current.delete(e.pointerId);
    sendKey(code, false);
  };

  const keyButton = ({ label, name, code, gridColumn, gridRow }: DoomKey) => (
    <button
      key={label}
      type="button"
      tabIndex={-1}
      aria-label={name}
      onPointerDown={press(code)}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(e) => e.preventDefault()}
      style={{ gridColumn, gridRow }}
      className={KEY_BUTTON_CLASS}
    >
      <Keycap label={label} />
    </button>
  );

  return (
    <div className="select-none [-webkit-touch-callout:none] md:hidden">
      {playing && (
        <div className="flex items-end justify-between gap-3 py-2">
          <div className="grid shrink-0 grid-cols-[repeat(3,46px)] grid-rows-[repeat(3,53px)]">
            {ARROW_KEYS.map(keyButton)}
          </div>
          <div>
            <div className="grid shrink-0 grid-cols-[repeat(2,66px)] grid-rows-[repeat(1,53px)] gap-x-2 mb-5">
              {MENU_KEYS.map(keyButton)}
            </div>
            <div className="grid shrink-0 grid-cols-[repeat(2,66px)] grid-rows-[repeat(2,53px)] gap-x-2">
              {ACTION_KEYS.map(keyButton)}
            </div>
          </div>
        </div>
      )}

      <ul
        aria-hidden="true"
        className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground"
      >
        {[...ACTION_KEYS].map(({ label, name }) => (
          <li key={label} className="flex gap-2">
            <span className="w-10 text-foreground">{label}</span>
            {name}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">
        Press Play, then use the keys above. Hold more than one at a time.
      </p>
    </div>
  );
};
