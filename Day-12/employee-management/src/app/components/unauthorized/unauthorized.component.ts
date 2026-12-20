import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.css'
})
export class UnauthorizedComponent {
  constructor(private authService: AuthService) {}

  get dashboardLink(): string {
    const role = this.authService.getUserRole();
    if (role === 'ADMIN') {
      return '/admin/dashboard';
    }
    if (role === 'EMPLOYEE') {
      return '/employee/dashboard';
    }
    return '/login';
  }

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}
