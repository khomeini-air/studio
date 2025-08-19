'use client';

import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export function BookingButton({ seatsRemaining }: { seatsRemaining: number }) {
  const { pending } = useFormStatus();

  if (seatsRemaining <= 0) {
    return (
      <Button disabled variant="secondary" className="w-32">
        Sold Out
      </Button>
    );
  }

  return (
    <Button type="submit" disabled={pending} className="bg-accent text-accent-foreground hover:bg-accent/90 w-32 shadow-md hover:shadow-lg transition-shadow">
      {pending ? <Loader2 className="animate-spin" /> : 'Book Ticket'}
    </Button>
  );
}
