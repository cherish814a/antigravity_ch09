create table if not exists posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text not null,
  category text not null,
  tags text[] not null default '{}',
  author_name text not null,
  author_avatar text,
  read_time_minutes integer not null default 5,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table posts enable row level security;

create policy "Public posts are viewable by everyone." on posts
  for select using (true);
