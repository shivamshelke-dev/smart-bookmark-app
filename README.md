# 🔖 Smart Bookmark App

A full-stack Smart Bookmark Manager built using **Next.js (App Router)** and **Supabase**.

This application allows users to securely save and manage personal bookmarks with real-time synchronization across multiple tabs.

---

## 🚀 Live Demo

Link: https://smart-bookmark-app-xi-flax.vercel.app/

---

## 🛠 Tech Stack

- Next.js (App Router)
- Supabase (Auth, Database, Realtime)
- Google OAuth
- PostgreSQL Row Level Security (RLS)
- Tailwind CSS
- Vercel (Deployment)

---

## ✨ Core Features

- 🔐 Google OAuth authentication
- 👤 Personalized dashboard (Google profile + avatar)
- 🔒 Private bookmarks per user (RLS enforced)
- ➕ Add bookmarks
- ❌ Delete bookmarks
- ⚡ Real-time multi-tab synchronization
- 📊 Dynamic bookmark counter
- 📅 Live date display
- 🎨 Modern responsive UI

---

# 🧠 Challenges Faced & Solutions

During development, I encountered several technical challenges. Below are the major ones and how they were resolved.

---

## 1️⃣ Google OAuth Redirect URI Mismatch (Error 400)

### Problem:
login failed with:
Error 400: redirect_uri_mismatch

### Cause:
The callback URL configured in Google Cloud Console did not match the Supabase project URL.

### Solution:
- Updated Authorized JavaScript Origins
- Updated Authorized Redirect URIs
- Ensured Supabase callback URL matched exactly
- Added Vercel production URL after deployment
This resolved the authentication issue.

---

## 2️⃣ Row Level Security (RLS) Blocking Queries

### Problem:
Users were unable to insert or fetch bookmarks even after login.

### Cause:
Supabase enables RLS by default, which blocks all queries unless policies are explicitly defined.

### Solution:
Created RLS policies using:

auth.uid() = user_id

Policies implemented:
- SELECT → Users can view their own bookmarks
- INSERT → Users can insert their own bookmarks
- DELETE → Users can delete their own bookmarks
This ensured proper user-level data isolation.

---

## 3️⃣ Real-Time Not Updating Across Tabs

### Problem:
Bookmarks were not updating automatically in another open tab.

### Cause:
The table was not added to the Supabase realtime publication.

### Solution:
- Enabled `supabase_realtime` publication
- Added `bookmarks` table to publication
- Implemented `postgres_changes` subscription with user filter:

filter: `user_id=eq.${user.id}`

Now bookmarks sync instantly across tabs without refresh.

---

## 4️⃣ Tailwind CSS v4 Configuration Issue

### Problem:
Tailwind styles were not applying correctly and `@tailwind base` showed errors.

### Cause:
Tailwind v4 removed `@tailwind base/components/utilities`.

### Solution:
Updated `globals.css` to:

@import "tailwindcss";

This resolved styling issues.

---

# 🏗 How to Run Locally

1. Clone repository:

$ git clone <repo-url>

2. Install dependencies:

$ npm install

3. Create `.env.local`:

NEXT_PUBLIC_SUPABASE_URL=<your_project_url>  
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_anon_key>  

4. Start development server:

$ npm run dev

---

# 🚀 Deployment

Deployed on Vercel with environment variables configured.

Production URLs were added to:
- Supabase Auth settings
- Google OAuth configuration

---

# 👨‍💻 Author

Bapu Shelke
