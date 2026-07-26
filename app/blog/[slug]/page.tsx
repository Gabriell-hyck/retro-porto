import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { userData } from '@/lib/data';
import { formatDate } from '@/lib/utils';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = userData.blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} - ${userData.name}`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = userData.blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center pixel-card p-8">
          <h1 className="font-pixel text-2xl mb-4 text-foreground">404</h1>
          <p className="font-retro text-xl text-muted-foreground mb-6">
            Post Not Found
          </p>
          <Link href="/">
            <Button className="pixel-btn bg-primary text-primary-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              BACK TO HOME
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <Link href="/#blog">
          <Button className="pixel-btn bg-background text-foreground mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            BACK
          </Button>
        </Link>

        <div className="pixel-card overflow-hidden mb-8">
          <div className="relative h-64 md:h-96">
            <Image
              src={post.thumbnail}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 scanlines opacity-20" />
          </div>
        </div>

        <header className="mb-8">
          <p className="font-pixel text-xs text-muted-foreground mb-4">
            {formatDate(post.date)}
          </p>
          <h1 className="font-pixel text-2xl md:text-3xl text-foreground mb-4">
            {post.title}
          </h1>
          <p className="font-retro text-xl text-muted-foreground">
            {post.excerpt}
          </p>
        </header>

        <div className="pixel-card p-6">
          <div className="prose prose-lg dark:prose-invert max-w-none font-retro text-xl">
            <p>
              This is a placeholder for the blog post content. To add actual content,
              create an MDX file in the content/blog directory and integrate it with
              next-mdx-remote for rendering.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}