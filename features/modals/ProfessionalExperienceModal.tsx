import { ComponentProps } from "react";
import { SharedDialog } from "../shared";
import { useDispatch } from "react-redux";
import { closeTextBox } from "@/store/appSlice";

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
    >
      <div>
        <div className="mb-8">
          <h3 className="mb-2 text-base font-semibold">
            React Developer - Serial Affinity (Jan 2023 - Present)
          </h3>
          <p className="mb-4">
            Developing scalable, reusable web components for an entertainment
            client, supporting both an internal admin dashboard and a
            customer-facing payment platform. Collaborating with
            cross-functional teams and leveraging modern frameworks to create
            efficient and maintainable features.
          </p>

          <h3 className="mb-2 text-base font-semibold">Key Responsibilities</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              Build and style performant user interfaces using React, Next.js,
              Chakra UI, and CSS-in-JS.
            </li>
            <li>
              Collaborate with backend developers to define and integrate REST
              APIs.
            </li>
            <li>
              Scope tasks for features and estimate development timelines.
            </li>
            <li>
              Conduct peer code reviews to ensure adherence to coding standards
              and best practices.
            </li>
            <li>
              Deploy using Azure DevOps pipelines and participate in CI/CD
              release cycles.
            </li>
            <li>
              Take ownership of features and clear blockers to maintain project
              momentum.
            </li>
            <li>
              Identify and refactor technical debt to improve maintainability
              and performance.
            </li>
            <li>
              Write unit tests (Jest, React Testing Library) for feature work.
            </li>
            <li>
              Work closely with QA teams to resolve testing issues and support
              production incidents.
            </li>
          </ul>

          <h3 className="mb-2 text-base font-semibold">Key Accomplishments</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              <strong>Customer Payouts:</strong> Built the frontend for a
              customer-facing payouts page using React and Typescript that
              enables 2 types of users to request a transfer of transactions to
              their crypto wallets.
            </li>
            <li>
              Built frontend for admin moderators to review, approve, or reject
              incoming payout requests.
            </li>
            <li>
              Enhanced user experience by implementing frontend validation using
              React state management.
            </li>
            <li>
              <strong>Admin Moderation Pages:</strong> Delivered the frontend
              build for multiple moderation pages enabling admins to review and
              ban non-compliant content on the web platform using React and
              Redux.
            </li>
            <li>
              Created 3+ custom table layouts with sticky headers using CSS Grid
              and CSS Subgrid.
            </li>
            <li>
              Integrated data fetching and state management using React Query
              for 10+ features.
            </li>
            <li>
              Enhanced technical knowledge by learning React Query, Jest
              testing, and some basic C# programming.
            </li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="mb-2 text-base font-semibold">
            Web Developer – Equator (Dec 2017 – Apr 2021)
          </h3>
          <p className="mb-4">
            Worked at a digital agency to build and maintain websites for
            clients across various industries. Worked in cross functional teams
            consisting of product managers, strategists, developers and testers.
            Focused on creating modular, accessible, and responsive web
            components using modern development tools and techniques.
          </p>

          <h3 className="mb-2 text-base font-semibold">Key Responsibilities</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              Build and style responsive web components using React, Sass, and
              Webpack.
            </li>
            <li>
              Collaborate with clients to refine acceptance criteria and
              identify trade-offs.
            </li>
            <li>
              Ensure components meet project requirements and adhere to
              accessibility standards AA.
            </li>
            <li>
              Mentor junior colleagues by guiding problem-solving pair
              programming sessions.
            </li>
            <li>
              Collaborate with backend developers and designers to scope feature
              work.
            </li>
            <li>
              Integrate React components with CMS platforms such as Umbraco,
              enabling content management.
            </li>
            <li>
              Quickly identify and resolve bugs in time-sensitive projects.
            </li>
          </ul>

          <h3 className="mb-2 text-base font-semibold">Key Accomplishments</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              <strong>ASPC Reskin:</strong> Contributed to modernizing a
              property website (aspc.co.uk) by adding React and replacing
              Knockoutjs in a .NET application.
            </li>
            <li>
              Scoped and defined key features, built layouts, and implemented
              functionality such as image slideshows.
            </li>
            <li>
              <strong>Tili Move Assistant:</strong> Created features for an app
              that helps users set up utilities when moving home using React.
            </li>
            <li>
              Gained expertise in writing BEM CSS, improving code
              maintainability and scalability.
            </li>
            <li>
              Advanced JavaScript knowledge by adopting ES6+ features and
              modular architecture.
            </li>
            <li>
              Improved debugging skills by using chrome dev tools and
              breakpoints.
            </li>
            <li>
              <strong>Equator Project examples:</strong> aspc.co.uk |
              tilitenantportal.asktili.com
            </li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="mb-2 text-base font-semibold">
            Frontend Developer – Senshi Digital (Aug 2015 – Nov 2017)
          </h3>
          <p className="mb-4">
            Worked as part of a small development team at a digital agency to
            create and maintain websites for clients, particularly in the
            tourism sector. Focused on implementing responsive frontend designs,
            integrating CMS functionality, and improving user experience.
          </p>

          <h3 className="mb-2 text-base font-semibold">Key Responsibilities</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              Develop responsive websites using Zurb Foundation framework with
              Sass and Javascript.
            </li>
            <li>
              Integrate CMS functionality into websites using Concrete5 for
              dynamic content management.
            </li>
            <li>
              Implement functionality, such as slideshows, Google Maps
              integrations, and site navigation, using JavaScript and jQuery.
            </li>
            <li>
              Support websites by resolving frontend bugs and assisting with
              basic server maintenance (e.g. updating DNS records).
            </li>
          </ul>

          <h3 className="mb-2 text-base font-semibold">Key Accomplishments</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              <strong>Walk Japan Project:</strong> Built the frontend for a
              tourism website specializing in guided walking tours across Japan
              (walkjapan.com).
            </li>
            <li>
              Styled PHP-based components using Sass and created modular styles
              for reusable elements.
            </li>
            <li>
              Improved workflow efficiency by adopting NPM, Bower, and Gulp for
              package management and task automation.
            </li>
            <li>
              Increased knowledge of the Foundation framework, enabling the
              creation of responsive layouts.
            </li>
            <li>
              <strong>Senshi Digital Project examples:</strong> walkjapan.com |
              colosseumandvaticantours.com
            </li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="mb-2 text-base font-semibold">
            Frontend Developer – Rejuvenate Productions (Oct 2013 – Aug 2015)
          </h3>
          <p className="mb-4">
            Worked with a team of developers to create and maintain websites for
            clients, focusing on building frontend features and providing
            support for both new and existing websites.
          </p>

          <h3 className="mb-2 text-base font-semibold">Key Responsibilities</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              Develop responsive websites using HTML, CSS (Less), and
              JavaScript.
            </li>
            <li>
              Implement interactive features like slideshows and Google Maps.
            </li>
            <li>
              Test websites across different browsers using Browserstack,
              ensuring compatibility and smooth performance.
            </li>
            <li>
              Collaborate with designers and backend developers to ensure that
              features meet project requirements.
            </li>
          </ul>

          <h3 className="mb-2 text-base font-semibold">Key Accomplishments</h3>
          <ul className="mb-4 list-disc pl-5">
            <li>
              Created an interactive map using third-party JavaScript APIs that
              displays student accommodation in Leeds.
            </li>
            <li>
              Delivered frontend for midwife directory website using sass to
              style web components.
            </li>
          </ul>
        </div>
      </div>
    </SharedDialog>
  );
};
