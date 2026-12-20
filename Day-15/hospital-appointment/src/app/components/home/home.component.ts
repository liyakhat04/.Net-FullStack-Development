import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  hospitalName = 'CarePlus Multi-Specialty Hospital';
  tagline = 'Compassionate Care, Advanced Medicine, Seamless Online Scheduling';
  description =
    'Book specialist consultations across General Medicine, Cardiology, Dermatology, Orthopedics, and Neurology in minutes with real-time confirmation.';
  emergencyHelpline = '+91 1800-425-9090';
  workingHours = 'Mon – Sat: 8:00 AM – 8:00 PM | 24/7 Emergency';
  hospitalImageUrl = 'assets/hospital-banner.svg';

  constructor(private router: Router) {}

  goToAppointments(): void {
    this.router.navigate(['/appointments']);
  }
}
