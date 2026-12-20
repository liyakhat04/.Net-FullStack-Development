import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import {
  AppointmentFormData,
  DEPARTMENTS,
  DOCTORS_BY_DEPARTMENT
} from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.component.html',
  styleUrl: './appointment-form.component.css'
})
export class AppointmentFormComponent {
  @Output() appointmentBooked = new EventEmitter<AppointmentFormData>();

  @ViewChild('appointmentForm') appointmentForm?: NgForm;
  @ViewChild('patientNameInput') patientNameInput?: ElementRef<HTMLInputElement>;

  departments: string[] = DEPARTMENTS;
  availableDoctors: string[] = [];
  todayDate: string = this.getTodayIsoDate();

  formData: AppointmentFormData = this.createEmptyFormData();

  onDepartmentChange(): void {
    this.availableDoctors = DOCTORS_BY_DEPARTMENT[this.formData.department] ?? [];
    this.formData.doctorName = '';
  }

  get isPastDate(): boolean {
    if (!this.formData.appointmentDate) {
      return false;
    }
    return this.formData.appointmentDate < this.todayDate;
  }

  onSubmit(form: NgForm): void {
    if (form.invalid || this.isPastDate) {
      form.control.markAllAsTouched();
      return;
    }

    this.appointmentBooked.emit({ ...this.formData });
    this.resetAppointmentForm();
  }

  // Public method invoked from parent via @ViewChild
  public resetAppointmentForm(): void {
    this.formData = this.createEmptyFormData();
    this.availableDoctors = [];
    this.appointmentForm?.resetForm(this.formData);
  }

  // Public method invoked from parent via @ViewChild
  public focusPatientName(): void {
    if (this.patientNameInput?.nativeElement) {
      this.patientNameInput.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
      this.patientNameInput.nativeElement.focus();
    }
  }

  private createEmptyFormData(): AppointmentFormData {
    return {
      patientName: '',
      email: '',
      phoneNumber: '',
      age: null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      acceptTerms: false
    };
  }

  private getTodayIsoDate(): string {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
}
