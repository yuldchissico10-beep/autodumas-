import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import logo from "@/assets/auto-dumas-logo.jpeg.asset.json";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Entrar — Painel Auto Dumas" },
    { name: "description", content: "Acesso reservado ao painel administrativo da Auto Dumas." },
    { property: "og:title", content: "Entrar — Painel Auto Dumas" },
    { property: "og:description", content: "Acesso reservado ao painel administrativo da Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    setBusy(true); setMsg(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return setMsg("E-mail ou palavra-passe incorretos, ou conta ainda não confirmada.");
      const back = new URLSearchParams(window.location.search).get("redirect");
      if (back && back.startsWith("/") && !back.startsWith("//")) { window.location.assign(back); return; }
      await navigate({ to: "/admin" });
    } catch {
      setMsg("Não foi possível entrar. Tente novamente.");
    } finally {
      setBusy(false);
    }
  };

  const field = "w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <div className="admin-theme flex min-h-screen items-center justify-center bg-muted px-4 font-sans">
      <div className="w-full max-w-sm rounded-lg bg-card p-8 shadow-lg">
        <img src={logo.url} alt="Auto Dumas" className="mx-auto h-16 rounded-lg" />
        <h1 className="mt-6 text-center text-2xl font-semibold">Entrar no painel</h1>
        <form onSubmit={submit} className="mt-6 grid gap-4">
          <label className="grid gap-1 text-sm font-medium">E-mail<input name="email" type="email" autoComplete="username" required className={field} /></label>
          <label className="grid gap-1 text-sm font-medium">Palavra-passe<input name="password" type="password" autoComplete="current-password" required className={field} /></label>
          <Button type="submit" disabled={busy} className="h-11 w-full">{busy ? "Aguarde…" : "Entrar"}</Button>
        </form>
        {msg && <p role="alert" className="mt-4 text-center text-sm text-muted-foreground">{msg}</p>}
      </div>
    </div>
  );
}
