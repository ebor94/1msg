-- 015 — Traspaso pendiente: cuando un chat se asigna a un agente, queda marcado
-- como "asignada_pendiente" hasta que ese agente lo abra. La bandeja lo muestra
-- en rojo (vs. verde del no-leído normal) y lo cuenta como no leído. Se limpia al
-- leer (abrir) el chat, en la misma operación que pone no_leidos = 0.

ALTER TABLE wa_conversaciones
  ADD COLUMN asignada_pendiente BOOLEAN NOT NULL DEFAULT 0 AFTER no_leidos;
