import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Card, PageTitle } from "@/components/admin/ui";

export const Route = createFileRoute("/_authenticated/admin/definicoes")({
  head: () => ({ meta: [
    { title: "Definições — Painel Auto Dumas" },
    { name: "description", content: "Definições da conta administrativa da Auto Dumas." },
    { property: "og:title", content: "Definições — Painel Auto Dumas" },
    { property: "og:description", content: "Definições da conta administrativa da Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }), component: Definicoes });

function Definicoes() {
  const { user } = Route.useRouteContext();
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: String(f.get("password")), current_password: String(f.get("current")) } as { password: string });
    setBusy(false);
    if (error) toast.error("Não foi possível alterar a palavra-passe"); else { toast.success("Palavra-passe alterada"); e.currentTarget.reset(); }
  };
  const field = "w-full rounded-lg border bg-background px-3 py-2";
  return (
    <div>
      <PageTitle title="Definições" />
      <Card className="max-w-md">
        <p className="text-sm text-muted-foreground">Conta: {user.email}</p>
        <form onSubmit={submit} className="mt-4 grid gap-3">
          <label className="grid gap-1 text-sm">Palavra-passe atual<input name="current" type="password" required className={field} /></label>
          <label className="grid gap-1 text-sm">Nova palavra-passe<input name="password" type="password" minLength={6} required className={field} /></label>
          <button disabled={busy} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Alterar palavra-passe</button>
        </form>
      </Card>
    </div>
  );
}
