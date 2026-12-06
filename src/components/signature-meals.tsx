import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { menuQuery } from "@/lib/menu-queries";
import { PortableImage } from "@/components/portable-image";

const pad = (n: number) => String(n).padStart(2, "0");
const FALLBACK = "/images/bowl_counter.jpg";

/** Pinned "rotary dial" carousel: scrolling turns a big plate of bowls, one notch per meal. */
export function SignatureMeals() {
  const { data } = useQuery(menuQuery);
  const meals = (data?.meals ?? []).filter((m) => !m.sold_out).slice(0, 4);
  const n = meals.length;
  const wrap = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const step = 360 / Math.max(n, 1);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !n) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
      const f = p * (n - 1);
      const idx = Math.round(f);
      setI((v) => (v === idx ? v : idx));
      // ease toward the nearest notch like a dial clicking into place
      const snapped = idx + (f - idx) * 0.35;
      if (plate.current) plate.current.style.transform = `rotate(${(still ? -idx : -snapped) * step}deg)`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [n, step]);

  if (!n) return null;
  const cats = new Map((data?.categories ?? []).map((c) => [c.id, c.name]));
  const m = meals[i]!;
  const goTo = (k: number) => {
    const el = wrap.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (total * k) / Math.max(n - 1, 1) + 2, behavior: "smooth" });
  };

  return <section aria-labelledby="signature" ref={wrap} style={{ height: `${n * 90 + 20}vh` }} className="relative border-y border-border bg-card">
    <div className="sticky top-0 flex h-screen items-start overflow-hidden pt-20 md:items-center md:pt-0">
      {/* the plate */}
      <div aria-hidden className="pointer-events-none absolute top-[58%] left-1/2 size-[125vw] max-h-none -translate-x-1/2 -rotate-90 md:top-1/2 md:left-0 md:size-[min(115vh,900px)] md:-translate-x-[38%] md:-translate-y-1/2 md:rotate-0">
        <div className="absolute inset-[4%] rounded-full shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)]" />
        <div ref={plate} className="absolute inset-0 rounded-full border border-border bg-[radial-gradient(circle,var(--secondary)_0%,var(--background)_70%)] transition-transform duration-300 ease-out">
          <svg viewBox="-100 -100 200 200" className="absolute inset-0 size-full text-muted-foreground/50">
            {Array.from({ length: 48 }, (_, k) => <circle key={k} r={k % 12 === 0 ? 1.6 : 0.7} cy={-94} transform={`rotate(${k * 7.5})`} fill="currentColor" />)}
            <circle r="80" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 2" />
          </svg>
          {meals.map((meal, k) => {
            const a = ((k * step + 90) * Math.PI) / 180; // index 0 sits on the right, facing the copy
            const x = 50 + Math.cos(a - Math.PI / 2) * 30, y = 50 + Math.sin(a - Math.PI / 2) * 30;
            return <div key={`b${meal.id}`} className="absolute aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-background shadow-2xl transition-[scale,opacity] duration-500" style={{ left: `${x}%`, top: `${y}%`, scale: k === i ? "1.3" : "0.78", zIndex: k === i ? 2 : 1, opacity: k === i ? 1 : 0.55 }}>
              <PortableImage src={meal.image_url ?? FALLBACK} fallbackSrc={FALLBACK} alt="" loading="lazy" className="size-full scale-[1.45] object-cover" />
            </div>;
          })}
          <div className="absolute inset-[38%] rounded-full bg-[radial-gradient(circle_at_35%_30%,color-mix(in_oklab,var(--foreground)_18%,transparent),transparent_60%)]" />
        </div>
        <div className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent_45%)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl px-4 md:grid-cols-2">
        <div className="hidden md:block" />
        <div className="md:p-0">
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">Signature meals <span className="text-get">· beast mode</span></p>
          <h2 id="signature" className="mt-1 font-display text-3xl uppercase sm:text-6xl">A taste of the grind</h2>
          <div className="mt-3 flex items-center gap-3 font-display text-xl md:mt-6" role="tablist" aria-label="Choose a signature meal">
            {meals.map((meal, k) => <button key={meal.id} role="tab" aria-selected={k === i} aria-label={meal.name} onClick={() => goTo(k)} className={`min-h-11 px-1 transition-colors ${k === i ? "text-get" : "text-muted-foreground hover:text-foreground"}`}>{pad(k + 1)}</button>)}
            <span className="text-muted-foreground">/ {pad(n)}</span>
          </div>
          <div key={m.id} className="overflow-hidden">
            <p className="animate-rise-in text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">{cats.get(m.category_id) ?? "Signature"}</p>
            <h3 className="animate-rise-in mt-1 font-display text-2xl uppercase sm:text-5xl" style={{ animationDelay: "80ms" }}>{m.name}</h3>
            <p className="animate-rise-in mt-2 line-clamp-2 max-w-md text-sm leading-6 text-muted-foreground md:mt-3 md:line-clamp-none md:text-base md:leading-7" style={{ animationDelay: "160ms" }}>{m.description}</p>
            <div className="animate-rise-in mt-3 flex flex-wrap items-center gap-3 md:mt-5 md:gap-5" style={{ animationDelay: "240ms" }}>
              <span className="font-display text-3xl text-brand md:text-4xl">${(m.price_cents / 100).toFixed(2)}</span>
              {m.protein_g != null && <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">{m.protein_g}g protein</span>}
              <Link to="/menu" className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 font-semibold text-primary-foreground">See on menu</Link>
            </div>
          </div>
          <div className="mt-4 h-0.5 max-w-md bg-secondary md:mt-6"><div className="h-full bg-get transition-all duration-500" style={{ width: `${((i + 1) / n) * 100}%` }} /></div>
        </div>
      </div>
    </div>
  </section>;
}
