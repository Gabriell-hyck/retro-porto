import { HeroSection } from '@/components/hero';
import { AboutSection } from '@/components/about';
import { MusicPlayer } from '@/components/music-player';
import { ProjectsSection } from '@/components/projects';
import { BlogSection } from '@/components/blog';
import { ContactSection } from '@/components/contact';
import { ThemeToggle } from '@/components/theme-toggle';

export default function HomePage() {
  return (
    <main>
      <ThemeToggle />
      <HeroSection />
      <AboutSection />
      <MusicPlayer />
      <ProjectsSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}