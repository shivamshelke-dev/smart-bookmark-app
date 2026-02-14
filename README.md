# 🔖 Smart Bookmark App

A full-stack Smart Bookmark Manager built using **Next.js App Router** and **Supabase**.

This application allows users to securely save and manage personal bookmarks with real-time updates across multiple tabs.

---

## 🚀 Live Demo
(Will be added after deployment)

---

## 🛠 Tech Stack

- **Next.js (App Router)**
- **Supabase (Auth, Database, Realtime)**
- **Google OAuth**
- **Row Level Security (RLS)**
- **Tailwind CSS**
- **Vercel (Deployment)**

---

## ✨ Features

- 🔐 Google OAuth Login
- 👤 Personalized dashboard (Google profile + avatar)
- 🔒 Private bookmarks (Row Level Security enforced)
- ➕ Add & ❌ Delete bookmarks
- ⚡ Real-time multi-tab synchronization
- 🎨 Modern responsive UI
- 📅 Live date display
- 📊 Dynamic bookmark count

---

## 🔐 Security

Row Level Security (RLS) ensures:
- Users can only view their own bookmarks
- Users can only insert their own bookmarks
- Users can only delete their own bookmarks

Implemented using:

```sql
auth.uid() = user_id
