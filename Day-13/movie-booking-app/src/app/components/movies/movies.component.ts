import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../models/movie.model';
import { MOVIES_DATA } from '../../data/movies.data';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCardComponent],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css'
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = [];
  languages: string[] = [];
  statuses: string[] = ['All', 'Now Showing', 'Coming Soon', 'Housefull'];

  selectedLanguage = 'All';
  selectedStatus = 'All';

  bookingMessage = '';
  selectedMovieForDebug: Movie | null = null;

  ngOnInit(): void {
    this.movies = MOVIES_DATA.map((m) => ({
      ...m,
      showTimings: [...m.showTimings]
    }));
    const uniqueLanguages = Array.from(new Set(this.movies.map((m) => m.language)));
    this.languages = ['All', ...uniqueLanguages];
    this.selectedMovieForDebug = this.movies[0] ?? null;
  }

  get filteredMovies(): Movie[] {
    return this.movies.filter((movie) => {
      const matchesLanguage =
        this.selectedLanguage === 'All' || movie.language === this.selectedLanguage;
      const matchesStatus =
        this.selectedStatus === 'All' || movie.status === this.selectedStatus;
      return matchesLanguage && matchesStatus;
    });
  }

  onBookTicket(movie: Movie): void {
    if (movie.status !== 'Now Showing' || movie.availableSeats <= 0) {
      return;
    }

    movie.availableSeats -= 1;

    if (movie.availableSeats === 0) {
      movie.status = 'Housefull';
      this.bookingMessage = `Last seat booked for "${movie.name}"! This show is now Housefull.`;
    } else {
      this.bookingMessage = `Ticket booked for "${movie.name}"! Remaining seats: ${movie.availableSeats}.`;
    }

    this.selectedMovieForDebug = { ...movie };
  }

  onInspectMovie(movie: Movie): void {
    this.selectedMovieForDebug = movie;
  }

  resetFilters(): void {
    this.selectedLanguage = 'All';
    this.selectedStatus = 'All';
  }
}
