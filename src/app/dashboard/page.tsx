'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase, Milestone } from '@/lib/supabase'
import MilestoneCard from '@/components/MilestoneCard'
import MilestoneModal from '@/components/MilestoneModal'
import CelebrationFeed from '@/components/CelebrationFeed'
import GitHubStats from '@/components/GitHubStats'
import ContributionHeatmap from '@/components/ContributionHeatmap'
import DarkModeToggle from '@/components/DarkModeToggle'
import { Plus, Star, GitCommit, GitPullRequest, Calendar, LogOut, Trophy } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const { user, loading, signOut } = useAuth()
  const [milestones, setMilestones] = useState<Milestone[]>([])
  const [loadingMilestones, setLoadingMilestones] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isMilestoneModalOpen, setIsMilestoneModalOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/')
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchMilestones()
      setupRealtimeSubscription()
    }
  }, [user])

  const fetchMilestones = async () => {
    try {
      const { data, error } = await supabase
        .from('milestones')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setMilestones(data || [])
    } catch (error) {
        if (error instanceof Error) {
          console.error('Error message:', error.message)
          console.error('Stack trace:', error.stack)
        } else {
          console.error('Error details:', JSON.stringify(error, null, 2))
        }
    } finally {
      setLoadingMilestones(false)
    }
  }

  const setupRealtimeSubscription = () => {
    const subscription = supabase
      .channel('milestones')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'milestones' },
        () => {
          fetchMilestones()
        }
      )
      .subscribe()

    return () => subscription.unsubscribe()
  }

  const handleCelebrate = (milestone: Milestone) => {
    setShowConfetti(true)
    // Add celebration logic here
    setTimeout(() => setShowConfetti(false), 3000)
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  const handleMilestoneSuccess = () => {
    fetchMilestones()
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  if (loading || loadingMilestones) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const achievedMilestones = milestones.filter(m => m.achieved)
  const activeMilestones = milestones.filter(m => !m.achieved)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Navigation */}
      <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">Milestone Celebrations</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <DarkModeToggle />
              <div className="flex items-center space-x-2">
                <img 
                  src={user.user_metadata?.avatar_url} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user.user_metadata?.full_name || user.user_metadata?.user_name}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Sign out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Achieved</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{achievedMilestones.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <GitCommit className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{activeMilestones.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{milestones.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Milestones */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Active Milestones</h2>
                <button 
                  onClick={() => setIsMilestoneModalOpen(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Milestone</span>
                </button>
              </div>
              
              {activeMilestones.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No active milestones</h3>
                  <p className="text-gray-600 mb-4">Create your first milestone to start tracking your achievements!</p>
                  <button 
                    onClick={() => setIsMilestoneModalOpen(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
                  >
                    Create Milestone
                  </button>
                </div>
              ) : (
                <div className="grid gap-6">
                  {activeMilestones.map((milestone) => (
                    <MilestoneCard 
                      key={milestone.id} 
                      milestone={milestone} 
                      onCelebrate={handleCelebrate}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Achieved Milestones */}
            {achievedMilestones.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Achieved Milestones</h2>
                <div className="grid gap-6">
                  {achievedMilestones.map((milestone) => (
                    <MilestoneCard 
                      key={milestone.id} 
                      milestone={milestone} 
                      onCelebrate={handleCelebrate}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* GitHub Stats */}
            <GitHubStats userId={user.id} />

            {/* Contribution Heatmap */}
            <ContributionHeatmap userId={user.id} />

            {/* Celebration Feed */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Celebrations</h2>
              <CelebrationFeed />
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">Quick Actions</h3>
              <div className="space-y-3">
                <Link 
                  href="/badges"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-yellow-600" />
                  </div>
                  <span className="font-medium">View Badges</span>
                </Link>
                
                <Link 
                  href="/leaderboard"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="font-medium">Leaderboard</span>
                </Link>
                
                <button 
                  onClick={() => setIsMilestoneModalOpen(true)}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <GitCommit className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-medium">Create Milestone</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Milestone Modal */}
      <MilestoneModal
        isOpen={isMilestoneModalOpen}
        onClose={() => setIsMilestoneModalOpen(false)}
        onSuccess={handleMilestoneSuccess}
      />
    </div>
  )
}
