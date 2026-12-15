import type { Interaction } from "../collision-objects";

// Welcome text box shown on load. Opened with openInteraction(..., true).
export const INTRO_INTERACTION: Interaction = {
  playerDirectionToActivate: "down",
  modalType: null,
  cvSection: null,
  contentId: "textbox.intro",
  textBoxHeader: "Welcome!",
  textBoxContent: null,
};
