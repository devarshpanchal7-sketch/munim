create table entries (
  id bigint generated always as identity primary key,
  phone text not null,
  kind text not null check (kind in ('sale','expense')),
  item text,
  qty numeric,
  amount numeric not null,
  created_at timestamptz not null default now()
);
alter table entries enable row level security;
grant select, insert on entries to service_role;
