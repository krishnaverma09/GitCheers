'use client'

import { useState } from 'react'
import { X, Calendar, Target, Star, GitCommit, GitPullRequest, Code } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface MilestoneModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

const milestoneTypes = [
  { value: 'commits', label: 'Commits', icon: GitCommit, color: 'text-green-600' },
  { value: 'prs', label: 'Pull Requests', icon: GitPullRequest, color: 'text-blue-600' },
  { value: 'issues', label: 'Issues', icon: Code, color: 'text-orange-600' },
  { value: 'stars', label: 'Stars', icon: Star, color: 'text-yellow-600' },
  { value: 'custom', label: 'Custom', icon: Target, color: 'text-purple-600' },
]

export default function MilestoneModal({ isOpen, onClose, onSuccess }: MilestoneModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'commits' as const,
    target_value: '',
    deadline: '',
    repository_url: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      const milestoneData = {
        title: formData.title,
        description: formData.description,
        type: formData.type,
        target_value: formData.target_value ? parseInt(formData.target_value) : null,
        deadline: formData.deadline || null,
        repository_url: formData.repository_url || null,
        user_id: user.id
      }

      const { error } = await supabase
        .from('milestones')
        .insert(milestoneData)

      if (error) throw error

      onSuccess()
      onClose()
      setFormData({
        title: '',
        description: '',
        type: 'commits',
        target_value: '',
        deadline: '',
        repository_url: ''
      })
    } catch (error) {
      console.error('Error creating milestone:', error)
      alert('Failed to create milestone. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Create New Milestone</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Reach 1000 commits"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
                placeholder="Describe your milestone goal..."
              />
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Type *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {milestoneTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, type: type.value as any })}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        formData.type === type.value
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mx-auto mb-1 ${type.color}`} />
                      <span className="text-sm font-medium">{type.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Target Value */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Number
              </label>
              <input
                type="number"
                value={formData.target_value}
                onChange={(e) => setFormData({ ...formData, target_value: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., 1000"
              />
            </div>

            {/* Deadline */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Deadline
              </label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Repository URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Repository URL
              </label>
              <input
                type="url"
                value={formData.repository_url}
                onChange={(e) => setFormData({ ...formData, repository_url: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="https://github.com/username/repo"
              />
            </div>

            {/* Submit Button */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !formData.title}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Creating...' : 'Create Milestone'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
