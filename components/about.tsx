'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Clock, Code2, Play, Pause } from 'lucide-react';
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

  // Music player states
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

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

  // Music player effects
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || time === Infinity) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (x / width) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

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
        {/* Section Title */}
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

        {/* Discord-style Profile Card */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="pixel-card overflow-hidden mb-12"
        >
          {/* Banner */}
          <div className="relative h-48 md:h-64 lg:h-80 bg-muted">
            {renderBanner()}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 scanlines opacity-20" />
          </div>

          {/* Profile Info */}
          <div className="relative px-6 pb-6">
            {/* Profile Picture - Pixel dengan sudut tumpul */}
            <div className="relative -mt-16 mb-4 flex flex-col items-center">
              {/* Bingkai pixel dengan sudut tumpul */}
              <div className="relative w-32 h-32 pixel-border overflow-hidden bg-muted">
                <Image
                  src={userData.profilePicture}
                  alt={userData.name}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Sudut tumpul - bikin kesan rounded pixel */}
                <div className="absolute top-0 left-0 w-2 h-2 bg-background" />
                <div className="absolute top-0 right-0 w-2 h-2 bg-background" />
                <div className="absolute bottom-0 left-0 w-2 h-2 bg-background" />
                <div className="absolute bottom-0 right-0 w-2 h-2 bg-background" />
                {/* Scanline tipis */}
                <div className="absolute inset-0 scanlines opacity-10" />
              </div>
              
              {/* Status ONLINE */}
              <div className="mt-1.5 flex items-center justify-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-retro-green animate-pulse" />
                <span className="font-pixel text-[8px] text-retro-green tracking-wider">
                  ONLINE
                </span>
              </div>
            </div>

            <div className="space-y-4 text-center md:text-left">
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

        {/* Music Player */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } },
          }}
          className="mb-12"
        >
          <div className="pixel-card max-w-xs mx-auto overflow-hidden">
            {/* Album Cover */}
            <div className="relative h-40 w-full border-b-3 border-border">
              <img
                src="/audio/rough-day-cover.gif"
                alt="Rough Day cover"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 scanlines opacity-20" />

              {/* Play button overlay */}
              <button
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-all group"
              >
                <div className="pixel-border-sm bg-card p-3 group-hover:shadow-pixel-sm transition-all">
                  {isPlaying ? (
                    <Pause className="h-6 w-6 text-foreground" />
                  ) : (
                    <Play className="h-6 w-6 text-foreground" />
                  )}
                </div>
              </button>
            </div>

            {/* Song Info */}
            <div className="p-3">
              <p className="font-pixel text-[10px] text-foreground text-center mb-1">
                ROUGH DAY
              </p>
              <p className="font-retro text-lg text-muted-foreground text-center mb-2">
                RJ PASIN
              </p>

              {/* Progress Bar */}
              <div className="space-y-1 mb-2">
                <div
                  className="w-full h-3 pixel-border-sm bg-background cursor-pointer overflow-hidden"
                  onClick={handleProgressClick}
                >
                  <div
                    className="h-full bg-primary transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between font-pixel text-[8px] text-muted-foreground">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Play Button */}
              <div className="flex items-center justify-center">
                <button
                  onClick={togglePlay}
                  className="pixel-btn bg-primary text-primary-foreground p-1.5 flex items-center justify-center"
                >
                  {isPlaying ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="h-3 w-3" />
                  )}
                </button>
              </div>

              <p className="font-pixel text-[6px] text-muted-foreground text-center mt-2">
                {isPlaying ? 'NOW PLAYING...' : 'CLICK TO PLAY'}
              </p>
            </div>

            <audio ref={audioRef} src="/audio/rough-day.mp3" loop />
          </div>
        </motion.div>

        {/* Coding Stats */}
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