import { SceneObject } from ".";
import { Scene } from "@/features/game-canvas/state/types";
import { aliHouseSceneObjects } from "./ali-house/ali-house-objects";
import { aliBedroomSceneObjects } from "./ali-bedroom/ali-bedroom-objects";
import { alexHouseSceneObjects } from "./alex-house/alex-house-objects";
import { alexBedroomSceneObjects } from "./alex-bedroom/alex-bedroom-objects";

// Scene -> objects drawn over its background. Add a scene's file here.
export const SCENE_OBJECTS: Record<Scene, SceneObject[]> = {
  "mallet-town": [],
  "ali-house": aliHouseSceneObjects,
  "alex-house": alexHouseSceneObjects,
  "ali-bedroom": aliBedroomSceneObjects,
  "alex-bedroom": alexBedroomSceneObjects,
};
