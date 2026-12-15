import { ComponentProps } from "react";
import { SharedDialog } from "../shared";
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
      <h3 className="text-xl font-semibold">
        Suzanne Wright Photographer -{" "}
        <a
          className="underline underline-offset-4"
          href="https://suzannewrightphotographer.co.uk"
        >
          suzannewrightphotographer.co.uk
        </a>
      </h3>
      <p>
        A photography portfolio website showcasing the work of Suzanne Wright.
        Designed to present her photos in a visually appealing and interactive
        format. Technologies Used: Gatsby, Netlify CMS, GraphQL, React, Sass,
        Sketch design. Website is currently live with placeholder content.
      </p>
      <h3 className="text-xl font-semibold">
        Catherine Robertson Counselling - Deploy Preview -
        <a
          className="underline underline-offset-4"
          href="https://deploy-preview-4--reverent-mahavira-7830ae.netlify.app"
        >
          https://deploy-preview-4--reverent-mahavira-7830ae.netlify.app
        </a>
      </h3>
      <p>
        A website for Catherine Robertson's counselling service, providing
        potential clients with detailed information and service offerings.
        Technologies Used: Next.js, Sass, Javascript, React.
      </p>
      <h3 className="text-xl font-semibold">
        Rick and morty App -{" "}
        <a
          className="underline underline-offset-4"
          href="https://rick-and-morty-info-webapp.netlify.app"
        >
          rick-and-morty-info-webapp.netlify.app
        </a>
      </h3>
      <p>
        A web app created to display information about characters and episodes
        of an American cartoon called Rick and Morty. Technologies used: React,
        React Router, Typescript, Sass, Rick and morty app.
      </p>
    </SharedDialog>
  );
};
