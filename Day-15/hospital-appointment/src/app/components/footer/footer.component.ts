import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  hospitalName = 'CarePlus Multi-Specialty Hospital';
  contactPhone = '+91 1800-425-9090';
  contactEmail = 'appointments@careplushospital.in';
  address = 'MG Road, Vijayawada, Andhra Pradesh';
  currentYear = new Date().getFullYear();
}
