-- 이전에 임시로 생성했던 모든 사용자를 위한 권한을 제거합니다.
drop policy if exists "Anyone can insert posts." on posts;
drop policy if exists "Anyone can update posts." on posts;
drop policy if exists "Anyone can delete posts." on posts;

-- 글을 누가 작성했는지 추적하기 위해 user_id 컬럼을 추가합니다. (Supabase Auth 연동)
alter table posts add column if not exists user_id uuid references auth.users(id) default auth.uid();

-- 1. 로그인한(Authenticated) 사용자만 글을 발행(Insert)할 수 있습니다.
--    또한, 본인의 user_id 로만 발행할 수 있도록 제한합니다.
create policy "Authenticated users can insert posts" on posts
  for insert to authenticated with check (auth.uid() = user_id);

-- 2. 로그인한 사용자 중, 본인이 작성한 글(user_id가 일치하는 글)만 수정(Update)할 수 있습니다.
create policy "Users can update their own posts" on posts
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3. 로그인한 사용자 중, 본인이 작성한 글만 삭제(Delete)할 수 있습니다.
create policy "Users can delete their own posts" on posts
  for delete to authenticated using (auth.uid() = user_id);
