'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { getBadgeById, Badge } from '@/lib/badges'
import { Trophy, Star, GitCommit, GitPullRequest, AlertCircle, Target, Share2, Copy, Check } from 'lucide-react'
import Link from 'next/link'

export default function BadgePage() {
  const params = useParams()
  const [badge, setBadge] = useState<Badge | null>(null)
  const [userBadge, setUserBadge] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchBadgeData(params.id as string)
    }
  }, [params.id])

  const fetchBadgeData = async (badgeId: string) => {
    try {
      setLoading(true)
      
      // Get badge definition
      const badgeDefinition = getBadgeById(badgeId)
      if (!badgeDefinition) {
        throw new Error('Badge not found')
      }
      setBadge(badgeDefinition)

      // Get user badge data (if any)
      const { data, error } = await supabase
        .from('user_badges')
        .select(`
          *,
          user:users(*)
        `)
        .eq('badge_id', badgeId)
        .single()

      if (data) {
        setUserBadge(data)
      }
    } catch (error) {
      console.error('Error fetching badge:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!badge) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Badge not found</h1>
          <Link href="/" className="text-purple-600 hover:text-purple-700">
            Go back home
          </Link>
        </div>
      </div>
    )
  }

  const Icon = getBadgeIcon(badge.type)
  const colorClass = getBadgeColor(badge.level)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Milestone Celebrations</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Badge Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className={`w-20 h-20 bg-gradient-to-br ${colorClass} rounded-2xl flex items-center justify-center text-4xl shadow-lg`}>
                  {badge.icon}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{badge.title}</h1>
                  <p className="text-gray-600 mt-1">{badge.description}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium bg-${badge.level === 'bronze' ? 'amber' : badge.level === 'silver' ? 'gray' : badge.level === 'gold' ? 'yellow' : badge.level === 'diamond' ? 'blue' : 'purple'}-100 text-${badge.level === 'bronze' ? 'amber' : badge.level === 'silver' ? 'gray' : badge.level === 'gold' ? 'yellow' : badge.level === 'diamond' ? 'blue' : 'purple'}-800`}>
                      {badge.level.charAt(0).toUpperCase() + badge.level.slice(1)}
                    </div>
                    <div className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                      {badge.type.charAt(0).toUpperCase() + badge.type.slice(1)}
                    </div>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleShare}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Share'}</span>
              </button>
            </div>

            {/* Requirements */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
              <div className="space-y-2">
                {badge.requirements.commits && (
                  <div className="flex items-center space-x-2">
                    <GitCommit className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">
                      {badge.requirements.commits} commits
                    </span>
                  </div>
                )}
                {badge.requirements.prs && (
                  <div className="flex items-center space-x-2">
                    <GitPullRequest className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-gray-700">
                      {badge.requirements.prs} pull requests
                    </span>
                  </div>
                )}
                {badge.requirements.issues && (
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                    <span className="text-sm text-gray-700">
                      {badge.requirements.issues} issues resolved
                    </span>
                  </div>
                )}
                {badge.requirements.stars && (
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm text-gray-700">
                      {badge.requirements.stars} stars received
                    </span>
                  </div>
                )}
                {badge.requirements.milestones && (
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-purple-600" />
                    <span className="text-sm text-gray-700">
                      {badge.requirements.milestones} milestones created
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* User Info (if earned) */}
            {userBadge && (
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Earned by</h3>
                <div className="flex items-center space-x-3">
                  <img 
                    src={userBadge.user?.avatar_url || '/default-avatar.png'} 
                    alt="User" 
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      {userBadge.user?.full_name || userBadge.user?.github_username}
                    </p>
                    <p className="text-sm text-gray-600">
                      Earned {new Date(userBadge.earned_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Not Earned Yet */}
            {!userBadge && (
              <div className="border-t border-gray-200 pt-6">
                <div className="text-center py-8">
                  <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">This badge hasn't been earned yet</h3>
                  <p className="text-gray-600 mb-4">Be the first to earn this achievement!</p>
                  <Link 
                    href="/"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
                  >
                    <Star className="w-5 h-5" />
                    <span>Start Contributing</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <Link 
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
          >
            <Trophy className="w-5 h-5" />
            <span>View All Badges</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
