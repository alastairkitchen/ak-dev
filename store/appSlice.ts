import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AppDispatch, RootState } from ".";
import {
  chunkText,
  getCvProgressMessage,
  REMAINING_NUMBER_WORD_MAP,
} from "@/features/game-canvas/utils/chunkText";
import type { Interaction } from "@/features/game-objects/collision-objects";

export type ModalType =
  | "cvSummary"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "doom";

export type CvSection =
  | "summary"
  | "skills"
  | "experience"
  | "projects"
  | "education";

export const CV_SECTIONS: CvSection[] = [
  "summary",
  "skills",
  "experience",
  "projects",
  "education",
];

export type GameMode = "game" | "text-box";
export type TextBoxStep = "advance" | "close" | "confirm" | "start";
export type TextBoxConfirmSelection = "yes" | "no";

export interface AppState {
  currentOpenModal: ModalType | null;
  cvProgress: CvSection[];
  textBoxIsOpen: boolean;
  textBoxHeader: string | null;
  textBoxContent: string | null;
  // The text box doc failed to load: TextBox shows a fallback message.
  textBoxContentFailed: boolean;
  textBoxModal: ModalType | null;
  textBoxCurrentChunkIndex: number;
  textBoxStep: TextBoxStep;
  textBoxConfirmSelection: TextBoxConfirmSelection;
  gameMode: GameMode;
  congratsMessageShown: boolean;
  congratsDeferred: boolean;
  doomDiskFound: boolean;
  interactionCooldownUntil: number | null;
  introIsOpen: boolean;
}

// Inputs chunkText/the step calculation depend on - kept narrow so it can be
// called from reducers with the in-progress Immer draft.
type TextBoxStepInputs = Pick<
  AppState,
  | "textBoxHeader"
  | "textBoxContent"
  | "cvProgress"
  | "congratsMessageShown"
  | "textBoxModal"
  | "textBoxCurrentChunkIndex"
  | "introIsOpen"
>;

const computeTextBoxStep = (state: TextBoxStepInputs): TextBoxStep => {
  const chunks = chunkText(
    state.textBoxHeader || "",
    state.textBoxContent || "",
    state.cvProgress,
    state.congratsMessageShown,
    state.textBoxModal,
  );
  const isLastChunk = state.textBoxCurrentChunkIndex + 1 >= chunks.length;

  if (!isLastChunk) return "advance";
  if (state.introIsOpen) return "start";
  if (state.textBoxModal !== null) return "confirm";
  return "close";
};

// Recomputes the step and resets the confirm selection whenever it (re)enters "confirm".
const applyTextBoxStep = (state: AppState) => {
  state.textBoxStep = computeTextBoxStep(state);

  if (state.textBoxStep === "confirm") {
    state.textBoxConfirmSelection = "yes";
  }
};

const initialState: AppState = {
  currentOpenModal: null,
  cvProgress: [],
  textBoxIsOpen: true,
  textBoxHeader: null,
  textBoxContent: "",
  textBoxContentFailed: false,
  textBoxModal: null,
  gameMode: "text-box",
  congratsMessageShown: false,
  congratsDeferred: false,
  doomDiskFound: false,
  textBoxCurrentChunkIndex: 0,
  textBoxStep: "start",
  textBoxConfirmSelection: "yes",
  interactionCooldownUntil: null,
  introIsOpen: true,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    openAppModal: (state, action: PayloadAction<ModalType>) => {
      state.currentOpenModal = action.payload;
    },
    closeAppModal: (state) => {
      state.currentOpenModal = null;
    },
    setCvProgress: (state, action: PayloadAction<CvSection>) => {
      if (state.cvProgress.includes(action.payload)) return;
      state.cvProgress = [...state.cvProgress, action.payload];
      // New section found: show its progress message once.
      state.congratsMessageShown = false;
      applyTextBoxStep(state);
    },
    setGameMode: (state, action: PayloadAction<GameMode>) => {
      state.gameMode = action.payload;
    },
    openTextBox: (
      state,
      action: PayloadAction<{
        header: string | null;
        content: string | null;
        modalType: ModalType | null;
        isIntro?: boolean;
        contentFailed?: boolean;
      }>,
    ) => {
      state.introIsOpen = action.payload.isIntro ?? false;
      state.gameMode = "text-box";
      state.textBoxIsOpen = true;
      state.textBoxHeader = action.payload.header;
      state.textBoxContent = action.payload.content;
      state.textBoxContentFailed = action.payload.contentFailed ?? false;
      state.textBoxModal = action.payload.modalType;
      applyTextBoxStep(state);
    },
    closeTextBox: (state) => {
      state.gameMode = "game";
      state.textBoxIsOpen = false;
      state.textBoxContent = "";
      state.textBoxContentFailed = false;
      state.textBoxModal = null;
      state.textBoxCurrentChunkIndex = 0;
      state.interactionCooldownUntil = Date.now() + 500;
      applyTextBoxStep(state);
    },
    setCongratsMessageShown: (state) => {
      state.congratsMessageShown = true;
      applyTextBoxStep(state);
    },
    deferCongratsMessage: (state) => {
      state.congratsMessageShown = true;
      state.congratsDeferred = true;
      applyTextBoxStep(state);
    },
    clearDeferredCongrats: (state) => {
      state.congratsDeferred = false;
    },
    findDoomDisk: (state) => {
      state.doomDiskFound = true;
    },
    setTextBoxCurrentChunkIndex: (state, action: PayloadAction<number>) => {
      state.textBoxCurrentChunkIndex = action.payload;
      applyTextBoxStep(state);
    },
    setTextBoxConfirmSelection: (
      state,
      action: PayloadAction<TextBoxConfirmSelection>,
    ) => {
      state.textBoxConfirmSelection = action.payload;
    },
    setInteractionCooldown: (state, action: PayloadAction<number>) => {
      state.interactionCooldownUntil = Date.now() + action.payload;
    },
    clearInteractionCooldown: (state) => {
      state.interactionCooldownUntil = null;
    },
    unlockDoom: (state) => {
      state.cvProgress = [...CV_SECTIONS];
      state.congratsMessageShown = true;
      state.congratsDeferred = false;
      state.doomDiskFound = true;
    },
    startGame: (state) => {
      state.introIsOpen = false;
      state.textBoxIsOpen = false;
      state.textBoxContent = "";
      state.textBoxContentFailed = false;
      state.textBoxCurrentChunkIndex = 0;
      state.gameMode = "game";
      applyTextBoxStep(state);
    },
  },
});

export const {
  openAppModal,
  closeAppModal,
  setCvProgress,
  openTextBox,
  closeTextBox,
  setGameMode,
  setCongratsMessageShown,
  deferCongratsMessage,
  clearDeferredCongrats,
  findDoomDisk,
  setTextBoxCurrentChunkIndex,
  setTextBoxConfirmSelection,
  setInteractionCooldown,
  clearInteractionCooldown,
  startGame,
  unlockDoom,
} = appSlice.actions;

export const currentOpenModalSelector: (
  state: RootState,
) => ModalType | null = (state) => state.app.currentOpenModal;

export const cvProgressSelector: (state: RootState) => CvSection[] = (state) =>
  state.app.cvProgress;

export const allCvSectionsFoundSelector: (state: RootState) => boolean = (
  state,
) => CV_SECTIONS.every((section) => state.app.cvProgress.includes(section));

export const doomUnlockedSelector: (state: RootState) => boolean = (state) =>
  state.app.doomDiskFound;

export const textBoxIsOpenSelector: (state: RootState) => boolean = (state) =>
  state.app.textBoxIsOpen;

export const textBoxHeaderSelector: (state: RootState) => string | null = (
  state,
) => state.app.textBoxHeader;

export const textBoxContentSelector: (state: RootState) => string | null = (
  state,
) => state.app.textBoxContent;

export const textBoxContentFailedSelector: (state: RootState) => boolean = (
  state,
) => state.app.textBoxContentFailed;

export const textBoxModalSelector: (state: RootState) => ModalType | null = (
  state,
) => state.app.textBoxModal;

export const introIsOpenSelector: (state: RootState) => boolean = (state) =>
  state.app.introIsOpen;

export const gameModeSelector: (state: RootState) => GameMode = (state) =>
  state.app.gameMode;

export const congratsMessageShownSelector: (state: RootState) => boolean = (
  state,
) => state.app.congratsMessageShown;

export const textBoxCurrentChunkIndexSelector: (state: RootState) => number = (
  state,
) => state.app.textBoxCurrentChunkIndex;

export const interactionCooldownUntilSelector: (
  state: RootState,
) => number | null = (state) => state.app.interactionCooldownUntil;

export const textBoxChunksSelector: (state: RootState) => string[] = (state) =>
  chunkText(
    state.app.textBoxHeader || "",
    state.app.textBoxContent || "",
    state.app.cvProgress,
    state.app.congratsMessageShown,
    state.app.textBoxModal,
  );

export const textBoxStepSelector: (state: RootState) => TextBoxStep = (state) =>
  state.app.textBoxStep;

export const textBoxConfirmSelectionSelector: (
  state: RootState,
) => TextBoxConfirmSelection = (state) => state.app.textBoxConfirmSelection;

export const showDeferredCongrats =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const { congratsDeferred, cvProgress } = getState().app;

    if (!congratsDeferred) return;
    dispatch(clearDeferredCongrats());
    dispatch(
      openTextBox({
        header: null,
        content: getCvProgressMessage(cvProgress.length),
        modalType: null,
      }),
    );
  };

export const dismissTextBox =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const { congratsMessageShown, textBoxModal } = getState().app;

    dispatch(closeTextBox());

    if (!congratsMessageShown && textBoxModal !== null) {
      dispatch(setCongratsMessageShown());
    }

    dispatch(showDeferredCongrats());
  };

export const skipToDoom = () => (dispatch: AppDispatch) => {
  dispatch(unlockDoom());
  dispatch(startGame());
  dispatch(setGameMode("text-box"));
  dispatch(openAppModal("doom"));
};

export const dismissAppModal = () => (dispatch: AppDispatch) => {
  dispatch(closeAppModal());
  dispatch(showDeferredCongrats());
};

export const getTallGrassMessage = (remaining: number): string => {
  if (remaining <= 0) {
    return "Ali is cooking up more places to explore, there will be more to explore soon. Log onto the PC in ali's bedroom to collect your prize.";
  }

  const sections = remaining === 1 ? "CV section" : "CV sections";
  const verb = remaining === 1 ? "is" : "are";
  return `There ${verb} still ${REMAINING_NUMBER_WORD_MAP[remaining]} ${sections} to find, explore Ali's house and Alex's house to find them.`;
};

export const openTallGrassMessage =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const { gameMode, cvProgress } = getState().app;
    if (gameMode !== "game") return;

    const remaining = CV_SECTIONS.filter(
      (section) => !cvProgress.includes(section),
    ).length;

    dispatch(
      openTextBox({
        header: null,
        content: getTallGrassMessage(remaining),
        modalType: null,
      }),
    );
  };

export const openInteraction =
  (baseInteraction: Interaction, isIntro = false) =>
  (dispatch: AppDispatch, getState: () => RootState) => {
    if (!isIntro && getState().app.gameMode !== "game") return;

    const allFoundBefore = allCvSectionsFoundSelector(getState());
    const isPrize = baseInteraction.unlocked !== undefined;
    const interaction: Interaction =
      baseInteraction.unlocked && allFoundBefore
        ? {
            ...baseInteraction.unlocked,
            playerDirectionToActivate:
              baseInteraction.playerDirectionToActivate,
          }
        : baseInteraction;
    const content = interaction.contentId
      ? getState().content.entries[interaction.contentId]
      : interaction.textBoxContent;

    // Doc failed to load: still open, TextBox shows the fallback message.
    const contentFailed = !content && interaction.contentId !== undefined;

    if (!content && !contentFailed) {
      if (isIntro) dispatch(startGame());
      return;
    }

    dispatch(
      openTextBox({
        header: interaction.textBoxHeader,
        content: content ?? "",
        modalType: interaction.modalType,
        isIntro,
        contentFailed,
      }),
    );

    if (isPrize && allFoundBefore) {
      dispatch(findDoomDisk());
    }

    if (interaction.cvSection !== null) {
      dispatch(setCvProgress(interaction.cvSection));

      const completesCv =
        !allFoundBefore && allCvSectionsFoundSelector(getState());
      if (isPrize && completesCv) {
        dispatch(deferCongratsMessage());
      }
    }
  };

export const retreatTextBoxChunk =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const { textBoxCurrentChunkIndex } = getState().app;

    if (textBoxCurrentChunkIndex === 0) return;
    dispatch(setTextBoxCurrentChunkIndex(textBoxCurrentChunkIndex - 1));
  };

export const advanceTextBox =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const state = getState();
    const step = textBoxStepSelector(state);

    switch (step) {
      case "advance":
        dispatch(
          setTextBoxCurrentChunkIndex(state.app.textBoxCurrentChunkIndex + 1),
        );
        break;
      case "close":
        dispatch(dismissTextBox());
        break;
      case "confirm":
        if (state.app.textBoxModal) {
          dispatch(openAppModal(state.app.textBoxModal));
        }
        break;
      case "start":
        dispatch(startGame());
        break;
    }
  };

export const activateTextBoxConfirmSelection =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const { textBoxConfirmSelection } = getState().app;

    if (textBoxConfirmSelection === "no") {
      dispatch(dismissTextBox());
    } else {
      dispatch(advanceTextBox());
    }
  };

export default appSlice.reducer;
