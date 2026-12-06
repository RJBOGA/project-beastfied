import heroBowl from "@/assets/hero_bowl.jpg.asset.json";
import { PortableImage } from "@/components/portable-image";

export function HeroBowlStage() {
  return <div className="absolute inset-0 overflow-hidden">
    <PortableImage
      src={heroBowl.url}
      fallbackSrc="/images/hero_bowl.jpg"
      alt="Grilled chicken and steak bowl with broccoli and asparagus"
      fetchPriority="high"
      className="absolute inset-0 size-full object-cover object-center"
    />
    <div className="absolute inset-0 bg-linear-to-r from-background via-background/45 to-background/10" />
    <p className="absolute right-4 bottom-4 rounded-full border border-border bg-background/75 px-3 py-1 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase backdrop-blur-sm">
      Fresh ingredients. Real fuel.
    </p>
  </div>;
}
