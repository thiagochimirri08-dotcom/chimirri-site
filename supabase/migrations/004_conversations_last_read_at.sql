-- Marca quando o atendente abriu/leu a conversa pela última vez.
-- NULL = conversa nunca foi aberta (usado para o badge "Não aberta" no CRM).
alter table chimirri.conversations
  add column if not exists last_read_at timestamptz;
