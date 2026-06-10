import { createBrowserClient } from '@supabase/ssr'

const sanitizeUrl = (url: string | undefined) => {
  if (!url) return ''
  return url.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '')
}

const supabaseUrl = sanitizeUrl(process.env.NEXT_PUBLIC_SUPABASE_URL)
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabaseClient = supabaseUrl && supabaseAnonKey
  ? createBrowserClient(supabaseUrl, supabaseAnonKey)
  : null
