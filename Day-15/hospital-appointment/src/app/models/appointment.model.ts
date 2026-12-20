export type AppointmentStatus = 'Confirmed' | 'Cancelled';

export interface AppointmentFormData {
  patientName: string;
  email: string;
  phoneNumber: string;
  age: number | null;
  gender: string;
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  acceptTerms: boolean;
}

export interface Appointment {
  id: number;
  patientName: string;
  email: string;
  phoneNumber: string;
  age: number;
  gender: string;
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: AppointmentStatus;
}

export const DEPARTMENTS: string[] = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Neurology'
];

export const DOCTORS_BY_DEPARTMENT: Record<string, string[]> = {
  'General Medicine': ['Dr. Ananya Rao', 'Dr. Suresh Kulkarni'],
  Cardiology: ['Dr. Rajeshwar Nair', 'Dr. Kavitha Menon'],
  Dermatology: ['Dr. Meenakshi Verma', 'Dr. Arjun Deshmukh'],
  Orthopedics: ['Dr. Vikramjit Singh', 'Dr. Sneha Reddy'],
  Neurology: ['Dr. Prakash Subramanian', 'Dr. Divya Krishnan']
};
