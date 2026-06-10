export interface Course {
  id: string
  title: string
  progress: number
  icon_name: string
  created_at: string
}

export interface DashboardStats {
  modulesCompleted: number
  focusHours: number
  currentLevel: number
  currentXP: number
  maxXP: number
  streakDays: number
  totalSessions: number
  avgHoursPerDay: number
}

export interface HeatmapCell {
  date: string
  level: 0 | 1 | 2 | 3 | 4
  sessions: number
}

export interface NavItem {
  label: string
  href: string
  icon: string
  badge?: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  earnedAt: string
  category: 'learning' | 'streak' | 'completion' | 'speed'
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning'
  read: boolean
  createdAt: string
}
