import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Show } from '../../models/show.model';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';

@Component({
  selector: 'app-show-card',
  standalone: true,
  imports: [
    CommonModule,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],
  templateUrl: './show-card.component.html',
  styleUrl: './show-card.component.css'
})
export class ShowCardComponent {
  @Input() show!: Show;

  readonly fallbackImage = 'assets/no-image.svg';

  constructor(private router: Router) {}

  get statusBadgeClass(): string {
    switch (this.show.status) {
      case 'Running':
        return 'bg-success';
      case 'Ended':
        return 'bg-secondary';
      case 'To Be Determined':
        return 'bg-warning text-dark';
      case 'In Development':
        return 'bg-info text-dark';
      default:
        return 'bg-dark';
    }
  }

  viewDetails(): void {
    this.router.navigate(['/shows', this.show.id]);
  }
}
