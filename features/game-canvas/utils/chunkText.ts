import { CvSection, ModalType } from "@/store/appSlice";

const CHARACTER_LIMIT = 425;
export const HEADER_CHARACTER_LIMIT = 350;
const HEADER_LINE_CHARS = 60;
const TOTAL_CV_SECTIONS = 5;

export const REMAINING_NUMBER_WORD_MAP: Record<number, string> = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
};

export const getCvProgressMessage = (foundCount: number): string => {
  if (foundCount <= 1) {
    return "You found your first section of the CV! find all sections then check Ali's computer to collect your prize.";
  }

  const remaining = TOTAL_CV_SECTIONS - foundCount;

  const remainingWord = REMAINING_NUMBER_WORD_MAP[remaining];

  if (remaining <= 0) {
    return `Congratulations, you found all ${TOTAL_CV_SECTIONS} sections of Ali's CV, now go collect your prize from Ali's PC.`;
  }

  return `You found another section! Find ${remainingWord} more to unlock the prize on Ali's PC.`;
};

// True when chunkText puts the CV progress message first.
export const hasCvProgressChunk = (
  cvProgress: CvSection[],
  congratsMessageShown: boolean,
  textBoxModal: ModalType | null,
): boolean =>
  textBoxModal !== null && cvProgress.length > 0 && !congratsMessageShown;

export const chunkText = (
  header: string,
  text: string,
  cvProgress: CvSection[],
  congratsMessageShown: boolean,
  textBoxModal: ModalType | null,
) => {
  const chunks: string[] = [];

  if (textBoxModal !== null) {
    if (hasCvProgressChunk(cvProgress, congratsMessageShown, textBoxModal)) {
      chunks.push(getCvProgressMessage(cvProgress.length));
    }

    if (header) {
      const prefix = `${header}${HEADER_SEPARATOR}`;
      const firstLimit = Math.max(
        1,
        HEADER_CHARACTER_LIMIT - Math.max(prefix.length, HEADER_LINE_CHARS),
      );
      const body = chunkWords(text, HEADER_CHARACTER_LIMIT, firstLimit);
      body[0] = `${prefix}${body[0]}`;
      chunks.push(...body);
      return chunks;
    }
  }

  chunks.push(...chunkWords(text, CHARACTER_LIMIT));

  return chunks;
};

export const HEADER_SEPARATOR = "\n";

export const chunkWords = (
  text: string,
  limit: number,
  firstLimit: number = limit,
): string[] => {
  if (text.length <= firstLimit) {
    return [text];
  }

  const chunks: string[] = [];
  let current = "";
  const limitFor = () => (chunks.length === 0 ? firstLimit : limit);

  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = current ? `${current} ${word}` : word;

    if (candidate.length <= limitFor()) {
      current = candidate;
      continue;
    }

    if (current) {
      chunks.push(current);
    }

    let rest = word;
    while (rest.length > limitFor()) {
      const max = limitFor();
      chunks.push(rest.slice(0, max));
      rest = rest.slice(max);
    }
    current = rest;
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
};
