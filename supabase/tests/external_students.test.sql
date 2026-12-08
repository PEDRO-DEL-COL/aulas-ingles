-- pgTAP: aluno externo (migration 20261208000001).
-- Roda numa transacao com ROLLBACK (supabase test db).

begin;
create extension if not exists pgtap with schema extensions;
select plan(9);

create function pg_temp.as_user(p_uid uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims',
    json_build_object('sub', p_uid, 'role', 'authenticated')::text, true);
  perform set_config('role', 'authenticated', true);
end $$;

-- Fichas: um aluno normal (B), um externo sem e-mail e um externo com e-mail.
insert into public.students (id, full_name, email) values
  ('b0000000-0000-0000-0000-00000000000b', 'Aluno B', 'b@test.local');

select lives_ok($$insert into public.students (id, full_name, email, portal_access)
  values ('e0000000-0000-0000-0000-0000000000e1', 'Externo sem e-mail', null, false)$$,
  'aluno externo sem e-mail e aceito');
select throws_ok($$insert into public.students (full_name, email, portal_access)
  values ('Portal sem e-mail', null, true)$$,
  '23514', null, 'portal_access sem e-mail e rejeitado');

select lives_ok($$insert into public.students (id, full_name, email, portal_access)
  values ('e0000000-0000-0000-0000-0000000000e2', 'Externo com e-mail', 'ext@test.local', false)$$,
  'aluno externo com e-mail de contato e aceito');

-- Login com o mesmo e-mail do externo: NAO liga.
insert into auth.users (id, email, raw_user_meta_data, email_confirmed_at) values
  ('a1000000-0000-0000-0000-0000000000b1', 'b@test.local',   '{"full_name":"Aluno B"}', now()),
  ('a1000000-0000-0000-0000-0000000000e2', 'ext@test.local', '{"full_name":"Ext"}', now());

select is((select profile_id from public.students where id = 'e0000000-0000-0000-0000-0000000000e2'),
  null::uuid, 'externo com e-mail igual ao de um profile nao liga');

-- Conversao para portal: liga.
update public.students set portal_access = true where id = 'e0000000-0000-0000-0000-0000000000e2';
select is((select profile_id from public.students where id = 'e0000000-0000-0000-0000-0000000000e2'),
  'a1000000-0000-0000-0000-0000000000e2'::uuid, 'converter para portal liga ao login existente');

-- Remover acesso desfaz o vinculo e preserva a ficha.
update public.students set portal_access = false where id = 'e0000000-0000-0000-0000-0000000000e2';
select is((select profile_id from public.students where id = 'e0000000-0000-0000-0000-0000000000e2'),
  null::uuid, 'remover acesso ao portal desliga o login da ficha');
update public.students set portal_access = true where id = 'e0000000-0000-0000-0000-0000000000e2';

-- Aluno normal liga como sempre.
select is((select profile_id from public.students where id = 'b0000000-0000-0000-0000-00000000000b'),
  'a1000000-0000-0000-0000-0000000000b1'::uuid, 'aluno normal continua ligando');

-- RLS: o aluno B nao le o externo.
select pg_temp.as_user('a1000000-0000-0000-0000-0000000000b1');
select is((select count(*)::int from public.students where id = 'e0000000-0000-0000-0000-0000000000e1'),
  0, 'outro aluno nao le a ficha do externo');
select is((select count(*)::int from public.students), 1, 'aluno ve apenas a propria ficha');

select * from finish();
rollback;
