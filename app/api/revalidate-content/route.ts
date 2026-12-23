import { createHash, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { CONTENT_CACHE_TAG } from "@/features/content/fetch-content";

const hash = (value: string) => createHash("sha256").update(value).digest();

const secretMatches = (given: string | null) => {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || !given) return false;
  return timingSafeEqual(hash(given), hash(secret));
};

export async function GET(request: NextRequest) {
  if (!secretMatches(request.nextUrl.searchParams.get("secret"))) {
    return Response.json({ revalidated: false }, { status: 401 });
  }

  revalidateTag(CONTENT_CACHE_TAG, { expire: 0 });
  return Response.json({ revalidated: true, now: Date.now() });
}
