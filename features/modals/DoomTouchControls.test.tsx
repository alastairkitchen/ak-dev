import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { DoomTouchControls } from "./DoomTouchControls";

describe("DoomTouchControls", () => {
  beforeAll(() => {
    HTMLElement.prototype.setPointerCapture = jest.fn();
    class TestPointerEvent extends MouseEvent {
      pointerId: number;
      constructor(type: string, init: PointerEventInit = {}) {
        super(type, init);
        this.pointerId = init.pointerId ?? 0;
      }
    }
    window.PointerEvent = TestPointerEvent as typeof PointerEvent;
  });

  it("sends key presses for several buttons held at once", () => {
    const postMessage = jest.fn();
    const gameRef = createRef<HTMLIFrameElement>();
    Object.assign(gameRef, {
      current: { contentWindow: { postMessage } },
    });

    render(<DoomTouchControls gameRef={gameRef} playing />);

    fireEvent.pointerDown(screen.getByRole("button", { name: "Move up" }), {
      pointerId: 1,
    });
    fireEvent.pointerDown(screen.getByRole("button", { name: "Fire" }), {
      pointerId: 2,
    });
    fireEvent.pointerUp(screen.getByRole("button", { name: "Move up" }), {
      pointerId: 1,
    });

    expect(postMessage.mock.calls.map(([data]) => data)).toEqual([
      { type: "doom-key", code: 265, pressed: true },
      { type: "doom-key", code: 341, pressed: true },
      { type: "doom-key", code: 265, pressed: false },
    ]);
  });

  it("hides the keys until the game is playing", () => {
    render(
      <DoomTouchControls
        gameRef={createRef<HTMLIFrameElement>()}
        playing={false}
      />,
    );

    expect(screen.queryByRole("button", { name: "Fire" })).toBeNull();
  });
});
