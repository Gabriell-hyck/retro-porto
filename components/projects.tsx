'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { userData } from '@/lib/data';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

type FilterCategory = 'all' | 'web' | 'mobile' | 'design' | 'journal';

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const { ref, controls } = useScrollReveal();

  const filters: { label: string; value: FilterCategory }[] = [
    { label: 'ALL', value: 'all' },
    { label: 'WEB', value: 'web' },
    { label: 'MOBILE', value: 'mobile' },
    { label: 'DESIGN', value: 'design' },
    { label: 'JOURNAL', value: 'journal' },
  ];

  const filteredProjects = userData.projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter
  );

  return (
    <section id="projects" className="py-20 px-4 bg-background">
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
            MY PROJECTS
          </h2>
          <div className="pixel-divider text-muted-foreground mt-4">
            * * * * *
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filters.map((filter) => (
            <motion.div
              key={filter.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={activeFilter === filter.value ? 'default' : 'outline'}
                onClick={() => setActiveFilter(filter.value)}
                className={`font-pixel text-[10px] ${
                  activeFilter === filter.value
                    ? 'pixel-btn bg-primary text-primary-foreground'
                    : 'pixel-btn bg-card text-foreground'
                }`}
              >
                {filter.label}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="pixel-card h-full hover:shadow-pixel-lg transition-all flex flex-col">
                  <div className="h-6 bg-primary flex items-center justify-end px-2">
                    <span className="font-pixel text-[8px] text-primary-foreground">
                      {project.category.toUpperCase()}
                    </span>
                  </div>

                  <div className="relative h-48 border-b-3 border-border">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 scanlines opacity-10" />
                  </div>

                  <div className="p-4 flex-1">
                    <h3 className="font-pixel text-sm mb-2 text-foreground">
                      {project.title}
                    </h3>
                    <p className="font-retro text-xl text-muted-foreground mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="pixel-badge text-foreground">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 pt-0 flex gap-2">
                    {project.liveUrl && (
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          size="sm"
                          className="pixel-btn bg-secondary text-secondary-foreground font-pixel text-[10px]"
                          asChild
                        >
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-1 h-3 w-3" />
                            PLAY
                          </a>
                        </Button>
                      </motion.div>
                    )}

                    {project.githubUrl && (
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          size="sm"
                          className="pixel-btn bg-card text-foreground font-pixel text-[10px]"
                          asChild
                        >
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-1 h-3 w-3" />
                            CODE
                          </a>
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}