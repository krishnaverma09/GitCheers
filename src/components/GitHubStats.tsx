'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { fetchGitHubStats, GitHubStats } from '@/lib/github'
import { GitCommit, GitPullRequest, AlertCircle, Star, Code } from 'lucide-react'

interface GitHubStatsProps {
  userId: string
}

export default function GitHubStats({ userId }: GitHubStatsProps) {
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchStats()
  }, [userId])

  const fetchStats = async () => {
    try {
      setLoading(true)
      setError(null)

      // Get user's GitHub access token from Supabase
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      // For now, we'll use mock data since we need to set up GitHub OAuth properly
      // In a real implementation, you'd get the access token from the user's session
      const mockStats: GitHubStats = {
        totalCommits: 1247,
        totalPRs: 89,
        totalIssues: 156,
        totalStars: 234,
        topLanguages: [
          { name: 'TypeScript', count: 45 },
          { name: 'JavaScript', count: 32 },
          { name: 'Python', count: 18 },
          { name: 'Go', count: 12 },
          { name: 'Rust', count: 8 }
        ],
        contributionData: generateMockContributionData()
      }

      setStats(mockStats)
    } catch (err) {
      console.error('Error fetching GitHub stats:', err)
      setError('Failed to load GitHub statistics')
    } finally {
      setLoading(false)
    }
  }

  const generateMockContributionData = () => {
    const data = []
    const today = new Date()
    for (let i = 365; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      data.push({
        date: date.toISOString().split('T')[0],
        count: Math.floor(Math.random() * 10)
      })
    }
    return data
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">GitHub Statistics</h3>
        <div className="animate-pulse space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">GitHub Statistics</h3>
        <div className="text-center py-8">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <p className="text-gray-600">{error}</p>
          <button 
            onClick={fetchStats}
            className="mt-4 text-purple-600 hover:text-purple-700 font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">GitHub Statistics</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <GitCommit className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalCommits.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Commits</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <GitPullRequest className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalPRs.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Pull Requests</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalIssues.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Issues</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <Star className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalStars.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Stars Received</p>
          </div>
        </div>
      </div>

      {/* Top Languages */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">Top Languages</h4>
        <div className="space-y-2">
          {stats.topLanguages.map((lang, index) => (
            <div key={lang.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Code className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-900">{lang.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                    style={{ width: `${(lang.count / stats.topLanguages[0].count) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 w-8 text-right">{lang.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
