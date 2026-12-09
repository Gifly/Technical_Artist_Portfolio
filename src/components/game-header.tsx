import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GameHeader({ detail = false }: { detail?: boolean }) {
  return (
    <header className="border-b border-border bg-background/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
        <Link to="/" className="font-display font-semibold">AXEL<span className="text-primary">.</span>CANALES</Link>
        <Button asChild variant="ghost">
          <Link to={detail ? "/games" : "/"}><ArrowLeft />{detail ? "My Games" : "Portfolio"}</Link>
        </Button>
      </div>
    </header>
  );
}