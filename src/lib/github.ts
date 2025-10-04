// GitHub API integration for fetching user statistics
export interface GitHubStats {
  totalCommits: number
  totalPRs: number
  totalIssues: number
  totalStars: number
  topLanguages: Array<{ name: string; count: number }>
  contributionData: Array<{ date: string; count: number }>
}

export interface GitHubUser {
  login: string
  name: string
  avatar_url: string
  public_repos: number
  followers: number
  following: number
}

// GitHub GraphQL queries
export const GITHUB_STATS_QUERY = `
  query GetUserStats($username: String!) {
    user(login: $username) {
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
      repositories(first: 100, orderBy: {field: STARGAZERS, direction: DESC}) {
        nodes {
          stargazerCount
          languages(first: 10) {
            nodes {
              name
            }
          }
        }
      }
    }
  }
`

export const GITHUB_USER_QUERY = `
  query GetUser($username: String!) {
    user(login: $username) {
      login
      name
      avatarUrl
      repositories {
        totalCount
      }
      followers {
        totalCount
      }
      following {
        totalCount
      }
    }
  }
`

// Fetch GitHub stats using the GitHub API
export async function fetchGitHubStats(accessToken: string, username: string): Promise<GitHubStats> {
  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: GITHUB_STATS_QUERY,
        variables: { username }
      })
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const data = await response.json()
    
    if (data.errors) {
      throw new Error(`GraphQL errors: ${JSON.stringify(data.errors)}`)
    }

    const user = data.data.user
    if (!user) {
      throw new Error('User not found')
    }

    // Process contribution data
    const contributionData: Array<{ date: string; count: number }> = []
    user.contributionsCollection.contributionCalendar.weeks.forEach((week: any) => {
      week.contributionDays.forEach((day: any) => {
        contributionData.push({
          date: day.date,
          count: day.contributionCount
        })
      })
    })

    // Process language data
    const languageMap = new Map<string, number>()
    user.repositories.nodes.forEach((repo: any) => {
      repo.languages.nodes.forEach((lang: any) => {
        const current = languageMap.get(lang.name) || 0
        languageMap.set(lang.name, current + 1)
      })
    })

    const topLanguages = Array.from(languageMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    return {
      totalCommits: user.contributionsCollection.totalCommitContributions,
      totalPRs: user.contributionsCollection.totalPullRequestContributions,
      totalIssues: user.contributionsCollection.totalIssueContributions,
      totalStars: user.repositories.nodes.reduce((sum: number, repo: any) => sum + repo.stargazerCount, 0),
      topLanguages,
      contributionData
    }
  } catch (error) {
    console.error('Error fetching GitHub stats:', error)
    throw error
  }
}

// Fetch basic user info
export async function fetchGitHubUser(accessToken: string, username: string): Promise<GitHubUser> {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching GitHub user:', error)
    throw error
  }
}
