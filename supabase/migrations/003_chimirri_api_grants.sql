-- Permissões de API para o schema chimirri (roles do Supabase).
-- RLS continua ativo; as policies já existentes restringem o acesso real.
-- Necessário para o cliente Supabase (anon/authenticated) enxergar o schema.
grant usage on schema chimirri to anon, authenticated, service_role;

grant all on all tables in schema chimirri to anon, authenticated, service_role;
grant all on all sequences in schema chimirri to anon, authenticated, service_role;
grant all on all routines in schema chimirri to anon, authenticated, service_role;

alter default privileges for role postgres in schema chimirri
  grant all on tables to anon, authenticated, service_role;
alter default privileges for role postgres in schema chimirri
  grant all on sequences to anon, authenticated, service_role;
alter default privileges for role postgres in schema chimirri
  grant all on routines to anon, authenticated, service_role;
