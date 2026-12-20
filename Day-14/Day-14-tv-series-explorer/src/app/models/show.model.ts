export interface ShowImage {
  medium: string;
  original: string;
}

export interface ShowRating {
  average: number | null;
}

export interface Show {
  id: number;
  url: string;
  name: string;
  type: string;
  language: string | null;
  genres: string[];
  status: string | null;
  runtime: number | null;
  averageRuntime: number | null;
  premiered: string | null;
  officialSite: string | null;
  rating: ShowRating;
  image: ShowImage | null;
  summary: string | null;
}

export interface SearchShowResult {
  score: number;
  show: Show;
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  airdate: string | null;
  runtime: number | null;
  image: ShowImage | null;
  summary: string | null;
}
