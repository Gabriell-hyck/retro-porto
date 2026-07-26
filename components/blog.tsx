'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { userData } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

export function BlogSection() {
  const { ref, controls } = useScrollReveal();

  return (
    <section id="blog" className="py-20 px-4 bg-muted/30">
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
            BLOG POSTS
          </h2>
          <div className="pixel-divider text-muted-foreground mt-4">
            * * * * *
          </div>
        </div>

        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userData.blogPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="pixel-card h-full hover:shadow-pixel-lg transition-all flex flex-col">
                  <div className="relative h-48 border-b-3 border-border">
                    <Image
                      src={post.thumbnail}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 scanlines opacity-10" />
                  </div>

                  <div className="p-4 flex-1">
                    <p className="font-pixel text-[10px] text-muted-foreground mb-2">
                      {formatDate(post.date)}
                    </p>
                    <h3 className="font-pixel text-sm mb-2 text-foreground">
                      {post.title}
                    </h3>
                    <p className="font-retro text-xl text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="p-4 pt-0">
                    <Button className="pixel-btn bg-background text-foreground font-pixel text-[10px] ml-auto">
                      READ
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}