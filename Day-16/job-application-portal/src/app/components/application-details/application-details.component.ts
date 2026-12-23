import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JobApplication } from '../../models/job-application.model';
import { ApplicationService } from '../../services/application.service';
import { ExperienceSummaryPipe } from '../../pipes/experience-summary.pipe';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [CommonModule, RouterLink, ExperienceSummaryPipe],
  templateUrl: './application-details.component.html',
  styleUrl: './application-details.component.css'
})
export class ApplicationDetailsComponent implements OnInit {
  application?: JobApplication;

  constructor(
    private route: ActivatedRoute,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.application = this.applicationService.getApplicationById(id);
    }
  }
}
