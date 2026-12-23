import type { CvSection, ModalType } from "@/store/appSlice";
import type { PlayerDirection } from "@/features/game-canvas/state/types";
import type { ContentId } from "@/features/content/content-sources";
import type { AppDispatch } from "@/store";

export const COLLISION_ACTION_COLOUR = "transparent";
export const COLLISION_COLOUR = "transparent";
export const COLLISION_INTERACTION_COLOUR = "transparent";

export type Interaction = {
  playerDirectionToActivate: PlayerDirection;
  modalType: ModalType | null;
  textBoxHeader: string | null;
  textBoxContent: string | null;
  contentId?: ContentId;
  cvSection: CvSection | null;
  unlocked?: Omit<Interaction, "playerDirectionToActivate" | "unlocked">;
};

export type CollisionObject = {
  x: number;
  y: number;
  width: number;
  height: number;
  colour: string;
  action?: () => void;
  onBump?: (dispatch: AppDispatch) => void;
  interaction?: Interaction;
};
