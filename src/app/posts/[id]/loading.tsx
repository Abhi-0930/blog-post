import { Skeleton } from "@/components/ui/skeleton";
import { Loader2 } from "lucide-react";

export default function LoadingPostDetails() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 animate-pulse">
      <div className="space-y-8">
        <header className="space-y-4">
          <Skeleton className="h-12 w-3/4 rounded-md" />
          <div className="flex space-x-4">
            <Skeleton className="h-5 w-1/4 rounded-md" />
            <Skeleton className="h-5 w-1/4 rounded-md" />
          </div>
          <Skeleton className="aspect-video w-full rounded-lg" />
        </header>
        
        <Skeleton className="h-px w-full" />

        <div className="space-y-4">
          <Skeleton className="h-6 w-full rounded-md" />
          <Skeleton className="h-6 w-full rounded-md" />
          <Skeleton className="h-6 w-5/6 rounded-md" />
          <Skeleton className="h-6 w-3/4 rounded-md" />
        </div>

        <Skeleton className="h-px w-full" />

        <section className="space-y-6">
          <Skeleton className="h-8 w-1/3 rounded-md" />
          <Skeleton className="h-32 w-full rounded-lg" />
        </section>

        <Skeleton className="h-px w-full" />

        <section className="space-y-6">
          <Skeleton className="h-8 w-1/3 rounded-md" />
          <div className="space-y-4">
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-20 w-full rounded-lg" />
          </div>
        </section>
      </div>
       <div className="fixed inset-0 flex items-center justify-center bg-background/80 z-50">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    </div>
  );
}
