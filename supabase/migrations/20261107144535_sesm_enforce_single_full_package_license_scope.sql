do $$
begin
 if exists(select 1 from pg_constraint where conrelid='public.sesm_license_keys'::regclass and conname='sesm_license_keys_plan_code_check') then
  alter table public.sesm_license_keys drop constraint sesm_license_keys_plan_code_check;
 end if;
 if exists(select 1 from pg_constraint where conrelid='public.sesm_license_keys'::regclass and conname='sesm_license_keys_bundle_code_check') then
  alter table public.sesm_license_keys drop constraint sesm_license_keys_bundle_code_check;
 end if;
 alter table public.sesm_license_keys add constraint sesm_license_keys_plan_code_check check(plan_code='student');
 alter table public.sesm_license_keys add constraint sesm_license_keys_bundle_code_check check(bundle_code='full_master');
end $$;
