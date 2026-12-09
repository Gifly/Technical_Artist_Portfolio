import hero from "@/assets/hero.jpg";
import reel from "@/assets/reel.jpg";
import gameplay from "@/assets/gameplay.jpg";
import asphalt from "@/assets/mat-asphalt.jpg";
import portal from "@/assets/vfx-2.jpg";
import stone from "@/assets/mat-stone.jpg";
import effects from "@/assets/vfx-1.jpg";
import organic from "@/assets/mat-organic.jpg";

export type Game = {
  slug: string;
  name: string;
  summary: string;
  cover: string;
  images: { src: string; caption: string }[];
  videos: { src: string; title: string; poster: string }[];
};

// Temporary editorial examples, not claims about the owner's actual games.
// Media is shared with the current portfolio until real assets arrive.
export const games: Game[] = [
  { slug: "emberfall", name: "Emberfall", summary: "A cinematic action adventure through a ruined world. Provisional project description.", cover: hero, images: [{ src: hero, caption: "Environment study · provisional image" }, { src: reel, caption: "Character study · provisional image" }], videos: [] },
  { slug: "neon-district", name: "Neon District", summary: "An urban action game focused on movement and combat. Provisional project description.", cover: gameplay, images: [{ src: gameplay, caption: "Combat study · provisional image" }, { src: asphalt, caption: "Surface study · provisional image" }], videos: [] },
  { slug: "riftbound", name: "Riftbound", summary: "A fantasy adventure built around arcane worlds. Provisional project description.", cover: portal, images: [{ src: portal, caption: "Portal study · provisional image" }, { src: stone, caption: "Material study · provisional image" }], videos: [] },
  { slug: "cinder-protocol", name: "Cinder Protocol", summary: "A science-fiction project exploring reactive environments. Provisional project description.", cover: effects, images: [{ src: effects, caption: "Effects study · provisional image" }, { src: organic, caption: "Organic surface study · provisional image" }], videos: [] },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}