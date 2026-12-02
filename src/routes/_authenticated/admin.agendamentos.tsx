import { createFileRoute } from "@tanstack/react-router";
import { requestsQuery } from "@/lib/admin-data";
import { PageTitle } from "@/components/admin/ui";
import { RequestsTable } from "@/components/admin/RequestsTable";

export const Route = createFileRoute("/_authenticated/admin/agendamentos")({
  head: () => ({ meta: [
    { title: "Agendamentos — Painel Auto Dumas" },
    { name: "description", content: "Gestão das marcações de serviços e reboque da Auto Dumas." },
    { property: "og:title", content: "Agendamentos — Painel Auto Dumas" },
    { property: "og:description", content: "Gestão das marcações de serviços e reboque da Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery),
  component: () => (<div><PageTitle title="Agendamentos" sub="Marcações de serviço e reboque" /><RequestsTable kinds={["agendamento", "reboque"]} /></div>),
});
