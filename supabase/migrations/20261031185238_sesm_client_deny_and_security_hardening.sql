-- Client-side access is denied; all Ses Merkezi data access is mediated by Edge Functions.
alter table public.sesm_license_keys enable row level security;
alter table public.sesm_activations enable row level security;
alter table public.sesm_students enable row level security;
alter table public.sesm_progress enable row level security;
alter table public.sesm_audit_events enable row level security;
revoke all on public.sesm_license_keys,public.sesm_activations,public.sesm_students,public.sesm_progress,public.sesm_audit_events from public,anon,authenticated;
grant all on public.sesm_license_keys,public.sesm_activations,public.sesm_students,public.sesm_progress,public.sesm_audit_events to service_role;
revoke all on function public.sesm_activate_license(text,uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.sesm_activate_license(text,uuid,text,text,text) to service_role;
