import type { Metadata } from "next";
import { HomeClient } from "@/app/HomeClient";
import { fetchAllContent } from "@/features/content/fetch-content";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function Home() {
  const content = await fetchAllContent();
  return <HomeClient content={content} />;
}
