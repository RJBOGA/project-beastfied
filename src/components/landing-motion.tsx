import { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { BrandName } from "@/components/brand-name";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -72 } });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  return null;
}

export function LaunchIntro({ logo }: { logo: ReactNode }) {
  const [phase, setPhase] = useState<"show" | "leave" | "done">("show");
  useEffect(() => {
    if (reduced() || sessionStorage.getItem("gb-intro")) { setPhase("done"); return; }
    sessionStorage.setItem("gb-intro", "1");
    const a = setTimeout(() => setPhase("leave"), 1500);
    const b = setTimeout(() => setPhase("done"), 2300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (phase === "done") return null;
  return <div aria-hidden className={`intro-curtain fixed inset-0 z-100 flex flex-col items-center justify-center gap-5 bg-background ${phase === "leave" ? "intro-leave" : ""}`}>
    <div className="animate-intro-pop">{logo}</div>
    <div className="overflow-hidden"><p className="animate-rise-in font-display text-5xl uppercase sm:text-7xl" style={{ animationDelay: "250ms" }}><BrandName /></p></div>
    <div className="h-0.5 w-40 overflow-hidden bg-secondary"><div className="intro-bar h-full bg-get" /></div>
  </div>;
}

export function Parallax({ children, speed = 0.12, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let id = 0;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
      el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [speed]);
  return <div ref={ref} className={className}>{children}</div>;
}
