'use client'

import { supabase } from '@/lib/supabaseClient'
import Image from 'next/image'
 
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
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">

      <div className="flex w-full max-w-6xl mix-h-7xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* LEFT PANEL */}
        <div className="flex w-full flex-col justify-center px-20 py-14 lg:w-1/2">

          <h1 className="text-center mb-6 text-xl font-semibold text-gray-700">
            SmartBookmarkApp
          </h1>

          <h2 className="text-center mb-3 text-4xl font-bold text-gray-900">
            Welcome Back
          </h2>

          <p className="mb-8 text-gray-500 text-center">
            Please sign in using your Google account to continue. 
          </p>

          <button onClick={handleGoogleLogin} className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-6 py-4 font-medium text-gray-800 shadow-sm transition hover:bg-gray-50 hover:shadow-md hover:cursor-pointer">

             <svg className="h-5 w-5" viewBox="0 0 48 48" >
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.9 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.5 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16.1 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.5 29.5 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z"/>
              <path fill="#4CAF50" d="M24 44c5.3 0 10.1-2 13.6-5.2l-6.3-5.2C29.4 36 26.9 37 24 37c-5.4 0-9.9-3.1-11.6-7.6l-6.6 5.1C9.6 39.6 16.3 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.2 3.3-3.9 6-7.3 7.6l6.3 5.2C39.9 37.9 44 31.5 44 24c0-1.3-.1-2.7-.4-3.5z"/>
            </svg>

            Continue with Google
          </button>

          <p className="mt-8 text-sm text-gray-400 text-center">
            Authentication powered by Google OAuth.
          </p>

        </div>

        {/* RIGHT PANEL */}
        
        <div className="relative hidden lg:flex lg:w-1/2 items-center justify-center bg-linear-to-br from-blue-500 via-indigo-500 to-purple-600 p-12">

          {/* Soft overlay */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />

          <div className="relative text-white">

            <div className="mb-6 text-9xl flex flex-col justify-center ">
               <Image src="/bookmark.png" alt="Bookmark Logo" width={80} height={80}/>
            </div>

            <h2 className="mb-4 text-3xl font-bold">
              Organize Your Digital World
            </h2>

            <p className="text-lg opacity-90">
              Save important links and access them instantly.
              Real-time sync across multiple tabs. <br />
              Securely manage your saved links and access them anywhere.
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}
