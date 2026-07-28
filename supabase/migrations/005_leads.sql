-- Leads de anúncio (Meta Lead Ads) capturados via webhook /api/meta/leadgen.
create table if not exists chimirri.leads (
  id uuid primary key default gen_random_uuid(),
  meta_leadgen_id text unique not null,
  form_id text,
  form_name text,
  ad_id text,
  ad_name text,
  campaign_name text,
  field_data jsonb,
  contact_id uuid references chimirri.contacts(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_leads_contact on chimirri.leads(contact_id);

alter table chimirri.leads enable row level security;
create policy "authenticated manage leads" on chimirri.leads for all to authenticated using (true) with check (true);
