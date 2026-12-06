import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(!document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("dark", !next);
    try { localStorage.setItem("gb-theme", next ? "light" : "dark"); } catch { /* ignore */ }
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className="fixed bottom-4 left-4 z-[60] grid size-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-lg transition hover:scale-105"
    >
      {light ? <Moon className="size-5" /> : <Sun className="size-5" />}
    </button>
  );
}
