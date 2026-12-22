"use client";
import { useEffect } from "react";
import { ReduxModalsContainer } from "@/features/modals/ReduxModalsContainer";
import type { ContentEntries } from "@/features/content/content-sources";
import { doomUnlockedSelector, openInteraction } from "@/store/appSlice";
import { INTRO_INTERACTION } from "@/features/game-objects/interaction-objects/intro";
import { setContent } from "@/store/contentSlice";
import { RevalidateContentButton } from "@/features/debug/RevalidateContentButton";
import { SkipToDoomButton } from "@/features/debug/SkipToDoomButton";
import type { AppDispatch } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { Header } from "@/features/header/Header";
import { IntroSection } from "@/features/intro/IntroSection";
import { CvSection } from "@/features/cv-section/CvSection";
import { Footer } from "@/features/footer/Footer";

type HomeClientProps = {
  content: ContentEntries;
};

export function HomeClient({ content }: HomeClientProps) {
  const dispatch = useDispatch<AppDispatch>();
  const doomUnlocked = useSelector(doomUnlockedSelector);

  useEffect(() => {
    dispatch(setContent(content));
    dispatch(openInteraction(INTRO_INTERACTION, true));
  }, [dispatch, content]);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <IntroSection bio={content["page.intro"]} helmet={doomUnlocked} />
        <CvSection />
        <RevalidateContentButton />
        <SkipToDoomButton />
      </main>
      <ReduxModalsContainer />
      <Footer />
    </>
  );
}
