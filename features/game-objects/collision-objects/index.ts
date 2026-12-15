import { CvSection, ModalType } from "@/store/appSlice";
import { PlayerDirection } from "@/features/game-canvas/state/types";

export const COLLISION_ACTION_COLOUR = "transparent";
export const COLLISION_COLOUR = "transparent";
export const COLLISION_INTERACTION_COLOUR = "transparent";

type Interaction = {
  playerDirectionToActivate: PlayerDirection;
  modalType: ModalType | null;
  textBoxHeader: string | null;
  textBoxContent: string | null;
  cvSection: CvSection | null;
};

export type CollisionObject = {
  x: number;
  y: number;
  width: number;
  height: number;
  colour: string;
  action?: () => void;
  interaction?: Interaction;
};
