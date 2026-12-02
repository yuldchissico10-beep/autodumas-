create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.grant_admin_on_signup()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if lower(new.email) = 'autodumas1@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
create trigger on_auth_user_created_admin after insert on auth.users
for each row execute function public.grant_admin_on_signup();

create table public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  price numeric(12,2),
  active boolean not null default true,
  image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.services to anon, authenticated;
grant insert, update, delete on public.services to authenticated;
grant all on public.services to service_role;
alter table public.services enable row level security;
create policy "Read services" on public.services for select to anon, authenticated
  using (active or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins insert services" on public.services for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update services" on public.services for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete services" on public.services for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

insert into public.services (name, description, sort_order) values
 ('Pintura de carros', 'Cabine de pintura própria e reparação de carroçaria.', 1),
 ('Reboques', 'Viaturas próprias de assistência e transporte.', 2),
 ('Diagnósticos', 'Leitura de avarias e verificação completa da viatura.', 3),
 ('Revisão', 'Manutenção periódica e verificação geral.', 4),
 ('Eletricista auto', 'Sistemas elétricos, iluminação e baterias.', 5),
 ('Mecânica geral', 'Motor, suspensão, travões e transmissão.', 6);

create table public.requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null default 'agendamento' check (kind in ('agendamento','reboque','mensagem')),
  status text not null default 'pendente' check (status in ('pendente','em_andamento','concluido')),
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 3 and 40),
  vehicle text check (char_length(vehicle) <= 120),
  service text check (char_length(service) <= 120),
  preferred_date date,
  notes text check (char_length(notes) <= 2000)
);
create index requests_created_at_idx on public.requests (created_at desc);
create index requests_phone_idx on public.requests (phone);
grant insert on public.requests to anon;
grant select, insert, update, delete on public.requests to authenticated;
grant all on public.requests to service_role;
alter table public.requests enable row level security;
create policy "Anyone can send requests" on public.requests for insert to anon, authenticated with check (status = 'pendente');
create policy "Admins read requests" on public.requests for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update requests" on public.requests for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete requests" on public.requests for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));