-- Turn-Table: hidden per-student difficulty levels (Part 1).
-- Levels: 1 Extra support, 2 Building, 3 Standard (no row needed for "all games"), 4 Challenge.
-- A row is for a whole class (student_id null) or one student, for one game or every game ('*').
-- Which level a student plays in a game, most specific first:
--   their own row for the game > their own '*' row > the class row for the game > the class '*' row > 3.
-- Students never see a level name: their app only gets numbers in class.pace.
--
-- STATUS (Dec 18 2026): only the tt_levels table, its indexes, RLS and revokes in Part A have been run
-- on the live database (directly, not through Lovable). Lovable records schema changes as Drizzle
-- migrations, and this table is NOT in them: do not add a migration file for it. The rest of Part A,
-- and all of Part B, wait for Dennis to choose how to run them. Part B goes live together with the app update.

-- ===================== PART A: additive, safe to run before the app update =====================

create table if not exists public.tt_levels(
  id bigint generated always as identity primary key,
  class_id uuid not null references public.tt_classes(id) on delete cascade,
  student_id uuid references public.tt_students(id) on delete cascade,
  game text not null check (game ~ '^(\*|[a-z]{2,12})$'),
  level smallint not null check (level between 1 and 4),
  updated_at timestamptz not null default now());
create unique index if not exists tt_levels_one on public.tt_levels
  (class_id, coalesce(student_id,'00000000-0000-0000-0000-000000000000'::uuid), game);
create index if not exists tt_levels_student on public.tt_levels(student_id);
alter table public.tt_levels enable row level security;
revoke all on public.tt_levels from public, anon, authenticated;

-- Quizzes keep reading tt_assign_levels: a student's all-games level is copied there (1 -> mod, 2 -> easy).
create or replace function public.tt_levels_sync() returns trigger
 language plpgsql security definer set search_path to 'public' as $$
declare r record;
begin
  r := case when tg_op = 'DELETE' then old else new end;
  if r.student_id is null or r.game <> '*' then return null; end if;
  if tg_op <> 'DELETE' and r.level in (1,2) then
    insert into tt_assign_levels(student_id, level) values (r.student_id, case r.level when 1 then 'mod' else 'easy' end)
      on conflict (student_id) do update set level = excluded.level;
  else
    delete from tt_assign_levels where student_id = r.student_id;
  end if;
  return null;
end $$;
drop trigger if exists tt_levels_sync on public.tt_levels;
create trigger tt_levels_sync after insert or update or delete on public.tt_levels
  for each row execute function public.tt_levels_sync();

-- What one student's app receives: {"*":n, "<game>":n}. Empty object when nothing is set.
create or replace function public.tt_pace_json(p_student uuid) returns jsonb
 language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_object_agg(q.game, q.level), '{}'::jsonb) from (
    select l.game, l.level from tt_levels l join tt_students s on s.id = p_student
      where l.student_id = p_student and l.class_id = s.class_id
    union all
    select c.game, c.level from tt_levels c join tt_students s on s.id = p_student
      where c.class_id = s.class_id and c.student_id is null
        and not exists (select 1 from tt_levels x where x.student_id = p_student and x.class_id = s.class_id
                          and (x.game = c.game or x.game = '*'))
  ) q $$;

-- Teacher: students and every saved level row for one class.
create or replace function public.tt_a_pace(p_class uuid) returns jsonb
 language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not tt_owns_class(p_class) then return jsonb_build_object('ok',false,'error','class'); end if;
  return jsonb_build_object('ok',true,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'name',s.nickname) order by lower(s.nickname))
      from tt_students s where s.class_id = p_class and not s.banned), '[]'::jsonb),
    'rows', coalesce((select jsonb_agg(jsonb_build_object('s',l.student_id,'g',l.game,'l',l.level))
      from tt_levels l left join tt_students s on s.id = l.student_id
      where l.class_id = p_class and (l.student_id is null or (s.class_id = p_class and not s.banned))), '[]'::jsonb));
end $$;

-- Teacher: set a level for the whole class (p_students empty) or for some students, for one game or '*'.
-- '*' clears that scope's single-game rows, so "all games" really means every game.
create or replace function public.tt_a_set_pace(p_class uuid, p_students uuid[], p_game text, p_level int) returns jsonb
 language plpgsql security definer set search_path to 'public' as $$
declare ids uuid[]; n int;
begin
  if not tt_owns_class(p_class) then return jsonb_build_object('ok',false,'error','class'); end if;
  if p_game is null or p_game !~ '^(\*|[a-z]{2,12})$' or p_level is null or p_level not between 1 and 4 then
    return jsonb_build_object('ok',false,'error','bad'); end if;
  if coalesce(array_length(p_students,1),0) = 0 then
    if p_game = '*' then delete from tt_levels where class_id = p_class and student_id is null;
    else delete from tt_levels where class_id = p_class and student_id is null and game = p_game; end if;
    if p_game <> '*' or p_level <> 3 then
      insert into tt_levels(class_id, student_id, game, level) values (p_class, null, p_game, p_level); end if;
    return jsonb_build_object('ok',true,'n',0);
  end if;
  select array_agg(s.id) into ids from tt_students s where s.id = any(p_students) and s.class_id = p_class and not s.banned;
  n := coalesce(array_length(ids,1),0);
  if n = 0 then return jsonb_build_object('ok',false,'error','students'); end if;
  if p_game = '*' then delete from tt_levels where class_id = p_class and student_id = any(ids);
  else delete from tt_levels where class_id = p_class and student_id = any(ids) and game = p_game; end if;
  if p_game <> '*' or p_level <> 3 then
    insert into tt_levels(class_id, student_id, game, level) select p_class, i, p_game, p_level from unnest(ids) i; end if;
  return jsonb_build_object('ok',true,'n',n);
end $$;

revoke all on function public.tt_levels_sync() from public, anon, authenticated;
revoke all on function public.tt_pace_json(uuid) from public, anon, authenticated;
revoke all on function public.tt_a_pace(uuid) from public, anon;
revoke all on function public.tt_a_set_pace(uuid, uuid[], text, int) from public, anon;
grant execute on function public.tt_a_pace(uuid) to authenticated;
grant execute on function public.tt_a_set_pace(uuid, uuid[], text, int) to authenticated;

-- ===================== PART B: run when the app update goes live =====================

-- Students get their own levels inside the class info they already load (key "pace", numbers only).
create or replace function public.tt_student_class_json(p_student uuid) returns jsonb
 language sql stable security definer set search_path to 'public' as $$
  select jsonb_set(jsonb_set(case when s.all_games then jsonb_set(coalesce(tt_class_json(s.class_id),'{}'::jsonb),'{games_off}','[]'::jsonb) else coalesce(tt_class_json(s.class_id),'{}'::jsonb) end,
    '{access}', to_jsonb(tt_student_access(s.id))), '{pace}', tt_pace_json(s.id))
  from tt_students s where s.id=p_student $$;

-- Carry over any quiz levels saved before this update.
insert into public.tt_levels(class_id, student_id, game, level)
  select s.class_id, a.student_id, '*', case a.level when 'mod' then 1 else 2 end
  from public.tt_assign_levels a join public.tt_students s on s.id = a.student_id
  on conflict do nothing;

-- The quiz "Student levels" panel now reads and writes the same 4 levels (all games).
create or replace function public.tt_a_levels(p_class uuid) returns jsonb
 language plpgsql security definer set search_path to 'public' as $$
begin
  if not tt_owns_class(p_class) then return jsonb_build_object('ok',false,'error','class'); end if;
  return jsonb_build_object('ok',true,'students', coalesce((
    select jsonb_agg(jsonb_build_object('id',s.id,'name',s.nickname,'level',
      case l.level when 1 then 'mod' when 2 then 'easy' when 4 then 'chal' else 'std' end) order by lower(s.nickname))
    from tt_students s left join tt_levels l on l.student_id = s.id and l.class_id = p_class and l.game = '*'
    where s.class_id = p_class and not s.banned), '[]'::jsonb));
end $$;

create or replace function public.tt_a_set_level(p_student uuid, p_level text) returns jsonb
 language plpgsql security definer set search_path to 'public' as $$
declare c uuid;
begin
  select s.class_id into c from tt_students s where s.id = p_student and tt_owns_class(s.class_id);
  if c is null then return jsonb_build_object('ok',false,'error','class'); end if;
  if p_level not in ('std','easy','mod','chal') then return jsonb_build_object('ok',false,'error','bad'); end if;
  return tt_a_set_pace(c, array[p_student], '*', case p_level when 'mod' then 1 when 'easy' then 2 when 'chal' then 4 else 3 end);
end $$;
