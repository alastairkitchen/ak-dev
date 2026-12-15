import {
  CONTENT_SOURCES,
  ContentEntries,
  ContentFormat,
  ContentId,
} from "./content-sources";
import { parseMarkdown, parsePlainText } from "./parse-content";

export const CONTENT_REVALIDATE_SECONDS = 3600;
export const CONTENT_CACHE_TAG = "content";

const fetchDoc = async (
  docId: string,
  format: ContentFormat,
): Promise<string | null> => {
  try {
    const res = await fetch(
      `https://docs.google.com/document/d/${docId}/export?format=${format}`,
      {
        next: {
          revalidate: CONTENT_REVALIDATE_SECONDS,
          tags: [CONTENT_CACHE_TAG],
        },
      },
    );
    if (!res.ok) {
      console.error(`Google Doc ${docId} fetch failed: ${res.status}`);
      return null;
    }
    const raw = await res.text();
    const parsed = format === "md" ? parseMarkdown(raw) : parsePlainText(raw);
    return parsed || null;
  } catch (error) {
    console.error(`Google Doc ${docId} fetch failed`, error);
    return null;
  }
};

export const fetchAllContent = async (): Promise<ContentEntries> => {
  const results = await Promise.all(
    (Object.keys(CONTENT_SOURCES) as ContentId[]).map(async (id) => {
      const source = CONTENT_SOURCES[id];
      if (!source?.docId) return null;
      const { docId, format } = source;
      const text = await fetchDoc(docId, format);
      return text ? ([id, text] as const) : null;
    }),
  );

  return Object.fromEntries(
    results.filter((entry) => entry !== null),
  ) as ContentEntries;
};
