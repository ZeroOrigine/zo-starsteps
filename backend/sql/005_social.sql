-- Star Steps social v1 (2026-12-20): child profile (nickname + avatar), friend codes, learning days, friend streaks.
-- Safety: a child can only be found by a 6-letter code shared in person. Friends see nickname, avatar and streaks only.
-- No messages, no search. Everything goes through the functions below; the tables have RLS on and no policies.

alter table public.children
  add column if not exists nick text check (nick is null or (char_length(btrim(nick)) between 1 and 20 and nick !~ '[<>@/\\]')),
  add column if not exists avatar jsonb not null default '{}'::jsonb,
  add column if not exists friend_code text unique;
alter table public.children drop constraint if exists children_avatar_size;
alter table public.children add constraint children_avatar_size check (pg_column_size(avatar) < 2048);

create table if not exists public.child_days (
  child_id uuid not null references public.children(id) on delete cascade,
  day date not null,
  primary key (child_id, day)
);
create table if not exists public.child_friends (
  a uuid not null references public.children(id) on delete cascade,   -- who sent the code
  b uuid not null references public.children(id) on delete cascade,   -- whose code it was
  status text not null default 'pending' check (status in ('pending', 'friends')),
  created_at timestamptz not null default now(),
  primary key (a, b),
  check (a <> b)
);
create index if not exists child_friends_b_idx on public.child_friends(b);
alter table public.child_days enable row level security;
alter table public.child_friends enable row level security;
revoke all on public.child_days, public.child_friends from anon, authenticated;

-- the signed-in parent must own the child
create or replace function public.ss_own(p_child uuid) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not exists (select 1 from public.children c where c.id = p_child and c.parent_id = auth.uid()) then
    raise exception 'not your child' using errcode = '42501';
  end if;
end $$;

-- the client's local date, trusted only within a day of the server's
create or replace function public.ss_day(p_today date) returns date
language sql stable as $$
  select case when p_today between current_date - 1 and current_date + 1 then p_today else current_date end
$$;

-- days in a row, ending today (or yesterday, if today is not done yet)
create or replace function public.ss_run(p_days date[], p_today date) returns int
language plpgsql immutable as $$
declare d date := p_today; n int := 0;
begin
  if p_days is null then return 0; end if;
  if not (d = any(p_days)) then d := d - 1; end if;
  while d = any(p_days) loop n := n + 1; d := d - 1; end loop;
  return n;
end $$;

create or replace function public.ss_code(p_child uuid) returns text
language plpgsql security definer set search_path = public as $$
declare c text; alpha text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; i int;
begin
  select friend_code into c from public.children where id = p_child;
  if c is not null then return c; end if;
  loop
    c := '';
    for i in 1..6 loop c := c || substr(alpha, 1 + floor(random() * length(alpha))::int, 1); end loop;
    begin
      update public.children set friend_code = c where id = p_child and friend_code is null;
      return (select friend_code from public.children where id = p_child);
    exception when unique_violation then null;
    end;
  end loop;
end $$;

-- my profile: name, nickname, avatar, code, joined, streaks
create or replace function public.ss_me(p_child uuid, p_today date) returns jsonb
language plpgsql security definer set search_path = public as $$
declare t date := public.ss_day(p_today); ch record; days date[];
begin
  perform public.ss_own(p_child);
  select * into ch from public.children where id = p_child;
  select array_agg(day) into days from public.child_days where child_id = p_child and day > t - 400;
  return jsonb_build_object('name', ch.name, 'nick', ch.nick, 'avatar', ch.avatar, 'code', public.ss_code(p_child),
    'joined', ch.created_at, 'streak', public.ss_run(days, t), 'days', coalesce(array_length(days, 1), 0),
    'today', t = any(coalesce(days, '{}')));
end $$;

create or replace function public.ss_save_profile(p_child uuid, p_nick text, p_avatar jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform public.ss_own(p_child);
  if jsonb_typeof(p_avatar) <> 'object' or pg_column_size(p_avatar) >= 2048 then raise exception 'bad avatar' using errcode = '22023'; end if;
  update public.children set nick = nullif(btrim(p_nick), ''), avatar = p_avatar where id = p_child;
  return jsonb_build_object('ok', true);
end $$;

-- a finished lesson (in Star Steps or Star Steps Classes) marks the day
create or replace function public.ss_mark_day(p_child uuid, p_today date) returns jsonb
language plpgsql security definer set search_path = public as $$
declare t date := public.ss_day(p_today); days date[];
begin
  perform public.ss_own(p_child);
  insert into public.child_days(child_id, day) values (p_child, t) on conflict do nothing;
  select array_agg(day) into days from public.child_days where child_id = p_child and day > t - 400;
  return jsonb_build_object('ok', true, 'streak', public.ss_run(days, t));
end $$;

-- add a friend by their code; if they already asked us, it becomes a friendship at once
create or replace function public.ss_add_friend(p_child uuid, p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare other uuid; n int;
begin
  perform public.ss_own(p_child);
  select id into other from public.children where friend_code = upper(btrim(p_code));
  if other is null then return jsonb_build_object('ok', false, 'reason', 'no_code'); end if;
  if other = p_child then return jsonb_build_object('ok', false, 'reason', 'self'); end if;
  if exists (select 1 from public.child_friends where ((a = p_child and b = other) or (a = other and b = p_child)) and status = 'friends')
    then return jsonb_build_object('ok', true, 'status', 'friends'); end if;
  if exists (select 1 from public.child_friends where a = other and b = p_child) then
    update public.child_friends set status = 'friends' where a = other and b = p_child;
    return jsonb_build_object('ok', true, 'status', 'friends');
  end if;
  select count(*) into n from public.child_friends where a = p_child or b = p_child;
  if n >= 50 then return jsonb_build_object('ok', false, 'reason', 'too_many'); end if;
  insert into public.child_friends(a, b) values (p_child, other) on conflict do nothing;
  return jsonb_build_object('ok', true, 'status', 'pending');
end $$;

create or replace function public.ss_answer_friend(p_child uuid, p_other uuid, p_accept boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform public.ss_own(p_child);
  if p_accept then update public.child_friends set status = 'friends' where a = p_other and b = p_child;
  else delete from public.child_friends where a = p_other and b = p_child and status = 'pending'; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.ss_remove_friend(p_child uuid, p_other uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform public.ss_own(p_child);
  delete from public.child_friends where (a = p_child and b = p_other) or (a = p_other and b = p_child);
  return jsonb_build_object('ok', true);
end $$;

-- my friends: nickname (or first name), avatar, their streak, our shared streak, and who has learned today
create or replace function public.ss_friends(p_child uuid, p_today date) returns jsonb
language plpgsql security definer set search_path = public as $$
declare t date := public.ss_day(p_today); mine date[];
begin
  perform public.ss_own(p_child);
  select array_agg(day) into mine from public.child_days where child_id = p_child and day > t - 400;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', o.id,
      'nick', coalesce(o.nick, split_part(o.name, ' ', 1)),
      'avatar', o.avatar,
      'status', case when f.status = 'friends' then 'friends' when f.a = p_child then 'outgoing' else 'incoming' end,
      'streak', case when f.status = 'friends' then public.ss_run(od.days, t) else null end,
      'together', case when f.status = 'friends' then public.ss_run(array(select unnest(coalesce(mine, '{}')) intersect select unnest(coalesce(od.days, '{}'))), t) else null end,
      'today', case when f.status = 'friends' then t = any(coalesce(od.days, '{}')) else null end
    ) order by (f.status = 'friends') desc, o.created_at)
    from public.child_friends f
    join public.children o on o.id = case when f.a = p_child then f.b else f.a end
    left join lateral (select array_agg(day) days from public.child_days d where d.child_id = o.id and d.day > t - 400) od on true
    where f.a = p_child or f.b = p_child), '[]'::jsonb);
end $$;

revoke all on function public.ss_own(uuid), public.ss_code(uuid) from public, anon, authenticated;
grant execute on function public.ss_me(uuid, date), public.ss_save_profile(uuid, text, jsonb), public.ss_mark_day(uuid, date),
  public.ss_add_friend(uuid, text), public.ss_answer_friend(uuid, uuid, boolean), public.ss_remove_friend(uuid, uuid),
  public.ss_friends(uuid, date) to authenticated;
revoke execute on function public.ss_me(uuid, date), public.ss_save_profile(uuid, text, jsonb), public.ss_mark_day(uuid, date),
  public.ss_add_friend(uuid, text), public.ss_answer_friend(uuid, uuid, boolean), public.ss_remove_friend(uuid, uuid),
  public.ss_friends(uuid, date) from anon, public;
