-- Card automático no quadro de Entregas quando todas as cenas de um roteiro
-- do guia são marcadas como gravadas.
--
-- `video_id` liga o card ao roteiro de origem. O unique impede card duplicado
-- se alguém desmarcar e marcar a cena de novo (vários nulos continuam valendo,
-- então cards criados à mão não são afetados).
alter table backlog_cards
  add column if not exists video_id uuid unique references videos(id) on delete set null;

-- Dia em que o roteiro ficou completo. Separado de `post_date`, que é a data
-- de postagem/entrega.
alter table backlog_cards
  add column if not exists recorded_on date;
