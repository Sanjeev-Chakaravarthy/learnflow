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
    
    // Get logged-in user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return []
    }

    // Query global courses with relation to user_progress
    const { data, error } = await supabase
      .from('courses')
      .select(`
        id,
        title,
        icon_name,
        created_at,
        user_progress (
          progress
        )
      `)
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error fetching courses from Supabase:', error)
      throw new Error(`Failed to fetch courses: ${error.message}`)
    }

    interface DbCourseItem {
      id: string
      title: string
      icon_name: string
      created_at: string
      user_progress: { progress: number }[]
    }

    // Map the relation results to the Course type
    const courses: Course[] = ((data || []) as unknown as DbCourseItem[]).map((item) => {
      const progressArr = item.user_progress || []
      const progressValue = progressArr.length > 0 ? progressArr[0].progress : 0
      return {
        id: item.id,
        title: item.title,
        icon_name: item.icon_name,
        created_at: item.created_at,
        progress: progressValue,
      }
    })

    return courses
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
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return { success: false, error: 'User not authenticated' }
    }

    // Upsert the progress in user_progress
    const { error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: user.id,
        course_id: id,
        progress,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,course_id'
      })

    if (error) {
      return { success: false, error: error.message }
    }

    // Insert a learning session activity log
    await supabase.from('learning_sessions').insert({
      user_id: user.id,
      course_id: id,
      hours: 0.5, // 30 mins session increment
    })

    // Upsert the activity logs for the heatmap
    const today = new Date().toISOString().split('T')[0]
    
    // Fetch today's log first
    const { data: logData } = await supabase
      .from('activity_logs')
      .select('*')
      .eq('user_id', user.id)
      .eq('activity_date', today)
      .maybeSingle()

    if (logData) {
      await supabase
        .from('activity_logs')
        .update({
          hours: Number(logData.hours) + 0.5,
          sessions_count: logData.sessions_count + 1
        })
        .eq('id', logData.id)
    } else {
      await supabase
        .from('activity_logs')
        .insert({
          user_id: user.id,
          activity_date: today,
          hours: 0.5,
          sessions_count: 1
        })
    }

    // Check if course completed -> auto trigger notification
    if (progress === 100) {
      // Get course info
      const { data: courseData } = await supabase
        .from('courses')
        .select('title')
        .eq('id', id)
        .single()

      if (courseData) {
        await supabase.from('notifications').insert({
          user_id: user.id,
          title: 'Course Completed! 🎉',
          message: `Congratulations! You finished all modules for "${courseData.title}".`,
          type: 'course'
        })
      }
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
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: 'User not authenticated' }
    }

    // Create global course first (if unique)
    let courseId = ''
    
    const { data: existingCourse } = await supabase
      .from('courses')
      .select('id')
      .eq('title', title)
      .maybeSingle()

    if (existingCourse) {
      courseId = existingCourse.id
    } else {
      const { data: newCourse, error: createError } = await supabase
        .from('courses')
        .insert({ title, icon_name: iconName })
        .select()
        .single()

      if (createError) {
        return { success: false, error: createError.message }
      }
      courseId = newCourse.id
    }

    // Insert user progress link (0%)
    const { error: progressError } = await supabase
      .from('user_progress')
      .upsert({
        user_id: user.id,
        course_id: courseId,
        progress: 0,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,course_id'
      })

    if (progressError) {
      return { success: false, error: progressError.message }
    }

    // Insert user notification
    await supabase.from('notifications').insert({
      user_id: user.id,
      title: 'New Course Registered',
      message: `You started the curriculum for "${title}".`,
      type: 'course'
    })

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
