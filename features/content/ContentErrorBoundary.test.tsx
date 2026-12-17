import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import appReducer, { openInteraction, setGameMode } from "@/store/appSlice";
import contentReducer, { setContent } from "@/store/contentSlice";
import {
  CONTENT_ERROR_MESSAGE,
  ContentErrorBoundary,
  ContentLoadError,
} from "./ContentErrorBoundary";
import { MarkdownContent } from "@/features/modals/MarkdownContent";
import { SharedDialog } from "@/features/shared";
import { TextBox } from "@/features/text-box/TextBox";
import type { Interaction } from "@/features/game-objects/collision-objects";

jest.mock("react-markdown", () => ({
  __esModule: true,
  default: ({ children }: { children: string }) => <p>{children}</p>,
}));
jest.mock("remark-gfm", () => ({ __esModule: true, default: () => {} }));

const makeStore = () => {
  const store = configureStore({
    reducer: { app: appReducer, content: contentReducer },
  });
  store.dispatch(setGameMode("game"));
  return store;
};

const Thrower = ({ fail }: { fail: boolean }) => {
  if (fail) throw new ContentLoadError("modal.skills");
  return <p>Loaded</p>;
};

const summaryInteraction: Interaction = {
  playerDirectionToActivate: "up",
  modalType: "cvSummary",
  cvSection: "summary",
  textBoxHeader: "Professional Summary",
  textBoxContent: null,
  contentId: "textbox.summary",
};

// React logs caught render errors; keep test output clean.
beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  jest.restoreAllMocks();
});

describe("ContentErrorBoundary", () => {
  it("shows the fallback message when a child throws", () => {
    render(
      <ContentErrorBoundary>
        <Thrower fail />
      </ContentErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(CONTENT_ERROR_MESSAGE);
  });

  it("recovers when resetKey changes", () => {
    const { rerender } = render(
      <ContentErrorBoundary resetKey="a">
        <Thrower fail />
      </ContentErrorBoundary>,
    );

    rerender(
      <ContentErrorBoundary resetKey="b">
        <Thrower fail={false} />
      </ContentErrorBoundary>,
    );

    expect(screen.getByText("Loaded")).toBeInTheDocument();
  });

  it("shows the fallback in a modal when its doc is missing", () => {
    render(
      <Provider store={makeStore()}>
        <SharedDialog open title="Skills" onClose={() => {}}>
          <MarkdownContent contentId="modal.skills" />
        </SharedDialog>
      </Provider>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(CONTENT_ERROR_MESSAGE);
  });

  it("renders modal content when its doc loaded", () => {
    const store = makeStore();
    store.dispatch(setContent({ "modal.skills": "React" }));

    render(
      <Provider store={store}>
        <SharedDialog open title="Skills" onClose={() => {}}>
          <MarkdownContent contentId="modal.skills" />
        </SharedDialog>
      </Provider>,
    );

    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("keeps the progress message in a failed text box", () => {
    const store = makeStore();
    store.dispatch(openInteraction(summaryInteraction));

    render(
      <Provider store={store}>
        <TextBox />
      </Provider>,
    );

    // First chunk is the CV progress message, which never fails.
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the fallback on the doc chunk of a failed text box", () => {
    const store = makeStore();
    store.dispatch(openInteraction({ ...summaryInteraction, modalType: null }));

    render(
      <Provider store={store}>
        <TextBox />
      </Provider>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(CONTENT_ERROR_MESSAGE);
  });
});
