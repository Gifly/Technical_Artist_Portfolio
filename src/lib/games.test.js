import { describe, expect, test } from "bun:test";
import { games, getGame } from "./games";

describe("four-game portfolio", () => {
  test("contains exactly the four requested games", () => {
    expect(games).toHaveLength(4);
    expect(new Set(games.map((game) => game.slug)).size).toBe(4);
  });
  test("every game resolves to its own detail information", () => {
    for (const game of games) {
      expect(getGame(game.slug)).toBe(game);
      expect(game.images.length).toBeGreaterThan(0);
    }
    expect(getGame("missing-game")).toBeUndefined();
  });
});