import { Header } from '@/components/header';
import { ConcertCard } from '@/components/concert-card';
import type { Concert } from '@/types';

async function getConcerts(): Promise<Concert[]> {
  // In a real app, you'd fetch from your API endpoint.
  // This is a placeholder.
  try {
    const res = await fetch('http://localhost:3001/concerts', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Failed to fetch concerts');
    }
    const concerts = await res.json();
    return concerts;
  } catch (error) {
    console.error(error);
    // Return empty array or handle error as needed
    return [];
  }
}


export default async function Home() {
  const concerts = await getConcerts();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight">
            Upcoming Concerts
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover and book tickets for your favorite artists. Unforgettable live music experiences await.
            </p>
        </div>
        {concerts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {concerts.map((concert) => (
              <ConcertCard key={concert.id} concert={concert} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold">Could not load concerts</h2>
            <p className="text-muted-foreground mt-2">Please try again later.</p>
          </div>
        )}
      </main>
    </div>
  );
}
