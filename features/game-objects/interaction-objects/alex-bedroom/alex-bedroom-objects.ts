import {
  COLLISION_INTERACTION_COLOUR,
  CollisionObject,
} from "../../collision-objects";

const computer: CollisionObject = {
  x: 469,
  y: 384,
  width: 46,
  height: 27,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: "education",
    cvSection: "education",
    textBoxHeader: "Education",
    textBoxContent:
      "Leeds Beckett University, BSc Hons in Multimedia Technology (2:1)",
  },
};

const pizza: CollisionObject = {
  x: 510,
  y: 335,
  width: 30,
  height: 30,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "Some leftover pizza sitting on the side.",
  },
};

const bookshelf: CollisionObject = {
  x: 235,
  y: 122,
  width: 46,
  height: 27,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "A bookshelf brimming with comics and figurines, check it out it's a life size doom helmet!",
  },
};

const plant: CollisionObject = {
  x: 129,
  y: 127,
  width: 30,
  height: 28,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "The cactus is looking healthy.",
  },
};

const coffee: CollisionObject = {
  x: 206,
  y: 230,
  width: 20,
  height: 26,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "left",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A cup of coffee.",
  },
};

const coffeeTop: CollisionObject = {
  x: 180,
  y: 229,
  width: 15,
  height: 10,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A cup of coffee.",
  },
};

const tallServer: CollisionObject = {
  x: 450,
  y: 292,
  width: 27,
  height: 34,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A server tower humming quietly.",
  },
};

// Back of tall server: player stands above, faces down
const tallServerBack: CollisionObject = {
  x: 450,
  y: 253,
  width: 27,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "The back of the server is full of cables. One is labelled 'DO NOT UNPLUG'. Another says 'probably fine'.",
  },
};

const cabinetServer: CollisionObject = {
  x: 490,
  y: 300,
  width: 46,
  height: 25,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "A server cabinet. The fans sound like a jet getting ready for take off.",
  },
};

// Back of cabinet server: player stands above, faces down
const cabinetServerBack: CollisionObject = {
  x: 490,
  y: 278,
  width: 46,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A spaghetti nest of cables.",
  },
};

const bedRight: CollisionObject = {
  x: 193,
  y: 348,
  width: 27,
  height: 38,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "left",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A cosy bed, perfect for a nap.",
  },
};

const bedLeft: CollisionObject = {
  x: 128,
  y: 351,
  width: 27,
  height: 38,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A cosy bed, perfect for a nap.",
  },
};

export const alexBedroomInteractionObjects = [
  computer,
  bookshelf,
  plant,
  coffee,
  coffeeTop,
  tallServer,
  tallServerBack,
  cabinetServer,
  cabinetServerBack,
  bedRight,
  bedLeft,
  pizza,
];
