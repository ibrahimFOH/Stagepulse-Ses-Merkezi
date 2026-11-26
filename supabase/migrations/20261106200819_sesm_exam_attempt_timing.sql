alter table public.sesm_exam_attempts
 add column if not exists started_at timestamptz not null default now(),
 add column if not exists status text not null default 'submitted';
do $$
begin
 if not exists(select 1 from pg_constraint where conrelid='public.sesm_exam_attempts'::regclass and conname='sesm_exam_attempts_status_check') then
  alter table public.sesm_exam_attempts add constraint sesm_exam_attempts_status_check check(status in ('in_progress','submitted','timed_out'));
 end if;
end $$;
