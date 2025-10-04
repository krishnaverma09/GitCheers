'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Trophy, Medal, Award, Star, GitCommit, GitPullRequest, Users } from 'lucide-react'
import Link from 'next/link'

interface LeaderboardUser {
  id: string
  github_username: string
  avatar_url: string
  full_name: string
  total_commits: number
  total_prs: number
  total_stars: number
  total_milestones: number
  rank: number
}

export default function LeaderboardPage() {
  const [users, setUsers] = useState<LeaderboardUser[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<'commits' | 'prs' | 'stars' | 'milestones'>('commits')

  useEffect(() => {
    fetchLeaderboard()
  }, [sortBy])

  const fetchLeaderboard = async () => {
    try {
      setLoading(true)
      
      // For now, we'll use mock data
      // In a real implementation, you'd fetch from Supabase with proper aggregation
      const mockUsers: LeaderboardUser[] = [
        {
          id: '1',
          github_username: 'alexchen',
          avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
          full_name: 'Alex Chen',
          total_commits: 2847,
          total_prs: 156,
          total_stars: 234,
          total_milestones: 12,
          rank: 1
        },
        {
          id: '2',
          github_username: 'sarahdev',
          avatar_url: 'https://avatars.githubusercontent.com/u/2?v=4',
          full_name: 'Sarah Johnson',
          total_commits: 2156,
          total_prs: 134,
          total_stars: 189,
          total_milestones: 8,
          rank: 2
        },
        {
          id: '3',
          github_username: 'mikecoder',
          avatar_url: 'https://avatars.githubusercontent.com/u/3?v=4',
          full_name: 'Mike Rodriguez',
          total_commits: 1987,
          total_prs: 98,
          total_stars: 156,
          total_milestones: 15,
          rank: 3
        },
        {
          id: '4',
          github_username: 'emilyhack',
          avatar_url: 'https://avatars.githubusercontent.com/u/4?v=4',
          full_name: 'Emily Hack',
          total_commits: 1756,
          total_prs: 87,
          total_stars: 123,
          total_milestones: 6,
          rank: 4
        },
        {
          id: '5',
          github_username: 'davidbuild',
          avatar_url: 'https://avatars.githubusercontent.com/u/5?v=4',
          full_name: 'David Builder',
          total_commits: 1643,
          total_prs: 76,
          total_stars: 98,
          total_milestones: 9,
          rank: 5
        }
      ]

      // Sort by selected criteria
      const sortedUsers = mockUsers.sort((a, b) => {
        switch (sortBy) {
          case 'commits': return b.total_commits - a.total_commits
          case 'prs': return b.total_prs - a.total_prs
          case 'stars': return b.total_stars - a.total_stars
          case 'milestones': return b.total_milestones - a.total_milestones
          default: return a.rank - b.rank
        }
      })

      // Update ranks
      const rankedUsers = sortedUsers.map((user, index) => ({
        ...user,
        rank: index + 1
      }))

      setUsers(rankedUsers)
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-6 h-6 text-yellow-500" />
      case 2: return <Medal className="w-6 h-6 text-gray-400" />
      case 3: return <Award className="w-6 h-6 text-amber-600" />
      default: return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-500">#{rank}</span>
    }
  }

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600'
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500'
      case 3: return 'bg-gradient-to-r from-amber-400 to-amber-600'
      default: return 'bg-gray-100'
    }
  }

  const getSortValue = (user: LeaderboardUser) => {
    switch (sortBy) {
      case 'commits': return user.total_commits
      case 'prs': return user.total_prs
      case 'stars': return user.total_stars
      case 'milestones': return user.total_milestones
      default: return 0
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    )
  }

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
            
            <Link 
              href="/dashboard"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🏆 Community Leaderboard
          </h1>
          <p className="text-xl text-gray-600">
            Top contributors making a difference in open source
          </p>
        </div>

        {/* Sort Options */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-2 shadow-sm">
            <div className="flex space-x-1">
              {[
                { key: 'commits', label: 'Commits', icon: GitCommit },
                { key: 'prs', label: 'PRs', icon: GitPullRequest },
                { key: 'stars', label: 'Stars', icon: Star },
                { key: 'milestones', label: 'Milestones', icon: Trophy }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setSortBy(key as any)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    sortBy === key
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6">
            <div className="space-y-4">
              {users.map((user, index) => (
                <div
                  key={user.id}
                  className={`flex items-center space-x-4 p-4 rounded-xl transition-all hover:shadow-md ${
                    index < 3 ? 'bg-gradient-to-r from-purple-50 to-pink-50' : 'hover:bg-gray-50'
                  }`}
                >
                  {/* Rank */}
                  <div className="flex-shrink-0">
                    {getRankIcon(user.rank)}
                  </div>

                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <img 
                      src={user.avatar_url} 
                      alt={user.full_name}
                      className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                    />
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {user.full_name}
                    </h3>
                    <p className="text-sm text-gray-600">@{user.github_username}</p>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="flex items-center space-x-1">
                        <GitCommit className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">
                          {user.total_commits.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">Commits</p>
                    </div>

                    <div className="text-center">
                      <div className="flex items-center space-x-1">
                        <GitPullRequest className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">
                          {user.total_prs.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">PRs</p>
                    </div>

                    <div className="text-center">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm font-medium text-gray-900">
                          {user.total_stars.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">Stars</p>
                    </div>

                    <div className="text-center">
                      <div className="flex items-center space-x-1">
                        <Trophy className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium text-gray-900">
                          {user.total_milestones.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">Milestones</p>
                    </div>
                  </div>

                  {/* Sort Value Highlight */}
                  <div className="flex-shrink-0">
                    <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                      index < 3 ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {getSortValue(user).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Want to join the leaderboard?
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Start contributing and track your milestones to climb the ranks!
          </p>
          <Link 
            href="/"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105"
          >
            <Users className="w-6 h-6" />
            <span>Get Started</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
