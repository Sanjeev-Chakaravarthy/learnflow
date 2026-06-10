'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { Course } from '@/types'
import { revalidatePath } from 'next/cache'

function checkSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    throw new Error(
      'Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY) are not configured.'
    )
  }
}

export async function getCourses(): Promise<Course[]> {
  checkSupabaseConfig()

  try {
    const supabase = await createSupabaseServerClient()
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error fetching courses from Supabase:', error)
      throw new Error(`Failed to fetch courses: ${error.message}`)
    }

    return data || []
  } catch (err) {
    console.error('Failed to get courses from Supabase:', err)
    const message = err instanceof Error ? err.message : 'Failed to connect to Supabase'
    throw new Error(message)
  }
}

export async function updateCourseProgress(
  id: string,
  progress: number
): Promise<{ success: boolean; error?: string }> {
  checkSupabaseConfig()

  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase
      .from('courses')
      .update({ progress })
      .eq('id', id)

    if (error) {
      return { success: false, error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/courses')
    revalidatePath('/progress')
    return { success: true }
  } catch (err) {
    console.error('Failed to update course progress on Supabase:', err)
    const message = err instanceof Error ? err.message : 'Failed to connect to Supabase'
    return { success: false, error: message }
  }
}

export async function createCourse(
  title: string,
  iconName: string = 'book-open'
): Promise<{ success: boolean; error?: string }> {
  checkSupabaseConfig()

  try {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase
      .from('courses')
      .insert({ title, progress: 0, icon_name: iconName })

    if (error) {
      return { success: false, error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/courses')
    revalidatePath('/progress')
    return { success: true }
  } catch (err) {
    console.error('Failed to create course on Supabase:', err)
    const message = err instanceof Error ? err.message : 'Failed to connect to Supabase'
    return { success: false, error: message }
  }
}
