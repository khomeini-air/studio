import Image from 'next/image';
import type { Concert } from '@/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Calendar, MapPin, Users } from 'lucide-react';
import { bookTicket } from '@/app/actions';
import { BookingButton } from '@/components/booking-button';
import { Badge } from "@/components/ui/badge"

export function ConcertCard({ concert }: { concert: Concert }) {
  const { artist, date, location, venue, price, seatsRemaining, capacity, imageUrl, imageHint } = concert;

  return (
    <Card className="flex flex-col overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative w-full aspect-video">
          <Image
            src={imageUrl}
            alt={`Promotional image for ${artist}`}
            fill
            className="object-cover"
            data-ai-hint={imageHint}
          />
        </div>
        <div className="p-6 pb-2">
            <CardTitle className="font-headline text-2xl text-primary">{artist}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1 text-base">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{venue}, {location}</span>
            </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-2">
        <ul className="space-y-3 text-sm text-foreground">
            <li className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-accent" />
                <span>{new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </li>
            <li className="flex items-center gap-3">
                <Users className="w-4 h-4 text-accent" />
                <span>{seatsRemaining.toLocaleString()} / {capacity.toLocaleString()} Seats Left</span>
            </li>
        </ul>
      </CardContent>
      <CardFooter className="bg-muted/30 p-4 flex justify-between items-center">
        <p className="text-2xl font-bold font-headline text-primary">
          ${price.toFixed(2)}
        </p>
        <form action={bookTicket.bind(null, concert.id)}>
          <BookingButton seatsRemaining={seatsRemaining} />
        </form>
      </CardFooter>
    </Card>
  );
}
