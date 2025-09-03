import {Component, Input} from '@angular/core';
import {Movie} from "../../models/movie.models";
import {CommonModule} from "@angular/common";
import {RouterLink, RouterModule} from "@angular/router";
import {animate, state, style, transition, trigger} from "@angular/animations";

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink],
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss'],
  animations: [
    trigger('cardHover', [
      state('normal', style({
        transform: 'scale(1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      })),
      state('hovered', style({
        transform: 'scale(1.05)',
        boxShadow: '0 16px 48px rgba(0, 0, 0, 0.3)'
      })),
      transition('normal <=> hovered', animate('300ms ease-in-out'))
    ]),
    trigger('contentFade', [
      state('normal', style({
        opacity: 0,
        transform: 'translateY(20px)'
      })),
      state('hovered', style({
        opacity: 1,
        transform: 'translateY(0)'
      })),
      transition('normal <=> hovered', animate('400ms ease-in-out'))
    ])
  ]
})
export class MovieCardComponent {
  @Input() movie!: Movie;
  @Input() movies!:Movie[]
  hoverState = 'normal';

  onMouseEnter() {
    this.hoverState = 'hovered';
  }

  onMouseLeave() {
    this.hoverState = 'normal';
  }

  getRatingColor(rating: number): string {
    if (rating >= 8) return '#00C853';
    if (rating >= 6) return '#FFD600';
    return '#FF3D00';
  }

  get backgroundImageStyle(): string {
    if (!this.movie.poster) {
      return 'none';
    }
    return `url('${this.movie.poster}')`;
  }
}
