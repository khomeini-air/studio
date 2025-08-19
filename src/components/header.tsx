import { Music } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Header() {
  return (
    <header className="bg-card py-4 px-6 border-b sticky top-0 z-50">
      <div className="container mx-auto flex items-center gap-3">
        <Music className="h-8 w-8 text-primary" />
        <Link href="/" className="text-2xl font-bold font-headline text-primary tracking-wider">
          ConcertConnect
        </Link>
      </div>
    </header>
  );
}
