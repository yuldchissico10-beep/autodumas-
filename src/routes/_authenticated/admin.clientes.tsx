import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { fmtDate, groupClients, requestsQuery } from "@/lib/admin-data";
import { Card, Empty, PageTitle, StatusBadge } from "@/components/admin/ui";

export const Route = createFileRoute("/_authenticated/admin/clientes")({
  head: () => ({ meta: [
    { title: "Clientes — Painel Auto Dumas" },
    { name: "description", content: "Consulta de clientes e histórico de pedidos da Auto Dumas." },
    { property: "og:title", content: "Clientes — Painel Auto Dumas" },
    { property: "og:description", content: "Consulta de clientes e histórico de pedidos da Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery),
  component: Clientes,
});

function Clientes() {
  const { data } = useSuspenseQuery(requestsQuery);
  const clients = groupClients(data);
  return (
    <div>
      <PageTitle title="Clientes" sub="Agrupados pelo número de telefone" />
      {clients.length === 0 ? <Empty text="Ainda não há clientes." /> : (
        <div className="grid gap-4 md:grid-cols-2">
          {clients.map((c) => (
            <Card key={c.phone}>
              <p className="font-semibold">{c.name}</p>
              <a href={`tel:${c.phone}`} className="text-sm text-primary">{c.phone}</a>
              <ul className="mt-3 grid gap-2 text-sm">
                {c.requests.map((r) => <li key={r.id} className="flex flex-wrap items-center gap-2"><span className="text-muted-foreground">{fmtDate(r.created_at)}</span><span>{r.service ?? "Mensagem"}</span><StatusBadge s={r.status} /></li>)}
              </ul>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
