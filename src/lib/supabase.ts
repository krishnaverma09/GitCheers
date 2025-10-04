import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Milestone {
  id: string
  title: string
  description: string
  type: 'stars' | 'commits' | 'prs' | 'anniversary' | 'custom'
  target_value: number
  current_value: number
  achieved: boolean
  achieved_at?: string
  created_at: string
  updated_at: string
  user_id: string
  repository_url?: string
}

export interface Celebration {
  id: string
  milestone_id: string
  user_id: string
  message: string
  created_at: string
  milestone?: Milestone
}

export interface Achievement {
  id: string
  user_id: string
  badge_type: 'first_contribution' | 'milestone_creator' | 'celebration_enthusiast' | 'community_builder'
  title: string
  description: string
  earned_at: string
  icon: string
}

export interface User {
  id: string
  github_username: string
  avatar_url: string
  full_name?: string
  created_at: string
}
