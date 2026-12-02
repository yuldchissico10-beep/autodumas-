import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/auto-dumas-logo.jpeg.asset.json";

export const Route = createFileRoute("/_authenticated/ficha")({
  head: () => ({ meta: [{ title: "Ficha Digital de Manutenção — Auto Dumas" }, { name: "robots", content: "noindex" }] }),
  component: FichaPage,
});

const fields: [string, string][] = [
  ["oil", "Óleo"], ["oil_filter", "Filtro de Óleo"], ["air_filter", "Filtro de Ar"],
  ["fuel_filter", "Filtro de Combustível"], ["ac_filter", "Filtro de AC"],
];

function FichaPage() {
  const { isAdmin, user } = Route.useRouteContext();
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const today = new Date().toISOString().slice(0, 10);
  const field = "w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:ring-2 focus:ring-ring";

  if (!isAdmin) return (
    <div className="admin-theme flex min-h-screen items-center justify-center bg-muted p-4 font-sans">
      <p className="rounded-2xl bg-card p-8 text-center shadow">A conta {user.email} não tem permissão para preencher fichas.</p>
    </div>
  );

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const g = (k: string) => String(f.get(k) ?? "").trim() || null;
    setBusy(true); setMsg(null);
    const km = g("mileage");
    const { error } = await supabase.from("maintenance_records").insert({
      created_by: user.id, service_date: g("service_date") ?? today, plate: (g("plate") ?? "").toUpperCase(),
      mileage: km ? Number(km) : null, vehicle: g("vehicle"), oil: g("oil"), oil_filter: g("oil_filter"),
      air_filter: g("air_filter"), fuel_filter: g("fuel_filter"), ac_filter: g("ac_filter"), next_maintenance: g("next_maintenance"),
    });
    setBusy(false);
    if (error) return setMsg({ ok: false, t: "Não foi possível guardar a ficha. Tente novamente." });
    form.reset();
    void qc.invalidateQueries({ queryKey: ["maintenance_records"] });
    setMsg({ ok: true, t: "Ficha guardada com sucesso." });
  };

  return (
    <div className="admin-theme min-h-screen bg-muted px-4 py-6 font-sans text-foreground">
      <div className="mx-auto max-w-lg">
        <div className="mb-4 flex items-center justify-between gap-3">
          <img src={logo.url} alt="Auto Dumas" className="h-12 rounded-lg" />
          <Link to="/admin/fichas" className="text-sm font-medium text-primary">Ver fichas</Link>
        </div>
        <form onSubmit={submit} className="grid gap-4 rounded-2xl bg-card p-6 shadow">
          <h1 className="text-xl font-semibold">Ficha Digital de Manutenção</h1>
          <label className="grid gap-1 text-sm font-medium">Data<input name="service_date" type="date" required defaultValue={today} className={field} /></label>
          <label className="grid gap-1 text-sm font-medium">Matrícula<input name="plate" required className={`${field} uppercase`} /></label>
          <label className="grid gap-1 text-sm font-medium">Quilometragem<input name="mileage" type="number" inputMode="numeric" min={0} className={field} /></label>
          <label className="grid gap-1 text-sm font-medium">Marca/Modelo<input name="vehicle" className={field} /></label>
          {fields.map(([k, l]) => <label key={k} className="grid gap-1 text-sm font-medium">{l}<input name={k} className={field} /></label>)}
          <label className="grid gap-1 text-sm font-medium">Próxima Manutenção<input name="next_maintenance" placeholder="Data ou quilometragem" className={field} /></label>
          <button type="submit" disabled={busy} className="h-12 rounded-lg bg-primary font-semibold text-primary-foreground disabled:opacity-60">{busy ? "A guardar…" : "Guardar Ficha"}</button>
          {msg && <p role="status" className={`text-center text-sm ${msg.ok ? "text-primary" : "text-destructive"}`}>{msg.t}</p>}
        </form>
      </div>
    </div>
  );
}
