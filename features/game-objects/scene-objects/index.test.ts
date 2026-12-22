import { getObjectSprite, SceneObject } from ".";

const still: SceneObject = { sprite: "mug", x: 0, y: 0, width: 32, height: 32 };

const animated: SceneObject = {
  sprite: "flowerbed-1",
  frames: ["flowerbed-1", "flowerbed-2", "flowerbed-3"],
  frameMs: 100,
  x: 0,
  y: 0,
  width: 128,
  height: 32,
};

describe("getObjectSprite", () => {
  it("returns the sprite when there are no frames", () => {
    expect(getObjectSprite(still, 12345)).toBe("mug");
  });

  it("steps through frames by time and loops", () => {
    expect(getObjectSprite(animated, 0)).toBe("flowerbed-1");
    expect(getObjectSprite(animated, 99)).toBe("flowerbed-1");
    expect(getObjectSprite(animated, 100)).toBe("flowerbed-2");
    expect(getObjectSprite(animated, 250)).toBe("flowerbed-3");
    expect(getObjectSprite(animated, 300)).toBe("flowerbed-1");
  });
});
