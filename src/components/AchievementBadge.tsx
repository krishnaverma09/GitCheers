'use client'

import { Achievement } from '@/lib/supabase'
import { Trophy, Star, Heart, Users } from 'lucide-react'

interface AchievementBadgeProps {
  achievement: Achievement
}

const badgeIcons = {
  first_contribution: Star,
  milestone_creator: Trophy,
  celebration_enthusiast: Heart,
  community_builder: Users,
}

const badgeColors = {
  first_contribution: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  milestone_creator: 'bg-purple-100 text-purple-800 border-purple-300',
  celebration_enthusiast: 'bg-pink-100 text-pink-800 border-pink-300',
  community_builder: 'bg-blue-100 text-blue-800 border-blue-300',
}

export default function AchievementBadge({ achievement }: AchievementBadgeProps) {
  const Icon = badgeIcons[achievement.badge_type]
  const colorClass = badgeColors[achievement.badge_type]

  return (
    <div className={`rounded-xl border-2 p-6 transition-all duration-300 hover:shadow-lg hover:scale-105 ${colorClass}`}>
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${colorClass}`}>
            <Icon className="w-8 h-8" />
          </div>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-1">{achievement.title}</h3>
          <p className="text-sm opacity-90 mb-2">{achievement.description}</p>
          <div className="flex items-center space-x-2 text-xs opacity-75">
            <span>Earned on {new Date(achievement.earned_at).toLocaleDateString()}</span>
            <span>•</span>
            <span className="font-medium">{achievement.icon}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
