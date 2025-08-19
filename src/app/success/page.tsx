import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, Ticket, MapPin, Calendar } from 'lucide-react';
import { Header } from '@/components/header';

interface SuccessPageProps {
  searchParams: {
    artist?: string;
    date?: string;
    venue?: string;
    location?: string;
  };
}

export default function SuccessPage({ searchParams }: SuccessPageProps) {
  const { artist, date, venue, location } = searchParams;

  if (!artist || !date || !venue || !location) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-grow flex items-center justify-center p-4">
          <Card className="w-full max-w-md text-center p-6">
            <CardHeader>
              <CardTitle>Booking Error</CardTitle>
              <CardDescription>There was an issue with your booking confirmation. Please check your account for details.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/">Back to Concerts</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4">
        <Card className="w-full max-w-lg text-center p-6 sm:p-8 shadow-2xl animate-in fade-in-50 zoom-in-95 duration-500">
          <CardHeader className="items-center">
            <CheckCircle2 className="h-20 w-20 text-green-500 mb-4" />
            <CardTitle className="text-3xl font-headline text-primary">Booking Confirmed!</CardTitle>
            <CardDescription className="text-lg mt-2">
              Get ready for an unforgettable show!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-left border bg-muted/30 rounded-lg p-4 space-y-3">
              <h3 className="font-bold text-lg flex items-center gap-3"><Ticket className="w-5 h-5 text-accent"/>{artist} Live</h3>
              <p className="flex items-start gap-3"><Calendar className="w-5 h-5 mt-0.5 text-accent flex-shrink-0"/><span>{date}</span></p>
              <p className="flex items-start gap-3"><MapPin className="w-5 h-5 mt-0.5 text-accent flex-shrink-0"/><span>{venue}, {location}</span></p>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
                A confirmation email with your e-ticket will be sent to your registered address. Please check your spam folder if you don't see it.
            </p>
            <Button asChild size="lg" className="mt-6 w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
              <Link href="/">Explore More Concerts</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
