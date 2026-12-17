import { render, screen } from "@testing-library/react";
import { PlayerCard } from "./PlayerCard";

describe("PlayerCard", () => {
  it("shows the plain character by default", () => {
    render(<PlayerCard />);

    expect(
      screen.getByRole("img", { name: "Pixel-art player character" }),
    ).toBeInTheDocument();
  });

  it("adds the Doom helmet once unlocked", () => {
    render(<PlayerCard helmet />);

    expect(
      screen.getByRole("img", {
        name: "Pixel-art player character wearing a Doom helmet",
      }),
    ).toBeInTheDocument();
  });
});
