// Badge system for automatic achievement detection
export interface Badge {
  id: string
  type: BadgeType
  level: BadgeLevel
  title: string
  description: string
  icon: string
  color: string
  requirements: {
    commits?: number
    prs?: number
    issues?: number
    stars?: number
    milestones?: number
  }
}

export type BadgeType = 
  | 'commits' 
  | 'prs' 
  | 'issues' 
  | 'stars' 
  | 'milestones'
  | 'streak'
  | 'community'

export type BadgeLevel = 'bronze' | 'silver' | 'gold' | 'diamond' | 'platinum'

export const BADGE_DEFINITIONS: Badge[] = [
  // Commit badges
  {
    id: 'commits-bronze',
    type: 'commits',
    level: 'bronze',
    title: '🥉 Bronze Committer',
    description: 'Made 50 commits',
    icon: '🥉',
    color: 'text-amber-600',
    requirements: { commits: 50 }
  },
  {
    id: 'commits-silver',
    type: 'commits',
    level: 'silver',
    title: '🥈 Silver Committer',
    description: 'Made 100 commits',
    icon: '🥈',
    color: 'text-gray-500',
    requirements: { commits: 100 }
  },
  {
    id: 'commits-gold',
    type: 'commits',
    level: 'gold',
    title: '🥇 Gold Committer',
    description: 'Made 200 commits',
    icon: '🥇',
    color: 'text-yellow-500',
    requirements: { commits: 200 }
  },
  {
    id: 'commits-diamond',
    type: 'commits',
    level: 'diamond',
    title: '💎 Diamond Committer',
    description: 'Made 500 commits',
    icon: '💎',
    color: 'text-blue-500',
    requirements: { commits: 500 }
  },
  {
    id: 'commits-platinum',
    type: 'commits',
    level: 'platinum',
    title: '🏆 Platinum Committer',
    description: 'Made 1000 commits',
    icon: '🏆',
    color: 'text-purple-500',
    requirements: { commits: 1000 }
  },

  // PR badges
  {
    id: 'prs-bronze',
    type: 'prs',
    level: 'bronze',
    title: '🥉 Bronze Contributor',
    description: 'Merged 10 pull requests',
    icon: '🥉',
    color: 'text-amber-600',
    requirements: { prs: 10 }
  },
  {
    id: 'prs-silver',
    type: 'prs',
    level: 'silver',
    title: '🥈 Silver Contributor',
    description: 'Merged 25 pull requests',
    icon: '🥈',
    color: 'text-gray-500',
    requirements: { prs: 25 }
  },
  {
    id: 'prs-gold',
    type: 'prs',
    level: 'gold',
    title: '🥇 Gold Contributor',
    description: 'Merged 50 pull requests',
    icon: '🥇',
    color: 'text-yellow-500',
    requirements: { prs: 50 }
  },
  {
    id: 'prs-diamond',
    type: 'prs',
    level: 'diamond',
    title: '💎 Diamond Contributor',
    description: 'Merged 100 pull requests',
    icon: '💎',
    color: 'text-blue-500',
    requirements: { prs: 100 }
  },

  // Issue badges
  {
    id: 'issues-bronze',
    type: 'issues',
    level: 'bronze',
    title: '🥉 Bronze Helper',
    description: 'Resolved 5 issues',
    icon: '🥉',
    color: 'text-amber-600',
    requirements: { issues: 5 }
  },
  {
    id: 'issues-silver',
    type: 'issues',
    level: 'silver',
    title: '🥈 Silver Helper',
    description: 'Resolved 15 issues',
    icon: '🥈',
    color: 'text-gray-500',
    requirements: { issues: 15 }
  },
  {
    id: 'issues-gold',
    type: 'issues',
    level: 'gold',
    title: '🥇 Gold Helper',
    description: 'Resolved 30 issues',
    icon: '🥇',
    color: 'text-yellow-500',
    requirements: { issues: 30 }
  },

  // Star badges
  {
    id: 'stars-bronze',
    type: 'stars',
    level: 'bronze',
    title: '🥉 Bronze Star',
    description: 'Received 10 stars',
    icon: '🥉',
    color: 'text-amber-600',
    requirements: { stars: 10 }
  },
  {
    id: 'stars-silver',
    type: 'stars',
    level: 'silver',
    title: '🥈 Silver Star',
    description: 'Received 50 stars',
    icon: '🥈',
    color: 'text-gray-500',
    requirements: { stars: 50 }
  },
  {
    id: 'stars-gold',
    type: 'stars',
    level: 'gold',
    title: '🥇 Gold Star',
    description: 'Received 100 stars',
    icon: '🥇',
    color: 'text-yellow-500',
    requirements: { stars: 100 }
  },
  {
    id: 'stars-diamond',
    type: 'stars',
    level: 'diamond',
    title: '💎 Diamond Star',
    description: 'Received 500 stars',
    icon: '💎',
    color: 'text-blue-500',
    requirements: { stars: 500 }
  },

  // Milestone badges
  {
    id: 'milestones-bronze',
    type: 'milestones',
    level: 'bronze',
    title: '🥉 Bronze Achiever',
    description: 'Created 3 milestones',
    icon: '🥉',
    color: 'text-amber-600',
    requirements: { milestones: 3 }
  },
  {
    id: 'milestones-silver',
    type: 'milestones',
    level: 'silver',
    title: '🥈 Silver Achiever',
    description: 'Created 10 milestones',
    icon: '🥈',
    color: 'text-gray-500',
    requirements: { milestones: 10 }
  },
  {
    id: 'milestones-gold',
    type: 'milestones',
    level: 'gold',
    title: '🥇 Gold Achiever',
    description: 'Created 25 milestones',
    icon: '🥇',
    color: 'text-yellow-500',
    requirements: { milestones: 25 }
  },

  // Special badges
  {
    id: 'streak-7',
    type: 'streak',
    level: 'bronze',
    title: '🔥 7-Day Streak',
    description: 'Contributed for 7 consecutive days',
    icon: '🔥',
    color: 'text-red-500',
    requirements: { commits: 7 }
  },
  {
    id: 'streak-30',
    type: 'streak',
    level: 'silver',
    title: '🔥 30-Day Streak',
    description: 'Contributed for 30 consecutive days',
    icon: '🔥',
    color: 'text-red-500',
    requirements: { commits: 30 }
  },
  {
    id: 'community-helper',
    type: 'community',
    level: 'gold',
    title: '🤝 Community Helper',
    description: 'Helped build the community',
    icon: '🤝',
    color: 'text-green-500',
    requirements: { prs: 20, issues: 10 }
  }
]

export function checkForNewBadges(userStats: {
  commits: number
  prs: number
  issues: number
  stars: number
  milestones: number
  currentBadges: string[]
}): Badge[] {
  const newBadges: Badge[] = []

  for (const badge of BADGE_DEFINITIONS) {
    // Skip if user already has this badge
    if (userStats.currentBadges.includes(badge.id)) continue

    // Check if user meets requirements
    const requirements = badge.requirements
    let meetsRequirements = true

    if (requirements.commits && userStats.commits < requirements.commits) meetsRequirements = false
    if (requirements.prs && userStats.prs < requirements.prs) meetsRequirements = false
    if (requirements.issues && userStats.issues < requirements.issues) meetsRequirements = false
    if (requirements.stars && userStats.stars < requirements.stars) meetsRequirements = false
    if (requirements.milestones && userStats.milestones < requirements.milestones) meetsRequirements = false

    if (meetsRequirements) {
      newBadges.push(badge)
    }
  }

  return newBadges
}

export function getBadgeById(id: string): Badge | undefined {
  return BADGE_DEFINITIONS.find(badge => badge.id === id)
}

export function getBadgesByType(type: BadgeType): Badge[] {
  return BADGE_DEFINITIONS.filter(badge => badge.type === type)
}
