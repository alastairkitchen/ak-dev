"use client";
import { useDispatch, useSelector } from "react-redux";
import { LuDownload } from "react-icons/lu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GameCanvas } from "@/features/game-canvas/GameCanvas";
import { SectionLabel } from "@/features/shared/SectionLabel";
import {
  gameModeSelector,
  introIsOpenSelector,
  startGame,
} from "@/store/appSlice";
import type { AppDispatch } from "@/store";
import { GameControls } from "./GameControls";

const CV_PDF_HREF = "/alastair-kitson-cv.pdf";

function useGameStatus(): string {
  const gameMode = useSelector(gameModeSelector);
  const introIsOpen = useSelector(introIsOpenSelector);
  if (introIsOpen) return "Ready to play";
  return gameMode === "game" ? "In play" : "Paused";
}

function CvDownload({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-sm text-muted-foreground">Prefer the classic?</p>
      <Button
        asChild
        variant="link"
        className="min-h-11 px-0 font-semibold hover:text-foreground hover:no-underline"
      >
        <a href={CV_PDF_HREF} download className="pl-0!">
          <LuDownload className="size-[17px]" />
          Download my CV
          <Badge
            variant="outline"
            className="font-mono font-normal text-muted-foreground"
          >
            PDF
          </Badge>
        </a>
      </Button>
    </div>
  );
}

export function CvSection() {
  const dispatch = useDispatch<AppDispatch>();
  const introIsOpen = useSelector(introIsOpenSelector);
  const status = useGameStatus();

  return (
    <section
      id="cv"
      aria-labelledby="cv-title"
      className="grid scroll-mt-6 gap-12 border-t pt-16 pb-20 sm:pt-20 sm:pb-24 lg:grid-cols-[minmax(0,346px)_minmax(0,1fr)] lg:gap-20 lg:pt-24 lg:pb-28"
    >
      <div>
        <SectionLabel>Interactive CV</SectionLabel>
        <h2
          id="cv-title"
          className="mt-4 text-[clamp(2.1rem,4vw,3.15rem)] leading-[1.06] font-bold md:tracking-[0.001em]"
        >
          Explore my CV<span className="text-primary">.</span>
        </h2>
        <p className="mt-5 max-w-[33ch] leading-relaxed text-muted-foreground">
          Take a walk around town and find each section of my CV. Find them all
          to unlock a special prize.
        </p>

        <div className="hidden md:block">
          <h3 className="mt-10 mb-3 font-mono text-sm font-medium tracking-[.14em] uppercase">
            Controls
          </h3>
          <GameControls />
        </div>

        <div className="hidden md:block">
          <Separator className="mt-8" />
          <CvDownload className="pt-6" />
        </div>
      </div>

      <Card className="w-full max-w-[706px] min-w-0 gap-0 self-start overflow-hidden py-0 shadow-[0_18px_60px] shadow-background/50">
        <div className="flex min-h-12 items-center justify-between gap-3 border-b px-4 font-mono text-sm tracking-[.08em] uppercase">
          <span className="flex items-center gap-2.5">CV Quest</span>
          <span
            role="status"
            className="flex items-center gap-2 text-muted-foreground"
          >
            {introIsOpen ? (
              <button
                type="button"
                onClick={() => dispatch(startGame())}
                className="flex min-h-11 cursor-pointer items-center gap-2 uppercase transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 animate-pulse rounded-full bg-primary"
                />
                {status}
              </button>
            ) : (
              <>
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-primary"
                />
                {status}
              </>
            )}
          </span>
        </div>
        <GameCanvas />
      </Card>

      <CvDownload className="md:hidden" />
    </section>
  );
}
