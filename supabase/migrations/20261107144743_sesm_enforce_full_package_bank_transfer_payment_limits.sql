do $$
begin
 if exists(select 1 from pg_constraint where conrelid='public.sesm_license_keys'::regclass and conname='sesm_license_keys_payment_method_check') then
  alter table public.sesm_license_keys drop constraint sesm_license_keys_payment_method_check;
 end if;
 if exists(select 1 from pg_constraint where conrelid='public.sesm_license_keys'::regclass and conname='sesm_license_keys_amount_check') then
  alter table public.sesm_license_keys drop constraint sesm_license_keys_amount_check;
 end if;
 if exists(select 1 from pg_constraint where conrelid='public.sesm_license_keys'::regclass and conname='sesm_license_keys_currency_check') then
  alter table public.sesm_license_keys drop constraint sesm_license_keys_currency_check;
 end if;
 alter table public.sesm_license_keys add constraint sesm_license_keys_payment_method_check check(payment_method in ('cash','bank_transfer','legacy'));
 alter table public.sesm_license_keys add constraint sesm_license_keys_amount_check check(amount>=0 and amount<=2500);
 alter table public.sesm_license_keys add constraint sesm_license_keys_currency_check check(currency='TRY');
end $$;
