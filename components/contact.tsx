'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Github, Linkedin, Twitter, Instagram, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { userData } from '@/lib/data';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { ref, controls } = useScrollReveal();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://formspree.io/f/xzdnkqry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      reset();
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <div className="pixel-divider text-muted-foreground mb-4">
            * * * * *
          </div>
          <h2 className="font-pixel text-2xl md:text-3xl text-foreground inline-block px-4">
            GET IN TOUCH
          </h2>
          <div className="pixel-divider text-muted-foreground mt-4">
            * * * * *
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <div className="pixel-card p-6">
              <div className="flex items-center gap-2 mb-4 border-b-3 border-border pb-3">
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-destructive" />
                  <div className="w-3 h-3 bg-accent" />
                  <div className="w-3 h-3 bg-primary" />
                </div>
                <h3 className="font-pixel text-xs text-foreground ml-2">terminal.exe</h3>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="font-pixel text-[10px] mb-1 block text-muted-foreground">
                    PLAYER NAME:
                  </label>
                  <input
                    {...register('name')}
                    placeholder="Enter your name..."
                    className={`pixel-input ${errors.name ? 'border-destructive' : ''}`}
                  />
                  {errors.name && (
                    <p className="font-pixel text-[8px] text-destructive mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="font-pixel text-[10px] mb-1 block text-muted-foreground">
                    EMAIL:
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="player@email.com"
                    className={`pixel-input ${errors.email ? 'border-destructive' : ''}`}
                  />
                  {errors.email && (
                    <p className="font-pixel text-[8px] text-destructive mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="font-pixel text-[10px] mb-1 block text-muted-foreground">
                    QUEST:
                  </label>
                  <input
                    {...register('subject')}
                    placeholder="Message subject..."
                    className={`pixel-input ${errors.subject ? 'border-destructive' : ''}`}
                  />
                  {errors.subject && (
                    <p className="font-pixel text-[8px] text-destructive mt-1">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="font-pixel text-[10px] mb-1 block text-muted-foreground">
                    MESSAGE:
                  </label>
                  <textarea
                    {...register('message')}
                    placeholder="Type your message here..."
                    rows={5}
                    className={`pixel-input resize-none ${errors.message ? 'border-destructive' : ''}`}
                  />
                  {errors.message && (
                    <p className="font-pixel text-[8px] text-destructive mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    className="pixel-btn bg-primary text-primary-foreground w-full font-pixel text-xs"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        SEND MESSAGE
                      </>
                    )}
                  </Button>
                </motion.div>

                {submitStatus === 'success' && (
                  <div className="pixel-border-sm p-3 bg-primary/20">
                    <p className="font-pixel text-[10px] text-primary text-center">
                      MESSAGE SENT SUCCESSFULLY!
                    </p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="pixel-border-sm p-3 bg-destructive/20">
                    <p className="font-pixel text-[10px] text-destructive text-center">
                      ERROR: MESSAGE FAILED TO SEND
                    </p>
                  </div>
                )}
              </form>
            </div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: { opacity: 1, x: 0 },
            }}
            className="space-y-6"
          >
            <div className="pixel-card p-6">
              <h3 className="font-pixel text-sm mb-4 pb-3 border-b-3 border-border text-foreground">
                CONNECT WITH ME
              </h3>
              <div className="space-y-2">
                {[
                  { icon: Github, label: 'GitHub', url: userData.socialLinks.github },
                  { icon: Linkedin, label: 'LinkedIn', url: userData.socialLinks.linkedin },
                  { icon: Twitter, label: 'Twitter', url: userData.socialLinks.twitter },
                  { icon: Instagram, label: 'Instagram', url: userData.socialLinks.instagram },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 pixel-border-sm hover:shadow-pixel-sm transition-all cursor-pointer"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <social.icon className="h-5 w-5 text-foreground" />
                    <span className="font-pixel text-xs text-foreground">{social.label}</span>
                    <span className="ml-auto font-pixel text-[8px] text-muted-foreground">
                      [SELECT]
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="pixel-card p-6">
              <h3 className="font-pixel text-sm mb-4 pb-3 border-b-3 border-border text-foreground">
                EMAIL ME
              </h3>
              <a
                href={`mailto:${userData.email}`}
                className="font-retro text-xl text-primary hover:text-accent transition-colors block"
              >
                {'> '}{userData.email}
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}