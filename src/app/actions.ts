'use server';

import { redirect } from 'next/navigation';
import { concerts } from '@/lib/data';

// In a real app, this would be a database call
const findConcertById = (id: string) => concerts.find((c) => c.id === id);

export async function bookTicket(concertId: string) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const concert = findConcertById(concertId);

  if (!concert) {
    // In a real app with useFormState, you'd return an error state.
    // For this example, we'll throw, which would trigger an error boundary.
    throw new Error('Concert not found.');
  }

  if (concert.seatsRemaining <= 0) {
    throw new Error('Sorry, this concert is sold out.');
  }

  // Simulate a successful booking. In a real app, you would:
  // 1. Start a database transaction.
  // 2. Verify user authentication.
  // 3. Process payment.
  // 4. Decrement `seatsRemaining` for the concert.
  // 5. Create a new `Ticket` record associated with the user and concert.
  // 6. Commit the transaction.
  
  // Here we just log it
  console.log(`Successfully booked ticket for ${concert.artist} on ${concert.date.toISOString()}`);
  
  // On success, redirect to a confirmation page with concert details.
  const params = new URLSearchParams({
    artist: concert.artist,
    date: concert.date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    venue: concert.venue,
    location: concert.location,
  });

  redirect(`/success?${params.toString()}`);
}
