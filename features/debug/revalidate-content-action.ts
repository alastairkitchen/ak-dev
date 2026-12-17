"use server";

import { updateTag } from "next/cache";
import { CONTENT_CACHE_TAG } from "@/features/content/fetch-content";

export async function revalidateContentAction() {
  if (process.env.DEBUG_GAME !== "true") return;
  updateTag(CONTENT_CACHE_TAG);
}
