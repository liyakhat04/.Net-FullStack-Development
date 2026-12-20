import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show.service';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShortDescriptionPipe,
    ShowStatusPipe
  ],
  templateUrl: './show-details.component.html',
  styleUrl: './show-details.component.css'
})
export class ShowDetailsComponent implements OnInit {
  show: Show | null = null;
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
    const id = Number(idParam);
    if (!id || Number.isNaN(id)) {
      this.errorMessage = 'Invalid TV show ID.';
      return;
    }

    this.loadShow(id);
  }

  loadShow(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.showService.getShowById(id).subscribe({
      next: (data) => {
        this.show = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load show details. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  viewEpisodes(): void {
    if (this.show) {
      this.router.navigate(['/shows', this.show.id, 'episodes']);
    }
  }
}
