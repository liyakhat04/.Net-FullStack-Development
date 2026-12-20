import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Appointment, AppointmentFormData } from '../../models/appointment.model';
import { AppointmentSummaryComponent } from '../appointment-summary/appointment-summary.component';
import { AppointmentFormComponent } from '../appointment-form/appointment-form.component';
import { AppointmentListComponent } from '../appointment-list/appointment-list.component';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    CommonModule,
    AppointmentSummaryComponent,
    AppointmentFormComponent,
    AppointmentListComponent
  ],
  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.css'
})
export class AppointmentsComponent {
  @ViewChild(AppointmentFormComponent)
  appointmentFormComponent!: AppointmentFormComponent;

  statusMessage = '';
  statusType: 'success' | 'warning' = 'success';

  appointments: Appointment[] = [
    {
      id: 1001,
      patientName: 'Ramesh Babu',
      email: 'ramesh.babu@example.com',
      phoneNumber: '9876543210',
      age: 42,
      gender: 'Male',
      department: 'Cardiology',
      doctorName: 'Dr. Rajeshwar Nair',
      appointmentDate: '2026-12-22',
      appointmentTime: '10:30',
      reason: 'Routine cardiac checkup and ECG follow-up consultation.',
      status: 'Confirmed'
    },
    {
      id: 1002,
      patientName: 'Lakshmi Devi',
      email: 'lakshmi.devi@example.com',
      phoneNumber: '9123456780',
      age: 34,
      gender: 'Female',
      department: 'Dermatology',
      doctorName: 'Dr. Meenakshi Verma',
      appointmentDate: '2026-12-23',
      appointmentTime: '14:00',
      reason: 'Seasonal skin allergy consultation and prescription review.',
      status: 'Confirmed'
    }
  ];

  onAppointmentBooked(formData: AppointmentFormData): void {
    const nextId =
      this.appointments.length > 0
        ? Math.max(...this.appointments.map((a) => a.id)) + 1
        : 1001;

    const newAppointment: Appointment = {
      id: nextId,
      patientName: formData.patientName.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      age: Number(formData.age),
      gender: formData.gender,
      department: formData.department,
      doctorName: formData.doctorName,
      appointmentDate: formData.appointmentDate,
      appointmentTime: formData.appointmentTime,
      reason: formData.reason.trim(),
      status: 'Confirmed'
    };

    this.appointments = [newAppointment, ...this.appointments];
    this.statusType = 'success';
    this.statusMessage = `Appointment #${newAppointment.id} confirmed for ${newAppointment.patientName} with ${newAppointment.doctorName}.`;
  }

  onCancelAppointment(appointmentId: number): void {
    this.appointments = this.appointments.map((appt) =>
      appt.id === appointmentId ? { ...appt, status: 'Cancelled' } : appt
    );
    this.statusType = 'warning';
    this.statusMessage = `Appointment #${appointmentId} has been cancelled.`;
  }

  // Parent action invoking child method via @ViewChild
  clearChildForm(): void {
    this.appointmentFormComponent.resetAppointmentForm();
  }

  // Parent action invoking child method via @ViewChild
  focusChildPatientName(): void {
    this.appointmentFormComponent.focusPatientName();
  }
}
