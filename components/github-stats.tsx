'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, GitCommit, FolderGit2, Star, Users, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/card';
import {
  fetchGitHubStats,
  fetchRecentCommits,
  fetchContributionGraph,
  fetchGitHubProfile,
  timeAgo,
  GitHubStats,
  RecentCommit,
  ContributionDay,
  GitHubProfile,
} from '@/lib/github';

const GITHUB_USERNAME = 'Gabriell-hyck';

const PIXEL_COLORS: Record<number, string> = {
  0: 'bg-muted',
  1: 'bg-retro-lightgreen/40',
  2: 'bg-retro-green/60',
  3: 'bg-retro-green/80',
  4: 'bg-retro-green',
};

export function GitHubStatsComponent() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [commits, setCommits] = useState<RecentCommit[]>([]);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [profileData, statsData, commitsData, contribData] = await Promise.all([
          fetchGitHubProfile(GITHUB_USERNAME),
          fetchGitHubStats(GITHUB_USERNAME),
          fetchRecentCommits(GITHUB_USERNAME),
          fetchContributionGraph(GITHUB_USERNAME),
        ]);
        setProfile(profileData);
        setStats(statsData);
        setCommits(commitsData);
        setContributions(contribData);
      } catch (err) {
        setError('Unable to fetch GitHub data.');
        console.error('GitHub fetch error:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const recentContributions = contributions.slice(-140);
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < recentContributions.length; i += 7) {
    weeks.push(recentContributions.slice(i, i + 7));
  }

  if (loading) {
    return (
      <Card className="pixel-card p-6">
        <div className="text-center py-8">
          <div className="pixel-spinner mx-auto mb-4">
            <div /><div /><div />
            <div /><div /><div />
            <div /><div /><div />
          </div>
          <p className="font-pixel text-xs text-muted-foreground">
            FETCHING GITHUB DATA...
          </p>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="pixel-card p-6">
        <div className="text-center py-8 pixel-border-sm p-4">
          <p className="font-pixel text-xs text-destructive mb-2">ERROR</p>
          <p className="font-retro text-lg text-muted-foreground">{error}</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="pixel-card overflow-hidden">
      {/* GitHub Banner - Dari file lokal */}
      <div className="relative h-32 md:h-40 w-full bg-muted">
        <img
          src="/github/github-banner.gif"
          alt="GitHub banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
        {/* Scanline */}
        <div className="absolute inset-0 scanlines opacity-20" />
      </div>

      <div className="p-6">
        {/* GitHub Profile Header - Overlap banner */}
        {profile && (
          <div className="flex items-center gap-4 mb-6 -mt-16 relative z-10">
            {/* Avatar */}
            <div className="relative w-16 h-16 pixel-border-sm overflow-hidden bg-muted shrink-0 ring-4 ring-card">
              <img
                src={profile.avatarUrl}
                alt={profile.username}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-card" />
              <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-card" />
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 bg-card" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-card" />
            </div>
            
            {/* Info */}
            <div className="min-w-0 flex-1 pt-8">
              <div className="flex items-center gap-2 mb-1">
                <Github className="h-4 w-4 text-foreground shrink-0" />
                <h3 className="font-pixel text-sm text-foreground truncate">
                  {profile.username}
                </h3>
              </div>
              {profile.name && (
                <p className="font-retro text-lg text-muted-foreground truncate">
                  {profile.name}
                </p>
              )}
              {profile.bio && (
                <p className="font-retro text-sm text-muted-foreground truncate mt-0.5">
                  {profile.bio}
                </p>
              )}
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-1 font-pixel text-[8px] text-primary hover:text-accent transition-colors"
              >
                <ExternalLink className="h-2 w-2" />
                VIEW PROFILE
              </a>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="pixel-border-sm p-3 text-center hover:shadow-pixel-sm transition-all">
            <FolderGit2 className="h-5 w-5 mx-auto mb-1 text-primary" />
            <p className="font-pixel text-lg text-foreground">{stats?.repos || 0}</p>
            <p className="font-pixel text-[8px] text-muted-foreground">REPOS</p>
          </div>

          <div className="pixel-border-sm p-3 text-center hover:shadow-pixel-sm transition-all">
            <Star className="h-5 w-5 mx-auto mb-1 text-accent" />
            <p className="font-pixel text-lg text-foreground">{stats?.stars || 0}</p>
            <p className="font-pixel text-[8px] text-muted-foreground">STARS</p>
          </div>

          <div className="pixel-border-sm p-3 text-center hover:shadow-pixel-sm transition-all">
            <Users className="h-5 w-5 mx-auto mb-1 text-secondary" />
            <p className="font-pixel text-lg text-foreground">{stats?.followers || 0}</p>
            <p className="font-pixel text-[8px] text-muted-foreground">FOLLOWERS</p>
          </div>
        </div>

        {/* Pixel Contribution Graph */}
        <div className="mb-6">
          <h4 className="font-pixel text-[10px] text-foreground mb-2">
            CONTRIBUTIONS (LAST 20 WEEKS)
          </h4>
          <div className="pixel-border-sm p-2 overflow-x-auto">
            <div className="flex gap-1 justify-start min-w-max">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, dayIndex) => (
                    <motion.div
                      key={`${weekIndex}-${dayIndex}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (weekIndex * 7 + dayIndex) * 0.002 }}
                      className={`w-2.5 h-2.5 ${PIXEL_COLORS[day.level]}`}
                      title={`${day.date}: ${day.count} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 justify-end">
            <span className="font-pixel text-[6px] text-muted-foreground">LESS</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div key={level} className={`w-2 h-2 ${PIXEL_COLORS[level]}`} />
            ))}
            <span className="font-pixel text-[6px] text-muted-foreground">MORE</span>
          </div>
        </div>

        {/* Recent Commits */}
        {commits.length > 0 && (
          <div>
            <h4 className="font-pixel text-xs text-foreground mb-3 flex items-center gap-1">
              <GitCommit className="h-3 w-3" />
              RECENT COMMITS
            </h4>
            <div className="space-y-2">
              {commits.map((commit, index) => (
                <motion.a
                  key={index}
                  href={commit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="pixel-border-sm p-2 block hover:shadow-pixel-sm transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-pixel text-[8px] text-primary truncate">
                        {commit.repo}
                      </p>
                      <p className="font-retro text-sm text-foreground truncate">
                        {commit.message}
                      </p>
                    </div>
                    <span className="font-pixel text-[6px] text-muted-foreground whitespace-nowrap shrink-0">
                      {timeAgo(commit.date)}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}