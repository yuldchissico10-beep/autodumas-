drop policy "Read services" on public.services;
create policy "Visitors read active services" on public.services for select to anon using (active);
create policy "Signed-in read services" on public.services for select to authenticated using (active or (select public.has_role((select auth.uid()), 'admin')));