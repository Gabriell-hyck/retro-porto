'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { userData } from '@/lib/data';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Pixel grid background */}
      <div
        className="absolute inset-0 opacity-10 dark:opacity-20"
        style={{
          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0,0,0,0.05) 25%, rgba(0,0,0,0.05) 26%, transparent 27%, transparent 74%, rgba(0,0,0,0.05) 75%, rgba(0,0,0,0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0,0,0,0.05) 25%, rgba(0,0,0,0.05) 26%, transparent 27%, transparent 74%, rgba(0,0,0,0.05) 75%, rgba(0,0,0,0.05) 76%, transparent 77%, transparent)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Scanline overlay */}
      <div className="absolute inset-0 scanlines opacity-30" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center px-4"
      >
        {/* Name */}
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 10,
            delay: 0.2,
          }}
          className="font-pixel text-3xl md:text-5xl lg:text-6xl text-foreground mb-6 text-glitch"
        >
          {userData.name}
        </motion.h1>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="font-retro text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            <span className="animate-pixel-fade-in">
              {'> '}{userData.tagline}
            </span>
            <span className="inline-block w-3 h-6 bg-primary ml-1 animate-pulse" />
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* See My Work Button */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="pixel-btn bg-primary text-primary-foreground hover:bg-primary/90 font-pixel text-xs"
              onClick={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              [ SEE MY WORK ]
            </Button>
          </motion.div>

          {/* Contact Me Button */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="pixel-btn bg-secondary text-secondary-foreground hover:bg-secondary/90 font-pixel text-xs"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              [ CONTACT ME ]
            </Button>
          </motion.div>
        </motion.div>

        {/* PRESS START - Now clickable */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12"
        >
          <button
            onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-pixel text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer group"
          >
            <span className="animate-pixel-bounce inline-block group-hover:animate-pixel-jump">*</span>
            {' '}PRESS START{' '}
            <span
              className="animate-pixel-bounce inline-block group-hover:animate-pixel-jump"
              style={{ animationDelay: '0.2s' }}
            >
              *
            </span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}