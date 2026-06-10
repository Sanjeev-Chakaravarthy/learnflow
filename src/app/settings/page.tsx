import type { Metadata } from 'next'
import { getUserProfile } from '@/actions/auth'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import SettingsForm from '@/components/SettingsForm'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Settings — LearnFlow',
  description: 'Manage your profile and dashboard preferences.',
}

export default async function SettingsPage() {
  const profile = await getUserProfile()
  
  // Get email from auth session
  let email = ''
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      email = user.email || ''
    }
  } catch (error) {
    console.error('Error fetching user email for settings page:', error)
  }

  return <SettingsForm profile={profile} email={email} />
}
