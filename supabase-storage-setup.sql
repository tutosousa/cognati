-- ===========================================================
-- COGNATI — configuração do armazenamento de fotos (Storage)
--
-- COMO USAR:
-- 1. No painel do Supabase, vá em "Storage" e crie um bucket chamado
--    "fotos" marcado como PÚBLICO.
-- 2. Depois, no SQL Editor, cole e rode este arquivo — ele libera o
--    upload de fotos apenas para usuários logados (você, pelo admin)
--    e a leitura pública (o site, pra exibir as fotos das peças).
-- ===========================================================

drop policy if exists "Leitura publica de fotos" on storage.objects;
create policy "Leitura publica de fotos"
  on storage.objects for select
  using (bucket_id = 'fotos');

drop policy if exists "Upload autenticado de fotos" on storage.objects;
create policy "Upload autenticado de fotos"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'fotos');

drop policy if exists "Remocao autenticada de fotos" on storage.objects;
create policy "Remocao autenticada de fotos"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'fotos');
