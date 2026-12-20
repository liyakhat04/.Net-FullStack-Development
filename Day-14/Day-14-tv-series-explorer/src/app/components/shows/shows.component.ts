import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show.service';
import { ShowCardComponent } from '../show-card/show-card.component';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [CommonModule, FormsModule, ShowCardComponent],
  templateUrl: './shows.component.html',
  styleUrl: './shows.component.css'
})
export class ShowsComponent implements OnInit {
  shows: Show[] = [];
  languages: string[] = [];
  genres: string[] = [];
  statuses: string[] = ['Running', 'Ended', 'To Be Determined', 'In Development'];

  searchQuery = '';
  selectedLanguage = 'All';
  selectedGenre = 'All';
  selectedRating = 'All';
  selectedStatus = 'All';

  isLoading = false;
  errorMessage = '';
  isSearchMode = false;

  constructor(private showService: ShowService) {}

  ngOnInit(): void {
    this.loadAllShows();
  }

  loadAllShows(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.isSearchMode = false;

    this.showService.getAllShows().subscribe({
      next: (data) => {
        this.shows = data;
        this.populateFilterOptions(data);
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to fetch TV shows from TVmaze API. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  onSearch(): void {
    const trimmed = this.searchQuery.trim();
    if (!trimmed) {
      this.loadAllShows();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.isSearchMode = true;

    this.showService.searchShows(trimmed).subscribe({
      next: (data) => {
        this.shows = data;
        this.populateFilterOptions(data);
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Search request failed. Please check your connection and try again.';
        this.isLoading = false;
      }
    });
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.resetFilters();
    this.loadAllShows();
  }

  resetFilters(): void {
    this.selectedLanguage = 'All';
    this.selectedGenre = 'All';
    this.selectedRating = 'All';
    this.selectedStatus = 'All';
  }

  get filteredShows(): Show[] {
    return this.shows.filter((show) => {
      const matchesLanguage =
        this.selectedLanguage === 'All' || show.language === this.selectedLanguage;

      const matchesGenre =
        this.selectedGenre === 'All' ||
        (show.genres && show.genres.includes(this.selectedGenre));

      const matchesStatus =
        this.selectedStatus === 'All' || show.status === this.selectedStatus;

      const avg = show.rating?.average;
      let matchesRating = true;
      if (this.selectedRating === '9+') {
        matchesRating = avg !== null && avg !== undefined && avg >= 9;
      } else if (this.selectedRating === '8+') {
        matchesRating = avg !== null && avg !== undefined && avg >= 8;
      } else if (this.selectedRating === '6+') {
        matchesRating = avg !== null && avg !== undefined && avg >= 6;
      } else if (this.selectedRating === 'below6') {
        matchesRating = avg !== null && avg !== undefined && avg < 6;
      } else if (this.selectedRating === 'unrated') {
        matchesRating = avg === null || avg === undefined;
      }

      return matchesLanguage && matchesGenre && matchesStatus && matchesRating;
    });
  }

  private populateFilterOptions(data: Show[]): void {
    const langSet = new Set<string>();
    const genreSet = new Set<string>();

    for (const show of data) {
      if (show.language) {
        langSet.add(show.language);
      }
      if (show.genres) {
        for (const g of show.genres) {
          genreSet.add(g);
        }
      }
    }

    this.languages = Array.from(langSet).sort();
    this.genres = Array.from(genreSet).sort();
  }
}
