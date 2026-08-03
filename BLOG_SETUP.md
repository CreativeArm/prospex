# Blog Setup

This project now includes:

- `/blog` for the blog listing page
- `/blog/:slug` for the article detail page
- `/blog/admin` for managing posts

The blog works immediately in local demo mode using seeded content saved in `localStorage`.
To move it to a free hosted backend, use Supabase.

## Why Supabase

- Free tier is enough for a small to medium blog
- Postgres database with easy REST access
- Built-in authentication for the admin page
- Optional storage bucket later if you want image uploads

## Environment Variables

Copy `.env.example` into `.env` and add:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

If those are missing, the app automatically stays in local demo mode.

Important:

- The blog backend uses `Supabase`, not Firebase.
- A Firebase `apiKey`, `projectId`, `authDomain`, or `storageBucket` cannot be used as `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY`.
- You can find both Supabase values in `Supabase Dashboard > Project Settings > API`.

What each value should look like:

- `VITE_SUPABASE_URL=https://your-project-ref.supabase.co`
- `VITE_SUPABASE_ANON_KEY=eyJ...`

## Supabase Table

Create a table called `blog_posts` with these columns:

```sql
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null default '',
  category text not null default 'Blog',
  cover_image text not null,
  author_name text not null default 'Prospex Editorial',
  author_role text not null default 'Editorial Team',
  author_avatar text not null default '/icon1.png',
  read_time text not null default '5 min read',
  published_at timestamptz not null default now(),
  status text not null default 'draft',
  featured boolean not null default false,
  tags text[] not null default '{}',
  content text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

## Row Level Security

Enable RLS and add policies like this:

```sql
alter table public.blog_posts enable row level security;

create policy "Public can read published blog posts"
on public.blog_posts
for select
to anon, authenticated
using (status = 'published');

create policy "Authenticated users can read all blog posts"
on public.blog_posts
for select
to authenticated
using (true);

create policy "Authenticated users can insert blog posts"
on public.blog_posts
for insert
to authenticated
with check (true);

create policy "Authenticated users can update blog posts"
on public.blog_posts
for update
to authenticated
using (true)
with check (true);

create policy "Authenticated users can delete blog posts"
on public.blog_posts
for delete
to authenticated
using (true);
```

## Admin Login

Create one admin user in Supabase Authentication:

1. Go to `Authentication`
2. Add a user with email and password
3. Use those same credentials on `/blog/admin`

## Notes

- The current admin supports image URLs. That keeps setup simple and free.
- If you want drag-and-drop image upload later, the next step is a public Supabase Storage bucket or Cloudinary.
- Only one post should usually be marked as featured at a time for the cleanest homepage layout.
