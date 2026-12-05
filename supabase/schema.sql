create table movies (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  actors text not null,          
  year int not null,
  created_at timestamptz default now()
);
alter table movies enable row level security;

create policy "Anyone can view movies" on movies
  for select using (true);

create policy "Admin can add, edit and delete movies" on movies
  for all to authenticated using (true) with check (true);

insert into movies (title, actors, year) values
  ('Project Hail Mary', 'Ryan Gosling, Sandra Hüller, James Ortiz, Lionel Boyce', 2026),
  ('Killer Bean Forever', 'Vegas E. Trip, Bryan Session, Matthew Tyler, Jeff Lew, David Guilmette', 2008);
