import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { servicesQuery, type Service } from "@/lib/admin-data";
import { Card, PageTitle } from "@/components/admin/ui";

export const Route = createFileRoute("/_authenticated/admin/servicos")({
  head: () => ({ meta: [
    { title: "Serviços — Painel Auto Dumas" },
    { name: "description", content: "Gestão dos serviços disponibilizados pela Auto Dumas." },
    { property: "og:title", content: "Serviços — Painel Auto Dumas" },
    { property: "og:description", content: "Gestão dos serviços disponibilizados pela Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(servicesQuery),
  component: Servicos,
});

function Servicos() {
  const { data } = useSuspenseQuery(servicesQuery);
  const [editing, setEditing] = useState<Service | "new" | null>(null);
  return (
    <div>
      <div className="flex items-start justify-between gap-4"><PageTitle title="Serviços" sub="Aparecem no site público quando estão ativos" />
        <button onClick={() => setEditing("new")} className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">Novo serviço</button></div>
      {editing && <ServiceForm s={editing === "new" ? null : editing} onDone={() => setEditing(null)} />}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((s) => (
          <Card key={s.id} className="flex flex-col">
            {s.image_url && <img src={s.image_url} alt={s.name} className="mb-3 aspect-video w-full rounded-xl object-cover" />}
            <div className="flex items-center justify-between gap-2"><p className="font-semibold">{s.name}</p>
              <span className={`rounded-full px-2 py-0.5 text-xs ${s.active ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"}`}>{s.active ? "Ativo" : "Inativo"}</span></div>
            <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
            <p className="mt-2 text-sm font-medium">{s.price != null ? `${Number(s.price).toLocaleString("pt-PT")} MT` : "Preço sob orçamento"}</p>
            <button onClick={() => setEditing(s)} className="mt-4 self-start rounded-lg border px-3 py-1.5 text-sm">Editar</button>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ServiceForm({ s, onDone }: { s: Service | null; onDone: () => void }) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    let image_url = s?.image_url ?? null;
    const file = f.get("photo");
    if (file instanceof File && file.size > 0) {
      const path = `${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "")}`;
      const up = await supabase.storage.from("service-photos").upload(path, file);
      if (up.error) { setBusy(false); toast.error("Falha ao enviar a fotografia"); return; }
      const { data } = await supabase.storage.from("service-photos").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      image_url = data?.signedUrl ?? null;
    }
    const price = String(f.get("price") ?? "").trim();
    const row = { name: String(f.get("name")), description: String(f.get("description") ?? ""), price: price ? Number(price) : null, active: f.get("active") === "on", image_url };
    const { error } = s ? await supabase.from("services").update(row).eq("id", s.id) : await supabase.from("services").insert({ ...row, sort_order: 100 });
    setBusy(false);
    if (error) { toast.error("Não foi possível guardar"); return; }
    toast.success("Serviço guardado");
    qc.invalidateQueries({ queryKey: ["services"] });
    onDone();
  };
  const field = "w-full rounded-lg border bg-background px-3 py-2";
  return (
    <Card className="mb-6">
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
        <label className="grid gap-1 text-sm">Nome<input name="name" required defaultValue={s?.name} className={field} /></label>
        <label className="grid gap-1 text-sm">Preço (MT, opcional)<input name="price" type="number" min="0" step="0.01" defaultValue={s?.price ?? ""} className={field} /></label>
        <label className="grid gap-1 text-sm md:col-span-2">Descrição<textarea name="description" rows={3} defaultValue={s?.description} className={field} /></label>
        <label className="grid gap-1 text-sm">Fotografia<input name="photo" type="file" accept="image/*" className="text-sm" /></label>
        <label className="flex items-center gap-2 text-sm"><input name="active" type="checkbox" defaultChecked={s?.active ?? true} /> Ativo no site</label>
        <div className="flex gap-2 md:col-span-2">
          <button disabled={busy} className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">{busy ? "A guardar…" : "Guardar"}</button>
          <button type="button" onClick={onDone} className="rounded-lg border px-4 py-2 text-sm">Cancelar</button>
        </div>
      </form>
    </Card>
  );
}
