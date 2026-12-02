import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Trash2, Phone } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { fmtDate, KIND, requestsQuery, STATUS, type Status } from "@/lib/admin-data";
import { Empty, StatusBadge } from "./ui";

export function RequestsTable({ kinds }: { kinds?: string[] }) {
  const qc = useQueryClient();
  const { data } = useSuspenseQuery(requestsQuery);
  const [filter, setFilter] = useState<"all" | Status>("all");
  const rows = data.filter((r) => (!kinds || kinds.includes(r.kind)) && (filter === "all" || r.status === filter));

  const update = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Status }) => {
      const { error } = await supabase.from("requests").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["requests"] }); toast.success("Estado atualizado"); },
    onError: () => toast.error("Não foi possível atualizar"),
  });
  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("requests").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["requests"] }); toast.success("Pedido eliminado"); },
    onError: () => toast.error("Não foi possível eliminar"),
  });

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["all", "pendente", "em_andamento", "concluido"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3 py-1.5 text-sm ${filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            {f === "all" ? "Todos" : STATUS[f]}
          </button>
        ))}
      </div>
      {rows.length === 0 ? <Empty text="Ainda não há registos aqui." /> : (
        <div className="grid gap-3">
          {rows.map((r) => (
            <div key={r.id} className="grid gap-3 rounded-2xl border bg-card p-4 shadow-xs md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{r.name}</p>
                  <StatusBadge s={r.status} />
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{KIND[r.kind as keyof typeof KIND] ?? r.kind}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1 text-foreground"><Phone className="h-3 w-3" />{r.phone}</a>
                  {r.service && <> · {r.service}</>}{r.vehicle && <> · {r.vehicle}</>}
                  {r.preferred_date && <> · Data pretendida: {fmtDate(r.preferred_date)}</>}
                </p>
                {r.notes && <p className="mt-1 text-sm">{r.notes}</p>}
                <p className="mt-1 text-xs text-muted-foreground">Recebido a {fmtDate(r.created_at)}</p>
              </div>
              <div className="flex items-center gap-2">
                <select aria-label={`Estado de ${r.name}`} value={r.status} onChange={(e) => update.mutate({ id: r.id, status: e.target.value as Status })} className="rounded-lg border bg-background px-2 py-1.5 text-sm">
                  {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
                <button aria-label={`Eliminar pedido de ${r.name}`} onClick={() => { if (confirm("Eliminar este pedido?")) remove.mutate(r.id); }} className="rounded-lg p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
