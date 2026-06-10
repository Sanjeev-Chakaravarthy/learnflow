import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

const sanitizeUrl = (url: string | undefined) => {
  if (!url) return ''
  return url.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '')
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  const oauthError = searchParams.get('error')
  const oauthErrorDescription = searchParams.get('error_description')

  if (oauthError) {
    console.error('OAuth redirection error received:', oauthError, oauthErrorDescription)
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(oauthErrorDescription || oauthError)}`)
  }

  if (code) {
    const cookieStore = await cookies()
    const supabaseUrl = sanitizeUrl(process.env.NEXT_PUBLIC_SUPABASE_URL)
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              )
            } catch {
              // Server Component / API Route cookie set error handling
            }
          },
        },
      }
    )
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const response = NextResponse.redirect(`${origin}${next}`)
      return response
    }
    console.error('Auth callback error during exchangeCodeForSession:', error)
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error.message)}`)
  }

  return NextResponse.redirect(`${origin}/login?error=No+code+provided`)
}
