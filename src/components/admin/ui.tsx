import type { ReactNode } from "react";
import { STATUS, type Status } from "@/lib/admin-data";

export function PageTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
      {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border bg-card p-5 shadow-xs ${className}`}>{children}</div>;
}

const tone: Record<Status, string> = {
  pendente: "bg-warning/20 text-warning-foreground",
  em_andamento: "bg-info/15 text-info",
  concluido: "bg-primary/15 text-primary",
};
export function StatusBadge({ s }: { s: string }) {
  const k = (s in STATUS ? s : "pendente") as Status;
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${tone[k]}`}>{STATUS[k]}</span>;
}

export function Empty({ text }: { text: string }) {
  return <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">{text}</p>;
}
