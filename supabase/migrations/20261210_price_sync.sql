-- Add ASIN and price_updated_at columns to products for automated price syncing
alter table public.products
  add column if not exists asin text,
  add column if not exists price_updated_at timestamptz;

create index if not exists products_price_updated_at_idx
  on public.products (price_updated_at asc nulls first);

-- Optional: Schedule automatic sync every 12 hours using pg_cron + pg_net.
-- Replace <PROJECT_REF> and <SYNC_SECRET> before running in Supabase SQL Editor:
--
-- create extension if not exists pg_cron;
-- create extension if not exists pg_net;
--
-- select cron.schedule(
--   'sync-product-prices-12h',
--   '0 */12 * * *',
--   $$
--   select net.http_post(
--     url := 'https://<PROJECT_REF>.supabase.co/functions/v1/sync-prices',
--     headers := jsonb_build_object(
--       'Content-Type', 'application/json',
--       'Authorization', 'Bearer <SYNC_SECRET>'
--     ),
--     body := '{"batchSize": 25, "staleHours": 12}'::jsonb
--   );
--   $$
-- );
