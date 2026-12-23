import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { SharedDialog } from "./SharedDialog";

// Reduced motion: opacity-only, keeps jsdom assertions simple.
jest.mock("motion/react", () => ({
  ...jest.requireActual("motion/react"),
  useReducedMotion: () => true,
}));

const renderPaged = (onClose = jest.fn()) => {
  render(
    <SharedDialog
      open
      onClose={onClose}
      title="Technical Skills"
      pages={[
        <p key="1">Page one</p>,
        <p key="2">Page two</p>,
        <p key="3">Page three</p>,
      ]}
    />,
  );
  return { onClose };
};

const swipe = (
  el: HTMLElement,
  fromX: number,
  toX: number,
  fromY = 0,
  toY = 0,
) => {
  const start = [{ clientX: fromX, clientY: fromY }];
  fireEvent.touchStart(el, { touches: start, changedTouches: start });
  fireEvent.touchEnd(el, {
    touches: [],
    changedTouches: [{ clientX: toX, clientY: toY }],
  });
};

describe("SharedDialog paged mode", () => {
  it("shows first page, no prev button, one dot per page", () => {
    renderPaged();

    expect(screen.getByText("Page one")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Previous page" })).toBeNull();
    expect(screen.getAllByRole("button", { name: /Go to page/ })).toHaveLength(
      3,
    );
    expect(
      screen.getByRole("button", { name: "Go to page 1" }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("next and prev buttons change page", async () => {
    renderPaged();

    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(await screen.findByText("Page two")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(await screen.findByText("Page one")).toBeInTheDocument();
  });

  it("hides next button on last page", async () => {
    renderPaged();

    fireEvent.click(screen.getByRole("button", { name: "Go to page 3" }));
    expect(await screen.findByText("Page three")).toBeInTheDocument();
    // Buttons live in the panel, so wait for the old panel to exit.
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Next page" })).toBeNull(),
    );
    expect(
      screen.getByRole("button", { name: "Go to page 3" }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("focuses close button on reaching last page", async () => {
    renderPaged();

    fireEvent.keyDown(screen.getByText("Page one"), { key: "ArrowRight" });
    fireEvent.keyDown(await screen.findByText("Page two"), {
      key: "ArrowRight",
    });

    const close = await screen.findByRole("button", { name: "Close dialog" });
    await waitFor(() => expect(close).toHaveFocus());
  });

  it("header prev / next icons change page, disabled at ends", async () => {
    renderPaged();

    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByText("Page two")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(await screen.findByText("Page one")).toBeInTheDocument();
  });

  it("ArrowRight advances a page", async () => {
    renderPaged();

    fireEvent.keyDown(screen.getByText("Page one"), { key: "ArrowRight" });
    expect(await screen.findByText("Page two")).toBeInTheDocument();
  });

  it("swipe left goes to next page, swipe right to previous", async () => {
    renderPaged();

    swipe(screen.getByText("Page one"), 200, 100);
    expect(await screen.findByText("Page two")).toBeInTheDocument();

    swipe(screen.getByText("Page two"), 100, 200);
    expect(await screen.findByText("Page one")).toBeInTheDocument();
  });

  it("swipe right on first page stays put", () => {
    renderPaged();

    swipe(screen.getByText("Page one"), 100, 200);
    expect(
      screen.getByRole("button", { name: "Go to page 1" }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("short or vertical swipe does not change page", () => {
    renderPaged();

    swipe(screen.getByText("Page one"), 200, 180);
    swipe(screen.getByText("Page one"), 200, 100, 0, 300);
    expect(
      screen.getByRole("button", { name: "Go to page 1" }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("close button calls onClose", () => {
    const { onClose } = renderPaged();

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("title shows in header panel with close button", () => {
    renderPaged();

    const heading = screen.getByRole("heading", { name: "Technical Skills" });
    expect(heading.parentElement).toContainElement(
      screen.getByRole("button", { name: "Close" }),
    );
  });

  it("children render as one page", () => {
    render(
      <SharedDialog open onClose={jest.fn()} title="Education">
        <p>Single</p>
      </SharedDialog>,
    );

    expect(screen.getByText("Single")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Next page" })).toBeNull();
  });

  it("single page shows no nav controls", () => {
    render(
      <SharedDialog open onClose={jest.fn()} pages={[<p key="1">Only</p>]} />,
    );

    expect(screen.queryByRole("button", { name: "Next page" })).toBeNull();
    expect(screen.queryByRole("button", { name: /Go to page/ })).toBeNull();
  });
});
