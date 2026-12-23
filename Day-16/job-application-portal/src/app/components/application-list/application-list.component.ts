import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { JOB_ROLES, JobApplication } from '../../models/job-application.model';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './application-list.component.html',
  styleUrl: './application-list.component.css'
})
export class ApplicationListComponent implements OnInit {
  applications: JobApplication[] = [];
  jobRoles = JOB_ROLES;

  searchControl = new FormControl('');
  roleFilterControl = new FormControl('All');

  constructor(
    private applicationService: ApplicationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.applications = this.applicationService.getAllApplications();
  }

  get filteredApplications(): JobApplication[] {
    const query = (this.searchControl.value ?? '').trim().toLowerCase();
    const role = this.roleFilterControl.value ?? 'All';

    return this.applications.filter((app) => {
      const matchesName =
        !query ||
        app.personalInformation.fullName.toLowerCase().includes(query);
      const matchesRole =
        role === 'All' || app.professionalInformation.jobRole === role;
      return matchesName && matchesRole;
    });
  }

  viewDetails(id: number): void {
    this.router.navigate(['/applications', id]);
  }

  deleteApplication(id: number): void {
    this.applicationService.deleteApplication(id);
    this.loadApplications();
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.roleFilterControl.setValue('All');
  }
}
