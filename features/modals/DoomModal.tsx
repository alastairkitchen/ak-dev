"use client";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { IoClose } from "react-icons/io5";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { GAME_ROOT_ID } from "@/features/game-canvas/const";
import { Keycap } from "@/features/shared";
import { closeTextBox } from "@/store/appSlice";
import { cn } from "@/lib/utils";
import { DoomTouchControls } from "./DoomTouchControls";

export const DOOM_CONTROLS: [key: string, label: string][] = [
  ["↑", "Move up"],
  ["↓", "Move down"],
  ["Space", "Use"],
  ["Ctrl", "Fire"],
  ["Alt", "Strafe on"],
  ["←", "Move left"],
  ["→", "Move right"],
  ["A", "Strafe left"],
  ["D", "Strafe right"],
];

const panelClassName = "rounded-lg border bg-background shadow-lg";

const iconButtonClassName =
  "inline-grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-game-purple transition-colors hover:text-game-purple-hover";

interface DoomModalProps {
  open: boolean;
  onClose: () => void;
}

export const DoomModal: React.FC<DoomModalProps> = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const screenRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<HTMLIFrameElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);

  useEffect(() => {
    const syncFullscreen = () =>
      setFullscreen(document.fullscreenElement === screenRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    setFullscreenError(false);
    try {
      if (document.fullscreenElement === screenRef.current) {
        await document.exitFullscreen();
      } else {
        await screenRef.current?.requestFullscreen();
      }
    } catch {
      setFullscreenError(true);
    }
  };

  const focusGame = () => {
    gameRef.current?.focus();
    gameRef.current?.contentWindow?.focus();
  };

  const handleClose = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    dispatch(closeTextBox());
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent
        aria-describedby={undefined}
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          playButtonRef.current?.focus();
        }}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          document.getElementById(GAME_ROOT_ID)?.focus({ preventScroll: true });
        }}
        overlayClassName="bg-doom-faces"
        showCloseButton={false}
        className="top-[4vh] block max-h-[92vh] translate-y-0 overflow-y-auto border-0 bg-transparent p-0 shadow-none sm:max-w-[900px]"
      >
        <div className="grid gap-2.5">
          <header
            className={cn(
              panelClassName,
              "flex min-h-15 items-center justify-between gap-3 px-6",
            )}
          >
            <DialogTitle className="text-xl font-bold text-game-purple">
              Doom
            </DialogTitle>
            <DialogClose
              aria-label="Close Doom"
              className={iconButtonClassName}
            >
              <IoClose className="size-5" />
            </DialogClose>
          </header>

          <div className={cn(panelClassName, "p-4")}>
            <div
              ref={screenRef}
              className="relative mx-auto aspect-[4/3] w-full max-w-[calc(min(56vh,490px)*4/3)] overflow-hidden rounded-lg border bg-doom-screen [&:fullscreen]:max-w-none [&:fullscreen]:rounded-none [&:fullscreen]:border-0"
            >
              {playing ? (
                <iframe
                  ref={gameRef}
                  src="/doom/player.html"
                  title="Doom game"
                  allow="autoplay; fullscreen"
                  onLoad={focusGame}
                  className="absolute -top-1 -left-1 h-[calc(100%+0.5rem)] w-[calc(100%+0.5rem)] border-0"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-doom-splash p-4">
                  <div className="grid justify-items-center gap-3 text-center">
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm tracking-[.18em] text-game-purple uppercase"
                    >
                      Ali&apos;s PC
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-6xl leading-none font-bold tracking-[-.07em] text-white"
                    >
                      DOOM
                    </span>
                    <p className="text-sm text-muted-foreground">
                      Original shareware episode · id Software
                    </p>
                    <button
                      ref={playButtonRef}
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="mt-2 inline-flex min-h-11 cursor-pointer items-center rounded-md bg-game-purple px-6 font-semibold text-black transition-colors hover:bg-game-purple-hover"
                    >
                      Play
                    </button>
                  </div>
                </div>
              )}
              {fullscreen && (
                <button
                  type="button"
                  aria-label="Exit full screen"
                  onClick={toggleFullscreen}
                  className={cn(
                    iconButtonClassName,
                    "absolute top-3 right-3 z-10 bg-background",
                  )}
                >
                  <MdFullscreenExit className="size-5" />
                </button>
              )}
            </div>
          </div>

          <section
            aria-labelledby="doom-controls"
            className={cn(panelClassName, "px-4 pt-2 pb-4 sm:px-6")}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="doom-controls"
                className="font-mono text-sm font-medium tracking-[.13em] uppercase"
              >
                Controls
              </h3>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="min-h-11 cursor-pointer items-center gap-2 rounded-md text-sm font-semibold text-game-purple underline underline-offset-4 hover:text-foreground hidden lg:inline-flex"
              >
                {fullscreen ? (
                  <MdFullscreenExit className="size-[17px]" />
                ) : (
                  <MdFullscreen className="size-[17px]" />
                )}
                {fullscreen ? "Exit full screen" : "Full screen"}
              </button>
            </div>
            {fullscreenError && (
              <p role="status" className="mb-2 text-sm text-muted-foreground">
                Full screen is unavailable here. You can still play in the
                modal.
              </p>
            )}
            <DoomTouchControls gameRef={gameRef} playing={playing} />
            <ul className="hidden grid-cols-5 gap-x-3 gap-y-2 md:grid">
              {DOOM_CONTROLS.map(([key, label]) => (
                <li
                  key={key}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground"
                >
                  <Keycap label={key} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 hidden text-sm text-muted-foreground md:block">
              Click the game screen to focus it. Click outside the screen to
              leave the game.
            </p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
};
