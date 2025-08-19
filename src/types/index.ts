export interface Concert {
  id: string;
  artist: string;
  date: Date;
  location: string;
  venue: string;
  price: number;
  capacity: number;
  seatsRemaining: number;
  imageUrl: string;
  imageHint: string;
}
