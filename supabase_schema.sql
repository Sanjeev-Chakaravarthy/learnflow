-- ============================================
-- DATABASE SCHEMAS & MIGRATIONS FOR LEARNFLOW
-- Run this script in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES Table (Extends Supabase Auth users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  username text unique,
  avatar_url text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. COURSES Table (Global catalog)
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null unique,
  icon_name text not null default 'book-open',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. USER PROGRESS Table (Tracks progress of users per course)
create table public.user_progress (
  user_id uuid references auth.users on delete cascade not null,
  course_id uuid references public.courses on delete cascade not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (user_id, course_id)
);

-- 4. LEARNING SESSIONS Table (Tracks user study time sessions)
create table public.learning_sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  course_id uuid references public.courses on delete cascade,
  hours numeric not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. ACHIEVEMENTS Table (Global badge definitions)
create table public.achievements (
  id uuid default gen_random_uuid() primary key,
  title text not null unique,
  description text not null,
  icon_name text not null default 'trophy',
  category text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. USER ACHIEVEMENTS Table (Badges earned by users)
create table public.user_achievements (
  user_id uuid references auth.users on delete cascade not null,
  achievement_id uuid references public.achievements on delete cascade not null,
  earned_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (user_id, achievement_id)
);

-- 7. NOTIFICATIONS Table (Updates/alerts for users)
create table public.notifications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  message text not null,
  type text not null,
  read boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. ACTIVITY LOGS Table (Tracks active study coordinates for heatmap)
create table public.activity_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  activity_date date default current_date not null,
  hours numeric not null default 0,
  sessions_count integer not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, activity_date)
);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.user_progress enable row level security;
alter table public.learning_sessions enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.notifications enable row level security;
alter table public.activity_logs enable row level security;

-- Profiles Policies
create policy "Allow users to read any profile" on public.profiles
  for select using (true);

create policy "Allow users to update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Allow users to insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Courses Policies (Public Read, Admin Write)
create policy "Allow public read access to courses" on public.courses
  for select using (true);

create policy "Allow authenticated users to create courses" on public.courses
  for insert with check (auth.role() = 'authenticated');

-- User Progress Policies (Own Only)
create policy "Allow users to read own progress" on public.user_progress
  for select using (auth.uid() = user_id);

create policy "Allow users to insert own progress" on public.user_progress
  for insert with check (auth.uid() = user_id);

create policy "Allow users to update own progress" on public.user_progress
  for update using (auth.uid() = user_id);

create policy "Allow users to delete own progress" on public.user_progress
  for delete using (auth.uid() = user_id);

-- Learning Sessions Policies (Own Only)
create policy "Allow users to read own sessions" on public.learning_sessions
  for select using (auth.uid() = user_id);

create policy "Allow users to insert own sessions" on public.learning_sessions
  for insert with check (auth.uid() = user_id);

-- Achievements Policies (Public Read)
create policy "Allow public read access to achievements" on public.achievements
  for select using (true);

-- User Achievements Policies (Own Only)
create policy "Allow users to read own achievements" on public.user_achievements
  for select using (auth.uid() = user_id);

create policy "Allow users to insert own achievements" on public.user_achievements
  for insert with check (auth.uid() = user_id);

-- Notifications Policies (Own Only)
create policy "Allow users to read own notifications" on public.notifications
  for select using (auth.uid() = user_id);

create policy "Allow users to update own notifications" on public.notifications
  for update using (auth.uid() = user_id);

create policy "Allow users to delete own notifications" on public.notifications
  for delete using (auth.uid() = user_id);

create policy "Allow users to insert own notifications" on public.notifications
  for insert with check (auth.uid() = user_id);

-- Activity Logs Policies (Own Only)
create policy "Allow users to read own activity logs" on public.activity_logs
  for select using (auth.uid() = user_id);

create policy "Allow users to write own activity logs" on public.activity_logs
  for insert with check (auth.uid() = user_id);

create policy "Allow users to update own activity logs" on public.activity_logs
  for update using (auth.uid() = user_id);

-- ============================================
-- TRIGGERS & FUNCTIONS
-- ============================================

-- Trigger to automatically create a profile record when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, username, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================
-- SEED DATA
-- ============================================

-- Seed Global Courses
insert into public.courses (title, icon_name) values
  ('Advanced React Patterns', 'code'),
  ('Next.js Mastery', 'layers'),
  ('TypeScript Pro', 'type'),
  ('System Design Fundamentals', 'layout')
on conflict (title) do nothing;

-- Seed Global Achievements
insert into public.achievements (title, description, icon_name, category) values
  ('First Steps', 'Complete your first module', 'book-open', 'learning'),
  ('Week Warrior', '7-day learning streak', 'flame', 'streak'),
  ('Speed Coder', 'Complete a module in under 2 hours', 'zap', 'speed'),
  ('React Master', 'Complete the React Patterns course', 'code', 'completion'),
  ('Centurion', '100+ hours of focus time', 'clock', 'learning'),
  ('Sharpshooter', '90%+ score on all quizzes', 'target', 'completion'),
  ('Shooting Star', 'Reach Level 10', 'star', 'learning'),
  ('Champion', 'Earn 5 achievements', 'trophy', 'completion')
on conflict (title) do nothing;
