import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { blueprints } from "@/lib/blueprints-data";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import heroImg from "@/assets/hero.jpg";
import reelImg from "@/assets/reel.jpg";
import matMetal from "@/assets/mat-metal.jpg";
import matStone from "@/assets/mat-stone.jpg";
import matOrganic from "@/assets/mat-organic.jpg";
import matAsphalt from "@/assets/mat-asphalt.jpg";
import bp1 from "@/assets/bp-1.jpg";
import bp2 from "@/assets/bp-2.jpg";
import bp3 from "@/assets/bp-3.jpg";
import vfx1 from "@/assets/vfx-1.jpg";
import vfx2 from "@/assets/vfx-2.jpg";
import mocapImg from "@/assets/mocap.jpg";
import gameplayImg from "@/assets/gameplay.jpg";
import nodeGraphImg from "@/assets/node-graph.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Kade — Technical Artist Portfolio & Games" },
    { name: "description", content: "Unreal Engine technical art, game projects, materials and Blueprint tools." },
    { property: "og:title", content: "Kade — Technical Artist Portfolio & Games" },
    { property: "og:description", content: "Explore game projects and Unreal Engine technical art." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const nav = [
  ["Reel", "#reel"],
  ["Materials", "#materials"],
  ["Blueprints", "#blueprints"],
  ["Systems", "#systems"],
  ["VFX", "#vfx"],
  ["Mocap", "#mocap"],
  ["Contact", "#contact"],
] as const;

type Material = {
  img: string;
  name: string;
  tech: string;
  nodes: string[];
  usage: { img: string; caption: string }[];
};

const materials: Material[] = [
  {
    img: matMetal,
    name: "Weathered Iron",
    tech: "PBR · Substance · Tri-planar",
    nodes: [
      "TextureSampleParam2D — Albedo",
      "TriPlanarProjection — World UVs",
      "WorldAlignedNormal",
      "Lerp — Rust Mask (VertexColor.R)",
      "Fresnel — Edge Wear Boost",
      "Material Attributes Output",
    ],
    usage: [
      { img: gameplayImg, caption: "Hero weapon props in combat sandbox" },
      { img: heroImg, caption: "Cinematic close-up under Lumen GI" },
    ],
  },
  {
    img: matStone,
    name: "Rune Stone",
    tech: "Parallax Occlusion · Emissive",
    nodes: [
      "Parallax Occlusion Mapping (32 steps)",
      "HeightMap Sample",
      "Emissive Pulse — Sine(Time * 0.6)",
      "VertexColor Mask — Rune Reveal",
      "Custom HLSL — Flow Distortion",
    ],
    usage: [
      { img: vfx1, caption: "Ritual arena floor with pulsing runes" },
      { img: heroImg, caption: "Environmental storytelling — sealed gate" },
    ],
  },
  {
    img: matOrganic,
    name: "Bio Membrane",
    tech: "SSS · World-Position Offset",
    nodes: [
      "Subsurface Profile — Skin",
      "WorldPositionOffset — Breathing Sine",
      "Noise — Vein Pattern",
      "Thin-Film Interference",
      "TwoSided Foliage Shading",
    ],
    usage: [
      { img: vfx2, caption: "Boss creature dermal layer, real-time SSS" },
      { img: gameplayImg, caption: "Interactive doorways in bio-lab level" },
    ],
  },
  {
    img: matAsphalt,
    name: "Wet Asphalt",
    tech: "Puddle Blend · Ripple Sim",
    nodes: [
      "Puddle Heightmap Blend",
      "Flow Map — Ripple UV Panner",
      "Distance Blend — LOD Roughness",
      "Rain Ripple Normal (RGB packed)",
      "Reflection Vector Boost",
    ],
    usage: [
      { img: gameplayImg, caption: "Urban chase — dynamic weather system" },
      { img: reelImg, caption: "Reel shot 00:42 — puddle reflections" },
    ],
  },
];


const systems = [
  { tag: "Combat", title: "Ability System Wrapper", body: "Data-driven GAS abstraction cutting designer iteration time by 60%." },
  { tag: "AI", title: "Squad Coordinator", body: "EQS + Behavior Tree services for cover-based squad tactics with dynamic threat scoring." },
  { tag: "Tooling", title: "Cinematic Sequencer Tools", body: "Python-driven Sequencer batch exporter for 200+ marketing shots per week." },
  { tag: "UX", title: "UMG Motion Library", body: "Reusable animation primitives with retainer-box perf budget under 0.4ms." },
];

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative py-24 md:py-32 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{eyebrow}</span>
          <h2 className="text-4xl md:text-5xl font-semibold text-foreground max-w-3xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Index() {
  const [openMat, setOpenMat] = useState<Material | null>(null);
  return (
    <div className="min-h-screen bg-background text-foreground">

      <header className="fixed top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-display font-semibold tracking-tight">
            <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--ember)]" />
            <span>KADE<span className="text-primary">.</span>TA</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <Link to="/games" className="hover:text-foreground transition">My Games</Link>
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="hover:text-foreground transition">{label}</a>
            ))}
          </nav>
          <a href="#contact" className="rounded-md border border-primary/60 bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition">
            Hire me
          </a>
        </div>
      </header>

      <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 md:pt-44 md:pb-40">
        <img src={heroImg} alt="" width={1920} height={1080} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6">
            <span className="h-px w-8 bg-primary" />
            Technical Artist · UE5 · Available Q3
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl">
            Shaders, tools & systems<br/>
            <span className="text-primary text-glow-ember">forged in Unreal.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            I bridge art and engineering — building PBR materials, Blueprint tools, gameplay systems, VFX and mocap pipelines that ship AAA titles on time and on-budget.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#reel" className="rounded-md px-6 py-3 font-medium text-primary-foreground shadow-[var(--shadow-ember)]" style={{ background: "var(--gradient-ember)" }}>
              Watch demo reel
            </a>
            <Button asChild variant="outline" className="h-auto bg-card/50 px-6 py-3 font-medium hover:border-primary/60">
              <Link to="/games">Explore work</Link>
            </Button>
          </div>
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl">
            {[
              ["12+", "Shipped titles"],
              ["8yr", "In engine"],
              ["400k", "Instanced meshes / frame"],
              ["0.6ms", "Master material cost"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-3xl md:text-4xl text-foreground">{n}</div>
                <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section id="reel" eyebrow="01 · Demo Reel" title="Two minutes of the last two years.">
        <div className="group relative overflow-hidden rounded-lg border border-border/80 bg-card">
          <img src={reelImg} alt="Demo reel thumbnail" width={1920} height={1080} loading="lazy" className="w-full h-auto object-cover aspect-video opacity-80 group-hover:opacity-100 group-hover:scale-[1.01] transition duration-700" />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="flex items-center gap-4 rounded-full border border-primary/60 bg-background/70 backdrop-blur px-7 py-4 hover:bg-primary hover:text-primary-foreground transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              <span className="font-mono text-sm uppercase tracking-widest">Play Reel · 02:14</span>
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex flex-wrap justify-between gap-3 border-t border-border/60 bg-background/80 backdrop-blur px-6 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span>UE5.4 · Nanite · Lumen</span>
            <span>4K · 60fps · HDR</span>
          </div>
        </div>
      </Section>

      <Section id="materials" eyebrow="02 · Materials & Shaders" title="Master materials that scale from cinematic to console.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {materials.map((m) => (
            <button
              type="button"
              key={m.name}
              onClick={() => setOpenMat(m)}
              className="group relative overflow-hidden rounded-lg border border-border bg-card text-left hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition"
            >
              <img src={m.img} alt={m.name} width={768} height={768} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent p-4">
                <div className="font-display text-lg">{m.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{m.tech}</div>
              </figcaption>
              <span className="absolute top-3 left-3 rounded-sm border border-primary/60 bg-background/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">M_</span>
              <span className="absolute top-3 right-3 rounded-sm border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-0 group-hover:opacity-100 transition">View graph →</span>
            </button>
          ))}
        </div>
      </Section>

      <MaterialDialog material={openMat} onClose={() => setOpenMat(null)} />


      <Section id="blueprints" eyebrow="03 · Blueprint Tools" title="Editor tooling that unblocks entire teams.">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {blueprints.map((b) => (
            <Link
              key={b.slug}
              to="/blueprints/$slug"
              params={{ slug: b.slug }}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card hover:border-primary/50 transition"
            >
              <div className="relative overflow-hidden border-b border-border">
                <img src={b.cover} alt={b.name} width={1024} height={640} loading="lazy" className="aspect-[16/10] w-full object-cover opacity-90 group-hover:opacity-100 transition" />
                <div className="absolute top-3 left-3 rounded-sm border border-accent/60 bg-background/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">BP_</div>
                <div className="absolute top-3 right-3 rounded-sm border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-0 group-hover:opacity-100 transition">View →</div>
              </div>
              <div className="flex-1 p-6">
                <h3 className="font-display text-xl group-hover:text-primary transition">{b.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="systems" eyebrow="04 · Gameplay Systems" title="Systems designers love to build against.">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-1">
            <div className="relative overflow-hidden rounded-lg border border-border">
              <img src={gameplayImg} alt="Gameplay screenshot" width={1600} height={900} loading="lazy" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {systems.map((s) => (
              <div key={s.title} className="group rounded-lg border border-border bg-card p-6 hover:bg-secondary transition">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary border border-primary/40 px-2 py-0.5 rounded-sm">{s.tag}</span>
                  <span className="font-mono text-[10px] text-muted-foreground">C++ · BP</span>
                </div>
                <h3 className="font-display text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="vfx" eyebrow="05 · Real-time VFX" title="Niagara systems tuned for feel and framerate.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { img: vfx1, name: "Ember Cascade", tech: "GPU Sim · 250k particles · 0.9ms" },
            { img: vfx2, name: "Arcane Portal", tech: "Ribbon · Distance Field · Volumetric" },
          ].map((v) => (
            <figure key={v.name} className="group relative overflow-hidden rounded-lg border border-border bg-card">
              <img src={v.img} alt={v.name} width={1024} height={1024} loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-6">
                <div className="font-display text-2xl">{v.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-accent mt-1">{v.tech}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="mocap" eyebrow="06 · Mocap & Animation" title="From capture volume to in-engine locomotion.">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3 relative overflow-hidden rounded-lg border border-border">
            <img src={mocapImg} alt="Motion capture session" width={1600} height={900} loading="lazy" className="w-full h-auto object-cover" />
            <div className="absolute top-4 left-4 rounded-sm border border-accent/60 bg-background/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
              ● REC · Vicon 24-cam
            </div>
          </div>
          <div className="lg:col-span-2 space-y-6">
            {[
              ["Solve", "Custom retargeting pipeline via Control Rig, cutting cleanup time from days to hours."],
              ["Blend", "Motion Matching dataset of 12k clips with distance-matching for locomotion."],
              ["Ship", "Runtime IK and pose warping tuned for uneven terrain across 40+ character rigs."],
            ].map(([h, b]) => (
              <div key={h} className="border-l-2 border-primary pl-5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary">{h}</div>
                <p className="mt-2 text-muted-foreground leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" eyebrow="07 · Contact" title="Let's build something that ships.">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Currently taking on contract and full-time Technical Artist roles. Remote-friendly, EU/US timezones. Response within 24 hours.
            </p>
            <a
              href="/resume.pdf"
              download
              className="mt-8 inline-flex items-center gap-3 rounded-md px-6 py-4 font-medium text-primary-foreground shadow-[var(--shadow-ember)]"
              style={{ background: "var(--gradient-ember)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg>
              Download resume · PDF
            </a>
          </div>
          <div className="rounded-lg border border-border bg-card p-8 space-y-5">
            {[
              ["Email", "kade@renner.gg", "mailto:kade@renner.gg"],
              ["ArtStation", "artstation.com/kade", "https://artstation.com"],
              ["GitHub", "github.com/kade-ta", "https://github.com"],
              ["LinkedIn", "linkedin.com/in/kade", "https://linkedin.com"],
              ["Discord", "kade.ta", "#"],
            ].map(([label, val, href]) => (
              <a key={label} href={href} className="flex items-center justify-between border-b border-border/60 pb-4 last:border-0 last:pb-0 group">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
                <span className="font-display text-lg group-hover:text-primary transition flex items-center gap-2">
                  {val}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition"><path d="M7 17L17 7M7 7h10v10"/></svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </Section>

      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span>© 2026 Kade Renner · Technical Artist</span>
          <span>Built in TanStack · Rendered in Unreal spirit</span>
        </div>
      </footer>
    </div>
  );
}

function MaterialDialog({ material, onClose }: { material: Material | null; onClose: () => void }) {
  return (
    <Dialog open={!!material} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-card border-border">
        {material && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3">
                <span className="rounded-sm border border-primary/60 bg-background/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">M_</span>
                <DialogTitle className="font-display text-2xl">{material.name}</DialogTitle>
              </div>
              <DialogDescription className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {material.tech}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 space-y-8">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-3">Node Graph</div>
                <div className="relative overflow-hidden rounded-lg border border-border">
                  <img src={nodeGraphImg} alt={`${material.name} node graph`} width={1024} height={1024} loading="lazy" className="w-full h-auto object-cover" />
                  <div className="absolute top-3 right-3 rounded-sm border border-accent/60 bg-background/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                    UE5 · Material Editor
                  </div>
                </div>
                <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                  {material.nodes.map((n) => (
                    <li key={n} className="flex items-start gap-2 rounded-md border border-border/60 bg-background/40 px-3 py-2 font-mono text-xs text-muted-foreground">
                      <span className="text-primary">▸</span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-3">In-Engine Usage</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {material.usage.map((u, i) => (
                    <figure key={i} className="overflow-hidden rounded-lg border border-border bg-background/40">
                      <img src={u.img} alt={u.caption} width={1024} height={576} loading="lazy" className="aspect-video w-full object-cover" />
                      <figcaption className="p-3 text-sm text-muted-foreground">{u.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

