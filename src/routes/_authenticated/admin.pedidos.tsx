import { createFileRoute } from "@tanstack/react-router";
import { requestsQuery } from "@/lib/admin-data";
import { PageTitle } from "@/components/admin/ui";
import { RequestsTable } from "@/components/admin/RequestsTable";

export const Route = createFileRoute("/_authenticated/admin/pedidos")({
  head: () => ({ meta: [
    { title: "Pedidos recebidos — Painel Auto Dumas" },
    { name: "description", content: "Gestão dos pedidos recebidos pela Auto Dumas." },
    { property: "og:title", content: "Pedidos recebidos — Painel Auto Dumas" },
    { property: "og:description", content: "Gestão dos pedidos recebidos pela Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery),
  component: () => (<div><PageTitle title="Pedidos recebidos" sub="Todos os pedidos enviados pelo site" /><RequestsTable /></div>),
});
