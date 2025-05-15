import { PostCard } from '@/components/blog/PostCard';
import { mockPosts } from '@/lib/mock-data';
import type { Post } from '@/types';

export default async function HomePage() {
  // In a real app, you'd fetch posts from your API
  const posts: Post[] = mockPosts;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-primary text-center">
        Latest Blog Posts
      </h1>
      {posts.length === 0 ? (
        <p className="text-center text-muted-foreground">No posts yet. Check back soon!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
