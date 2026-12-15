import { ComponentProps } from "react";
import { SharedDialog } from "../shared";
import { MarkdownContent } from "./MarkdownContent";
import { useDispatch } from "react-redux";
import { closeTextBox } from "@/store/appSlice";
import { SKILLS_MODAL_PAGES } from "@/features/content/content-sources";

export const TechnicalSkillsModal: React.FC<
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
      title="Technical Skills"
      pages={SKILLS_MODAL_PAGES.map((id) => (
        <MarkdownContent key={id} contentId={id} />
      ))}
    />
  );
};
