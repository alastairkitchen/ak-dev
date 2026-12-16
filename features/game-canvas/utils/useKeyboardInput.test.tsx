import { fireEvent, render, screen } from "@testing-library/react";
import { RefObject, useRef } from "react";
import { useKeyboardInput } from "./useKeyboardInput";

let keys: RefObject<Record<string, boolean>>;

const Harness = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  keys = useKeyboardInput(rootRef);
  return (
    <>
      <div ref={rootRef} tabIndex={0} data-testid="root">
        <button type="button">inside</button>
      </div>
      <button type="button">outside</button>
    </>
  );
};

describe("useKeyboardInput", () => {
  it("takes game keys inside the root and stops page scroll", () => {
    render(<Harness />);
    const root = screen.getByTestId("root");

    const notCancelled = fireEvent.keyDown(root, { key: "ArrowDown" });

    expect(keys.current.ArrowDown).toBe(true);
    expect(notCancelled).toBe(false);
  });

  it("ignores keys outside the root", () => {
    render(<Harness />);

    const notCancelled = fireEvent.keyDown(
      screen.getByRole("button", { name: "outside" }),
      { key: "ArrowDown" },
    );

    expect(keys.current.ArrowDown).toBeUndefined();
    expect(notCancelled).toBe(true);
  });

  it("lets Space press a button inside the root", () => {
    render(<Harness />);

    const notCancelled = fireEvent.keyDown(
      screen.getByRole("button", { name: "inside" }),
      { key: " " },
    );

    expect(notCancelled).toBe(true);
  });

  it("clears keys when focus leaves the root", () => {
    render(<Harness />);
    const root = screen.getByTestId("root");
    fireEvent.keyDown(root, { key: "ArrowUp" });

    fireEvent.focusOut(root, {
      relatedTarget: screen.getByRole("button", { name: "outside" }),
    });

    expect(keys.current.ArrowUp).toBeUndefined();
  });
});
