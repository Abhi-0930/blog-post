'use client';

import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function PostError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
      <AlertTriangle className="mx-auto h-16 w-16 text-destructive mb-6" />
      <h2 className="text-3xl font-bold text-destructive mb-4">Oops! Something went wrong.</h2>
      <p className="text-muted-foreground mb-6">
        We couldn&apos;t load the post you were looking for. This might be a temporary issue.
      </p>
      {error?.message && (
        <p className="text-sm bg-destructive/10 p-3 rounded-md text-destructive-foreground mb-6">
          Error details: {error.message}
        </p>
      )}
      <div className="space-x-4">
        <Button
          onClick={() => reset()}
          variant="destructive"
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          Try Again
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Go to Homepage</Link>
        </Button>
      </div>
    </div>
  );
}
