'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Clock, Code2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { userData } from '@/lib/data';
import { fetchWakaTimeStats, WakaTimeStats } from '@/lib/wakatime';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const COLORS = ['#306230', '#8BAC0F', '#4A90D9', '#FF6B35', '#F59E0B'];

export function AboutSection() {
  const [stats, setStats] = useState<WakaTimeStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [bannerError, setBannerError] = useState(false);
  const { ref, controls } = useScrollReveal();

  useEffect(() => {
    async function loadStats() {
      try {
        const wakaStats = await fetchWakaTimeStats();
        setStats(wakaStats);
      } catch (err) {
        setError('Unable to fetch coding statistics at this time.');
        console.error('WakaTime fetch error:', err);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  const renderBanner = () => {
    const { type, src, fallbackImage } = userData.banner;

    if (bannerError && fallbackImage) {
      return (
        <Image
          src={fallbackImage}
          alt="Profile banner fallback"
          fill
          className="object-cover"
          priority
        />
      );
    }

    switch (type) {
      case 'video':
        return (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster={fallbackImage}
            onError={() => setBannerError(true)}
          >
            <source src={src} type="video/mp4" />
            <source src={src.replace('.mp4', '.webm')} type="video/webm" />
          </video>
        );

      case 'gif':
        return (
          <img
            src={src}
            alt="Profile banner animation"
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setBannerError(true)}
            loading="eager"
          />
        );

      case 'image':
      default:
        return (
          <Image
            src={src}
            alt="Profile banner"
            fill
            className="object-cover"
            priority
            onError={() => setBannerError(true)}
          />
        );
    }
  };

  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <div className="pixel-divider text-muted-foreground mb-4">
            * * * * *
          </div>
          <h2 className="font-pixel text-2xl md:text-3xl text-foreground inline-block px-4">
            ABOUT ME
          </h2>
          <div className="pixel-divider text-muted-foreground mt-4">
            * * * * *
          </div>
        </div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="pixel-card overflow-hidden mb-12"
        >
          <div className="relative h-48 md:h-64 lg:h-80 bg-muted">
            {renderBanner()}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 scanlines opacity-20" />
          </div>

          <div className="relative px-6 pb-6">
            <div className="relative -mt-16 mb-4 w-32 h-32 pixel-border-sm overflow-hidden bg-muted">
              <Image
                src={userData.profilePicture}
                alt={userData.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-pixel text-xl text-foreground">
                  {userData.name}
                </h3>
                <p className="font-retro text-xl text-muted-foreground">
                  {'> '}{userData.tagline}
                </p>
              </div>

              <div className="space-y-2">
                {userData.aboutDescription.map((paragraph, index) => (
                  <p key={index} className="font-retro text-xl text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } },
          }}
        >
          <Card className="pixel-card p-6">
            <h3 className="font-pixel text-lg mb-4 flex items-center gap-2 text-foreground">
              <Code2 className="h-5 w-5" />
              CODING STATS (7 DAYS)
            </h3>

            {loading && (
              <div className="text-center py-8">
                <div className="pixel-spinner mx-auto mb-4">
                  <div /><div /><div />
                  <div /><div /><div />
                  <div /><div /><div />
                </div>
                <p className="font-pixel text-xs text-muted-foreground">
                  LOADING...
                </p>
              </div>
            )}

            {error && (
              <div className="text-center py-8 pixel-border-sm p-4">
                <p className="font-pixel text-xs text-destructive mb-2">
                  ERROR
                </p>
                <p className="font-retro text-lg text-muted-foreground">
                  {error}
                </p>
              </div>
            )}

            {stats && !error && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center justify-center p-6 pixel-border-sm">
                  <div className="text-center">
                    <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <p className="font-pixel text-2xl text-foreground">
                      {stats.hours}h {stats.minutes}m
                    </p>
                    <p className="font-pixel text-[10px] text-muted-foreground mt-2">
                      TOTAL TIME
                    </p>
                  </div>
                </div>

                <div className="h-64 pixel-border-sm p-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={stats.languages}
                        dataKey="percent"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({ name, percent }) => `${name} (${percent}%)`}
                        labelLine={false}
                      >
                        {stats.languages.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <h4 className="font-pixel text-xs text-foreground mb-2">
                    TOP LANGUAGES
                  </h4>
                  {stats.languages.map((lang, index) => (
                    <div key={lang.name} className="flex items-center gap-3">
                      <div
                        className="w-4 h-4"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="flex-1 font-retro text-xl text-foreground">
                        {lang.name}
                      </span>
                      <span className="pixel-badge text-foreground">
                        {lang.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}