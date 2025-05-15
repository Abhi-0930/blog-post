import type { Comment } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserCircle, CalendarDays } from 'lucide-react';

interface CommentListProps {
  comments: Comment[];
}

export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="text-muted-foreground">No comments yet. Be the first to comment!</p>;
  }

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <Card key={comment.id} className="shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src={`https://placehold.co/40x40.png?text=${comment.author.substring(0,1)}`} alt={comment.author} data-ai-hint="profile avatar" />
                <AvatarFallback>{comment.author.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-primary">{comment.author}</p>
                <p className="text-xs text-muted-foreground flex items-center">
                  <CalendarDays className="h-3.5 w-3.5 mr-1" />
                  {new Date(comment.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90">{comment.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
