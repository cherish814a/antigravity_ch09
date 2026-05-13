-- Add INSERT policy to allow creating new posts
create policy "Anyone can insert posts." on posts
  for insert with check (true);

-- Add UPDATE and DELETE policies just in case for future editing
create policy "Anyone can update posts." on posts
  for update using (true) with check (true);

create policy "Anyone can delete posts." on posts
  for delete using (true);
