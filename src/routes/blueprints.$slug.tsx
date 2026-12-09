import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getBlueprint, blueprints, type Blueprint } from "@/lib/blueprints-data";

export const Route = createFileRoute("/blueprints/$slug")({
  loader: ({ params }) => {
    const bp = getBlueprint(params.slug);
    if (!bp) throw notFound();
    return { bp };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.bp.name} — Blueprint breakdown` : "Blueprint" },
      { name: "description", content: loaderData?.bp.desc ?? "Blueprint breakdown" },
      { property: "og:title", content: loaderData ? `${loaderData.bp.name} — Blueprint breakdown` : "Blueprint — Kade Portfolio" },
      { property: "og:description", content: loaderData?.bp.desc ?? "Unreal Engine Blueprint tools and mechanics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlueprintDetail,
  notFoundComponent: () => (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center">
        <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">404</div>
        <h1 className="font-display text-3xl mb-4">Blueprint not found</h1>
        <Link to="/" className="text-primary hover:underline">← Back to portfolio</Link>
      </div>
    </div>
  ),
});

function BlueprintDetail() {
  const { bp } = Route.useLoaderData();
  const others = blueprints.filter((b) => b.slug !== bp.slug);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2 font-display font-semibold tracking-tight">
            <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--ember)]" />
            <span>KADE<span className="text-primary">.</span>TA</span>
          </Link>
          <Link to="/" hash="blueprints" className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition">
            ← All Blueprints
          </Link>
        </div>
      </header>

      <section className="pt-32 pb-12 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-accent mb-6">
            <span className="rounded-sm border border-accent/60 bg-background/70 px-2 py-0.5">BP_</span>
            Blueprint Breakdown
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-4xl">{bp.name}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">{bp.desc}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {bp.tech.map((t: string) => (
              <span key={t} className="font-mono text-[10px] uppercase tracking-widest text-primary border border-primary/40 px-2 py-1 rounded-sm">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">Mechanic in motion</div>
          <div className="group relative overflow-hidden rounded-lg border border-border/80 bg-card">
            <img src={bp.video.poster} alt={bp.video.caption} className="w-full aspect-video object-cover opacity-80 group-hover:opacity-100 transition duration-700" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="flex items-center gap-4 rounded-full border border-primary/60 bg-background/70 backdrop-blur px-7 py-4 hover:bg-primary hover:text-primary-foreground transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                <span className="font-mono text-sm uppercase tracking-widest">Play capture</span>
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 border-t border-border/60 bg-background/80 backdrop-blur px-6 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {bp.video.caption}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">Blueprint graphs</div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {bp.graphs.map((g: Blueprint["graphs"][number], i: number) => (
              <figure key={i} className="overflow-hidden rounded-lg border border-border bg-card">
                <img src={g.img} alt={g.caption} className="w-full aspect-video object-cover" />
                <figcaption className="border-t border-border/60 px-5 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} · {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">Highlights</div>
            <ul className="space-y-3">
              {bp.bullets.map((b: string) => (
                <li key={b} className="flex items-start gap-3 border-l-2 border-primary pl-4 text-muted-foreground leading-relaxed">
                  <span className="text-primary font-mono">▸</span><span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">More Blueprints</div>
            <div className="space-y-3">
              {others.map((o) => (
                <Link key={o.slug} to="/blueprints/$slug" params={{ slug: o.slug }} className="group flex items-center gap-4 rounded-lg border border-border bg-card p-3 hover:border-primary/50 transition">
                  <img src={o.cover} alt={o.name} className="h-16 w-24 object-cover rounded-sm" />
                  <div className="flex-1">
                    <div className="font-display text-lg group-hover:text-primary transition">{o.name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{o.tech.slice(0, 2).join(" · ")}</div>
                  </div>
                  <span className="text-primary opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition">← Back to portfolio</Link>
          <span>© 2026 Kade Renner · Technical Artist</span>
        </div>
      </footer>
    </div>
  );
}
