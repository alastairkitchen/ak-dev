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

describe("Doom unlock", () => {
  const makeStore = () =>
    configureStore({ reducer: { app: appReducer, content: contentReducer } });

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
});
