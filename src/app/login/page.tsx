"use client"

import { createClient } from "@/lib/supabase/client"
import { type Provider } from "@supabase/supabase-js"

export default function Page() {
  const supabase = createClient()

  const signIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google" as Provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  return (
    <div>
      <button onClick={signIn}>
        Login
      </button>
    </div>
  )
}