import {
  COLLISION_INTERACTION_COLOUR,
  CollisionObject,
} from "../../collision-objects";

const computer: CollisionObject = {
  x: 187,
  y: 390,
  width: 43,
  height: 23,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: "experience",
    cvSection: "experience",
    textBoxHeader: "Professional Experience",
    textBoxContent:
      "React Developer - Serial Affinity (Jan 2023 - Sept 2025), Developing scalable, reusable web components for an entertainment client, supporting both an internal admin dashboard and a customer-facing payment platform. Collaborating with cross-functional teams and leveraging modern frameworks to create efficient and maintainable features.",
  },
};

const mug: CollisionObject = {
  x: 158,
  y: 350,
  width: 25,
  height: 15,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A cold cup of tea yuck.",
  },
};

const mugLeft: CollisionObject = {
  x: 150,
  y: 360,
  width: 15,
  height: 25,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A cold cup of tea yuck.",
  },
};

const pizza: CollisionObject = {
  x: 515,
  y: 226,
  width: 29,
  height: 26,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "Ali's left over pizza, yum pinapple!",
  },
};

const bookShelf: CollisionObject = {
  x: 458,
  y: 125,
  width: 44,
  height: 26,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: "skills",
    cvSection: "skills",
    textBoxHeader: "Technical Skills",
    textBoxContent:
      "Frontend: HTML, CSS, Sass, JavaScript (ES6+), TypeScript, React, Redux, Next.js, React Query, React Hook Form",
  },
};

const cactus: CollisionObject = {
  x: 353,
  y: 120,
  width: 28,
  height: 33,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A healthy looking cactus.",
    modalType: null,
  },
};

const housePlant: CollisionObject = {
  x: 579,
  y: 124,
  width: 28,
  height: 33,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A house plant.",
    modalType: null,
  },
};

const serverOne: CollisionObject = {
  x: 163,
  y: 295,
  width: 27,
  height: 29,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "The server is running smoothly.",
    modalType: null,
  },
};

const serverTwo: CollisionObject = {
  x: 193,
  y: 295,
  width: 27,
  height: 29,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "The server humms with activity.",
    modalType: null,
  },
};

const serverThree: CollisionObject = {
  x: 225,
  y: 294,
  width: 27,
  height: 29,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "The server door is open, oops ali left it open.",
    modalType: null,
  },
};

// Back of servers: player stands above, faces down
const serverOneBack: CollisionObject = {
  x: 160,
  y: 256,
  width: 27,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "A wild knot of cables. Ali swears he'll tidy it next weekend",
    modalType: null,
  },
};

const serverTwoBack: CollisionObject = {
  x: 193,
  y: 256,
  width: 27,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "Cables everywhere. You pull one gently... Best leave it.",
    modalType: null,
  },
};

const serverThreeBack: CollisionObject = {
  x: 230,
  y: 256,
  width: 27,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "A cable spaghetti monster lives here. A sticky note reads: 'It works, don't touch it.'",
    modalType: null,
  },
};

const bedLeft: CollisionObject = {
  x: 516,
  y: 392,
  width: 27,
  height: 29,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A cosy looking bed.",
    modalType: null,
  },
};

export const aliBedroomInteractionObjects = [
  computer,
  mug,
  mugLeft,
  pizza,
  bookShelf,
  cactus,
  housePlant,
  serverOne,
  serverTwo,
  serverThree,
  serverOneBack,
  serverTwoBack,
  serverThreeBack,
  bedLeft,
];
