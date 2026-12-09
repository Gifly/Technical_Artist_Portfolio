import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Film } from "lucide-react";
import { GameHeader } from "@/components/game-header";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { games, getGame } from "@/lib/games";

export const Route = createFileRoute("/games/$slug")({
  beforeLoad: ({ params }) => { if (!getGame(params.slug)) throw notFound(); },
  head: ({ params }) => {
    const game = getGame(params.slug);
    const title = game ? `${game.name} — My Games` : "Game unavailable — My Games";
    const description = game?.summary ?? "Game project unavailable.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: GameDetail,
});

function GameDetail() {
  const { slug } = Route.useParams();
  const game = getGame(slug);
  const [selected, setSelected] = useState<{ src: string; caption: string } | null>(null);
  if (!game) return null;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GameHeader detail />
      <main>
        <section className="relative isolate flex min-h-80 items-end overflow-hidden md:min-h-96">
          <img src={game.cover} alt={game.name} className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="mx-auto w-full max-w-7xl px-6 py-12"><p className="mb-3 font-mono text-xs text-accent">GAME PROJECT · PROVISIONAL</p><h1 className="break-words text-4xl font-semibold md:text-6xl">{game.name}</h1></div>
        </section>
        <div className="mx-auto max-w-7xl px-6">
          <section className="border-b border-border py-12"><h2 className="mb-5 text-2xl font-semibold">About the game</h2><p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{game.summary}</p><p className="mt-5 text-sm text-muted-foreground">Project information, credits and contributions pending.</p></section>
          <section className="border-b border-border py-12"><h2 className="mb-6 text-2xl font-semibold">Photos</h2><div className="grid gap-6 md:grid-cols-2">{game.images.map((image) => <figure key={image.src}><Button variant="ghost" onClick={() => setSelected(image)} className="h-auto w-full overflow-hidden p-0" aria-label={`View ${image.caption}`}><img src={image.src} alt={image.caption} loading="lazy" className="aspect-video w-full object-cover" /></Button><figcaption className="mt-3 text-sm text-muted-foreground">{image.caption}</figcaption></figure>)}</div></section>
          <section className="border-b border-border py-12"><h2 className="mb-6 text-2xl font-semibold">Videos</h2>{game.videos.length ? <div className="grid gap-8 md:grid-cols-2">{game.videos.map((video) => <figure key={video.src}><video controls preload="metadata" poster={video.poster} className="aspect-video w-full rounded-lg bg-card" src={video.src} aria-label={video.title} /><figcaption className="mt-3 text-muted-foreground">{video.title}</figcaption></figure>)}</div> : <div className="flex items-center gap-4 bg-secondary/40 px-5 py-8 text-muted-foreground"><Film className="shrink-0 text-accent" /><p>Gameplay videos coming soon.</p></div>}</section>
          <section className="py-12"><h2 className="mb-6 text-2xl font-semibold">More games</h2><div className="flex flex-wrap gap-4">{games.filter((other) => other.slug !== slug).map((other) => <Button asChild variant="outline" key={other.slug}><Link to="/games/$slug" params={{ slug: other.slug }}>{other.name}<ArrowRight /></Link></Button>)}</div></section>
        </div>
      </main>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent className="max-w-5xl"><DialogTitle>Photos · {game.name}</DialogTitle><DialogDescription>{selected?.caption}</DialogDescription>{selected && <img src={selected.src} alt={selected.caption} className="max-h-[70vh] w-full object-contain" />}</DialogContent></Dialog>
    </div>
  );
}