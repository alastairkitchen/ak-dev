import appReducer, {
  AppState,
  closeTextBox,
  openTextBox,
  setInteractionCooldown,
  clearInteractionCooldown,
  setCongratsMessageShown,
  setCvProgress,
  allCvSectionsFoundSelector,
  openInteraction,
  CV_SECTIONS,
  CvSection,
  doomUnlockedSelector,
  textBoxChunksSelector,
  setTextBoxConfirmSelection,
  activateTextBoxConfirmSelection,
  dismissTextBox,
  dismissAppModal,
  setGameMode,
  skipToDoom,
  openTallGrassMessage,
  getTallGrassMessage,
} from "./appSlice";
import { configureStore } from "@reduxjs/toolkit";
import contentReducer from "./contentSlice";
import type { Interaction } from "@/features/game-objects/collision-objects";

const getInitialState = (): AppState =>
  appReducer(undefined, { type: "@@INIT" });

describe("appSlice", () => {
  it("re-arms the progress message only for a new CV section", () => {
    let state = appReducer(getInitialState(), setCvProgress("skills"));
    state = appReducer(state, setCongratsMessageShown());

    state = appReducer(state, setCvProgress("skills"));
    expect(state.congratsMessageShown).toBe(true);

    state = appReducer(state, setCvProgress("summary"));
    expect(state.congratsMessageShown).toBe(false);
  });

  it("opens the text box with the given content", () => {
    const state = appReducer(
      getInitialState(),
      openTextBox({
        header: "Technical Skills",
        content: "React, TypeScript",
        modalType: "skills",
      }),
    );

    expect(state.gameMode).toBe("text-box");
    expect(state.textBoxIsOpen).toBe(true);
    expect(state.textBoxHeader).toBe("Technical Skills");
    expect(state.textBoxContent).toBe("React, TypeScript");
    expect(state.textBoxModal).toBe("skills");
  });

  it("resets the text box and starts an interaction cooldown on close", () => {
    const opened = appReducer(
      getInitialState(),
      openTextBox({ header: "h", content: "c", modalType: null }),
    );

    const state = appReducer(opened, closeTextBox());

    expect(state.gameMode).toBe("game");
    expect(state.textBoxIsOpen).toBe(false);
    expect(state.textBoxModal).toBeNull();
    expect(state.textBoxCurrentChunkIndex).toBe(0);
    expect(state.interactionCooldownUntil).toBeGreaterThan(Date.now());
  });

  it("sets and clears an interaction cooldown", () => {
    const cooledDown = appReducer(
      getInitialState(),
      setInteractionCooldown(1000),
    );
    expect(cooledDown.interactionCooldownUntil).toBeGreaterThan(Date.now());

    const cleared = appReducer(cooledDown, clearInteractionCooldown());
    expect(cleared.interactionCooldownUntil).toBeNull();
  });
});

const pc: Interaction = {
  playerDirectionToActivate: "up",
  modalType: "experience",
  cvSection: "experience",
  textBoxHeader: "Professional Experience",
  textBoxContent: "Experience copy",
  unlocked: {
    modalType: "doom",
    cvSection: null,
    textBoxHeader: "Ali's PC",
    textBoxContent: "Play Doom?",
  },
};

const findAllBut = (
  store: { dispatch: (action: ReturnType<typeof setCvProgress>) => unknown },
  missing: CvSection,
) =>
  CV_SECTIONS.filter((section) => section !== missing).forEach((section) =>
    store.dispatch(setCvProgress(section)),
  );

const makeStore = () => {
  const store = configureStore({
    reducer: { app: appReducer, content: contentReducer },
  });
  store.dispatch(setGameMode("game"));
  return store;
};

describe("Doom unlock", () => {
  const findAll = (store: ReturnType<typeof makeStore>) =>
    CV_SECTIONS.forEach((section) => store.dispatch(setCvProgress(section)));

  it("is locked until every CV section is found", () => {
    const store = makeStore();
    CV_SECTIONS.slice(0, 4).forEach((section) =>
      store.dispatch(setCvProgress(section)),
    );
    expect(allCvSectionsFoundSelector(store.getState())).toBe(false);

    store.dispatch(setCvProgress("education"));
    expect(allCvSectionsFoundSelector(store.getState())).toBe(true);
  });

  it("shows the locked interaction before all sections are found", () => {
    const store = makeStore();
    store.dispatch(openInteraction(pc));

    expect(store.getState().app.textBoxModal).toBe("experience");
    expect(store.getState().app.textBoxHeader).toBe("Professional Experience");
  });

  it("swaps to the unlocked interaction once all sections are found", () => {
    const store = makeStore();
    findAll(store);
    store.dispatch(openInteraction(pc));

    expect(store.getState().app.textBoxModal).toBe("doom");
    expect(store.getState().app.textBoxHeader).toBe("Ali's PC");
    expect(store.getState().app.textBoxContent).toBe("Play Doom?");
  });

  it("keeps Doom hidden until the PC is used after every section is found", () => {
    const store = makeStore();
    findAll(store);
    expect(doomUnlockedSelector(store.getState())).toBe(false);

    store.dispatch(openInteraction(pc));
    expect(doomUnlockedSelector(store.getState())).toBe(true);
  });

  it("does not unlock Doom when the PC finds the last section", () => {
    const store = makeStore();
    findAllBut(store, "experience");
    store.dispatch(openInteraction(pc));

    expect(doomUnlockedSelector(store.getState())).toBe(false);
  });
});

describe("Last section found on the PC", () => {
  const bookshelf: Interaction = {
    playerDirectionToActivate: "up",
    modalType: "skills",
    cvSection: "skills",
    textBoxHeader: "Technical Skills",
    textBoxContent: "Skills copy",
  };

  const lastOnPc = () => {
    const store = makeStore();
    findAllBut(store, "experience");
    store.dispatch(setCongratsMessageShown());
    store.dispatch(openInteraction(pc));
    return store;
  };

  it("shows the experience text before the congrats message", () => {
    const store = lastOnPc();

    expect(textBoxChunksSelector(store.getState())).toEqual([
      "Professional Experience\nExperience copy",
    ]);
    expect(store.getState().app.textBoxStep).toBe("confirm");
  });

  it("ignores the PC again while its text box is open", () => {
    const store = lastOnPc();
    store.dispatch(openInteraction(pc));

    expect(store.getState().app.textBoxHeader).toBe("Professional Experience");
    expect(store.getState().app.textBoxModal).toBe("experience");
    expect(doomUnlockedSelector(store.getState())).toBe(false);
  });

  it("shows the congrats message after clicking no", () => {
    const store = lastOnPc();
    store.dispatch(setTextBoxConfirmSelection("no"));
    store.dispatch(activateTextBoxConfirmSelection());

    expect(store.getState().app.textBoxIsOpen).toBe(true);
    expect(store.getState().app.textBoxContent).toMatch(/found all 5 sections/);
    expect(store.getState().app.textBoxModal).toBeNull();

    store.dispatch(dismissTextBox());
    expect(store.getState().app.textBoxIsOpen).toBe(false);
  });

  it("shows the congrats message after the modal closes", () => {
    const store = lastOnPc();
    store.dispatch(activateTextBoxConfirmSelection());
    expect(store.getState().app.currentOpenModal).toBe("experience");

    store.dispatch(closeTextBox());
    store.dispatch(dismissAppModal());

    expect(store.getState().app.currentOpenModal).toBeNull();
    expect(store.getState().app.textBoxIsOpen).toBe(true);
    expect(store.getState().app.textBoxContent).toMatch(/found all 5 sections/);
  });

  it("shows the congrats message first when the last section is elsewhere", () => {
    const store = makeStore();
    findAllBut(store, "skills");
    store.dispatch(setCongratsMessageShown());
    store.dispatch(openInteraction(bookshelf));

    expect(textBoxChunksSelector(store.getState())[0]).toMatch(
      /found all 5 sections/,
    );
    expect(store.getState().app.congratsDeferred).toBe(false);
  });

  it("skipToDoom unlocks everything and opens the doom modal", () => {
    const store = configureStore({
      reducer: { app: appReducer, content: contentReducer },
    });
    store.dispatch(skipToDoom());
    const state = store.getState();

    expect(allCvSectionsFoundSelector(state)).toBe(true);
    expect(doomUnlockedSelector(state)).toBe(true);
    expect(state.app.introIsOpen).toBe(false);
    expect(state.app.textBoxIsOpen).toBe(false);
    expect(state.app.gameMode).toBe("text-box");
    expect(state.app.currentOpenModal).toBe("doom");
  });
});

describe("Tall grass message", () => {
  it("counts the CV sections still to find", () => {
    const store = makeStore();
    store.dispatch(setCvProgress("skills"));
    store.dispatch(openTallGrassMessage());

    expect(store.getState().app.textBoxIsOpen).toBe(true);
    expect(store.getState().app.textBoxContent).toBe(
      "There are still 4 CV sections to find, explore Ali's house and Alex's house to find them.",
    );
  });

  it("uses singular for one section left", () => {
    expect(getTallGrassMessage(1)).toBe(
      "There is still 1 CV section to find, explore Ali's house and Alex's house to find them.",
    );
  });

  it("teases more places once every section is found", () => {
    const store = makeStore();
    CV_SECTIONS.forEach((section) => store.dispatch(setCvProgress(section)));
    store.dispatch(openTallGrassMessage());

    expect(store.getState().app.textBoxContent).toBe(
      "Ali is cooking up more places to explore, there will be more to explore soon.",
    );
  });

  it("does nothing outside game mode", () => {
    const store = makeStore();
    store.dispatch(setGameMode("text-box"));
    const before = store.getState().app;
    store.dispatch(openTallGrassMessage());

    expect(store.getState().app).toBe(before);
  });
});
