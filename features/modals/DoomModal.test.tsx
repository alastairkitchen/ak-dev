import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import appReducer from "@/store/appSlice";
import contentReducer from "@/store/contentSlice";
import { DoomModal } from "./DoomModal";

describe("DoomModal", () => {
  it("focuses the Play button when it opens", () => {
    const store = configureStore({
      reducer: { app: appReducer, content: contentReducer },
    });
    render(
      <Provider store={store}>
        <DoomModal open onClose={() => {}} />
      </Provider>,
    );

    expect(screen.getByRole("button", { name: "Play" })).toHaveFocus();
  });
});
