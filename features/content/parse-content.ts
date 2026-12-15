const normalise = (raw: string): string =>
  raw.replace(/^﻿/, "").replace(/\r\n?/g, "\n");

export const parsePlainText = (raw: string): string =>
  normalise(raw)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

export const parseMarkdown = (raw: string): string =>
  normalise(raw)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
