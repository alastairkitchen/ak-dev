import Image from "next/image";
import { HiSparkles } from "react-icons/hi2";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const CORNERS = [
  "top-4 left-4 border-t border-l",
  "top-4 right-4 border-t border-r",
  "bottom-4 left-4 border-b border-l",
  "right-4 bottom-4 border-r border-b",
];

export function PlayerCard() {
  return (
    <Card className="mx-auto w-full max-w-[286px] gap-0 overflow-hidden py-0 shadow-none lg:mr-0">
      <figure className="m-0">
        <div className="relative grid h-[196px] place-items-center overflow-hidden bg-radial from-portrait-glow via-portrait-mid via-49% to-portrait-edge to-83%">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-pixel-grid mask-radial-from-0% mask-radial-to-85%"
          />
          {CORNERS.map((position) => (
            <span
              key={position}
              aria-hidden="true"
              className={cn("absolute size-3 border-primary/65", position)}
            />
          ))}
          <HiSparkles
            aria-hidden="true"
            className="absolute top-[31%] left-[23%] size-3.5 text-primary"
          />
          <HiSparkles
            aria-hidden="true"
            className="absolute right-[22%] bottom-[32%] size-4 text-primary"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[19%] h-3 w-24 rounded-[50%] bg-background blur-[3px]"
          />
          <Image
            src="/character-sprites/down-1.png"
            alt="Pixel-art player character"
            width={31}
            height={33}
            unoptimized
            draggable={false}
            className="relative h-[116px] w-auto drop-shadow-[0_0_15px_color-mix(in_oklab,var(--color-primary)_35%,transparent)] [image-rendering:pixelated]"
          />
        </div>
        <figcaption className="flex items-center justify-between border-t px-4 py-3 font-mono text-sm tracking-wide">
          <span>PLAYER_01</span>
          <span className="flex items-center gap-2 text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            IDLE
          </span>
        </figcaption>
      </figure>
    </Card>
  );
}
