export interface Concert {
  id: string;
  artist: string;
  date: string; // Changed from Date to string to match API response
  location: string;
  venue: string;
  price: number;
  capacity: number;
  seatsRemaining: number;
  imageUrl: string;
  imageHint: string;
}
