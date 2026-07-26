import type { Metadata } from 'next';
import { Press_Start_2P, VT323 } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import './globals.css';

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pixel',
});

const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-retro',
});

export const metadata: Metadata = {
  title: 'Gabril Ananda Dewaruci - Full-Stack Developer Portfolio',
  description: 'Professional portfolio showcasing projects, skills, and blog posts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${pressStart2P.variable} ${vt323.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}