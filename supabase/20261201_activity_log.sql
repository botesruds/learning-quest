-- Activity log for the family learning site (Fort Defence engagement update 7). Additive only: one new table and
-- two new fl_* functions. Existing tables, functions and saves are untouched.
-- What it holds: small game events (session start/end, screen opened, task started/finished/skipped, an answer with
-- where it came from, a battle result). Only the player's nickname slug links them to a person. No AI, no free text
-- beyond what the game itself writes. Rows older than a year are removed automatically.
create table if not exists learning.events (
  id bigint generated always as identity primary key,
  player_id uuid not null references learning.players(id) on delete cascade,
  game text not null,
  t timestamptz not null,                 -- when it happened on the device
  sid text,                               -- the play session it belongs to
  kind text not null,                     -- session, screen, task, answer, battle
  data jsonb not null default '{}'::jsonb,
  received_at timestamptz not null default now()
);
create index if not exists events_player_t_idx on learning.events(player_id, t);
alter table learning.events enable row level security;
revoke all on learning.events from anon, authenticated, public;

-- shared body: write up to 200 events for one player of one family
create or replace function learning._log(f uuid, p_player text, p_game text, p_events jsonb)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare pid uuid; n int;
begin
  if f is null then return jsonb_build_object('ok', false, 'error', 'family'); end if;
  if p_game !~ '^[a-z0-9-]{1,40}$' then return jsonb_build_object('ok', false, 'error', 'game'); end if;
  if jsonb_typeof(p_events) <> 'array' or jsonb_array_length(p_events) > 200 or pg_column_size(p_events) > 200000 then
    return jsonb_build_object('ok', false, 'error', 'size'); end if;
  select id into pid from learning.players where family_id = f and slug = p_player;
  if pid is null then return jsonb_build_object('ok', false, 'error', 'player'); end if;
  insert into learning.events(player_id, game, t, sid, kind, data)
  select pid, p_game,
         coalesce(to_timestamp((e->>'t')::double precision / 1000), now()),
         left(e->>'sid', 40), left(coalesce(e->>'k', 'other'), 20), coalesce(e->'d', '{}'::jsonb)
    from jsonb_array_elements(p_events) e
   where jsonb_typeof(e) = 'object';
  get diagnostics n = row_count;
  if random() < 0.02 then delete from learning.events where t < now() - interval '1 year'; end if;
  return jsonb_build_object('ok', true, 'n', n);
end $$;
revoke all on function learning._log(uuid, text, text, jsonb) from public, anon, authenticated;

-- old bookmark mode (family key) and paired devices
create or replace function public.fl_log(p_key text, p_player text, p_game text, p_events jsonb)
returns jsonb language plpgsql security definer set search_path to '' as $$
begin return learning._log(learning._family(p_key), p_player, p_game, p_events); end $$;
create or replace function public.fl_dev_log(p_dev text, p_player text, p_game text, p_events jsonb)
returns jsonb language plpgsql security definer set search_path to '' as $$
begin return learning._log(learning._dev_family(p_dev), p_player, p_game, p_events); end $$;

revoke all on function public.fl_log(text, text, text, jsonb), public.fl_dev_log(text, text, text, jsonb) from public, authenticated;
grant execute on function public.fl_log(text, text, text, jsonb), public.fl_dev_log(text, text, text, jsonb) to anon;
