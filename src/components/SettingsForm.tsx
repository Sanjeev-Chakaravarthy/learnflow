'use client'

import { motion } from 'framer-motion'
import { Settings, User, Bell, Shield, Palette, Moon, Info, CheckCircle2 } from 'lucide-react'
import { useState, useTransition } from 'react'
import { updateProfile } from '@/actions/profile'

interface ToggleProps {
  id: string
  checked: boolean
  onChange: (val: boolean) => void
  label: string
  description?: string
}

function Toggle({ id, checked, onChange, label, description }: ToggleProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-outline/50 last:border-0">
      <div>
        <label htmlFor={id} className="text-sm font-geist font-medium text-on-surface cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="text-xs text-on-surface-variant font-inter mt-0.5">{description}</p>
        )}
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${
          checked ? 'bg-primary-light' : 'bg-surface-container-high'
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  )
}

const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'privacy', label: 'Privacy & Security', icon: Shield },
]

interface SettingsFormProps {
  profile: {
    full_name: string | null
    username: string | null
    avatar_url: string | null
  } | null
  email?: string
}

export default function SettingsForm({ profile, email = '' }: SettingsFormProps) {
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [username, setUsername] = useState(profile?.username || '')
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [isPending, startTransition] = useTransition()

  // Toggle states
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifPush, setNotifPush] = useState(true)
  const [notifCourse, setNotifCourse] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const [animations, setAnimations] = useState(true)
  const [autoSave, setAutoSave] = useState(true)

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!fullName.trim() || !username.trim()) {
      setErrorMsg('Full Name and Username cannot be empty')
      return
    }

    startTransition(async () => {
      const res = await updateProfile({ fullName, username })
      if (res.success) {
        setSuccessMsg('Profile settings saved successfully!')
      } else {
        setErrorMsg(res.error || 'Failed to update settings')
      }
    })
  }

  const userInitial = (fullName || username || 'S').charAt(0).toUpperCase()

  return (
    <div className="p-4 md:p-8 max-w-[1200px] mx-auto pb-24 md:pb-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="font-geist text-2xl font-bold tracking-tight text-on-surface flex items-center gap-2">
          <Settings size={24} className="text-primary-light" />
          Settings
        </h1>
        <p className="text-sm text-on-surface-variant font-inter mt-1">
          Customize your LearnFlow experience
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <nav className="bento-card p-2 space-y-0.5" aria-label="Settings navigation">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50 transition-all text-sm font-geist"
              >
                <section.icon size={16} />
                {section.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Profile Section */}
          <motion.section
            id="profile"
            className="bento-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-geist font-semibold text-sm text-on-surface mb-5 flex items-center gap-2">
              <User size={16} className="text-primary-light" />
              Profile Settings
            </h2>
            
            <form onSubmit={handleSave} className="space-y-5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-tertiary flex items-center justify-center shrink-0 text-white font-geist text-xl font-bold">
                  {profile?.avatar_url ? (
                    <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover rounded-xl grayscale contrast-125" />
                  ) : (
                    userInitial
                  )}
                </div>
                <div>
                  <p className="font-geist font-semibold text-on-surface">{fullName || 'Student'}</p>
                  <p className="text-xs text-on-surface-variant font-inter">{email || 'No email associated'}</p>
                  <button type="button" className="text-xs text-primary-light font-geist mt-1 hover:underline cursor-not-allowed" disabled>
                    Change avatar
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="full-name" className="text-xs text-on-surface-variant font-geist block mb-1">
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-xs text-on-surface-variant font-geist block mb-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    disabled
                    value={email}
                    className="w-full px-3 py-2 bg-surface-container/50 border border-outline/50 rounded-lg text-sm font-inter text-on-surface-variant cursor-not-allowed focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="username" className="text-xs text-on-surface-variant font-geist block mb-1">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="timezone" className="text-xs text-on-surface-variant font-geist block mb-1">
                    Timezone
                  </label>
                  <input
                    id="timezone"
                    type="text"
                    disabled
                    value="Asia/Kolkata"
                    className="w-full px-3 py-2 bg-surface-container/50 border border-outline/50 rounded-lg text-sm font-inter text-on-surface-variant cursor-not-allowed focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-950/20 border border-red-500/30 rounded-lg flex gap-2 items-center text-xs text-red-400 font-inter">
                  <Info size={14} className="shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg flex gap-2 items-center text-xs text-emerald-400 font-inter">
                  <CheckCircle2 size={14} className="shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                id="save-profile-btn"
                disabled={isPending}
                className="px-5 py-2 bg-primary-light text-white rounded-lg font-geist text-sm font-semibold hover:bg-primary transition-colors focus:ring-2 focus:ring-primary focus:outline-none disabled:opacity-50"
              >
                {isPending ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </motion.section>

          {/* Notifications Section */}
          <motion.section
            id="notifications"
            className="bento-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-geist font-semibold text-sm text-on-surface mb-4 flex items-center gap-2">
              <Bell size={16} className="text-secondary-light" />
              Notifications
            </h2>
            <Toggle
              id="notif-email"
              checked={notifEmail}
              onChange={setNotifEmail}
              label="Email Notifications"
              description="Receive weekly learning summaries via email"
            />
            <Toggle
              id="notif-push"
              checked={notifPush}
              onChange={setNotifPush}
              label="Push Notifications"
              description="Real-time alerts for streak reminders"
            />
            <Toggle
              id="notif-course"
              checked={notifCourse}
              onChange={setNotifCourse}
              label="New Course Alerts"
              description="Get notified when new courses are available"
            />
          </motion.section>

          {/* Appearance Section */}
          <motion.section
            id="appearance"
            className="bento-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-geist font-semibold text-sm text-on-surface mb-4 flex items-center gap-2">
              <Moon size={16} className="text-tertiary" />
              Appearance
            </h2>
            <Toggle
              id="dark-mode"
              checked={darkMode}
              onChange={setDarkMode}
              label="Dark Mode"
              description="Use the dark theme (recommended)"
            />
            <Toggle
              id="animations-toggle"
              checked={animations}
              onChange={setAnimations}
              label="Animations"
              description="Enable motion and transition effects"
            />
            <Toggle
              id="auto-save"
              checked={autoSave}
              onChange={setAutoSave}
              label="Auto-Save Progress"
              description="Automatically sync your progress"
            />
          </motion.section>
        </div>
      </div>
    </div>
  )
}
