import { parseMarkdown, parsePlainText } from "./parse-content";

describe("parsePlainText", () => {
  it("strips the BOM and joins lines into one string", () => {
    const raw =
      "﻿Leeds Beckett University – BSc (2:1)\r\nKey modules: Web Authoring.";

    expect(parsePlainText(raw)).toBe(
      "Leeds Beckett University – BSc (2:1) Key modules: Web Authoring.",
    );
  });

  it("drops blank lines and extra spaces", () => {
    expect(parsePlainText("  one  \r\n\r\n\r\n two   three ")).toBe(
      "one two three",
    );
  });

  it("returns an empty string for an empty doc", () => {
    expect(parsePlainText("﻿\r\n")).toBe("");
  });
});

describe("parseMarkdown", () => {
  it("normalises newlines and keeps markdown intact", () => {
    const raw = "﻿### **Title**\r\n\r\n* one  \r\n* two\r\n";

    expect(parseMarkdown(raw)).toBe("### **Title**\n\n* one  \n* two");
  });

  it("keeps Google's backslash escapes for the renderer", () => {
    expect(parseMarkdown("[www\\.site.com](https://site.com)")).toBe(
      "[www\\.site.com](https://site.com)",
    );
  });

  it("collapses runs of blank lines", () => {
    expect(parseMarkdown("a\n\n\n\nb")).toBe("a\n\nb");
  });
});
