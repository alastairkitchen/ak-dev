import { getSceneTitle } from "./scene-title";

describe("getSceneTitle", () => {
  it("names Ali's house when entering from town", () => {
    expect(getSceneTitle("mallet-town", "ali-house")).toBe("Ali's House");
  });

  it("names Alex's house when entering from town", () => {
    expect(getSceneTitle("mallet-town", "alex-house")).toBe("Alex's House");
  });

  it("shows nothing when coming down from a bedroom", () => {
    expect(getSceneTitle("ali-bedroom", "ali-house")).toBeNull();
    expect(getSceneTitle("alex-bedroom", "alex-house")).toBeNull();
  });

  it("shows nothing for other scenes", () => {
    expect(getSceneTitle("ali-house", "mallet-town")).toBeNull();
    expect(getSceneTitle("ali-house", "ali-bedroom")).toBeNull();
  });
});
