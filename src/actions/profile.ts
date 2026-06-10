'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: {
  fullName: string
  username: string
}) {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return { success: false, error: 'User not authenticated' }

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: formData.fullName,
        username: formData.username,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)

    if (error) throw error

    revalidatePath('/settings')
    revalidatePath('/')
    return { success: true }
  } catch (err) {
    const error = err as Error
    console.error('Error updating user profile:', error)
    return { success: false, error: error.message || 'Profile update failed' }
  }
}
