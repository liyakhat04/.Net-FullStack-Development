export type MovieStatus = 'Now Showing' | 'Coming Soon' | 'Housefull';

export interface Movie {
  id: number;
  name: string;
  poster: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: string;
  duration: number; // in minutes
  ticketPrice: number; // in INR
  discountPercentage: number; // decimal for Angular percent pipe (e.g. 0.15 = 15%)
  rating: number;
  totalSeats: number;
  availableSeats: number;
  status: MovieStatus;
  showTimings: string[];
}
