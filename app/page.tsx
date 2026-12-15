"use client";
import { GameCanvas } from "../features/game-canvas/GameCanvas";
import { ReduxModalsContainer } from "../features/modals/ReduxModalsContainer";
import {
  useOpenDirectModal,
  useOpenModal,
} from "../features/modals/useOpenModal";
import { gameModeSelector } from "@/store/appSlice";
import { useSelector } from "react-redux";

export default function Home() {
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
