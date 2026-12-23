"use client";
import {
  KeyboardEvent,
  ReactNode,
  TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  Variants,
} from "motion/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { ContentErrorBoundary } from "@/features/content/ContentErrorBoundary";
import { cn } from "@/lib/utils";

type Direction = 1 | -1;

const SWIPE_MIN_DISTANCE = 50;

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

const panelClassName = "bg-background rounded-lg border shadow-lg";

const controlClassName =
  "rounded-full bg-game-purple text-black shadow-lg hover:bg-game-purple-hover";

const headerIconClassName =
  "text-game-purple transition-opacity hover:text-game-purple-hover disabled:pointer-events-none disabled:opacity-30";

const CloseButton: React.FC = () => (
  <DialogClose aria-label="Close" className={headerIconClassName}>
    <IoClose className="size-5 cursor-pointer" />
  </DialogClose>
);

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
  const isLastPage = index + 1 === total;
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasNavigated = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const focusClose = useCallback(() => {
    if (!hasNavigated.current || !isLastPage) return;
    closeRef.current?.focus({ preventScroll: true });
  }, [isLastPage]);

  useEffect(focusClose, [index, focusClose]);

  const refocusCloseIfLost = () => {
    const active = document.activeElement;
    const focusLost =
      !active ||
      active === document.body ||
      active.getAttribute("role") === "dialog";
    if (focusLost) focusClose();
  };

  const goTo = (next: number) => {
    if (next === index || next < 0 || next >= total) return;
    hasNavigated.current = true;
    setPage([next, next > index ? 1 : -1]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "ArrowRight") goTo(index + 1);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStart.current =
      e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN_DISTANCE || Math.abs(dx) <= Math.abs(dy))
      return;
    goTo(dx < 0 ? index + 1 : index - 1);
  };

  return (
    <div className="relative flex flex-col gap-2" onKeyDown={handleKeyDown}>
      <div
        className={cn(
          panelClassName,
          "flex items-center justify-between gap-4 px-6 py-4",
        )}
      >
        <DialogTitle className="text-lg leading-none font-semibold text-game-purple">
          {title}
        </DialogTitle>
        <div className="flex items-center gap-3">
          {total > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous"
                disabled={!hasPrev}
                onClick={() => goTo(index - 1)}
                className={headerIconClassName}
              >
                <FaChevronLeft className="size-3 cursor-pointer" />
              </button>
              <button
                type="button"
                aria-label="Next"
                disabled={!hasNext}
                onClick={() => goTo(index + 1)}
                className={headerIconClassName}
              >
                <FaChevronRight className="size-3 cursor-pointer" />
              </button>
            </>
          )}
          <CloseButton />
        </div>
      </div>

      <div
        className="relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            variants={reduceMotion ? fadeVariants : slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            onAnimationComplete={(definition) => {
              if (definition === "center") refocusCloseIfLost();
            }}
            aria-live="polite"
            className={cn(
              panelClassName,
              "flex w-full flex-col",
              title ? "max-h-[65vh]" : "max-h-[75vh]",
            )}
          >
            <div className="min-h-0 flex-1 overflow-y-auto p-6">
              <ContentErrorBoundary>{pages[index]}</ContentErrorBoundary>

              <div className="flex gap-2 pb-6 pt-6">
                {hasPrev && (
                  <Button
                    aria-label="Previous page"
                    onClick={() => goTo(index - 1)}
                    className={cn(
                      controlClassName,
                      "rounded-sm cursor-pointer opacity-70",
                    )}
                  >
                    <FaChevronLeft className="size-3" />
                    Previous
                  </Button>
                )}
                {hasNext && (
                  <Button
                    aria-label="Next page"
                    onClick={() => goTo(index + 1)}
                    className={cn(
                      controlClassName,
                      "rounded-sm cursor-pointer",
                    )}
                  >
                    Next
                    <FaChevronRight className="size-3" />
                  </Button>
                )}
                {isLastPage && (
                  <DialogClose asChild>
                    <Button
                      ref={closeRef}
                      aria-label="Close dialog"
                      className={cn(
                        controlClassName,
                        "rounded-sm cursor-pointer focus-visible:ring-white",
                      )}
                    >
                      Close
                    </Button>
                  </DialogClose>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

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
                  "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                  i === index
                    ? "bg-game-purple w-6"
                    : "w-2.5 bg-white/50 hover:bg-white/80",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
