import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { recordsQuery, fmtDate } from "@/lib/admin-data";
import { PageTitle, Card, Empty } from "@/components/admin/ui";

export const Route = createFileRoute("/_authenticated/admin/fichas")({
  head: () => ({ meta: [{ title: "Fichas de manutenção — Painel Auto Dumas" }, { name: "robots", content: "noindex" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(recordsQuery),
  component: FichasPage,
});

function FichasPage() {
  const { data } = useSuspenseQuery(recordsQuery);
  const [q, setQ] = useState("");
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(`${window.location.origin}/ficha`), []);
  const rows = data.filter((r) => r.plate.toLowerCase().includes(q.toLowerCase().trim()));
  return (
    <div>
      <PageTitle title="Fichas de manutenção" sub="Fichas preenchidas pela equipa através do QR Code" />
      <Card className="mb-6 flex flex-col items-center gap-4 sm:flex-row">
        {url && <QRCodeSVG value={url} size={140} className="shrink-0 rounded bg-white p-2" />}
        <div className="min-w-0 text-sm">
          <p className="font-medium">QR Code da Ficha Digital</p>
          <p className="mt-1 text-muted-foreground">Leia com a câmara do telemóvel para abrir a ficha. Só a equipa com sessão iniciada consegue guardar.</p>
          <p className="mt-2 break-all text-muted-foreground">{url}</p>
          <div className="mt-3 flex gap-3">
            <Link to="/ficha" className="font-medium text-primary">Nova ficha</Link>
            <button onClick={() => window.print()} className="font-medium text-primary">Imprimir</button>
          </div>
        </div>
      </Card>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar matrícula" aria-label="Pesquisar matrícula" className="mb-4 w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2" />
      {rows.length === 0 ? <Empty text="Ainda não há fichas." /> : (
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground"><tr>
              {["Data", "Matrícula", "Km", "Marca/Modelo", "Óleo", "F. Óleo", "F. Ar", "F. Combustível", "F. AC", "Próxima"].map((h) => <th key={h} className="whitespace-nowrap px-3 py-2 font-medium">{h}</th>)}
            </tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.id} className="border-b last:border-0">
                <td className="whitespace-nowrap px-3 py-2">{fmtDate(r.service_date)}</td>
                <td className="px-3 py-2 font-medium">{r.plate}</td>
                <td className="px-3 py-2">{r.mileage?.toLocaleString("pt-PT") ?? "—"}</td>
                {[r.vehicle, r.oil, r.oil_filter, r.air_filter, r.fuel_filter, r.ac_filter, r.next_maintenance].map((v, i) => <td key={i} className="px-3 py-2">{v || "—"}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
