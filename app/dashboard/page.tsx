'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

type Bookmark = {
  id: string
  title: string
  url: string
}

export default function DashboardPage() {
  const router = useRouter()

  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [userName, setUserName] = useState('')
  const [userAvatar, setUserAvatar] = useState('')
  const [today, setToday] = useState('')

  useEffect(() => {
    // to reduce hydration issueee
    const formattedDate = new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    setToday(formattedDate)
  }, [])

  useEffect(() => {
    let channel: any

    const initialize = async () => {
      const { data } = await supabase.auth.getUser()

      if (!data.user) {
        router.push('/login')
        return
      }

      const user = data.user
      setUserName(user.user_metadata.full_name || 'User')
      setUserAvatar(user.user_metadata.avatar_url || '')

      fetchBookmarks()

      channel = supabase
        .channel('realtime-bookmarks')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'bookmarks',
            filter: `user_id=eq.${user.id}`,
          },
          () => {
            fetchBookmarks()
          }
        )
        .subscribe()
    }

    initialize()

    return () => {
      if (channel) supabase.removeChannel(channel)
    }
  }, [router])

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) setBookmarks(data)
  }

  const addBookmark = async () => {
    const { data: userData } = await supabase.auth.getUser()
    const user = userData.user
    if (!user) return

    //if user won't add 'http:' 
    let formattedUrl = url
    if (!formattedUrl.startsWith('http')) {
      formattedUrl = `https://${formattedUrl}`
    }

    const { data } = await supabase
      .from('bookmarks')
      .insert([
        {
          title,
          url: formattedUrl,
          user_id: user.id,
        },
      ])
      .select()

    if (data) {
      setBookmarks((prev) => [data[0], ...prev]) // instant update
    }

    setTitle('')
    setUrl('')
  }

  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id)
    setBookmarks((prev) => prev.filter((b) => b.id !== id)) // instant update
  }

  const logout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100 p-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">
               Welcome back, {userName.split(' ')[0]} 👋 {/*fetched user name from their google account */}
            </h1>
            <p className="mt-2 text-gray-600">{today}</p>
            <p className="mt-1 text-sm text-gray-500">
              You have {bookmarks.length} saved bookmark{bookmarks.length !== 1 && 's'}.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {userAvatar && (
              <img src={userAvatar} alt="Profile"className="h-12 w-12 rounded-full border-2 border-indigo-500 shadow-md"/>
            )}
            <button onClick={logout} className="rounded-lg bg-red-500 px-5 py-2 font-medium text-white transition hover:bg-red-600 hover:cursor-pointer">
              Logout
            </button>
          </div>
        </div>

        <div className="mb-8 rounded-2xl bg-white/70 p-6 shadow-lg backdrop-blur-md">
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              className="flex-1 rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-indigo-400"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="flex-1 rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-indigo-400"
              placeholder="URL (example.com)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button
              onClick={addBookmark}
              disabled={!title || !url}
              className="rounded-lg bg-indigo-600 px-6 py-3 text-white transition hover:scale-105 hover:bg-indigo-800 disabled:opacity-50 hover:cursor-pointer">
              Add
            </button>
          </div>
        </div>

        {bookmarks.length === 0 ? (
          <div className="rounded-2xl bg-white/70 p-8 text-center shadow-md">
            No bookmarks yet 🚀
          </div>
        ) : (
          <div className="space-y-5">
            {bookmarks.map((bookmark) => (
              <div
                key={bookmark.id}
                className="flex items-center justify-between rounded-2xl bg-white/80 p-5 shadow-md transition hover:shadow-2xl hover:ring-2 hover:ring-indigo-400"
              >
                <a
                  href={bookmark.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-indigo-600 hover:underline">
                  {bookmark.title}
                </a>

                <button
                  onClick={() => deleteBookmark(bookmark.id)}
                  className="text-sm text-red-500 hover:text-red-700 hover:cursor-pointer">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
