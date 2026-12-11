import {
  COLLISION_INTERACTION_COLOUR,
  CollisionObject,
} from "../../collision-objects";

const redBookTop: CollisionObject = {
  x: 166,
  y: 380,
  width: 22,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "down",
    modalType: "projects",
    cvSection: "projects",
    textBoxHeader: "Personal projects",
    textBoxContent:
      "Rick and Morty Character Finder: A web app that displays information about characters from the American cartoon Rick and Morty. Catherine Robertson Counselling: A website for Catherine Robertson's counselling service.",
  },
};

const redBookBottom: CollisionObject = {
  x: 166,
  y: 430,
  width: 22,
  height: 20,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: "projects",
    cvSection: "projects",
    textBoxHeader: "Personal projects",
    textBoxContent:
      "Rick and Morty Character Finder: A web app that displays information about characters from the American cartoon Rick and Morty. Catherine Robertson Counselling: A website for Catherine Robertson's counselling service.",
  },
};

const bookShelfLeft: CollisionObject = {
  x: 42,
  y: 99,
  width: 45,
  height: 24,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A bookshelf packed full of Alex's favourite books.",
  },
};

const bookShelfRight: CollisionObject = {
  x: 619,
  y: 99,
  width: 45,
  height: 24,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "A bookshelf that is packed full of books and comics. I can see the hobbit, game of thrones and a bunch of spawn comics.",
  },
};

const fireplace: CollisionObject = {
  x: 228,
  y: 95,
  width: 56,
  height: 31,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "The fireplace is crackling warmly.",
  },
};

const sink: CollisionObject = {
  x: 385,
  y: 99,
  width: 31,
  height: 25,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "The sink is empty, Alex runs a tight ship.",
  },
};

const worktopFish: CollisionObject = {
  x: 480,
  y: 98,
  width: 31,
  height: 25,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "A tasty looking fish for tonights dinner.",
  },
};

const beerKeg: CollisionObject = {
  x: 512,
  y: 98,
  width: 31,
  height: 25,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "up",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "The beer keg is full to the brim, no time for a drink now though.",
  },
};

const cabinetRightTop: CollisionObject = {
  x: 632,
  y: 193,
  width: 25,
  height: 52,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "The cabinet is packed full of retro video games, Alex enjoys collecting.",
  },
};

const cabinetRightBottom: CollisionObject = {
  x: 633,
  y: 258,
  width: 25,
  height: 52,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "right",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "More video game nostalgia, I see metroid prime, my favourite!",
  },
};

const cabinetLeftTop: CollisionObject = {
  x: 49,
  y: 385,
  width: 25,
  height: 52,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "left",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent: "The cabinet contains some of Alex's favourite films.",
  },
};

const cabinetLeftBottom: CollisionObject = {
  x: 49,
  y: 321,
  width: 25,
  height: 52,
  colour: COLLISION_INTERACTION_COLOUR,
  interaction: {
    playerDirectionToActivate: "left",
    modalType: null,
    cvSection: null,
    textBoxHeader: null,
    textBoxContent:
      "The cabinet contains some photos of alex's friends and family.",
  },
};

export const alexHouseInteractionObjects = [
  redBookTop,
  bookShelfLeft,
  bookShelfRight,
  fireplace,
  sink,
  worktopFish,
  beerKeg,
  cabinetRightTop,
  cabinetRightBottom,
  cabinetLeftTop,
  cabinetLeftBottom,
  redBookBottom,
];
