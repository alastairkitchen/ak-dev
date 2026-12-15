import { fireEvent, render, screen } from "@testing-library/react";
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
      pages={[<p key="1">Page one</p>, <p key="2">Page two</p>, <p key="3">Page three</p>]}
    />,
  );
  return { onClose };
};

describe("SharedDialog paged mode", () => {
  it("shows first page, no prev button, one dot per page", () => {
    renderPaged();

    expect(screen.getByText("Page one")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Previous page" })).toBeNull();
    expect(screen.getAllByRole("button", { name: /Go to page/ })).toHaveLength(3);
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
    expect(screen.queryByRole("button", { name: "Next page" })).toBeNull();
    expect(
      screen.getByRole("button", { name: "Go to page 3" }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("ArrowRight advances a page", async () => {
    renderPaged();

    fireEvent.keyDown(screen.getByText("Page one"), { key: "ArrowRight" });
    expect(await screen.findByText("Page two")).toBeInTheDocument();
  });

  it("close button calls onClose", () => {
    const { onClose } = renderPaged();

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("single page shows no nav controls", () => {
    render(
      <SharedDialog open onClose={jest.fn()} pages={[<p key="1">Only</p>]} />,
    );

    expect(screen.queryByRole("button", { name: "Next page" })).toBeNull();
    expect(screen.queryByRole("button", { name: /Go to page/ })).toBeNull();
  });
});
