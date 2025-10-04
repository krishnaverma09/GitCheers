'use client'

import { Milestone } from '@/lib/supabase'
import { Star, GitCommit, GitPullRequest, Calendar, Target } from 'lucide-react'

interface MilestoneCardProps {
  milestone: Milestone
  onCelebrate?: (milestone: Milestone) => void
}

const typeIcons = {
  stars: Star,
  commits: GitCommit,
  prs: GitPullRequest,
  anniversary: Calendar,
  custom: Target,
}

const typeColors = {
  stars: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  commits: 'bg-green-100 text-green-800 border-green-200',
  prs: 'bg-blue-100 text-blue-800 border-blue-200',
  anniversary: 'bg-purple-100 text-purple-800 border-purple-200',
  custom: 'bg-gray-100 text-gray-800 border-gray-200',
}

export default function MilestoneCard({ milestone, onCelebrate }: MilestoneCardProps) {
  const Icon = typeIcons[milestone.type]
  const progress = (milestone.current_value / milestone.target_value) * 100
  const isAchieved = milestone.achieved

  return (
    <div className={`rounded-xl border-2 p-6 transition-all duration-300 hover:shadow-lg ${
      isAchieved 
        ? 'border-green-300 bg-green-50' 
        : 'border-gray-200 bg-white hover:border-gray-300'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${typeColors[milestone.type]}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{milestone.title}</h3>
            <p className="text-sm text-gray-600">{milestone.description}</p>
          </div>
        </div>
        {isAchieved && (
          <div className="flex items-center space-x-1 text-green-600">
            <span className="text-sm font-medium">Achieved!</span>
            <span className="text-lg">🎉</span>
          </div>
        )}
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{milestone.current_value.toLocaleString()}</span>
          <span>{milestone.target_value.toLocaleString()}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${
              isAchieved ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      {milestone.repository_url && (
        <div className="mb-4">
          <a 
            href={milestone.repository_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-800 underline"
          >
            View Repository →
          </a>
        </div>
      )}

      {isAchieved && onCelebrate && (
        <button
          onClick={() => onCelebrate(milestone)}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium py-2 px-4 rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
        >
          🎉 Celebrate This Achievement!
        </button>
      )}
    </div>
  )
}
