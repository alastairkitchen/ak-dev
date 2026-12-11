import { chunkText, getCvProgressMessage } from "./chunkText";
import { CvSection } from "@/store/appSlice";

describe("getCvProgressMessage", () => {
  it("shows the first-section message for 1 found", () => {
    expect(getCvProgressMessage(1)).toMatch(/first section/);
  });

  it("counts down the remaining sections", () => {
    expect(getCvProgressMessage(2)).toBe(
      "You found another section! Find 3 more to unlock the prize on Ali's PC.",
    );
    expect(getCvProgressMessage(4)).toMatch(/Find 1 more/);
  });

  it("shows the final message when all 5 are found", () => {
    expect(getCvProgressMessage(5)).toMatch(/found all 5 sections/);
  });
});

describe("chunkText progress message", () => {
  const found: CvSection[] = ["summary", "skills"];

  it("adds the progress message before the header on a CV item", () => {
    const chunks = chunkText("Header", "Body", found, false, "skills");
    expect(chunks).toEqual([getCvProgressMessage(2), "Header", "Body"]);
  });

  it("skips the message once shown", () => {
    const chunks = chunkText("Header", "Body", found, true, "skills");
    expect(chunks).toEqual(["Header", "Body"]);
  });
});
