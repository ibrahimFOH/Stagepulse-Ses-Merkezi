create unique index if not exists sesm_purchase_requests_one_pending_per_user_idx
 on public.sesm_purchase_requests(user_id) where status='pending';
