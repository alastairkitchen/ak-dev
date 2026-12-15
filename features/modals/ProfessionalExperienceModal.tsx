import { ComponentProps } from "react";
import { SharedDialog } from "../shared";
import { MarkdownContent } from "./MarkdownContent";
import { useDispatch } from "react-redux";
import { closeTextBox } from "@/store/appSlice";
import { EXPERIENCE_MODAL_PAGES } from "@/features/content/content-sources";

export const ProfessionalExperienceModal: React.FC<
  ComponentProps<typeof SharedDialog>
> = ({ open, onClose }) => {
  const dispatch = useDispatch();

  const handleOnClose = () => {
    dispatch(closeTextBox());
    onClose();
  };

  return (
    <SharedDialog
      open={open}
      onClose={handleOnClose}
      title="Professional Experience"
      pages={EXPERIENCE_MODAL_PAGES.map((id) => (
        <MarkdownContent key={id} contentId={id} />
      ))}
    />
  );
};
