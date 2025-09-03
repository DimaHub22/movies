import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable, catchError, delay, map, of, retry} from 'rxjs';
import {Movie, MovieResponse} from "../models/movie.models";


@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = 'http://localhost:3000/movies';
  constructor(private http: HttpClient) { }

  getMovies(page: number = 1, limit: number = 12, search: string = ''): Observable<MovieResponse> {
    return this.http.get<Movie[]>(this.apiUrl).pipe(
      delay(300),
      map(allMovies => {

        let filteredMovies = allMovies;

        if (search && search.trim()) {
          const searchTerm = search.trim().toLowerCase();
          filteredMovies = allMovies.filter(movie =>
            movie.title.toLowerCase().includes(searchTerm));
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedMovies = filteredMovies.slice(startIndex, endIndex);

        return {
          movies: paginatedMovies,
          totalCount: filteredMovies.length
        };
      }),
      retry(2),
      catchError(this.handleError<MovieResponse>('getMovies', { movies: [], totalCount: 0 }))
    );
  }

  getMovieById(id: number): Observable<Movie | null> {
    return this.http.get<Movie[]>(`${this.apiUrl}?id=${id}`).pipe(
      delay(300),
      map(movies => movies[0] || null),
      catchError(this.handleError<Movie | null>('getMovieById', null))
    );
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed:`, error);
      return of(result as T);
    };
  }

}
