'use client'

import { useEffect, useState } from 'react'
import { Celebration, supabase } from '@/lib/supabase'
import { Heart, MessageCircle, Users } from 'lucide-react'
import ConfettiAnimation from './ConfettiAnimation'

export default function CelebrationFeed() {
  const [celebrations, setCelebrations] = useState<Celebration[]>([])
  const [loading, setLoading] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    fetchCelebrations()

    // Set up real-time subscription
    const subscription = supabase
      .channel('celebrations')
      .on('postgres_changes', 
        { event: 'INSERT', schema: 'public', table: 'celebrations' },
        (payload) => {
          const newCelebration = payload.new as Celebration
          setCelebrations(prev => [newCelebration, ...prev])
          setShowConfetti(true)
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const fetchCelebrations = async () => {
    try {
      const { data, error } = await supabase
        .from('celebrations')
        .select(`
          *,
          milestone:milestones(*)
        `)
        .order('created_at', { ascending: false })
        .limit(20)

      if (error) throw error
      setCelebrations(data || [])
    } catch (error) {
      console.error('Error fetching celebrations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleConfettiComplete = () => {
    setShowConfetti(false)
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-lg h-24"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <ConfettiAnimation trigger={showConfetti} onComplete={handleConfettiComplete} />
      
      {celebrations.length === 0 ? (
        <div className="text-center py-12">
          <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No celebrations yet</h3>
          <p className="text-gray-600">Be the first to celebrate a milestone!</p>
        </div>
      ) : (
        celebrations.map((celebration) => (
          <div key={celebration.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-gray-900">
                    {celebration.milestone?.title}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(celebration.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700 mb-3">{celebration.message}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>Community celebration</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
