export interface GitHubStats {
  repos: number;
  stars: number;
  followers: number;
  following: number;
}

export interface RecentCommit {
  repo: string;
  message: string;
  date: string;
  url: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubProfile {
  username: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  url: string;
}

const CONTRIBUTIONS_QUERY = `
  query($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
            }
          }
        }
      }
    }
  }
`;

export async function fetchGitHubProfile(username: string): Promise<GitHubProfile> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`https://api.github.com/users/${username}`, { headers });
    if (!res.ok) throw new Error('Failed to fetch profile');
    const data = await res.json();

    return {
      username: data.login,
      name: data.name,
      bio: data.bio,
      avatarUrl: data.avatar_url,
      url: data.html_url,
    };
  } catch (error) {
    console.error('GitHub profile error:', error);
    throw error;
  }
}

export async function fetchGitHubStats(username: string): Promise<GitHubStats> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const userRes = await fetch(`https://api.github.com/users/${username}`, { headers });
    if (!userRes.ok) throw new Error('Failed to fetch user');
    const userData = await userRes.json();

    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`, { headers });
    if (!reposRes.ok) throw new Error('Failed to fetch repos');
    const reposData = await reposRes.json();

    const totalStars = reposData.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0);

    return {
      repos: userData.public_repos,
      stars: totalStars,
      followers: userData.followers,
      following: userData.following,
    };
  } catch (error) {
    console.error('GitHub API error:', error);
    throw error;
  }
}

export async function fetchRecentCommits(username: string): Promise<RecentCommit[]> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`https://api.github.com/users/${username}/events/public?per_page=10`, { headers });
    if (!res.ok) throw new Error('Failed to fetch events');
    const events = await res.json();

    const commits: RecentCommit[] = [];

    for (const event of events) {
      if (event.type === 'PushEvent' && event.payload.commits) {
        for (const commit of event.payload.commits) {
          commits.push({
            repo: event.repo.name.replace(`${username}/`, ''),
            message: commit.message.length > 50
              ? commit.message.substring(0, 50) + '...'
              : commit.message,
            date: event.created_at,
            url: `https://github.com/${event.repo.name}/commit/${commit.sha}`,
          });
          if (commits.length >= 5) break;
        }
      }
      if (commits.length >= 5) break;
    }

    return commits;
  } catch (error) {
    console.error('GitHub events error:', error);
    throw error;
  }
}

export async function fetchContributionGraph(username: string): Promise<ContributionDay[]> {
  try {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      console.warn('No GitHub token, using fallback data');
      return generateFallbackContributions();
    }

    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: { username },
      }),
    });

    if (!res.ok) throw new Error('GraphQL request failed');

    const data = await res.json();

    if (data.errors) {
      console.error('GraphQL errors:', data.errors);
      throw new Error(data.errors[0].message);
    }

    const weeks = data.data.user.contributionsCollection.contributionCalendar.weeks;
    const days: ContributionDay[] = [];

    for (const week of weeks) {
      for (const day of week.contributionDays) {
        days.push({
          date: day.date,
          count: day.contributionCount,
          level: getLevel(day.contributionCount),
        });
      }
    }

    return days;
  } catch (error) {
    console.error('Contribution graph error:', error);
    return generateFallbackContributions();
  }
}

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

function generateFallbackContributions(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const now = new Date();

  for (let i = 364; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const rand = Math.random();
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (rand > 0.7) level = 1;
    if (rand > 0.85) level = 2;
    if (rand > 0.95) level = 3;
    if (rand > 0.98) level = 4;

    days.push({
      date: date.toISOString().split('T')[0],
      count: level * Math.floor(Math.random() * 5),
      level,
    });
  }

  return days;
}

export function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return `${Math.floor(seconds / 604800)}w ago`;
}