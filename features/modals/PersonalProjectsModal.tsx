import { ComponentProps } from "react";
import { SharedDialog } from "../shared";
import { MarkdownContent } from "./MarkdownContent";
import { useDispatch } from "react-redux";
import { closeTextBox } from "@/store/appSlice";

export const PersonalProjectsModal: React.FC<
  ComponentProps<typeof SharedDialog>
> = ({ open, onClose }) => {
  const dispatch = useDispatch();

  const handleOnClose = () => {
    dispatch(closeTextBox());
    onClose();
  };

  return (
    <SharedDialog open={open} onClose={handleOnClose} title="Personal Projects">
      <MarkdownContent contentId="modal.projects" />
    </SharedDialog>
  );
};
