import bp1 from "@/assets/bp-1.jpg";
import bp2 from "@/assets/bp-2.jpg";
import bp3 from "@/assets/bp-3.jpg";
import gameplayImg from "@/assets/gameplay.jpg";
import reelImg from "@/assets/reel.jpg";
import vfx1 from "@/assets/vfx-1.jpg";
import vfx2 from "@/assets/vfx-2.jpg";
import heroImg from "@/assets/hero.jpg";
import nodeGraphImg from "@/assets/node-graph.jpg";

export type Blueprint = {
  slug: string;
  cover: string;
  name: string;
  desc: string;
  tech: string[];
  video: { poster: string; caption: string };
  graphs: { img: string; caption: string }[];
  bullets: string[];
};

export const blueprints: Blueprint[] = [
  {
    slug: "modular-interaction-framework",
    cover: bp1,
    name: "Modular Interaction Framework",
    desc: "Component-based interactable system with replicated state across 40+ actors.",
    tech: ["UE5.4", "C++ / BP", "Replicated", "GAS-friendly"],
    video: { poster: reelImg, caption: "Runtime — door, lever & pickup replication across dedicated server" },
    graphs: [
      { img: bp1, caption: "BP_InteractionComponent — trace & focus resolution" },
      { img: nodeGraphImg, caption: "Server RPC pipeline with predictive client feedback" },
      { img: bp2, caption: "Interface dispatchers wired into UMG prompt widget" },
    ],
    bullets: [
      "Single BPI_Interactable interface — zero coupling between actors",
      "Predicted client feedback + authoritative server confirmation",
      "Designer-facing DataTable of prompts, cooldowns, and required tags",
    ],
  },
  {
    slug: "procedural-foliage-painter",
    cover: bp2,
    name: "Procedural Foliage Painter",
    desc: "Editor Utility Widget spawning biome-aware instanced meshes with LOD streaming.",
    tech: ["Editor Utility Widget", "ISM / HISM", "PCG-compatible"],
    video: { poster: gameplayImg, caption: "Editor capture — painting 40k instances in real time" },
    graphs: [
      { img: bp2, caption: "EUW_FoliagePainter — biome selector & density curve" },
      { img: nodeGraphImg, caption: "Instance batching with slope + altitude masks" },
      { img: bp3, caption: "Runtime LOD streaming budget nodes" },
    ],
    bullets: [
      "Biome DataAssets drive species, density, and scatter noise",
      "Slope, altitude and vertex-color masks combined at paint time",
      "Instance chunks stream in/out via World Partition cells",
    ],
  },
  {
    slug: "master-material-library",
    cover: bp3,
    name: "Master Material Library",
    desc: "Layer-based master shader used across 3 shipped titles. HLSL custom nodes.",
    tech: ["Material Layers", "Custom HLSL", "Substrate-ready"],
    video: { poster: vfx1, caption: "Layer swap demo — same mesh, four biomes, no rebuild" },
    graphs: [
      { img: bp3, caption: "M_Master — layer blend + macro variation" },
      { img: nodeGraphImg, caption: "Custom HLSL — tri-planar with normal reorientation" },
      { img: vfx2, caption: "Layer instance stack for hero prop" },
    ],
    bullets: [
      "One master material, 60+ layer instances shipped",
      "Custom HLSL nodes for tri-planar & parallax with correct normals",
      "0.6ms average GPU cost on PS5 base profile",
    ],
  },
];

export const getBlueprint = (slug: string) => blueprints.find((b) => b.slug === slug);
