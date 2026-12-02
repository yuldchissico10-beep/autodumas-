import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Request = Database["public"]["Tables"]["requests"]["Row"];
export type Service = Database["public"]["Tables"]["services"]["Row"];

export const STATUS = {
  pendente: "Pendente",
  em_andamento: "Em andamento",
  concluido: "Concluído",
} as const;
export type Status = keyof typeof STATUS;

export const KIND = { agendamento: "Agendamento", reboque: "Reboque", mensagem: "Mensagem" } as const;

export const requestsQuery = queryOptions({
  queryKey: ["requests"],
  queryFn: async () => {
    const { data, error } = await supabase.from("requests").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
});

export const servicesQuery = queryOptions({
  queryKey: ["services"],
  queryFn: async () => {
    const { data, error } = await supabase.from("services").select("*").order("sort_order").order("created_at");
    if (error) throw error;
    return data;
  },
});

export type Client = { phone: string; name: string; requests: Request[]; last: string };

/** Clients are derived from requests, grouped by normalized phone number. */
export function groupClients(reqs: Request[]): Client[] {
  const map = new Map<string, Client>();
  for (const r of reqs) {
    const key = r.phone.replace(/\D/g, "");
    const c = map.get(key);
    if (c) {
      c.requests.push(r);
      if (r.created_at > c.last) { c.last = r.created_at; c.name = r.name; }
    } else map.set(key, { phone: r.phone, name: r.name, requests: [r], last: r.created_at });
  }
  return [...map.values()].sort((a, b) => b.last.localeCompare(a.last));
}

export const fmtDate = (d: string) => new Date(d).toLocaleDateString("pt-PT", { day: "2-digit", month: "short", year: "numeric" });

export type MaintenanceRecord = Database["public"]["Tables"]["maintenance_records"]["Row"];

export const recordsQuery = queryOptions({
  queryKey: ["maintenance_records"],
  queryFn: async () => {
    const { data, error } = await supabase.from("maintenance_records").select("*").order("service_date", { ascending: false }).order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
});
