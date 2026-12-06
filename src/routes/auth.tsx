import { BrandName } from "@/components/brand-name";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { LogIn } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { BrandHeader } from "@/components/brand-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "GetBeastfied — Kitchen Sign In" }, { name: "description", content: "Sign in to the GetBeastfied kitchen to manage meals and availability." },
    { property: "og:title", content: "GetBeastfied Kitchen" }, { property: "og:description", content: "Staff sign-in for the GetBeastfied kitchen." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: Auth,
});

function Auth() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  useEffect(() => { let active = true; void supabase.auth.getUser().then(({ data }) => { if (active && data.user) void navigate({ to: "/admin", replace: true }); }); return () => { active = false; }; }, [navigate]);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const { error: failure } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (failure) { setError("Unable to sign in. Check your email and password."); return; }
      await navigate({ to: "/admin", replace: true });
    } catch { setError("Sign-in is temporarily unavailable. Try again."); }
    finally { setBusy(false); }
  }
  return <div className="min-h-screen"><BrandHeader /><main className="mx-auto max-w-md px-4 py-16"><p className="text-sm font-semibold text-brand uppercase"><BrandName /> kitchen</p><h1 className="mt-3 font-display text-5xl uppercase">Staff sign in</h1><form onSubmit={submit} className="mt-8 space-y-5"><label className="block text-sm font-medium">Email<Input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-2 h-11" /></label><label className="block text-sm font-medium">Password<Input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-2 h-11" /></label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy} type="submit" className="h-11 w-full"><LogIn />{busy ? "Signing in…" : "Sign in"}</Button></form><Link to="/menu" className="mt-6 block text-center text-sm text-muted-foreground">Back to the menu</Link></main></div>;
}