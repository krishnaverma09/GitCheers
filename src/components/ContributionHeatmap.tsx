'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { fetchGitHubStats, GitHubStats } from '@/lib/github'
import { Calendar, TrendingUp } from 'lucide-react'

interface ContributionHeatmapProps {
  userId: string
}

interface HeatmapData {
  date: string
  count: number
}

export default function ContributionHeatmap({ userId }: ContributionHeatmapProps) {
  const [contributionData, setContributionData] = useState<HeatmapData[]>([])
  const [loading, setLoading] = useState(true)
  const [totalContributions, setTotalContributions] = useState(0)

  useEffect(() => {
    fetchContributionData()
  }, [userId])

  const fetchContributionData = async () => {
    try {
      setLoading(true)

      // For now, we'll use mock data
      // In a real implementation, you'd fetch from GitHub API
      const mockData = generateMockContributionData()
      setContributionData(mockData)
      setTotalContributions(mockData.reduce((sum, day) => sum + day.count, 0))
    } catch (error) {
      console.error('Error fetching contribution data:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateMockContributionData = (): HeatmapData[] => {
    const data: HeatmapData[] = []
    const today = new Date()
    
    // Generate data for the past year
    for (let i = 365; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      
      // Create realistic contribution patterns
      const dayOfWeek = date.getDay()
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
      const baseIntensity = isWeekend ? 0.3 : 0.7
      
      // Add some randomness and patterns
      const random = Math.random()
      const intensity = random * baseIntensity
      
      let count = 0
      if (intensity > 0.6) count = Math.floor(Math.random() * 8) + 1
      else if (intensity > 0.3) count = Math.floor(Math.random() * 3) + 1
      
      data.push({
        date: date.toISOString().split('T')[0],
        count
      })
    }
    
    return data
  }

  const getIntensityClass = (count: number) => {
    if (count === 0) return 'bg-gray-100'
    if (count <= 2) return 'bg-green-200'
    if (count <= 4) return 'bg-green-300'
    if (count <= 6) return 'bg-green-400'
    return 'bg-green-500'
  }

  const getIntensityColor = (count: number) => {
    if (count === 0) return '#f3f4f6'
    if (count <= 2) return '#bbf7d0'
    if (count <= 4) return '#86efac'
    if (count <= 6) return '#4ade80'
    return '#22c55e'
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-53 gap-1">
            {[...Array(371)].map((_, i) => (
              <div key={i} className="w-3 h-3 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Contribution Activity</h3>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <TrendingUp className="w-4 h-4" />
          <span>{totalContributions.toLocaleString()} contributions in the last year</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="grid grid-cols-53 gap-1 min-w-max">
          {contributionData.map((day, index) => (
            <div
              key={day.date}
              className="w-3 h-3 rounded-sm hover:ring-2 hover:ring-gray-300 transition-all cursor-pointer"
              style={{ backgroundColor: getIntensityColor(day.count) }}
              title={`${day.count} contributions on ${new Date(day.date).toLocaleDateString()}`}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
        <span>Less</span>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-gray-100 rounded-sm"></div>
          <div className="w-3 h-3 bg-green-200 rounded-sm"></div>
          <div className="w-3 h-3 bg-green-300 rounded-sm"></div>
          <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
          <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
        </div>
        <span>More</span>
      </div>
    </div>
  )
}
