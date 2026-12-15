"use client";
import { KeyboardEvent, ReactNode, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, Variants } from "motion/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { ContentErrorBoundary } from "@/features/content/ContentErrorBoundary";
import { cn } from "@/lib/utils";

type Direction = 1 | -1;

// Old card slides fully off screen, new card fades in once it has cleared.
const slideVariants: Variants = {
  enter: { x: 0, opacity: 0, scale: 0.97 },
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, delay: 0.15, ease: "easeOut" },
  },
  exit: (direction: Direction) => ({
    x: direction > 0 ? "-110vw" : "110vw",
    opacity: 0,
    transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
  }),
};

const fadeVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const controlClassName =
  "rounded-full bg-game-gold text-black shadow-lg hover:bg-game-gold/90";

interface PagedDialogBodyProps {
  title?: string;
  pages: ReactNode[];
}

export const PagedDialogBody: React.FC<PagedDialogBodyProps> = ({
  title,
  pages,
}) => {
  const [[index, direction], setPage] = useState<[number, Direction]>([0, 1]);
  const reduceMotion = useReducedMotion();
  const total = pages.length;
  const hasPrev = index > 0;
  const hasNext = index < total - 1;

  const goTo = (next: number) => {
    if (next === index || next < 0 || next >= total) return;
    setPage([next, next > index ? 1 : -1]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "ArrowRight") goTo(index + 1);
  };

  return (
    <div className="relative" onKeyDown={handleKeyDown}>
      {/* Title for screen readers; visible heading sits in the moving card */}
      <DialogTitle className="sr-only">{title ?? "Dialog"}</DialogTitle>

      <AnimatePresence
        initial={false}
        custom={direction}
        mode="popLayout"
      >
        <motion.div
          key={index}
          custom={direction}
          variants={reduceMotion ? fadeVariants : slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          aria-live="polite"
          className="bg-background max-h-[75vh] w-full overflow-y-auto rounded-lg border p-6 shadow-lg"
        >
          {title && (
            <p
              aria-hidden
              className="mb-4 text-lg leading-none font-semibold text-yellow-500"
            >
              {title}
            </p>
          )}
          <ContentErrorBoundary>{pages[index]}</ContentErrorBoundary>
        </motion.div>
      </AnimatePresence>

      <DialogClose asChild>
        <Button
          size="icon"
          aria-label="Close"
          className={cn(controlClassName, "absolute -top-12 right-0")}
        >
          <IoClose className="size-5" />
        </Button>
      </DialogClose>

      {hasPrev && (
        <Button
          size="icon-lg"
          aria-label="Previous page"
          onClick={() => goTo(index - 1)}
          className={cn(
            controlClassName,
            "absolute top-1/2 left-2 -translate-y-1/2 sm:left-0 sm:-translate-x-[calc(100%+1rem)]",
          )}
        >
          <FaChevronLeft />
        </Button>
      )}

      {hasNext && (
        <Button
          size="icon-lg"
          aria-label="Next page"
          onClick={() => goTo(index + 1)}
          className={cn(
            controlClassName,
            "absolute top-1/2 right-2 -translate-y-1/2 sm:right-0 sm:translate-x-[calc(100%+1rem)]",
          )}
        >
          <FaChevronRight />
        </Button>
      )}

      {total > 1 && (
        <div className="absolute inset-x-0 -bottom-8 flex justify-center gap-2">
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to page ${i + 1}`}
              aria-current={i === index ? "page" : undefined}
              onClick={() => goTo(i)}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                i === index
                  ? "bg-game-gold w-6"
                  : "w-2.5 bg-white/50 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
};
