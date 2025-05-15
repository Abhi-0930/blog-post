'use client';

import { Button } from '@/components/ui/button';
import { AlertTriangle }
from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
          <div className="text-center max-w-lg">
            <AlertTriangle className="mx-auto h-20 w-20 text-destructive mb-8" />
            <h1 className="text-4xl font-extrabold text-primary mb-4">
              Application Error
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              We&apos;re sorry, but something went wrong. Our team has been notified.
            </p>
            <div className="space-x-4">
               <Button
                  onClick={() => reset()}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                Try to Recover
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">Go to Homepage</Link>
              </Button>
            </div>
            {process.env.NODE_ENV === 'development' && error?.message && (
              <details className="mt-8 p-4 bg-secondary rounded-md text-left">
                <summary className="font-medium text-primary cursor-pointer">Error Details (Development)</summary>
                <pre className="mt-2 text-xs text-secondary-foreground whitespace-pre-wrap">
                  {error.stack || error.message}
                </pre>
              </details>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}
