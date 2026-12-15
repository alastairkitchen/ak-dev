"use client";
import { useEffect } from "react";
import { GameCanvas } from "@/features/game-canvas/GameCanvas";
import { ReduxModalsContainer } from "@/features/modals/ReduxModalsContainer";
import {
  useOpenDirectModal,
  useOpenModal,
} from "@/features/modals/useOpenModal";
import type { ContentEntries } from "@/features/content/content-sources";
import { gameModeSelector, openInteraction } from "@/store/appSlice";
import { INTRO_INTERACTION } from "@/features/game-objects/interaction-objects/intro";
import { setContent } from "@/store/contentSlice";
import { RevalidateContentButton } from "@/features/debug/RevalidateContentButton";
import type { AppDispatch } from "@/store";
import { useDispatch, useSelector } from "react-redux";

type HomeClientProps = {
  content: ContentEntries;
};

export function HomeClient({ content }: HomeClientProps) {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(setContent(content));
    dispatch(openInteraction(INTRO_INTERACTION, true));
  }, [dispatch, content]);

  const { openModal: openCVSummaryModal } = useOpenModal("cvSummary");
  const { openModal: openSkillsModal } = useOpenModal("skills");
  const { openModal } = useOpenDirectModal();
  const gameMode = useSelector(gameModeSelector);

  return (
    <>
      <main>
        <div className="mx-auto max-w-[900px]">
          <h1 className="text-xl font-semibold">
            Hi my name is Alastair Kitchen
          </h1>

          <p>
            I&apos;m a frontend developer that specialises in solving problems
            using React, Typescript, Html and css
          </p>

          <p>Explore my Cv</p>

          <GameCanvas />

          <RevalidateContentButton />

          {/* <div inert={gameMode === "text-box"}>
            <Button onClick={() => openCVSummaryModal()}>Summary</Button>
            <Button onClick={() => openSkillsModal()}>Technical Skills</Button>
            <Button onClick={() => openModal("experience")}>Experience</Button>
            <Button onClick={() => openModal("projects")}>projects</Button>
            <Button onClick={() => openModal("education")}>education</Button>
            <p>
              Alternaitavely <a href="#">Download cv as PDF</a>
            </p>
          </div> */}
        </div>
      </main>
      <ReduxModalsContainer />
      <footer>Add something here</footer>
    </>
  );
}
