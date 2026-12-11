import { chunkText, chunkWords, getCvProgressMessage } from "./chunkText";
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

describe("chunkWords", () => {
  const intro =
    "Hi my name is Ali, welcome to my interactive CV game! Use the keyboard to control the player and interact with the world to find all of the CV sections. Go explore my house or check out my friend Alex's house. Once you have found all 5 collect a special prize on my pc.";

  it("returns short text as one chunk", () => {
    expect(chunkWords("Body", 250)).toEqual(["Body"]);
  });

  it("never cuts a word or drops characters", () => {
    const chunks = chunkWords(intro, 250);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.join(" ")).toBe(intro);
    chunks.forEach((c) => expect(c.length).toBeLessThanOrEqual(250));
    expect(chunks[1].startsWith("special")).toBe(true);
  });

  it("moves a word that does not fit to the next chunk", () => {
    expect(chunkWords("aaa bbb ccc", 7)).toEqual(["aaa bbb", "ccc"]);
  });

  it("hard-splits a word longer than the limit", () => {
    expect(chunkWords("abcdefghij xy", 4)).toEqual(["abcd", "efgh", "ij", "xy"]);
  });
});
