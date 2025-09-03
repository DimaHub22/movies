import { Component } from '@angular/core';
import {CommonModule, NgIf} from "@angular/common";
import {Movie} from "../../models/movie.models";
import {ActivatedRoute, Router} from '@angular/router';
import {MovieService} from "../../services/movie.service";
import { LoadingSpinnerComponent } from 'src/app/components/loading-spinner/loading-spinner.component';


@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, LoadingSpinnerComponent, NgIf],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.scss']
})
export class MovieDetailComponent {
  movie: Movie | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    this.loadMovie();
  }

  loadMovie() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (isNaN(id)) {
      this.error = 'Неверный ID фильма';
      return;
    }

    this.loading = true;
    this.movieService.getMovieById(id)
      .subscribe({
      next: (movie) => {
        this.movie = movie;
        this.loading = false;
        if (!movie) {
          this.error = 'Фильм не найден';
        }
      },
      error: (err) => {
        this.error = 'Ошибка загрузки фильма';
        this.loading = false;
        console.error('Error loading movie:', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  getRatingColor(rating: number): string {
    if (rating >= 8) return '#00C853';
    if (rating >= 6) return '#FFD600';
    return '#FF3D00';
  }

}
