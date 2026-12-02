import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { requestsQuery } from "@/lib/admin-data";
import { Card, PageTitle } from "@/components/admin/ui";

export const Route = createFileRoute("/_authenticated/admin/relatorios")({
  head: () => ({ meta: [
    { title: "Relatórios — Painel Auto Dumas" },
    { name: "description", content: "Relatórios da atividade mensal da Auto Dumas." },
    { property: "og:title", content: "Relatórios — Painel Auto Dumas" },
    { property: "og:description", content: "Relatórios da atividade mensal da Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery),
  component: Relatorios,
});

function Relatorios() {
  const { data } = useSuspenseQuery(requestsQuery);
  const m = new Map<string, { mes: string; pendente: number; em_andamento: number; concluido: number }>();
  for (const r of [...data].reverse()) {
    const k = r.created_at.slice(0, 7);
    const row = m.get(k) ?? { mes: k, pendente: 0, em_andamento: 0, concluido: 0 };
    if (r.status === "pendente" || r.status === "em_andamento" || r.status === "concluido") row[r.status]++;
    m.set(k, row);
  }
  const rows = [...m.values()];
  return (
    <div>
      <PageTitle title="Relatórios" sub="Atividade mensal da oficina" />
      <Card>
        {rows.length ? <ResponsiveContainer width="100%" height={320}><BarChart data={rows}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="mes" /><YAxis allowDecimals={false} /><Tooltip /><Legend />
          <Bar dataKey="pendente" name="Pendentes" stackId="a" fill="var(--chart-4)" /><Bar dataKey="em_andamento" name="Em andamento" stackId="a" fill="var(--chart-3)" /><Bar dataKey="concluido" name="Concluídos" stackId="a" fill="var(--primary)" />
        </BarChart></ResponsiveContainer> : <p className="text-sm text-muted-foreground">Sem dados ainda.</p>}
      </Card>
    </div>
  );
}
