-- Stagepulse Ses Merkezi macOS platform support.
-- Desktop app_id remains ses-merkezi; only this product may activate macOS devices.
-- Deploy this migration before enabling a macOS release or license activation.

alter table public.license_core_devices
  drop constraint if exists license_core_devices_platform_check;
alter table public.license_core_devices
  add constraint license_core_devices_platform_check
  check (platform in ('web','windows','macos','android','legacy'));

alter table public.sesm_trials
  drop constraint if exists sesm_trials_platform_check;
alter table public.sesm_trials
  add constraint sesm_trials_platform_check
  check (platform in ('windows','macos','android','unknown'));

alter table public.sesm_session_events
  drop constraint if exists sesm_session_events_platform_check;
alter table public.sesm_session_events
  add constraint sesm_session_events_platform_check
  check (platform in ('windows','macos','android','web','unknown'));

alter table public.sesm_document_events
  drop constraint if exists sesm_document_events_platform_check;
alter table public.sesm_document_events
  add constraint sesm_document_events_platform_check
  check (platform in ('windows','macos','android','web','unknown'));

create or replace function public.license_core_activate(
  p_license_id uuid,p_user_id uuid,p_app_id text,p_platform text,p_device_hash text
) returns jsonb
language plpgsql security definer set search_path=''
as $$
declare
  lic public.license_core%rowtype;
  app public.license_products%rowtype;
  active_here boolean:=false;
  used_devices integer:=0;
begin
  if p_license_id is null or p_user_id is null or p_app_id is null
     or p_platform not in ('web','windows','macos','android')
     or p_device_hash is null or p_device_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'LICENSE_ACTIVATION_INPUT_INVALID' using errcode='22023';
  end if;

  select * into app from public.license_products
  where app_id=p_app_id and is_active=true;
  if not found or not (
    app.platform=p_platform
    or (p_app_id='ses-merkezi' and app.platform='windows' and p_platform='macos')
  ) then
    raise exception 'LICENSE_APP_NOT_ALLOWED' using errcode='42501';
  end if;

  select * into lic from public.license_core where id=p_license_id for update;
  if not found or lic.product_code<>app.product_code or lic.status<>'active'
     or lic.payment_status<>'paid'
     or (lic.expires_at is not null and lic.expires_at<=pg_catalog.now()) then
    raise exception 'LICENSE_INVALID_OR_EXPIRED' using errcode='P0001';
  end if;

  if exists(
    select 1 from public.license_core_devices
    where license_id=lic.id and device_hash=p_device_hash and is_active=true
      and user_id is not null and user_id<>p_user_id
  ) then
    raise exception 'DEVICE_BOUND_TO_OTHER_USER' using errcode='P0001';
  end if;

  select exists(
    select 1 from public.license_core_devices
    where license_id=lic.id and device_hash=p_device_hash and is_active=true
  ) into active_here;

  select count(distinct device_hash)::integer into used_devices
  from public.license_core_devices
  where license_id=lic.id and is_active=true;

  if not active_here and used_devices>=lic.max_devices then
    raise exception 'LICENSE_DEVICE_LIMIT' using errcode='P0001';
  end if;

  insert into public.license_core_devices(
    license_id,app_id,user_id,device_hash,platform,is_active,activated_at,last_seen_at
  ) values(
    lic.id,p_app_id,p_user_id,p_device_hash,p_platform,true,pg_catalog.now(),pg_catalog.now()
  )
  on conflict(license_id,app_id,device_hash) do update set
    user_id=excluded.user_id,platform=excluded.platform,is_active=true,last_seen_at=pg_catalog.now();

  insert into public.license_core_audit(license_id,actor_user_id,action,app_id,details)
  values(lic.id,p_user_id,'device_activated',p_app_id,
    jsonb_build_object('platform',p_platform,'device_hint',left(p_device_hash,8)));

  return jsonb_build_object('ok',true,'license_id',lic.id,'product_code',lic.product_code,
    'plan_code',lic.plan_code,'bundle_code',lic.bundle_code,'expires_at',lic.expires_at);
end;
$$;

revoke all on function public.license_core_activate(uuid,uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.license_core_activate(uuid,uuid,text,text,text) to service_role;
