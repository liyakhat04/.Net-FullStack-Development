import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie.model';
import { MovieHighlightDirective } from '../../directives/movie-highlight.directive';
import { TrendingMovieDirective } from '../../directives/trending-movie.directive';
import { DurationPipe } from '../../pipes/duration.pipe';
import { DiscountPricePipe } from '../../pipes/discount-price.pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MovieHighlightDirective,
    TrendingMovieDirective,
    DurationPipe,
    DiscountPricePipe
  ],
  templateUrl: './movie-card.component.html',
  styleUrl: './movie-card.component.css'
})
export class MovieCardComponent {
  @Input() movie!: Movie;
  @Output() bookTicket = new EventEmitter<Movie>();
  @Output() inspectMovie = new EventEmitter<Movie>();

  selectedTiming = '';

  get statusBadgeClass(): string {
    switch (this.movie.status) {
      case 'Now Showing':
        return 'bg-success';
      case 'Coming Soon':
        return 'bg-warning text-dark';
      case 'Housefull':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  get ratingStyle(): Record<string, string> {
    if (this.movie.rating >= 8) {
      return { color: '#198754', 'font-weight': '700' };
    }
    if (this.movie.rating >= 5) {
      return { color: '#fd7e14', 'font-weight': '700' };
    }
    return { color: '#dc3545', 'font-weight': '700' };
  }

  get priceStyle(): Record<string, string> {
    return this.movie.discountPercentage > 0
      ? { color: '#198754', 'font-weight': '700' }
      : { color: '#212529', 'font-weight': '700' };
  }

  get seatAvailabilityPercent(): number {
    if (!this.movie.totalSeats) {
      return 0;
    }
    return Math.round((this.movie.availableSeats / this.movie.totalSeats) * 100);
  }

  get progressBarClass(): string {
    const pct = this.seatAvailabilityPercent;
    if (pct === 0) {
      return 'bg-danger';
    }
    if (pct <= 25) {
      return 'bg-warning';
    }
    return 'bg-success';
  }

  onSelectTiming(timing: string): void {
    this.selectedTiming = timing;
  }

  onBookNow(): void {
    this.bookTicket.emit(this.movie);
  }

  onInspect(): void {
    this.inspectMovie.emit(this.movie);
  }
}
