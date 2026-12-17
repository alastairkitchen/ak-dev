"use client";
import { useSelector } from "react-redux";
import { CvSummaryModal } from "./CvSummaryModal";
import { currentOpenModalSelector } from "../../store/appSlice";
import { useOpenModal } from "./useOpenModal";
import { TechnicalSkillsModal } from "./TechnicalSkillsModal";
import { ProfessionalExperienceModal } from "./ProfessionalExperienceModal";
import { PersonalProjectsModal } from "./PersonalProjectsModal";
import { EducationModal } from "./EducationModal";
import { DoomModal } from "./DoomModal";

export const ReduxModalsContainer: React.FC = () => {
  const currentOpenModal = useSelector(currentOpenModalSelector);
  const { closeModal } = useOpenModal("cvSummary");

  return (
    <>
      {currentOpenModal === "cvSummary" && (
        <CvSummaryModal
          open={currentOpenModal === "cvSummary"}
          onClose={closeModal}
        />
      )}

      {currentOpenModal === "skills" && (
        <TechnicalSkillsModal
          open={currentOpenModal === "skills"}
          onClose={closeModal}
        />
      )}

      {currentOpenModal === "experience" && (
        <ProfessionalExperienceModal
          open={currentOpenModal === "experience"}
          onClose={closeModal}
        />
      )}

      {currentOpenModal === "projects" && (
        <PersonalProjectsModal
          open={currentOpenModal === "projects"}
          onClose={closeModal}
        />
      )}
      {currentOpenModal === "doom" && (
        <DoomModal open={currentOpenModal === "doom"} onClose={closeModal} />
      )}
      {currentOpenModal === "education" && (
        <EducationModal
          open={currentOpenModal === "education"}
          onClose={closeModal}
        />
      )}
    </>
  );
};
