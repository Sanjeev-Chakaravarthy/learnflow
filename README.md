# LearnFlow — Next-Gen Premium Learning Dashboard

LearnFlow is a futuristic, highly animated, dark-mode-only educational dashboard prototype built for the **Frontend Intern Challenge**. It features a modern Bento Grid layout, hardware-accelerated micro-interactions, responsive collapsing navigation, and real-time database syncing with Supabase using Next.js App Router and Server Components.

Live Demo URL: *[Host on Vercel]*  
Stitch Spec Project ID: `6687385430776597526` (Lumina Dashboard System)

---

## 🚀 Key Features

### 1. Database-Backed Content (Supabase)
- **Direct SQL Loading**: Real course statistics and data load dynamically on the server from the Supabase PostgreSQL `courses` table.
- **Granular Error Handling & Recovery**: Safe configuration checks prevent crashes if Supabase keys are not set. The app renders page-specific local error views with **Retry** actions, keeping other navigation and layout widgets active.
- **Dynamic Creation**: Course catalogs support modal course additions, which write to the database and revalidate active states optimistically.

### 2. High-Performance Animations (Framer Motion)
- **Staggered Page Load**: Bento tiles translate vertically on the Y-axis and fade in sequentially (staggered delay steps from `0.1s` to `0.5s+`) to eliminate initial layout shifts.
- **Spring Hover elevation**: Cards scale up (`1.5%`) and slide on hover using spring physics (`stiffness: 300, damping: 20`) for natural, hardware-accelerated transitions.
- **Snapping Highlights**: Desktop, tablet, and mobile sidebar navigation links use layout animation transitions (`layoutId` in Framer Motion) to snap active background selectors smoothly.

### 3. Pixel-Perfect Design System
- **Dark Mode Aesthetic**: Custom color tokens, gradients, and border-glow values mapped to a CSS-first `@theme` block inside `globals.css`.
- **Responsive Navigation**: Full sidebar drawer for desktop views (`> 1024px`), collapsing icon rail for tablet views (`768px - 1024px`), and a top bar navigation drawer with a mobile hamburger overlay for mobile viewports (`< 768px`).

---

## 📁 Supabase Database Setup

To run this application with live syncing, initialize a database table in your Supabase project using the following schema:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'book-open',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Initial Courses
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 72, 'code'),
  ('Next.js Mastery', 45, 'layers'),
  ('TypeScript Pro', 88, 'type'),
  ('System Design Fundamentals', 30, 'layout');
```

---

## 🛠️ Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone <repo-url>
   cd learnflow
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Keys**:
   Create a `.env.local` file at the root level using `.env.example` as a template:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

---

## 📐 Architecture Choices & Component Split

### Server Components (RSC)
- **Pages**: `src/app/page.tsx`, `src/app/courses/page.tsx`, and `src/app/progress/page.tsx` are Next.js Server Components. They fetch database records securely from Supabase and handle initial stat calculations on the server, avoiding client-side network roundtrips.
- **Benefits**:
  - Keep API tokens and SQL database queries locked securely on the server.
  - Zero hydration mismatch layout shifts or flashing data indicators.

### Client Components (RSC Hydration)
- **Interactive Layers**: Sidebar menus (`Sidebar.tsx`), search/filters (`CourseSearchList.tsx`), error retry fallbacks (`ErrorFallbacks.tsx`), and animation blocks are loaded with `'use client'`.
- **Benefits**:
  - Encapsulates state managers (e.g. course modals, active route highlights, real-time notification states).
  - Handles client-only interactive behaviors, framer motion loops, and spring physics.
