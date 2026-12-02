import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { groupClients, requestsQuery } from "@/lib/admin-data";
import { Card, PageTitle } from "@/components/admin/ui";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [
    { title: "Visão geral — Painel Auto Dumas" },
    { name: "description", content: "Resumo da atividade e dos pedidos da Auto Dumas." },
    { property: "og:title", content: "Visão geral — Painel Auto Dumas" },
    { property: "og:description", content: "Resumo da atividade e dos pedidos da Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery),
  component: Overview,
});

function Overview() {
  const { data } = useSuspenseQuery(requestsQuery);
  const stats = [
    ["Total de pedidos", data.length],
    ["Pendentes", data.filter((r) => r.status === "pendente").length],
    ["Em andamento", data.filter((r) => r.status === "em_andamento").length],
    ["Concluídos", data.filter((r) => r.status === "concluido").length],
    ["Clientes", groupClients(data).length],
  ] as const;
  const months = new Map<string, number>();
  for (const r of [...data].reverse()) { const k = r.created_at.slice(0, 7); months.set(k, (months.get(k) ?? 0) + 1); }
  const monthly = [...months].map(([mes, total]) => ({ mes, total }));
  const svc = new Map<string, number>();
  for (const r of data) if (r.service) svc.set(r.service, (svc.get(r.service) ?? 0) + 1);
  const top = [...svc].map(([nome, total]) => ({ nome, total })).sort((a, b) => b.total - a.total).slice(0, 6);
  return (
    <div>
      <PageTitle title="Visão geral" sub="Resumo da atividade da oficina" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {stats.map(([l, v]) => <Card key={l}><p className="text-sm text-muted-foreground">{l}</p><p className="mt-2 text-3xl font-semibold">{v}</p></Card>)}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card><h2 className="mb-4 font-semibold">Evolução dos pedidos (por mês)</h2>
          {monthly.length ? <ResponsiveContainer width="100%" height={260}><LineChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="mes" /><YAxis allowDecimals={false} /><Tooltip /><Line dataKey="total" stroke="var(--primary)" strokeWidth={3} /></LineChart></ResponsiveContainer> : <p className="text-sm text-muted-foreground">Sem dados ainda.</p>}
        </Card>
        <Card><h2 className="mb-4 font-semibold">Serviços mais solicitados</h2>
          {top.length ? <ResponsiveContainer width="100%" height={260}><BarChart data={top}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="nome" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="total" fill="var(--chart-2)" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer> : <p className="text-sm text-muted-foreground">Sem dados ainda.</p>}
        </Card>
      </div>
    </div>
  );
}
