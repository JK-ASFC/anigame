-- AniGame, « Ma colo » : partage d'un séjour entre les téléphones de l'équipe.
-- La base ne reçoit que du texte chiffré sur les téléphones (AES-GCM). Elle ne connaît ni les codes ni les clés :
-- seulement l'empreinte SHA-256 du jeton d'accès de chaque rôle. Aucun accès direct aux tables : tout passe par les fonctions colo_*.
-- Rôles : d = direction, s = assistant/e sanitaire, a = animation.
-- Seaux : c = commun (les trois rôles), s = santé (d et s), d = direction (d seulement).

create table public.colo_sejours (
  id uuid primary key default gen_random_uuid(),
  rev bigint not null default 0,
  expire_le date not null,
  cree_le timestamptz not null default now()
);
create table public.colo_acces (
  sejour_id uuid not null references public.colo_sejours(id) on delete cascade,
  role text not null check (role in ('d','s','a')),
  jeton_hash text not null unique check (jeton_hash ~ '^[0-9a-f]{64}$'),
  cles text not null check (length(cles) <= 2000),
  primary key (sejour_id, role)
);
create table public.colo_docs (
  sejour_id uuid not null references public.colo_sejours(id) on delete cascade,
  cle text not null check (cle ~ '^[a-z0-9-]{1,40}$'),
  seau text not null check (seau in ('c','s','d')),
  rev bigint not null,
  contenu text not null check (length(contenu) <= 600000),
  maj_le timestamptz not null default now(),
  primary key (sejour_id, cle)
);
-- Accès retirés ou séjours effacés : permet aux téléphones concernés d'effacer leur copie. Rien d'autre n'est gardé.
create table public.colo_retraits (
  jeton_hash text primary key,
  motif text not null check (motif in ('efface','code')),
  le timestamptz not null default now()
);

alter table public.colo_sejours enable row level security;
alter table public.colo_acces enable row level security;
alter table public.colo_docs enable row level security;
alter table public.colo_retraits enable row level security;
revoke all on public.colo_sejours, public.colo_acces, public.colo_docs, public.colo_retraits from anon, authenticated;

-- Efface les séjours arrivés à leur date de fin de garde (appelée à chaque écriture et par l'Action « Base active »).
create function public.colo_purger() returns void
language plpgsql security definer set search_path to '' as $$
begin
  insert into public.colo_retraits (jeton_hash, motif)
    select a.jeton_hash, 'efface' from public.colo_acces a join public.colo_sejours s on s.id = a.sejour_id
    where s.expire_le < current_date
    on conflict do nothing;
  delete from public.colo_sejours where expire_le < current_date;
  delete from public.colo_retraits where le < now() - interval '120 days';
end $$;

create function public.colo_creer(p_expire date, p_acces jsonb) returns jsonb
language plpgsql security definer set search_path to '' as $$
declare v_id uuid; r text;
begin
  perform public.colo_purger();
  if p_expire is null or p_expire < current_date or p_expire > current_date + 120 then raise exception 'Date d''effacement invalide'; end if;
  if (select count(*) from public.colo_sejours where cree_le > now() - interval '1 hour') >= 30
     or (select count(*) from public.colo_sejours) >= 300 then raise exception 'Trop de séjours partagés en ce moment, réessaie plus tard'; end if;
  insert into public.colo_sejours (expire_le) values (p_expire) returning id into v_id;
  foreach r in array array['d','s','a'] loop
    insert into public.colo_acces (sejour_id, role, jeton_hash, cles) values (v_id, r, p_acces->r->>'hash', p_acces->r->>'cles');
  end loop;
  return jsonb_build_object('ok', true);
end $$;

-- Lit ce qui a changé depuis p_depuis, limité aux seaux du rôle.
create function public.colo_lire(p_jeton text, p_depuis bigint) returns jsonb
language plpgsql stable security definer set search_path to '' as $$
declare h text := encode(sha256(convert_to(p_jeton, 'UTF8')), 'hex'); a public.colo_acces; s public.colo_sejours; m text;
begin
  select * into a from public.colo_acces where jeton_hash = h;
  if found then select * into s from public.colo_sejours where id = a.sejour_id and expire_le >= current_date; end if;
  if s.id is null then
    select motif into m from public.colo_retraits where jeton_hash = h;
    return jsonb_build_object('absent', true, 'motif', case when a.role is not null then 'efface' else m end);
  end if;
  return jsonb_build_object('role', a.role, 'cles', a.cles, 'rev', s.rev, 'expire', s.expire_le, 'docs', coalesce((
    select jsonb_agg(jsonb_build_object('cle', d.cle, 'seau', d.seau, 'rev', d.rev, 'contenu', d.contenu) order by d.rev)
    from public.colo_docs d where d.sejour_id = s.id and d.rev > coalesce(p_depuis, 0)
      and (d.seau = 'c' or a.role = 'd' or (d.seau = 's' and a.role = 's'))), '[]'::jsonb));
end $$;

-- Écrit un document si personne ne l'a changé entre-temps (p_rev = version connue, 0 si nouveau).
create function public.colo_ecrire(p_jeton text, p_cle text, p_seau text, p_rev bigint, p_contenu text) returns jsonb
language plpgsql security definer set search_path to '' as $$
declare a public.colo_acces; s public.colo_sejours; d public.colo_docs; v bigint;
begin
  select * into a from public.colo_acces where jeton_hash = encode(sha256(convert_to(p_jeton, 'UTF8')), 'hex');
  if not found then return jsonb_build_object('absent', true); end if;
  select * into s from public.colo_sejours where id = a.sejour_id and expire_le >= current_date for update;
  if not found then return jsonb_build_object('absent', true); end if;
  if not (p_seau = 'c' or (p_seau = 's' and a.role in ('d','s')) or (p_seau = 'd' and a.role = 'd')) then raise exception 'Accès refusé'; end if;
  select * into d from public.colo_docs where sejour_id = s.id and cle = p_cle;
  if found and d.seau <> p_seau then raise exception 'Accès refusé'; end if;
  if coalesce(d.rev, 0) <> coalesce(p_rev, 0) then return jsonb_build_object('conflit', true); end if;
  if d.cle is null and (select count(*) from public.colo_docs where sejour_id = s.id) >= 100 then raise exception 'Trop de documents'; end if;
  if (select coalesce(sum(length(contenu)), 0) from public.colo_docs where sejour_id = s.id and cle <> p_cle) + length(p_contenu) > 5000000 then raise exception 'Séjour trop volumineux'; end if;
  v := s.rev + 1;
  update public.colo_sejours set rev = v where id = s.id;
  insert into public.colo_docs (sejour_id, cle, seau, rev, contenu) values (s.id, p_cle, p_seau, v, p_contenu)
    on conflict (sejour_id, cle) do update set rev = v, contenu = excluded.contenu, maj_le = now();
  return jsonb_build_object('rev', v);
end $$;

-- Direction : remplacer le code d'un rôle (téléphone perdu, départ), changer la date d'effacement, tout effacer.
create function public.colo_direction(p_jeton text, p_action text, p_param jsonb default '{}') returns jsonb
language plpgsql security definer set search_path to '' as $$
declare a public.colo_acces; x date;
begin
  select * into a from public.colo_acces where jeton_hash = encode(sha256(convert_to(p_jeton, 'UTF8')), 'hex');
  if not found then return jsonb_build_object('absent', true); end if;
  if a.role <> 'd' then raise exception 'Réservé à la direction'; end if;
  if p_action = 'code' then
    if p_param->>'role' not in ('s','a') then raise exception 'Rôle invalide'; end if;
    insert into public.colo_retraits (jeton_hash, motif)
      select jeton_hash, 'code' from public.colo_acces where sejour_id = a.sejour_id and role = p_param->>'role' on conflict do nothing;
    update public.colo_acces set jeton_hash = p_param->>'hash', cles = p_param->>'cles' where sejour_id = a.sejour_id and role = p_param->>'role';
  elsif p_action = 'date' then
    x := (p_param->>'expire')::date;
    if x is null or x < current_date or x > current_date + 120 then raise exception 'Date d''effacement invalide'; end if;
    update public.colo_sejours set expire_le = x where id = a.sejour_id;
  elsif p_action = 'effacer' then
    insert into public.colo_retraits (jeton_hash, motif) select jeton_hash, 'efface' from public.colo_acces where sejour_id = a.sejour_id on conflict do nothing;
    delete from public.colo_sejours where id = a.sejour_id;
  else raise exception 'Action inconnue';
  end if;
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.colo_purger(), public.colo_creer(date, jsonb), public.colo_lire(text, bigint),
  public.colo_ecrire(text, text, text, bigint, text), public.colo_direction(text, text, jsonb) from public;
grant execute on function public.colo_purger(), public.colo_creer(date, jsonb), public.colo_lire(text, bigint),
  public.colo_ecrire(text, text, text, bigint, text), public.colo_direction(text, text, jsonb) to anon, authenticated;
