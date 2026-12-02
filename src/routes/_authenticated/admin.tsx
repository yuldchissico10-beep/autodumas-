import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { LayoutDashboard, Inbox, CalendarDays, Wrench, Users, MessageSquare, BarChart3, Settings, LogOut, ClipboardList, Menu, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/auto-dumas-logo.jpeg.asset.json";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Painel — Auto Dumas" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

const items = [
  { to: "/admin", label: "Visão geral", icon: LayoutDashboard, exact: true },
  { to: "/admin/pedidos", label: "Pedidos recebidos", icon: Inbox },
  { to: "/admin/agendamentos", label: "Agendamentos", icon: CalendarDays },
  { to: "/admin/servicos", label: "Serviços", icon: Wrench },
  { to: "/admin/clientes", label: "Clientes", icon: Users },
  { to: "/admin/mensagens", label: "Mensagens", icon: MessageSquare },
  { to: "/admin/fichas", label: "Fichas de manutenção", icon: ClipboardList },
  { to: "/admin/relatorios", label: "Relatórios", icon: BarChart3 },
  { to: "/admin/definicoes", label: "Definições", icon: Settings },
] as const;

function AdminLayout() {
  const { isAdmin, user } = Route.useRouteContext();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  if (!isAdmin) {
    return (
      <div className="admin-theme flex min-h-screen items-center justify-center bg-muted p-4 font-sans">
        <div className="max-w-sm rounded-2xl bg-card p-8 text-center shadow">
          <h1 className="text-xl font-semibold">Sem acesso</h1>
          <p className="mt-2 text-sm text-muted-foreground">A conta {user.email} não tem permissão de administrador.</p>
          <button onClick={signOut} className="mt-6 rounded-lg bg-primary px-4 py-2 text-primary-foreground">Terminar sessão</button>
        </div>
      </div>
    );
  }

  const nav = (
    <nav className="grid gap-1">
      {items.map((i) => (
        <Link key={i.to} to={i.to} activeOptions={{ exact: "exact" in i }} onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent"
          activeProps={{ className: "bg-sidebar-primary !text-sidebar-primary-foreground hover:bg-sidebar-primary" }}>
          <i.icon className="h-4 w-4 shrink-0" /> {i.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="admin-theme min-h-screen bg-background font-sans text-foreground">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-sidebar p-4 lg:flex">
        <img src={logo.url} alt="Auto Dumas" className="mb-6 h-14 w-auto self-start rounded-lg" />
        {nav}
        <button onClick={signOut} className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent"><LogOut className="h-4 w-4" /> Terminar sessão</button>
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-sidebar p-4">
            <button aria-label="Fechar menu" onClick={() => setOpen(false)} className="mb-4 self-end"><X /></button>
            {nav}
            <button onClick={signOut} className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm"><LogOut className="h-4 w-4" /> Terminar sessão</button>
          </aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b bg-background/90 px-4 py-3 backdrop-blur md:px-8">
          <button aria-label="Abrir menu" onClick={() => setOpen(true)} className="lg:hidden"><Menu /></button>
          <p className="min-w-0 truncate text-sm text-muted-foreground">{user.email}</p>
          <Link to="/" className="shrink-0 text-sm font-medium text-primary">Ver site</Link>
        </header>
        <main className="p-4 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
