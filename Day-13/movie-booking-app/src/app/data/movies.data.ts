import { Movie } from '../models/movie.model';

export const MOVIES_DATA: Movie[] = [
  {
    id: 1,
    name: 'Kalki 2898 AD',
    poster: 'assets/posters/movie-1.svg',
    language: 'Telugu',
    genre: 'sci-fi action',
    description:
      'In a dystopian future set in the year 2898 AD, a bounty hunter and a band of rebels protect a mysterious woman carrying the hope of a new era.',
    releaseDate: '2026-11-20',
    duration: 181,
    ticketPrice: 320,
    discountPercentage: 0.15,
    rating: 8.9,
    totalSeats: 60,
    availableSeats: 24,
    status: 'Now Showing',
    showTimings: ['10:30 AM', '02:15 PM', '06:00 PM', '09:45 PM']
  },
  {
    id: 2,
    name: 'Interstellar Odyssey',
    poster: 'assets/posters/movie-2.svg',
    language: 'English',
    genre: 'science fiction adventure',
    description:
      'A team of astronauts travels through a newly discovered wormhole near Saturn in search of a habitable planet to ensure humanity survives.',
    releaseDate: '2026-10-12',
    duration: 169,
    ticketPrice: 400,
    discountPercentage: 0.2,
    rating: 9.2,
    totalSeats: 50,
    availableSeats: 2,
    status: 'Now Showing',
    showTimings: ['11:00 AM', '03:00 PM', '07:30 PM']
  },
  {
    id: 3,
    name: 'Vikramaditya Returns',
    poster: 'assets/posters/movie-3.svg',
    language: 'Hindi',
    genre: 'action thriller',
    description:
      'An undercover intelligence officer uncovers a sprawling syndicate operating across three cities and races against time to dismantle their network.',
    releaseDate: '2026-12-01',
    duration: 152,
    ticketPrice: 280,
    discountPercentage: 0.1,
    rating: 8.2,
    totalSeats: 80,
    availableSeats: 48,
    status: 'Now Showing',
    showTimings: ['09:45 AM', '01:30 PM', '05:15 PM', '09:00 PM']
  },
  {
    id: 4,
    name: 'Monsoon Melodies',
    poster: 'assets/posters/movie-4.svg',
    language: 'Malayalam',
    genre: 'musical romance drama',
    description:
      'Set in the misty hills of Munnar, two aspiring musicians from contrasting worlds collaborate on an album that transforms their lives forever.',
    releaseDate: '2026-11-28',
    duration: 138,
    ticketPrice: 220,
    discountPercentage: 0,
    rating: 7.4,
    totalSeats: 45,
    availableSeats: 19,
    status: 'Now Showing',
    showTimings: ['11:15 AM', '04:00 PM', '08:15 PM']
  },
  {
    id: 5,
    name: 'Chennai Expressways',
    poster: 'assets/posters/movie-5.svg',
    language: 'Tamil',
    genre: 'comedy heist',
    description:
      'Four unlikely friends hatch an eccentric plan to recover a stolen heirloom during a chaotic weekend road trip along the East Coast Road.',
    releaseDate: '2026-12-05',
    duration: 144,
    ticketPrice: 250,
    discountPercentage: 0.1,
    rating: 6.3,
    totalSeats: 50,
    availableSeats: 0,
    status: 'Housefull',
    showTimings: ['10:00 AM', '02:00 PM', '06:30 PM']
  },
  {
    id: 6,
    name: 'Shadow Protocol',
    poster: 'assets/posters/movie-6.svg',
    language: 'English',
    genre: 'mystery spy thriller',
    description:
      'When a classified satellite encryption key vanishes, a retired cryptographer must decode a trail of clues before a global blackout begins.',
    releaseDate: '2026-11-05',
    duration: 126,
    ticketPrice: 300,
    discountPercentage: 0,
    rating: 4.4,
    totalSeats: 40,
    availableSeats: 31,
    status: 'Now Showing',
    showTimings: ['12:30 PM', '05:00 PM', '09:15 PM']
  },
  {
    id: 7,
    name: 'Devara: Horizon Rising',
    poster: 'assets/posters/movie-7.svg',
    language: 'Telugu',
    genre: 'epic period action',
    description:
      'Along the rugged coastal belt, a fearless guardian rises to defend maritime villages from ruthless smugglers in an unforgettable saga of courage.',
    releaseDate: '2027-01-14',
    duration: 175,
    ticketPrice: 350,
    discountPercentage: 0.15,
    rating: 8.7,
    totalSeats: 100,
    availableSeats: 100,
    status: 'Coming Soon',
    showTimings: ['10:00 AM', '01:45 PM', '06:00 PM', '09:30 PM']
  },
  {
    id: 8,
    name: 'Starlight Symphony',
    poster: 'assets/posters/movie-8.svg',
    language: 'Hindi',
    genre: 'family animation fantasy',
    description:
      'A young stargazer discovers a magical lantern that brings constellations to life, sparking a heartwarming journey across luminous night skies.',
    releaseDate: '2027-02-05',
    duration: 118,
    ticketPrice: 240,
    discountPercentage: 0.05,
    rating: 7.9,
    totalSeats: 70,
    availableSeats: 70,
    status: 'Coming Soon',
    showTimings: ['10:30 AM', '01:00 PM', '04:30 PM']
  }
];
