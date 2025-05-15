import { getPostById, getCommentsByPostId } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { CommentList } from '@/components/blog/CommentList';
import { SummaryGenerator } from '@/components/blog/SummaryGenerator';
import { Separator } from '@/components/ui/separator';
import { CalendarDays, UserCircle, MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export async function generateStaticParams() {
  // In a real app, fetch all post IDs
  const { mockPosts } = await import('@/lib/mock-data');
  return mockPosts.map(post => ({ id: post.id }));
}

interface PostPageProps {
  params: {
    id: string;
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostById(params.id);

  if (!post) {
    notFound();
  }

  const comments = await getCommentsByPostId(params.id);
  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <article className="space-y-8">
        <header className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <UserCircle className="mr-1.5 h-4 w-4" />
              <span>By {post.author}</span>
            </div>
            <div className="flex items-center">
              <CalendarDays className="mr-1.5 h-4 w-4" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center">
              <MessageSquare className="mr-1.5 h-4 w-4" />
              <span>{comments.length} Comments</span>
            </div>
          </div>
          {post.imageUrl && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg">
              <Image
                src={post.imageUrl}
                alt={post.title}
                layout="fill"
                objectFit="cover"
                priority
                data-ai-hint="article illustration"
              />
            </div>
          )}
        </header>
        
        <Separator />

        <div className="prose prose-lg max-w-none dark:prose-invert text-foreground/90">
          <p>{post.content}</p>
        </div>

        <Separator />

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-primary">AI Summary</h2>
          <SummaryGenerator postContent={post.content} initialSummary={post.summary} />
        </section>

        <Separator />

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-primary">Comments ({comments.length})</h2>
          <CommentList comments={comments} />
        </section>
      </article>
    </div>
  );
}
