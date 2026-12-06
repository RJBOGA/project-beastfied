import { BrandName } from "@/components/brand-name";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import logo from "@/assets/beastified-logo.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { PortableImage } from "@/components/portable-image";

export function BrandHeader({ kitchen = false }: { kitchen?: boolean }) {
  return <header className="border-b border-border bg-background">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4">
      <Link to="/" className="flex min-w-0 items-center gap-3"><PortableImage src={logo.url} fallbackSrc="/images/beastified-logo.jpg" alt="Beastified lion" className="size-10 shrink-0 rounded-full object-cover" /><span className="truncate font-display text-2xl uppercase"><BrandName /></span></Link>
      <Button variant="ghost" asChild>{kitchen ? <Link to="/menu"><UtensilsCrossed />Menu</Link> : <Link to="/"><ArrowLeft />Home</Link>}</Button>
    </div>
  </header>;
}
