import { describe, expect, test } from "bun:test";
import { games, getGame } from "./games";

describe("four-game portfolio", () => {
  test("contains exactly the four requested games", () => {
    expect(games).toHaveLength(4);
    expect(games.map((game) => game.name)).toEqual(["The First Sin", "Polaris", "Astro-173", "Conectame1"]);
    expect(new Set(games.map((game) => game.slug)).size).toBe(4);
  });
  test("uses the owner's PDF video links for each game", () => {
    expect(getGame("the-first-sin")?.videos.map((video) => video.youtubeId)).toEqual(["79hdExMWKsA", "QqFyAdwNoug"]);
    expect(getGame("polaris")?.videos[0]?.youtubeId).toBe("inb2Idywsxs");
    expect(getGame("astro-173")?.videos[0]?.youtubeId).toBe("nCnDjMJ7ZzU");
    expect(getGame("conectame1")?.videos[0]?.youtubeId).toBe("esAle40tjgc");
  });
  test("every game resolves to its own detail information", () => {
    for (const game of games) {
      expect(getGame(game.slug)).toBe(game);
      expect(game.images.length).toBeGreaterThan(0);
    }
    expect(getGame("missing-game")).toBeUndefined();
  });
});