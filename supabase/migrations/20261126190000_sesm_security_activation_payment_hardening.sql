-- Stagepulse Ses Merkezi güvenlik ve lisans atomikliği.
begin;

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
     or p_platform not in ('web','windows','android')
     or p_device_hash is null or p_device_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'LICENSE_ACTIVATION_INPUT_INVALID' using errcode='22023';
  end if;

  select * into app from public.license_products
  where app_id=p_app_id and is_active=true;
  if not found or app.platform<>p_platform then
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

create or replace function public.sesm_set_license_payment_status(
  p_license_id uuid,p_owner_user_id uuid,p_payment_status text
) returns jsonb
language plpgsql security definer set search_path=''
as $$
declare v_license public.sesm_license_keys%rowtype;
begin
  if p_payment_status not in ('paid','unpaid','refunded') then
    raise exception using errcode='22023',message='INVALID_PAYMENT_STATUS';
  end if;
  select * into v_license from public.sesm_license_keys
  where id=p_license_id and created_by=p_owner_user_id for update;
  if not found then raise exception using errcode='P0002',message='LICENSE_NOT_FOUND'; end if;

  update public.sesm_license_keys set payment_status=p_payment_status where id=p_license_id;

  if p_payment_status<>'paid' then
    update public.sesm_activations set is_active=false
    where license_id=p_license_id and is_active=true;
    update public.sesm_students set is_active=false,updated_at=pg_catalog.now()
    where license_id=p_license_id and teacher_user_id=p_owner_user_id and is_active=true;
    update public.license_core_devices d
    set is_active=false,last_seen_at=pg_catalog.now()
    where d.license_id in(
      select id from public.license_core
      where legacy_system='ses-merkezi' and legacy_license_id=p_license_id
    ) and d.is_active=true;
  end if;

  return jsonb_build_object('id',v_license.id,'payment_status',p_payment_status,
    'customer_name',v_license.customer_name);
end;
$$;

revoke all on function public.sesm_set_license_payment_status(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.sesm_set_license_payment_status(uuid,uuid,text) to service_role;

create or replace function public.sesm_revoke_license_atomic(
  p_license_id uuid,p_owner_user_id uuid
) returns jsonb
language plpgsql security definer set search_path=''
as $$
declare v_license public.sesm_license_keys%rowtype; v_core_id uuid;
begin
  select * into v_license from public.sesm_license_keys
  where id=p_license_id and created_by=p_owner_user_id for update;
  if not found then raise exception using errcode='P0002',message='LICENSE_NOT_FOUND'; end if;

  update public.sesm_license_keys set is_active=false where id=p_license_id;
  update public.sesm_activations set is_active=false where license_id=p_license_id;
  update public.sesm_students set is_active=false,updated_at=pg_catalog.now()
  where license_id=p_license_id and teacher_user_id=p_owner_user_id and is_active=true;

  select id into v_core_id from public.license_core
  where legacy_system='ses-merkezi' and legacy_license_id=p_license_id for update;
  if v_core_id is not null then
    update public.license_core_devices set is_active=false,last_seen_at=pg_catalog.now()
    where license_id=v_core_id and is_active=true;
  end if;

  return jsonb_build_object('id',v_license.id,'is_active',false);
end;
$$;

revoke all on function public.sesm_revoke_license_atomic(uuid,uuid) from public,anon,authenticated;
grant execute on function public.sesm_revoke_license_atomic(uuid,uuid) to service_role;

-- Prevent reusing the same EFT/reference for another non-rejected purchase request.
create unique index if not exists sesm_purchase_ref_uniq
on public.sesm_purchase_requests(lower(btrim(transfer_reference)))
where status<>'rejected';

-- Ensure Auth email verification is synchronized into the student profile.
drop trigger if exists sesm_sync_email_verification on auth.users;
-- Remove the earlier canonical trigger name too; otherwise both triggers would call the same function.
drop trigger if exists sesm_auth_student_email_verification_after_update on auth.users;
create trigger sesm_sync_email_verification
after update of email_confirmed_at on auth.users
for each row execute function public.sesm_sync_student_email_verification();

update public.sesm_students s
set email_verified_at=u.email_confirmed_at,updated_at=pg_catalog.now()
from auth.users u
where s.user_id=u.id and s.email_verified_at is null and u.email_confirmed_at is not null;

commit;
