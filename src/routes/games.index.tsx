import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { GameHeader } from "@/components/game-header";
import { games } from "@/lib/games";

export const Route = createFileRoute("/games/")({
  head: () => ({ meta: [
    { title: "My Games — Kade Technical Artist" },
    { name: "description", content: "Four game projects with individual project information, images and gameplay media." },
    { property: "og:title", content: "My Games — Kade Technical Artist" },
    { property: "og:description", content: "Explore the game project collection." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Games,
});

function Games() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GameHeader />
      <main className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div><p className="mb-4 font-mono text-xs uppercase text-accent">Selected projects</p><h1 className="text-5xl font-semibold md:text-6xl">My Games</h1></div>
          <span className="font-mono text-sm text-muted-foreground">04 games</span>
        </div>
        <p className="mb-8 text-sm text-muted-foreground">Provisional titles and portfolio images · real project details pending.</p>
        <div className="grid gap-8 md:grid-cols-2">
          {games.map((game, index) => (
            <Link key={game.slug} to="/games/$slug" params={{ slug: game.slug }} className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <img src={game.cover} alt={game.name} className="aspect-video w-full object-cover" />
              <div className="flex items-center justify-between gap-4 p-6">
                <div><p className="mb-2 font-mono text-xs text-accent">0{index + 1} / GAME PROJECT</p><h2 className="text-2xl font-semibold group-hover:text-primary">{game.name}</h2></div>
                <ArrowUpRight className="shrink-0 text-primary" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}