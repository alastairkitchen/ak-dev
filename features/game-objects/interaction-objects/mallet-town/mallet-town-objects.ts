import {
  COLLISION_INTERACTION_COLOUR,
  CollisionObject,
} from "../../collision-objects";

const aliHouseSign: CollisionObject = {
  x: 100,
  y: 277,
  width: 26,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxContent: "Ali's house.",
    textBoxHeader: null,
  },
};

const aliHouseSignSide: CollisionObject = {
  x: 90,
  y: 262,
  width: 20,
  height: 22,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxContent: "Ali's house.",
    textBoxHeader: null,
  },
};

const alexHouseSign: CollisionObject = {
  x: 386,
  y: 275,
  width: 26,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxContent: "Alex's house.",
    textBoxHeader: null,
  },
};

const alexHouseSignSide: CollisionObject = {
  x: 376,
  y: 262,
  width: 20,
  height: 22,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxContent: "Alex's house.",
    textBoxHeader: null,
  },
};

const grassSign: CollisionObject = {
  x: 135,
  y: 402,
  width: 26,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxContent:
      "The community garden, the flowers are dancing in the wind.",
    textBoxHeader: null,
  },
};

const grassSignSide: CollisionObject = {
  x: 115,
  y: 389,
  width: 20,
  height: 22,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxContent: "The community garden.",
    textBoxHeader: null,
  },
};

// Back of signs: player stands above, faces down
const SIGN_BACK_TEXT = "It's the back of the sign. Nothing written here.";

const aliHouseSignBack: CollisionObject = {
  x: 100,
  y: 248,
  width: 26,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxContent: SIGN_BACK_TEXT,
    textBoxHeader: null,
  },
};

const alexHouseSignBack: CollisionObject = {
  x: 386,
  y: 248,
  width: 26,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxContent: SIGN_BACK_TEXT,
    textBoxHeader: null,
  },
};

const grassSignBack: CollisionObject = {
  x: 135,
  y: 374,
  width: 26,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: null,
    cvSection: null,
    textBoxContent: SIGN_BACK_TEXT,
    textBoxHeader: null,
  },
};

export const malletTownInteractionObjects = [
  aliHouseSign,
  aliHouseSignSide,
  aliHouseSignBack,
  alexHouseSign,
  alexHouseSignSide,
  alexHouseSignBack,
  grassSign,
  grassSignSide,
  grassSignBack,
];
