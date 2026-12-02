import { createFileRoute } from "@tanstack/react-router";
import { requestsQuery } from "@/lib/admin-data";
import { PageTitle } from "@/components/admin/ui";
import { RequestsTable } from "@/components/admin/RequestsTable";

export const Route = createFileRoute("/_authenticated/admin/mensagens")({
  head: () => ({ meta: [
    { title: "Mensagens — Painel Auto Dumas" },
    { name: "description", content: "Gestão das mensagens recebidas pela Auto Dumas." },
    { property: "og:title", content: "Mensagens — Painel Auto Dumas" },
    { property: "og:description", content: "Gestão das mensagens recebidas pela Auto Dumas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery),
  component: () => (<div><PageTitle title="Mensagens" sub="Mensagens enviadas pelo formulário de contacto" /><RequestsTable kinds={["mensagem"]} /></div>),
});
