import { ComponentProps } from "react";
import { SharedDialog } from "../shared";
import { useDispatch } from "react-redux";
import { closeTextBox } from "@/store/appSlice";

export const TechnicalSkillsModal: React.FC<
  ComponentProps<typeof SharedDialog>
> = ({ open, onClose }) => {
  const dispatch = useDispatch();

  const handleOnClose = () => {
    dispatch(closeTextBox());
    onClose();
  };

  return (
    <SharedDialog open={open} onClose={handleOnClose} title="Technical Skills">
      <div className="flex flex-col gap-5">
        <p>
          <span className="font-bold">Frontend:</span> HTML, CSS, Sass,
          JavaScript (ES6+), TypeScript, React, Redux, Next.js, React Query,
          React Hook Form
        </p>
        <p>
          <span className="font-bold">Tools & Testing:</span> Azure DevOps,
          Netlify, Webpack, Jest, React testing library
        </p>
        <p>
          <span className="font-bold">CMS:</span> Decap (Formerly Netlify CMS),
          Umbraco
        </p>
        <p>
          <span className="font-bold">Other:</span> Accessibility (WCAG AA),
          CI/CD, API Integration (REST), Refactoring / Technical debt cleanup
        </p>
      </div>
    </SharedDialog>
  );
};
