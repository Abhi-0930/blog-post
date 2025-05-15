
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Mountain, LogOut, UserCircle2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Skeleton } from '@/components/ui/skeleton';

export function Navbar() {
  const { user, loading, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block text-primary">
            MicroBlog MVP
          </span>
        </Link>
        <nav className="flex flex-1 items-center space-x-4">
          <Link href="/" className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground">
            Home
          </Link>
        </nav>
        <div className="flex items-center space-x-2">
          {loading ? (
            <>
              <Skeleton className="h-9 w-20 rounded-md" />
              <Skeleton className="h-9 w-24 rounded-md" />
            </>
          ) : user ? (
            <>
              <span className="text-sm text-muted-foreground hidden sm:flex items-center" title={user.email || undefined}>
                <UserCircle2 className="mr-1.5 h-5 w-5" />
                <span className="truncate max-w-[150px]">{user.email}</span>
              </span>
              <Button variant="ghost" onClick={logout} size="sm">
                <LogOut className="mr-0 sm:mr-2 h-4 w-4" /> 
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link href="/register">Register</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
