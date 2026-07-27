-- Passo 3 — Migration IA / atendimento
-- Rodar no Supabase (mesmo projeto/schema `chimirri`).

alter table chimirri.conversations
  add column if not exists ai_paused boolean not null default false;

alter table chimirri.messages
  drop constraint if exists messages_source_check;
alter table chimirri.messages
  add constraint messages_source_check check (source in ('api','app','system','ai'));

create table if not exists chimirri.ai_settings (
  id int primary key default 1,
  system_prompt text not null default 'Você é o atendente virtual da Chimirri Transportes (transporte escolar e de eventos em São Carlos-SP). Responda de forma curta, cordial e objetiva.',
  model text not null default 'gpt-4o-mini',
  temperature numeric not null default 0.4,
  enabled boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);
insert into chimirri.ai_settings (id) values (1) on conflict (id) do nothing;

create table if not exists chimirri.ai_usage_log (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references chimirri.conversations(id) on delete set null,
  model text not null,
  prompt_tokens int not null default 0,
  completion_tokens int not null default 0,
  cost_estimate_usd numeric not null default 0,
  created_at timestamptz not null default now()
);

alter table chimirri.ai_settings enable row level security;
alter table chimirri.ai_usage_log enable row level security;
create policy "authenticated manage ai_settings" on chimirri.ai_settings for all to authenticated using (true) with check (true);
create policy "authenticated manage ai_usage_log" on chimirri.ai_usage_log for all to authenticated using (true) with check (true);
