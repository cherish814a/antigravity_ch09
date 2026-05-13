alter table posts
add column content text,
add column views integer not null default 0,
add column likes integer not null default 0;
