import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Episode } from '../../models/show.model';
import { ShowService } from '../../services/show.service';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [CommonModule, FormsModule, RuntimeFormatPipe, ShortDescriptionPipe],
  templateUrl: './episodes.component.html',
  styleUrl: './episodes.component.css'
})
export class EpisodesComponent implements OnInit {
  showId = 0;
  showName = '';
  episodes: Episode[] = [];
  seasons: number[] = [];
  selectedSeason: string = 'All';

  isLoading = false;
  errorMessage = '';
  readonly fallbackImage = 'assets/no-image.svg';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private showService: ShowService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.showId = Number(idParam);

    if (!this.showId || Number.isNaN(this.showId)) {
      this.errorMessage = 'Invalid TV show ID.';
      return;
    }

    this.loadShowTitle();
    this.loadEpisodes();
  }

  loadShowTitle(): void {
    this.showService.getShowById(this.showId).subscribe({
      next: (show) => {
        this.showName = show.name;
      },
      error: () => {
        this.showName = `Show #${this.showId}`;
      }
    });
  }

  loadEpisodes(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: (data) => {
        this.episodes = data;
        this.seasons = Array.from(new Set(data.map((ep) => ep.season))).sort((a, b) => a - b);
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to fetch episodes. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  get filteredEpisodes(): Episode[] {
    if (this.selectedSeason === 'All') {
      return this.episodes;
    }
    const seasonNum = Number(this.selectedSeason);
    return this.episodes.filter((ep) => ep.season === seasonNum);
  }

  backToDetails(): void {
    this.router.navigate(['/shows', this.showId]);
  }
}
