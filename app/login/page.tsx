'use client'

import { supabase } from '@/lib/supabaseClient'

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md rounded-2xl bg-white/20 p-8 backdrop-blur-md shadow-2xl border border-white/30">
        <h1 className="mb-2 text-center text-3xl font-bold text-white">
          Smart Bookmark
        </h1>

        <p className="mb-6 text-center text-white/80">
          Save and manage your links securely.
        </p>

        <button
          onClick={handleGoogleLogin}
          className="w-full rounded-lg bg-white py-3 font-semibold text-gray-800 shadow-md transition hover:scale-105 hover:bg-gray-100"
        >
          Continue with Google
        </button>
      </div>
    </div>
  )
}
