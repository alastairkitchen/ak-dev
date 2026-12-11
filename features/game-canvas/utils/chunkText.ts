import { CvSection, ModalType } from "@/store/appSlice";

const CHARACTER_LIMIT = 250;

const TOTAL_CV_SECTIONS = 5;

export const getCvProgressMessage = (foundCount: number): string => {
  if (foundCount <= 1) {
    return "Congratulations you found your first section of the CV, find all sections then check Ali's computer to collect your prize!";
  }

  const remaining = TOTAL_CV_SECTIONS - foundCount;

  if (remaining <= 0) {
    return `Congratulations, you found all ${TOTAL_CV_SECTIONS} sections of Ali's CV, now go collect your prize!`;
  }

  return `You found another section! Find ${remaining} more to unlock the prize on Ali's PC.`;
};

export const chunkText = (
  header: string,
  text: string,
  cvProgress: CvSection[],
  congratsMessageShown: boolean,
  textBoxModal: ModalType | null,
) => {
  const chunks: string[] = [];

  if (textBoxModal !== null) {
    if (cvProgress.length > 0 && !congratsMessageShown) {
      chunks.push(getCvProgressMessage(cvProgress.length));
    }

    chunks.push(header);
  }

  chunks.push(...chunkWords(text, CHARACTER_LIMIT));

  return chunks;
};

export const chunkWords = (text: string, limit: number): string[] => {
  if (text.length <= limit) {
    return [text];
  }

  const chunks: string[] = [];
  let current = "";

  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = current ? `${current} ${word}` : word;

    if (candidate.length <= limit) {
      current = candidate;
      continue;
    }

    if (current) {
      chunks.push(current);
    }

    let rest = word;
    while (rest.length > limit) {
      chunks.push(rest.slice(0, limit));
      rest = rest.slice(limit);
    }
    current = rest;
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
};
