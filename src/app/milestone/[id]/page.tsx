'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase, Milestone } from '@/lib/supabase'
import { Star, GitCommit, GitPullRequest, Calendar, Target, Share2, Copy, Check } from 'lucide-react'
import Link from 'next/link'

export default function MilestonePage() {
  const params = useParams()
  const [milestone, setMilestone] = useState<Milestone | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchMilestone(params.id as string)
    }
  }, [params.id])

  const fetchMilestone = async (id: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('milestones')
        .select(`
          *,
          user:users(*)
        `)
        .eq('id', id)
        .single()

      if (error) throw error
      setMilestone(data)
    } catch (error) {
      console.error('Error fetching milestone:', error)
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

  const typeIcons = {
    stars: Star,
    commits: GitCommit,
    prs: GitPullRequest,
    issues: GitCommit,
    anniversary: Calendar,
    custom: Target,
  }

  const typeColors = {
    stars: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    commits: 'bg-green-100 text-green-800 border-green-200',
    prs: 'bg-blue-100 text-blue-800 border-blue-200',
    issues: 'bg-orange-100 text-orange-800 border-orange-200',
    anniversary: 'bg-purple-100 text-purple-800 border-purple-200',
    custom: 'bg-gray-100 text-gray-800 border-gray-200',
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!milestone) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Milestone not found</h1>
          <Link href="/" className="text-purple-600 hover:text-purple-700">
            Go back home
          </Link>
        </div>
      </div>
    )
  }

  const Icon = typeIcons[milestone.type as keyof typeof typeIcons]
  const progress = milestone.target_value ? (milestone.current_value / milestone.target_value) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Milestone Celebrations</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Milestone Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${typeColors[milestone.type as keyof typeof typeColors]}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{milestone.title}</h1>
                  <p className="text-gray-600 mt-1">{milestone.description}</p>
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

            {/* Progress */}
            {milestone.target_value && (
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{milestone.current_value.toLocaleString()}</span>
                  <span>{milestone.target_value.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${
                      milestone.achieved ? 'bg-green-500' : 'bg-purple-500'
                    }`}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Status */}
            <div className="flex items-center space-x-4 mb-6">
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                milestone.achieved 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {milestone.achieved ? '✅ Achieved' : '🎯 In Progress'}
              </div>
              
              {milestone.deadline && (
                <div className="text-sm text-gray-600">
                  Deadline: {new Date(milestone.deadline).toLocaleDateString()}
                </div>
              )}
            </div>

            {/* Repository Link */}
            {milestone.repository_url && (
              <div className="mb-6">
                <a 
                  href={milestone.repository_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
                >
                  <span>View Repository</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            )}

            {/* User Info */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-center space-x-3">
                <img 
                  src={milestone.user?.avatar_url || '/default-avatar.png'} 
                  alt="User" 
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    {milestone.user?.full_name || milestone.user?.github_username}
                  </p>
                  <p className="text-sm text-gray-600">
                    Created {new Date(milestone.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <Link 
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
          >
            <Star className="w-5 h-5" />
            <span>Create Your Own Milestone</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
