import { render, screen } from "@testing-library/react";
import { CONTENT_ERROR_MESSAGE } from "@/features/content/ContentErrorBoundary";
import { IntroSection } from "./IntroSection";

// react-markdown is ESM only; jest can't load it.
jest.mock("react-markdown", () => ({
  __esModule: true,
  default: ({ children }: { children: string }) => <p>{children}</p>,
}));
jest.mock("remark-gfm", () => ({ __esModule: true, default: () => {} }));

describe("IntroSection", () => {
  it("renders the heading and the bio", () => {
    render(<IntroSection bio="I build websites." />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Alastair Kitson/ }),
    ).toBeInTheDocument();
    expect(screen.getByText("I build websites.")).toBeInTheDocument();
  });

  it("shows the content error when the doc is missing", () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    render(<IntroSection />);

    expect(screen.getByRole("alert")).toHaveTextContent(CONTENT_ERROR_MESSAGE);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
