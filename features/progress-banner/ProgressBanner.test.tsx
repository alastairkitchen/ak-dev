import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import appReducer, { CV_SECTIONS, type CvSection } from "@/store/appSlice";
import contentReducer from "@/store/contentSlice";
import { ProgressBanner } from "./ProgressBanner";

const renderBanner = (cvProgress: CvSection[], doomDiskFound = false) => {
  const app = appReducer(undefined, { type: "@@INIT" });
  const store = configureStore({
    reducer: { app: appReducer, content: contentReducer },
    preloadedState: {
      app: {
        ...app,
        cvProgress,
        doomDiskFound,
        gameMode: "game" as const,
      },
    },
  });
  render(
    <Provider store={store}>
      <ProgressBanner />
    </Provider>,
  );
  return store;
};

describe("ProgressBanner Doom button", () => {
  it("is locked until every CV section is found", () => {
    const store = renderBanner(["summary", "skills"]);

    fireEvent.click(screen.getByTitle("Doom, locked"));

    expect(store.getState().app.currentOpenModal).toBeNull();
  });

  it("stays locked when every section is found but the PC is not used", () => {
    renderBanner([...CV_SECTIONS]);

    expect(screen.queryByTitle("Play Doom")).toBeNull();
  });

  it("opens Doom and pauses the game once the floppy disk is found", () => {
    const store = renderBanner([...CV_SECTIONS], true);

    fireEvent.click(screen.getByTitle("Play Doom"));

    expect(store.getState().app.currentOpenModal).toBe("doom");
    expect(store.getState().app.gameMode).toBe("text-box");
  });
});
