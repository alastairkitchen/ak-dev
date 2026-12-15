import { ComponentProps } from "react";
import { SharedDialog } from "../shared";
import { useDispatch } from "react-redux";
import { closeTextBox } from "@/store/appSlice";

export const EducationModal: React.FC<ComponentProps<typeof SharedDialog>> = ({
  open,
  onClose,
}) => {
  const dispatch = useDispatch();

  const handleOnClose = () => {
    dispatch(closeTextBox());
    onClose();
  };

  return (
    <SharedDialog open={open} onClose={handleOnClose} title="Education">
      <h3 className="text-xl font-semibold">Leeds Beckett University</h3>
      <p className="font-bold">BSc Hons in Multimedia Technology (2:1)</p>

      <p>Key Modules:</p>

      <ul className="list-disc pl-5">
        <li>Web Authoring</li>
        <li>Implementing Web Applications</li>
        <li>Graphical Communications</li>
      </ul>

      <h3 className="text-xl font-semibold">St John Fisher High School:</h3>

      <ul className="list-disc pl-5">
        <li>3 A Levels</li>
        <li>9 GCSEs</li>
      </ul>
    </SharedDialog>
  );
};
