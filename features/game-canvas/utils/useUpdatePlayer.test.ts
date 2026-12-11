import { changeScene, movementInputLock } from "../state/gameState";
import { getHeldKeyCheck } from "./useUpdatePlayer";

describe("getHeldKeyCheck", () => {
  beforeEach(() => {
    movementInputLock.pending = false;
    movementInputLock.blockedKeys.clear();
  });

  it("treats pressed keys as held when no scene change happened", () => {
    const isHeld = getHeldKeyCheck({ ArrowUp: true });
    expect(isHeld("ArrowUp")).toBe(true);
    expect(isHeld("ArrowDown")).toBe(false);
  });

  it("blocks keys held during a scene change until released", () => {
    const keys: Record<string, boolean> = { ArrowUp: true };
    changeScene("ali-bedroom", 0, 0, { scene: "ali-house" }, [], []);

    expect(getHeldKeyCheck(keys)("ArrowUp")).toBe(false);
    // still held (key repeat) -> still blocked
    expect(getHeldKeyCheck(keys)("ArrowUp")).toBe(false);

    keys.ArrowUp = false;
    expect(getHeldKeyCheck(keys)("ArrowUp")).toBe(false);

    keys.ArrowUp = true;
    expect(getHeldKeyCheck(keys)("ArrowUp")).toBe(true);
  });

  it("lets a fresh key move right after a scene change", () => {
    const keys: Record<string, boolean> = { ArrowUp: true };
    changeScene("ali-bedroom", 0, 0, { scene: "ali-house" }, [], []);
    getHeldKeyCheck(keys);

    keys.ArrowLeft = true;
    const isHeld = getHeldKeyCheck(keys);
    expect(isHeld("ArrowLeft")).toBe(true);
    expect(isHeld("ArrowUp")).toBe(false);
  });
});
