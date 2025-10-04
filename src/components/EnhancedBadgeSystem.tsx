'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Badge, checkForNewBadges, BADGE_DEFINITIONS } from '@/lib/badges'
import BadgeNotification from './BadgeNotification'
import { Trophy, Star, GitCommit, GitPullRequest, AlertCircle, Target } from 'lucide-react'

interface EnhancedBadgeSystemProps {
  userId: string
}

interface UserBadge {
  id: string
  badge_id: string
  user_id: string
  earned_at: string
  badge?: Badge
}

export default function EnhancedBadgeSystem({ userId }: EnhancedBadgeSystemProps) {
  const [userBadges, setUserBadges] = useState<UserBadge[]>([])
  const [newBadge, setNewBadge] = useState<Badge | null>(null)
  const [showNotification, setShowNotification] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserBadges()
  }, [userId])

  const fetchUserBadges = async () => {
    try {
      setLoading(true)
      
      // For now, we'll use mock data
      // In a real implementation, you'd fetch from Supabase
      const mockBadges: UserBadge[] = [
        {
          id: '1',
          badge_id: 'commits-bronze',
          user_id: userId,
          earned_at: new Date().toISOString(),
          badge: BADGE_DEFINITIONS.find(b => b.id === 'commits-bronze')
        },
        {
          id: '2',
          badge_id: 'prs-bronze',
          user_id: userId,
          earned_at: new Date().toISOString(),
          badge: BADGE_DEFINITIONS.find(b => b.id === 'prs-bronze')
        }
      ]

      setUserBadges(mockBadges)
      
      // Check for new badges based on user stats
      checkForNewBadgesAndNotify()
    } catch (error) {
      console.error('Error fetching user badges:', error)
    } finally {
      setLoading(false)
    }
  }

  const checkForNewBadgesAndNotify = async () => {
    // Mock user stats - in real implementation, get from GitHub API
    const userStats = {
      commits: 150,
      prs: 15,
      issues: 8,
      stars: 25,
      milestones: 5,
      currentBadges: userBadges.map(b => b.badge_id)
    }

    const newBadges = checkForNewBadges(userStats)
    
    if (newBadges.length > 0) {
      // Award the first new badge
      const badgeToAward = newBadges[0]
      setNewBadge(badgeToAward)
      setShowNotification(true)
      
      // Save to database
      await awardBadge(badgeToAward)
    }
  }

  const awardBadge = async (badge: Badge) => {
    try {
      const { error } = await supabase
        .from('user_badges')
        .insert({
          badge_id: badge.id,
          user_id: userId,
          earned_at: new Date().toISOString()
        })

      if (error) throw error
    } catch (error) {
      console.error('Error awarding badge:', error)
    }
  }

  const getBadgeIcon = (type: string) => {
    switch (type) {
      case 'commits': return GitCommit
      case 'prs': return GitPullRequest
      case 'issues': return AlertCircle
      case 'stars': return Star
      case 'milestones': return Target
      default: return Trophy
    }
  }

  const getBadgeColor = (level: string) => {
    switch (level) {
      case 'bronze': return 'from-amber-400 to-amber-600'
      case 'silver': return 'from-gray-400 to-gray-600'
      case 'gold': return 'from-yellow-400 to-yellow-600'
      case 'diamond': return 'from-blue-400 to-blue-600'
      case 'platinum': return 'from-purple-400 to-purple-600'
      default: return 'from-gray-400 to-gray-600'
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-6">
          <Trophy className="w-6 h-6 text-yellow-500" />
          <h3 className="text-lg font-semibold text-gray-900">Achievement Badges</h3>
          <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded-full">
            {userBadges.length} earned
          </span>
        </div>

        {userBadges.length === 0 ? (
          <div className="text-center py-8">
            <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No badges earned yet</p>
            <p className="text-sm text-gray-500 mt-1">Start contributing to earn your first badge!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userBadges.map((userBadge) => {
              const badge = userBadge.badge
              if (!badge) return null

              const Icon = getBadgeIcon(badge.type)
              const colorClass = getBadgeColor(badge.level)

              return (
                <div
                  key={userBadge.id}
                  className={`bg-gradient-to-br ${colorClass} rounded-lg p-4 text-white transform hover:scale-105 transition-all duration-200 cursor-pointer`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{badge.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">{badge.title}</h4>
                      <p className="text-xs opacity-90">{badge.description}</p>
                      <p className="text-xs opacity-75 mt-1">
                        Earned {new Date(userBadge.earned_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Icon className="w-5 h-5 opacity-75" />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Available Badges Preview */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Available Badges</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {BADGE_DEFINITIONS.slice(0, 8).map((badge) => {
              const isEarned = userBadges.some(ub => ub.badge_id === badge.id)
              const Icon = getBadgeIcon(badge.type)
              
              return (
                <div
                  key={badge.id}
                  className={`p-2 rounded-lg text-center ${
                    isEarned 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <div className="text-lg mb-1">{badge.icon}</div>
                  <div className="text-xs font-medium">{badge.title.split(' ')[0]}</div>
                  <div className="text-xs opacity-75">{badge.level}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Badge Notification */}
      {newBadge && (
        <BadgeNotification
          badge={newBadge}
          isVisible={showNotification}
          onClose={() => {
            setShowNotification(false)
            setNewBadge(null)
          }}
        />
      )}
    </>
  )
}
