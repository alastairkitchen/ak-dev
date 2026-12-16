"use client";
import { useRef } from "react";
import { Scene } from "../state/types";
import { SCENE_IMAGE_SRC } from "../scenes/scene-images";
import {
  OBJECT_IMAGE_SRC,
  ObjectSprite,
} from "@/features/game-objects/scene-objects";
import { createBrowserImage } from "./createBrowserImage";

export type SceneImages = Record<Scene, HTMLImageElement>;
export type ObjectImages = Record<ObjectSprite, HTMLImageElement>;
export type GameImages = { scenes: SceneImages; objects: ObjectImages };

const loadImages = <K extends string>(
  srcs: Record<K, string>,
): Record<K, HTMLImageElement> => {
  const images = {} as Record<K, HTMLImageElement>;
  (Object.keys(srcs) as K[]).forEach((key) => {
    images[key] = createBrowserImage(srcs[key]);
  });
  return images;
};

export const useImagePreloader = () => {
  const imagesRef = useRef<GameImages | null>(null);

  if (!imagesRef.current) {
    imagesRef.current = {
      scenes: loadImages(SCENE_IMAGE_SRC),
      objects: loadImages(OBJECT_IMAGE_SRC),
    };
  }

  return imagesRef.current;
};
