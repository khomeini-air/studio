'use server';

import { redirect } from 'next/navigation';
import type { Concert } from '@/types';

async function findConcertById(id: string): Promise<Concert | undefined> {
  try {
    const res = await fetch(`http://localhost:3001/concerts/${id}`, { cache: 'no-store' });
    if (!res.ok) {
      return undefined;
    }
    return res.json();
  } catch (error) {
    console.error('Failed to fetch concert by ID', error);
    return undefined;
  }
}

export async function bookTicket(concertId: string) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  const concert = await findConcertById(concertId);

  if (!concert) {
    throw new Error('Concert not found.');
  }

  if (concert.seatsRemaining <= 0) {
    throw new Error('Sorry, this concert is sold out.');
  }

  try {
    const userId = '123'; // Hardcoded user ID for now
    const response = await fetch(`http://localhost:3001/user/${userId}/concert/book`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ concertId }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Booking failed.');
    }
  
    console.log(`Successfully booked ticket for ${concert.artist} on ${new Date(concert.date).toISOString()}`);
  
    const params = new URLSearchParams({
      artist: concert.artist,
      date: new Date(concert.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      venue: concert.venue,
      location: concert.location,
    });
  
    redirect(`/success?${params.toString()}`);

  } catch(e) {
      if (e instanceof Error) {
        throw new Error(e.message);
      }
      throw new Error('An unknown error occurred during booking.');
  }
}
