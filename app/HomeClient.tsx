"use client";
import { useEffect } from "react";
import { GameCanvas } from "@/features/game-canvas/GameCanvas";
import { ReduxModalsContainer } from "@/features/modals/ReduxModalsContainer";
import type { ContentEntries } from "@/features/content/content-sources";
import { openInteraction } from "@/store/appSlice";
import { INTRO_INTERACTION } from "@/features/game-objects/interaction-objects/intro";
import { setContent } from "@/store/contentSlice";
import { RevalidateContentButton } from "@/features/debug/RevalidateContentButton";
import type { AppDispatch } from "@/store";
import { useDispatch } from "react-redux";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Header } from "@/features/header/Header";
import { IntroSection } from "@/features/intro/IntroSection";

type HomeClientProps = {
  content: ContentEntries;
};

export function HomeClient({ content }: HomeClientProps) {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(setContent(content));
    dispatch(openInteraction(INTRO_INTERACTION, true));
  }, [dispatch, content]);

  return (
    <>
      <Header />
      <main>
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <IntroSection bio={content["page.intro"]} />
        </div>
        <div id="cv" className="mx-auto max-w-[1600px]">
          <div className="flex">
            <Card className="w-full">
              <h2 className="text-xl font-semibold">CV</h2>
              <p>
                Explore my CV through an interactive game, collect all the CV
                sections to unlock a prize.
              </p>

              <Button>Start game</Button>
            </Card>
            <div className="mx-auto max-w-[900px] w-full">
              <GameCanvas />
            </div>
          </div>
        </div>

        <RevalidateContentButton />
      </main>
      <ReduxModalsContainer />
      <footer>Add something here</footer>
    </>
  );
}
