import {
  advanceTextBox,
  congratsMessageShownSelector,
  cvProgressSelector,
  dismissTextBox,
  retreatTextBoxChunk,
  setTextBoxConfirmSelection,
  startGame,
  TextBoxStep,
  textBoxChunksSelector,
  textBoxConfirmSelectionSelector,
  textBoxContentFailedSelector,
  textBoxContentSelector,
  textBoxModalSelector,
  textBoxCurrentChunkIndexSelector,
  textBoxHeaderSelector,
  textBoxIsOpenSelector,
  textBoxStepSelector,
} from "@/store/appSlice";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { IoCaretDownSharp, IoCaretUpSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef } from "react";
import { AppDispatch } from "@/store";
import {
  HEADER_SEPARATOR,
  hasCvProgressChunk,
} from "@/features/game-canvas/utils/chunkText";
import {
  ContentErrorBoundary,
  ContentLoadError,
} from "@/features/content/ContentErrorBoundary";

// Throws when the doc failed, so the ContentErrorBoundary shows its fallback.
const TextBoxBody = ({ text, failed }: { text: string; failed: boolean }) => {
  if (failed) throw new ContentLoadError();
  return <p>{text}</p>;
};

// Text box sits on light paper in every theme, so colours are fixed.
const POPUP_BUTTON = "absolute right-0 top-[-10px] -translate-y-full";
const DARK_BUTTON =
  "bg-black text-white hover:bg-black/80 focus:bg-game-gold focus:text-black";
const GOLD_BUTTON = "bg-game-gold text-black hover:bg-game-gold/90";
const ARROW_BUTTON = cn(
  "absolute right-[5px] size-[30px] min-w-0 p-0 [&_svg:not([class*='size-'])]:size-5",
  GOLD_BUTTON,
);

export const TextBox = () => {
  const dispatch = useDispatch<AppDispatch>();

  const textBoxIsOpen = useSelector(textBoxIsOpenSelector);
  const textBoxContent = useSelector(textBoxContentSelector);
  const textBoxHeader = useSelector(textBoxHeaderSelector);
  const currentChunkIndex = useSelector(textBoxCurrentChunkIndexSelector);
  const textChunks = useSelector(textBoxChunksSelector);
  const step = useSelector(textBoxStepSelector);
  const confirmSelection = useSelector(textBoxConfirmSelectionSelector);
  const textBoxContentFailed = useSelector(textBoxContentFailedSelector);
  const textBoxModal = useSelector(textBoxModalSelector);
  const cvProgress = useSelector(cvProgressSelector);
  const congratsMessageShown = useSelector(congratsMessageShownSelector);

  const isLastChunk = currentChunkIndex + 1 >= textChunks.length;

  const continueButtonRef = useRef<HTMLButtonElement>(null);
  const startGameButtonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const previousButtonRef = useRef<HTMLButtonElement>(null);
  const stepRef = useRef<TextBoxStep>(step);

  useEffect(() => {
    if (!textBoxIsOpen) return;

    if (step === "confirm") {
      (confirmSelection === "no" ? noButtonRef : yesButtonRef).current?.focus();
      return;
    }

    if (step === "advance" || step === "close") {
      continueButtonRef.current?.focus();
    }

    if (step === "start") {
      startGameButtonRef.current?.focus();
    }
  }, [textBoxIsOpen, textBoxContent, step, confirmSelection]);

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (stepRef.current === "advance") {
        if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
          dispatch(advanceTextBox());
        }
      }

      if (stepRef.current === "start") {
        if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
          dispatch(retreatTextBoxChunk());
        }
      }

      if (stepRef.current === "confirm") {
        if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
          dispatch(setTextBoxConfirmSelection("yes"));
        }
        if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
          dispatch(setTextBoxConfirmSelection("no"));
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dispatch]);

  if (!textBoxIsOpen || (!textBoxContent && !textBoxContentFailed)) {
    return null;
  }

  const isProgressChunkFirst = hasCvProgressChunk(
    cvProgress,
    congratsMessageShown,
    textBoxModal,
  );

  return (
    <div className="absolute bottom-[60px] left-1/2 min-h-[140px] w-[calc(100%-40px)] -translate-x-1/2 rounded-[6px] border-[3px] border-black bg-game-paper p-[10px] pr-[45px] text-black">
      {step === "start" && (
        <Button
          ref={startGameButtonRef}
          className={cn(POPUP_BUTTON, DARK_BUTTON, "h-[30px] px-3")}
          onClick={() => dispatch(startGame())}
        >
          Start Game
        </Button>
      )}

      <Button
        ref={continueButtonRef}
        aria-label="Next message"
        className={cn(ARROW_BUTTON, "bottom-[5px]")}
        style={{ opacity: isLastChunk ? 0.3 : 1 }}
        onClick={() => dispatch(advanceTextBox())}
      >
        <IoCaretDownSharp />
      </Button>

      <Button
        ref={previousButtonRef}
        aria-label="Previous message"
        className={cn(ARROW_BUTTON, "bottom-[40px]")}
        style={{ opacity: currentChunkIndex > 0 ? 1 : 0.3 }}
        onClick={() => dispatch(retreatTextBoxChunk())}
      >
        <IoCaretUpSharp />
      </Button>

      {(() => {
        const chunk = textChunks[currentChunkIndex] ?? textChunks[0] ?? "";
        const headerPrefix = textBoxHeader
          ? `${textBoxHeader}${HEADER_SEPARATOR}`
          : null;
        const hasHeader = !!headerPrefix && chunk.startsWith(headerPrefix);
        const body = hasHeader ? chunk.slice(headerPrefix.length) : chunk;
        // The progress message is ours, not doc copy, so it never fails.
        const isDocChunk = !(isProgressChunkFirst && currentChunkIndex === 0);

        return (
          <>
            {hasHeader && <p className="mb-1 font-bold">{textBoxHeader}</p>}
            <ContentErrorBoundary
              resetKey={`${textBoxContentFailed}|${textBoxContent}|${currentChunkIndex}`}
            >
              <TextBoxBody
                text={body}
                failed={textBoxContentFailed && isDocChunk}
              />
            </ContentErrorBoundary>
          </>
        );
      })()}

      {step === "close" && (
        <Button
          className={cn(POPUP_BUTTON, GOLD_BUTTON, "w-[60px] min-w-0 p-0")}
          onClick={() => dispatch(dismissTextBox())}
        >
          Close
        </Button>
      )}

      {step === "confirm" && <p className="mt-2">Read more?</p>}

      {step === "confirm" && (
        <div
          className={cn(POPUP_BUTTON, "flex w-[60px] flex-col gap-[5px]")}
          style={{
            background: "inherit",
            border: "inherit",
            borderRadius: "inherit",
          }}
        >
          <Button
            ref={yesButtonRef}
            data-focus-element-id="yes-button"
            className={cn(DARK_BUTTON, "w-full min-w-0 p-0")}
            onClick={() => dispatch(advanceTextBox())}
          >
            Yes
          </Button>

          <Button
            ref={noButtonRef}
            data-focus-element-id="no-button"
            className={cn(DARK_BUTTON, "w-full min-w-0 p-0")}
            onClick={() => dispatch(dismissTextBox())}
          >
            No
          </Button>
        </div>
      )}
    </div>
  );
};
