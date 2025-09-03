export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  director: string;
  cast: string[];
  description: string;
  duration: number;
  poster: string;
  backdrop: string;
  trailer?: string;
  country: string;
  language: string;

  isFavorite: boolean;
}

export interface MovieResponse {
  movies: Movie[];
  totalCount: number;
}
