import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import appReducer from "@/store/appSlice";
import contentReducer from "@/store/contentSlice";
import { GameControls } from "./GameControls";
import { GAME_ROOT_ID } from "@/features/game-canvas/const";

const renderControls = () => {
  const store = configureStore({
    reducer: { app: appReducer, content: contentReducer },
  });
  render(
    <Provider store={store}>
      <div id={GAME_ROOT_ID} tabIndex={0} />
      <GameControls />
    </Provider>,
  );
  return store;
};

describe("GameControls", () => {
  it("sends keydown on press and keyup on release", () => {
    renderControls();
    const keys: string[] = [];
    const log = (e: KeyboardEvent) => keys.push(`${e.type}:${e.key}`);
    document.addEventListener("keydown", log);
    document.addEventListener("keyup", log);

    const up = screen.getByRole("button", { name: /Move up/ });
    fireEvent.pointerDown(up);
    fireEvent.pointerUp(up);

    expect(keys).toEqual(["keydown:ArrowUp", "keyup:ArrowUp"]);
    document.removeEventListener("keydown", log);
    document.removeEventListener("keyup", log);
  });

  it("lists all five controls", () => {
    renderControls();
    expect(screen.getAllByRole("button")).toHaveLength(5);
    expect(
      screen.getByRole("button", { name: "Interact: Enter or Space" }),
    ).toBeInTheDocument();
  });
});
