import {Component, EventEmitter, Output} from '@angular/core';
import {CommonModule, NgForOf, NgIf} from "@angular/common";
import {MovieCardComponent} from "../../components/movie-card/movie-card.component";
import {SearchComponent} from "../../components/search/search.component";
import {Movie, MovieResponse} from "../../models/movie.models";
import {Subscription} from "rxjs";
import {MovieService} from "../../services/movie.service";
import {LoadingSpinnerComponent} from "../../components/loading-spinner/loading-spinner.component";



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MovieCardComponent, SearchComponent, LoadingSpinnerComponent, NgIf, NgIf, NgForOf],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  @Output() clear$: EventEmitter<boolean> = new EventEmitter<boolean>()
  movies: Movie[] = [];
  loading = false;
  error = '';
  currentPage = 1;
  itemsPerPage = 12;
  totalCount = 0;
  searchTerm = '';
  private subscriptions = new Subscription();

  constructor(private movieService: MovieService) {
  }

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.loading = true;
    this.error = '';

    const sub = this.movieService
      .getMovies(this.currentPage, this.itemsPerPage, this.searchTerm)
      .subscribe({
        next: (response: MovieResponse) => {
          this.movies = response.movies.sort((a,b) => b.rating - a.rating);
          this.totalCount = response.totalCount;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Ошибка загрузки фильмов';
          this.loading = false;
          console.error('Error loading movies:', err);
        }
      });

    this.subscriptions.add(sub);
  }

  onSearch(searchTerm: string) {
    this.searchTerm = searchTerm;
    this.currentPage = 1;
    if(!searchTerm){
      this.clear$.emit(true)
    }
    this.loadMovies();

  }

  onPageChange(page: any) {
    this.currentPage = page;
    this.loadMovies();
    window.scrollTo(0, 0);
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.itemsPerPage);
  }

  getPages(): (number)[] {
    const pages: (number)[] = [];

    if (this.totalPages) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    }

    return pages;
  }

  // getPages(): (number)[] {
  //   const pages: (number)[] = [];
  //   const maxVisiblePages = 5;
  //
  //   if (this.totalPages <= maxVisiblePages) {
  //     for (let i = 1; i <= this.totalPages; i++) {
  //       pages.push(i);
  //     }
  //   } else {
  //     pages.push(1);
  //
  //
  //     const start = Math.max(2, this.currentPage - 1);
  //     const end = Math.min(this.totalPages - 1, this.currentPage + 1);
  //
  //     for (let i = start; i <= end; i++) {
  //       if (i > 1 && i < this.totalPages) {
  //         pages.push(i);
  //       }
  //     }
  //
  //     pages.push(this.totalPages);
  //   }
  //
  //   return pages;
  // }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }
}
