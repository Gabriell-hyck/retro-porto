export interface SocialLinks {
  github: string;
  twitter: string;
  instagram: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'web' | 'mobile' | 'design' | 'journal';
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  thumbnail: string;
}

export interface UserData {
  name: string;
  tagline: string;
  email: string;
  profilePicture: string;
  aboutDescription: string[];
  banner: {
    type: 'image' | 'gif' | 'video';
    src: string;
    fallbackImage?: string;
  };
  socialLinks: SocialLinks;
  projects: Project[];
  blogPosts: BlogPost[];
}

export const userData: UserData = {
  name: 'Gabril Ananda Dewaruci',
  tagline: 'Full-Stack Developer & IoT Enginer',
  email: 'klonite.id@gmail.com',
  profilePicture: '/images/profile.jpg',
 aboutDescription: [
  'Sup! Name is Gabril Ananda Dewaruci. Just call me Gabriell though. Currently rocking middle school life (class of 2028) while also building stuff on the internet. Tech is my thing, been obsessed since day one.',
  'What can I do? IoT is my playground — sensors, Arduino, all that nerdy stuff. Full-stack web dev with Next.js and TypeScript is my bread and butter. And now? Diving headfirst into AI Engineering because why not. One year in, got a bunch of projects shipped, and the grind ain\'t stopping anytime soon.',
  'Outside the coding cave, I am either deep in a YouTube rabbit hole about new tech, skimming docs that make zero sense at first, or vibing in dev communities. Still a student? Yeah. But I move like a pro. Watch me cook.',
],
  banner: {
    type: 'gif',
    src: '/banner/banner-animation.gif',
    fallbackImage: '/images/profile.jpg',
  },
  socialLinks: {
    github: 'https://github.com/Gabriell-hyck',
    twitter: 'https://twitter.com/thisiseeb',
    instagram: 'https://instagram.com/gabrielldewaruci',
  },
  projects: [
    {
      id: '1',
      title: 'Reading-Room',
      description: 'Website untuk membaca Novel Novel Klasik tahun terbit dibawag 2000 an, menggunakan Gutendex API untuk mengambil data bukunya.',
      image: '/projects/novel.png',
      category: 'web',
      techStack: ['React', 'Vite', 'lucide-react', 'Gutendex API'],
      liveUrl: 'https://reading-room-ten.vercel.app',
      githubUrl: 'https://github.com/Gabriell-hyck/reading-room',
    },
    {
      id: '2',
      title: 'HitoriHabit',
      description: 'Website untuk monitoring kegiatanmu sehari hari',
      image: '/projects/habit.png',
      category: 'web',
      techStack: ['HTML', 'JavaScript', 'CSS', 'Acode'],
      liveUrl: 'https://habit-tracker-mu-six.vercel.app',
      githubUrl: 'https://github.com/Gabriell-hyck/hitoriapphabit'
    },
    {
      id: '3',
      title: 'Web kelas 8F 2026/2027',
      description: 'Website profil kelas 8F SMPN 5 Bontang Utara Angkatan 23 tahun ajaran 2026-2027',
      image: '/projects/8f.png',
      category: 'web',
      techStack: ['Next Js 14', 'Tailwind Css', 'Typescript', 'Figma'],
      liveUrl: 'https://8-f-2026-2027.vercel.app',
      githubUrl: 'https://github.com/Gabriell-hyck/8F-2026-2027',
    },
    {
      id: '4',
      title: 'ClipFetchTiktok',
      description: 'Web Tiktok downloader sederhana untuk mendownload vidio Tiktok tanpa watermark',
      image: '/projects/tiktok.png',
      category: 'web',
      techStack: ['NextJs 14', 'Tailwind Css', 'Typescript', 'lucide-react'],
      liveUrl: 'https://clipfetchtiktok.vercel.app',
      githubUrl: 'https://github.com/Gabriell-hyck/Clipfetchtiktok',
    },
    {
      id: '5',
      title: 'Hitori-Booth',
      description: 'Web PhotoBooth sederhana berbasis NextJs 14 dengan fitur foto 4 frame dan dilengkapo dengan bingkai dan effect foto',
      image: '/projects/poto.png',
      category: 'web',
      techStack: ['NextJs 14', 'Typescript', 'Tailwind Css', 'Prisma'],
      liveUrl: 'https://hitori-booth.vercel.app',
      githubUrl: "https://github.com/Gabriell-hyck/hitoribooth"
    },
    {
      id: '6',
      title: 'Holy-C Journal',
      description: 'Analisis mendalam tentang TempleOs beserta HolyC. Mencakup arsitekstur, model kompilasi JIT, sintaks unik, dan kisah luar biasa dari penciptanya, Terry A Davis, dilengkapi juga dengan konteks historis ',
      image: '/projects/templeos.png',
      category: 'journal',
      techStack: ['-', '-', '-'],
    },
  ],
  blogPosts: [
    {
      slug: 'first-post',
      title: 'Gary Kildall: The Man Who Almost Became Bill Gates',
      excerpt: 'He built the operating system that ran the personal computer revolution before Microsoft even existed. Then, on one afternoon in 1980, everything slipped away. This is the story of CP/Ms forgotten fathefile:///data/user/0/com.foxdebug.acode/files/public/retro-porto/lib/data.tsr',
      date: '2024-01-15',
      thumbnail: '/blog/artikel1.gif',
    },
    {
      slug: 'holyc-dan-templeos',
      title: 'Mengenal TempleOS dan HolyC: Sistem Operasi Buatan Satu Orang',
      excerpt: 'Cerita tentang Terry A. Davis, programmer jenius yang bikin sistem operasi lengkap sendirian, lengkap dengan compiler, kernel, sampai bahasa pemrogramannya sendiri bernama HolyC',
      date: '2026-01-26',
      thumbnail: '/blog/artikel2.gif',
    },
    {
      slug: 'misterius',
      title: 'The Most Mysterious Code in Game Dev History: Fast Inverse Square Root',
      excerpt: 'A single magic number, one line of a comment that just says what the fuck, and a piece of code nobody can definitively claim they wrote. This is the story of Quake III s most infamous function.',
      date: '2025-03-16',
      thumbnail: '/blog/artikel3.gif',
    },
  ],
};