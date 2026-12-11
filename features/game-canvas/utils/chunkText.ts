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
  const chunks = [];
  let nextCharacter = text[0];
  let startIndex = 0;
  let endIndex = CHARACTER_LIMIT;

  if (textBoxModal !== null) {
    if (cvProgress.length > 0 && !congratsMessageShown) {
      chunks.push(getCvProgressMessage(cvProgress.length));
    }

    chunks.push(header);
  }

  if (text.length <= CHARACTER_LIMIT) {
    chunks.push(text);
    return chunks;
  }

  while (nextCharacter) {
    const newChunk = text.slice(startIndex, endIndex);
    chunks.push(newChunk);
    startIndex = endIndex + 1;
    endIndex = startIndex + CHARACTER_LIMIT;
    nextCharacter = text[startIndex];
  }

  return chunks;
};
