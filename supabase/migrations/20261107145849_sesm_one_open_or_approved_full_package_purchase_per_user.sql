drop index if exists public.sesm_purchase_requests_one_pending_per_user_idx;
drop index if exists public.sesm_purchase_requests_one_approved_per_user_idx;
create unique index if not exists sesm_purchase_requests_one_open_or_approved_per_user_idx
 on public.sesm_purchase_requests(user_id) where status in ('pending','approved');
