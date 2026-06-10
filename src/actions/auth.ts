'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function login(formData: Record<string, string>) {
  const email = formData.email
  const password = formData.password

  if (!email || !password) {
    return { success: false, error: 'Email and password are required' }
  }

  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return { success: false, error: error.message }
    }

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err) {
    const error = err as Error
    return { success: false, error: error.message || 'Login failed' }
  }
}

export async function signup(formData: Record<string, string>) {
  const email = formData.email
  const password = formData.password
  const fullName = formData.fullName
  const username = formData.username

  if (!email || !password || !fullName || !username) {
    return { success: false, error: 'All fields are required' }
  }

  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          username: username,
        },
      },
    })

    if (error) {
      return { success: false, error: error.message }
    }

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err) {
    const error = err as Error
    return { success: false, error: error.message || 'Signup failed' }
  }
}

export async function logout() {
  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase.auth.signOut()
    if (error) {
      return { success: false, error: error.message }
    }

    revalidatePath('/', 'layout')
    return { success: true }
  } catch (err) {
    const error = err as Error
    return { success: false, error: error.message || 'Logout failed' }
  }
}

export async function getCurrentUser() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error || !user) return null
    return user
  } catch {
    return null
  }
}

export async function getUserProfile() {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // Self-healing: create the profile dynamically if it doesn't exist
        const fullName = user.user_metadata?.full_name || user.user_metadata?.name || ''
        const username = user.user_metadata?.username || user.email?.split('@')[0] || `user_${user.id.substring(0, 8)}`
        const avatarUrl = user.user_metadata?.avatar_url || user.user_metadata?.picture || ''

        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            full_name: fullName,
            username: username,
            avatar_url: avatarUrl,
          })
          .select()
          .single()

        if (insertError) {
          if (insertError.code === '23505') {
            const uniqueUsername = `${username}_${Math.floor(1000 + Math.random() * 9000)}`
            const { data: retryProfile, error: retryError } = await supabase
              .from('profiles')
              .insert({
                id: user.id,
                full_name: fullName,
                username: uniqueUsername,
                avatar_url: avatarUrl,
              })
              .select()
              .single()

            if (retryError) {
              console.error('Failed to create profile on retry:', {
                message: retryError.message,
                details: retryError.details,
                hint: retryError.hint,
                code: retryError.code
              })
              return null
            }
            return retryProfile
          }
          console.error('Failed to create profile:', {
            message: insertError.message,
            details: insertError.details,
            hint: insertError.hint,
            code: insertError.code
          })
          return null
        }
        return newProfile
      }

      console.error('Error fetching user profile:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      })
      return null
    }

    return data
  } catch {
    return null
  }
}
