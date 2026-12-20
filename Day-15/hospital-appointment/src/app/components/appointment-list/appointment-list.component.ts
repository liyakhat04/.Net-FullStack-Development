import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Appointment, DEPARTMENTS } from '../../models/appointment.model';
import { AppointmentCardComponent } from '../appointment-card/appointment-card.component';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, AppointmentCardComponent],
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.css'
})
export class AppointmentListComponent {
  @Input() appointments: Appointment[] = [];
  @Output() cancelAppointment = new EventEmitter<number>();

  departments: string[] = DEPARTMENTS;
  searchTerm = '';
  selectedDepartment = 'All';

  get filteredAppointments(): Appointment[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.appointments.filter((appt) => {
      const matchesName =
        !query || appt.patientName.toLowerCase().includes(query);
      const matchesDepartment =
        this.selectedDepartment === 'All' || appt.department === this.selectedDepartment;
      return matchesName && matchesDepartment;
    });
  }

  onCancelFromCard(appointmentId: number): void {
    this.cancelAppointment.emit(appointmentId);
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedDepartment = 'All';
  }
}
