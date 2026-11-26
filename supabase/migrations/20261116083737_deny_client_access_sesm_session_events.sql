alter table public.sesm_session_events enable row level security;
revoke all on public.sesm_session_events from public,anon,authenticated;
grant all on public.sesm_session_events to service_role;
