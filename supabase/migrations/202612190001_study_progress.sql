create table public.study_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{"name":"","week":1,"focus":"law","work":{},"stories":{},"days":[]}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.study_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  changes jsonb not null,
  recorded_at timestamptz not null default now(),
  primary key (user_id, request_id)
);
create index study_activity_user_time on public.study_activity (user_id, recorded_at desc);

create table public.course_completions (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null check (course_id in ('law', 'mind')),
  completed_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

alter table public.study_progress enable row level security;
alter table public.study_activity enable row level security;
alter table public.course_completions enable row level security;

create policy "Read own study progress" on public.study_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "Read own activity" on public.study_activity for select to authenticated using ((select auth.uid()) = user_id);
create policy "Read own completions" on public.course_completions for select to authenticated using ((select auth.uid()) = user_id);

revoke all on public.study_progress, public.study_activity, public.course_completions from anon, authenticated;
grant select on public.study_progress, public.study_activity, public.course_completions to authenticated;

-- Each request updates only changed fields, preserving work from other devices.
-- The row lock serializes saves and the request ID makes retries idempotent.
create function public.save_study_progress(account_id uuid, request_id uuid, changes jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_state jsonb;
  section text;
  item record;
  merged_item jsonb;
  existing_item jsonb;
  subject text;
begin
  if auth.uid() is null or auth.uid() <> account_id then
    raise exception 'Account mismatch' using errcode = '42501';
  end if;

  insert into public.study_progress (user_id) values (account_id) on conflict do nothing;
  select state into current_state from public.study_progress where user_id = account_id for update;

  insert into public.study_activity (user_id, request_id, changes)
    values (account_id, request_id, changes) on conflict do nothing;
  if not found then return; end if;

  current_state := current_state || (changes->'settings');

  foreach section in array array['work', 'stories'] loop
    for item in select key, value from jsonb_each(changes->section) loop
      existing_item := coalesce(current_state->section->item.key, '{}'::jsonb);
      merged_item := jsonb_strip_nulls(existing_item || item.value);
      if section = 'work' then
        -- Keep an earned pass and best score even if another device was offline.
        if existing_item->>'passedAt' is not null then
          merged_item := jsonb_set(merged_item, '{passedAt}', to_jsonb(least(
            (existing_item->>'passedAt')::bigint, (merged_item->>'passedAt')::bigint)));
        end if;
        if existing_item->>'score' is not null then
          merged_item := jsonb_set(merged_item, '{score}', to_jsonb(greatest(
            (existing_item->>'score')::integer, (merged_item->>'score')::integer)));
        end if;
      end if;
      current_state := jsonb_set(current_state, array[section, item.key], merged_item);
    end loop;
  end loop;

  current_state := jsonb_set(current_state, '{days}', (
    select coalesce(jsonb_agg(distinct day), '[]'::jsonb)
    from jsonb_array_elements(current_state->'days' || changes->'days') as days(day)
  ));

  update public.study_progress set state = current_state, updated_at = now() where user_id = account_id;

  foreach subject in array array['law', 'mind'] loop
    if not exists (
      select 1 from generate_series(1, 12) as lessons(week)
      where current_state->'work'->(subject || '-' || week)->>'passedAt' is null
        or (current_state->'work'->(subject || '-' || week)->'submitted') is distinct from 'true'::jsonb
    ) then
      insert into public.course_completions (user_id, course_id) values (account_id, subject) on conflict do nothing;
    end if;
  end loop;
end;
$$;

revoke all on function public.save_study_progress(uuid, uuid, jsonb) from public, anon;
grant execute on function public.save_study_progress(uuid, uuid, jsonb) to authenticated;
