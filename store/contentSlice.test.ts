import { configureStore } from "@reduxjs/toolkit";
import appReducer, { openInteraction, setGameMode } from "./appSlice";
import contentReducer, {
  contentByIdSelector,
  setContent,
} from "./contentSlice";
import type { Interaction } from "@/features/game-objects/collision-objects";
import { INTRO_INTERACTION } from "@/features/game-objects/interaction-objects/intro";

const makeStore = () => {
  const store = configureStore({
    reducer: { app: appReducer, content: contentReducer },
  });
  store.dispatch(setGameMode("game"));
  return store;
};

const summaryInteraction: Interaction = {
  playerDirectionToActivate: "up",
  modalType: "cvSummary",
  cvSection: "summary",
  textBoxHeader: "Professional Summary",
  textBoxContent: null,
  contentId: "textbox.summary",
};

describe("contentSlice", () => {
  it("stores fetched content and selects it by id", () => {
    const store = makeStore();
    store.dispatch(setContent({ "modal.skills": "**Frontend:** React" }));

    expect(contentByIdSelector("modal.skills")(store.getState())).toBe(
      "**Frontend:** React",
    );
    expect(
      contentByIdSelector("modal.summary")(store.getState()),
    ).toBeUndefined();
  });
});

describe("openInteraction", () => {
  it("uses fetched content when loaded", () => {
    const store = makeStore();
    store.dispatch(setContent({ "textbox.summary": "From Google Docs" }));

    store.dispatch(openInteraction(summaryInteraction));

    const { app } = store.getState();
    expect(app.textBoxContent).toBe("From Google Docs");
    expect(app.textBoxContentFailed).toBe(false);
    expect(app.textBoxHeader).toBe("Professional Summary");
    expect(app.textBoxModal).toBe("cvSummary");
    expect(app.cvProgress).toEqual(["summary"]);
  });

  it("opens a failed text box when the doc content is missing", () => {
    const store = makeStore();

    store.dispatch(openInteraction(summaryInteraction));

    const { app } = store.getState();
    expect(app.textBoxIsOpen).toBe(true);
    expect(app.textBoxContentFailed).toBe(true);
    expect(app.textBoxContent).toBe("");
    expect(app.textBoxHeader).toBe("Professional Summary");
    expect(app.textBoxModal).toBe("cvSummary");
    expect(app.cvProgress).toEqual(["summary"]);
  });

  it("ignores textBoxContent when contentId is set", () => {
    const store = makeStore();

    store.dispatch(
      openInteraction({ ...summaryInteraction, textBoxContent: "Stale copy" }),
    );

    const { app } = store.getState();
    expect(app.textBoxContent).toBe("");
    expect(app.textBoxContentFailed).toBe(true);
  });

  it("opens the intro from its doc and sets introIsOpen", () => {
    const store = makeStore();
    store.dispatch(setContent({ "textbox.intro": "Welcome to Mallet Town" }));

    store.dispatch(openInteraction(INTRO_INTERACTION, true));

    const { app } = store.getState();
    expect(app.introIsOpen).toBe(true);
    expect(app.textBoxIsOpen).toBe(true);
    expect(app.textBoxContent).toBe("Welcome to Mallet Town");
    expect(app.textBoxHeader).toBe("Welcome!");
    expect(app.gameMode).toBe("text-box");
  });

  it("opens a failed intro when the intro doc is missing", () => {
    const store = makeStore();

    store.dispatch(openInteraction(INTRO_INTERACTION, true));

    const { app } = store.getState();
    expect(app.introIsOpen).toBe(true);
    expect(app.textBoxIsOpen).toBe(true);
    expect(app.textBoxContentFailed).toBe(true);
    expect(app.textBoxStep).toBe("start");
  });

  it("does nothing for a flavour item with no text", () => {
    const store = makeStore();
    const before = store.getState().app;

    store.dispatch(
      openInteraction({
        ...summaryInteraction,
        contentId: undefined,
        textBoxContent: null,
      }),
    );

    expect(store.getState().app).toBe(before);
  });

  it("clears introIsOpen for normal interactions", () => {
    const store = makeStore();
    store.dispatch(setContent({ "textbox.summary": "From Google Docs" }));

    store.dispatch(openInteraction(summaryInteraction));

    expect(store.getState().app.introIsOpen).toBe(false);
  });

  it("does not mark progress for flavour items", () => {
    const store = makeStore();

    store.dispatch(
      openInteraction({
        ...summaryInteraction,
        modalType: null,
        cvSection: null,
        contentId: undefined,
        textBoxContent: "A cup of tea.",
      }),
    );

    const { app } = store.getState();
    expect(app.textBoxContent).toBe("A cup of tea.");
    expect(app.cvProgress).toEqual([]);
  });
});
