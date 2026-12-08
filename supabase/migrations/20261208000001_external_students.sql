-- Aluno externo: ficha sem acesso ao portal, so para a professora organizar agenda,
-- aulas, anotacoes e financeiro. Idempotente.

-- 1) Coluna portal_access (true = comportamento de sempre; false = aluno externo).
alter table public.students
  add column if not exists portal_access boolean not null default true;

-- 2) E-mail deixa de ser obrigatorio. O check de minusculas/formato e o indice unico
--    aceitam NULL (NULL nao viola check e nao colide no indice unico).
alter table public.students alter column email drop not null;

-- Quem tem acesso ao portal precisa de e-mail (e por ele que o login liga a ficha).
do $$ begin
  if not exists (select 1 from pg_constraint
                 where conname = 'students_portal_requires_email'
                   and conrelid = 'public.students'::regclass) then
    alter table public.students
      add constraint students_portal_requires_email
      check (portal_access = false or email is not null);
  end if;
end $$;

comment on column public.students.portal_access is
  'true = o aluno entra no portal com a conta Google do e-mail cadastrado. false = aluno EXTERNO: so existe na area da professora (agenda, aulas, anotacoes, financeiro) e nunca e ligado a um login, mesmo que tenha e-mail de contato.';
comment on column public.students.email is
  'Com portal_access = true: e-mail de uma CONTA GOOGLE do aluno (obrigatorio; e por ele que o login e ligado a ficha; a professora confere ao cadastrar). Com portal_access = false (aluno externo): opcional, apenas e-mail de contato, nunca usado para ligar login.';

-- 3) Ligacao login <-> ficha: so fichas com portal_access = true e e-mail preenchido.
create or replace function public.link_profile_access(p_profile_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_email text;
  v_n integer;
begin
  select p.email into v_email
  from public.profiles p
  join auth.users u on u.id = p.id
  where p.id = p_profile_id and u.email_confirmed_at is not null;
  if v_email is null then return; end if;

  update public.students s set profile_id = p_profile_id
  where s.profile_id is null
    and s.portal_access
    and s.email is not null and s.email = v_email
    and not exists (select 1 from public.students s2 where s2.profile_id = p_profile_id);
  get diagnostics v_n = row_count;
  if v_n = 0 then return; end if;

  update public.profiles
  set role = 'aluno'::public.user_role, active = true
  where id = p_profile_id and role in ('aluno', 'responsavel');
end $$;

create or replace function public.link_student_to_existing_profile()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_profile uuid;
begin
  if new.profile_id is null and new.portal_access and new.email is not null then
    select id into v_profile from public.profiles where email = new.email;
    if v_profile is not null then
      perform public.link_profile_access(v_profile);
    end if;
  end if;
  return null;
end $$;

-- Dispara tambem quando portal_access muda (ex.: externo convertido em aluno do portal).
drop trigger if exists students_link_profile on public.students;
create trigger students_link_profile
  after insert or update of email, portal_access on public.students
  for each row execute function public.link_student_to_existing_profile();

-- 4) Ao virar aluno externo, a ficha perde o vinculo com o login (senao o RLS continuaria
--    deixando a conta ler a propria ficha). Nao apaga nenhum dado da ficha.
create or replace function public.students_unlink_when_external()
returns trigger language plpgsql set search_path = '' as $$
begin
  if not new.portal_access then
    new.profile_id := null;
  end if;
  return new;
end $$;

drop trigger if exists students_unlink_external on public.students;
create trigger students_unlink_external
  before insert or update of portal_access on public.students
  for each row execute function public.students_unlink_when_external();
