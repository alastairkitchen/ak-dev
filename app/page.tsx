import { HomeClient } from "@/app/HomeClient";
import { fetchAllContent } from "@/features/content/fetch-content";

export default async function Home() {
  const content = await fetchAllContent();
  return <HomeClient content={content} />;
}
