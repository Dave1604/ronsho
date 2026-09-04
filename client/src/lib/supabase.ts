import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!supabaseConfigured) {
  // createClient throws on an empty url, and the auth context imports this at
  // the top of the tree — so a missing build-time env var used to white-screen
  // the entire site. Fall back to a dud client instead: browsing still works
  // (that goes through the API), only sign-in is unavailable.
  console.error(
    'VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are missing from this build. Sign in and sign up are disabled.'
  )
}

export const supabase = createClient(
  supabaseUrl || 'https://unconfigured.supabase.co',
  supabaseAnonKey || 'unconfigured'
)
