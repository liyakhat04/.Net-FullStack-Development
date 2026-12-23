import { Injectable } from '@angular/core';
import { JobApplication, JobApplicationFormPayload } from '../models/job-application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private nextId = 1002;

  private applications: JobApplication[] = [
    {
      id: 1001,
      submittedAt: '2026-12-20T10:30:00.000Z',
      personalInformation: {
        fullName: 'Ananya Deshmukh',
        email: 'ananya.dev@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2001-06-14',
        gender: 'Female',
        address: '42 Jubilee Enclave, Madhapur',
        city: 'Hyderabad',
        pinCode: '500081'
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science & Engineering',
        collegeName: 'JNTU Hyderabad',
        graduationYear: 2023,
        percentage: 84.5
      },
      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Experienced',
        yearsOfExperience: 2,
        previousCompany: 'TechNova Solutions',
        expectedSalary: 85000,
        preferredLocation: 'Hyderabad',
        noticePeriod: '30 Days',
        applicationSource: 'Online Portal'
      },
      skills: [
        { skillName: 'Angular', proficiency: 'Advanced' },
        { skillName: 'ASP.NET Core', proficiency: 'Intermediate' },
        { skillName: 'SQL Server', proficiency: 'Intermediate' }
      ],
      projects: [
        {
          title: 'Enterprise Inventory Tracker',
          technologies: 'Angular, .NET 8 Web API, Bootstrap 5',
          description:
            'Built a role-based inventory tracking dashboard with real-time stock alerts and audit logs.',
          githubUrl: 'https://github.com/ananyadev/inventory-tracker'
        }
      ],
      accountInformation: {
        username: 'ananya_dev',
        acceptTerms: true
      }
    }
  ];

  addApplication(payload: JobApplicationFormPayload): JobApplication {
    // Explicitly exclude password and confirmPassword from stored data
    const record: JobApplication = {
      id: this.nextId++,
      submittedAt: new Date().toISOString(),
      personalInformation: { ...payload.personalInformation },
      educationalInformation: {
        ...payload.educationalInformation,
        graduationYear: Number(payload.educationalInformation.graduationYear),
        percentage: Number(payload.educationalInformation.percentage)
      },
      professionalInformation: {
        ...payload.professionalInformation,
        expectedSalary: Number(payload.professionalInformation.expectedSalary),
        yearsOfExperience:
          payload.professionalInformation.experienceType === 'Experienced'
            ? Number(payload.professionalInformation.yearsOfExperience)
            : null,
        previousCompany:
          payload.professionalInformation.experienceType === 'Experienced'
            ? payload.professionalInformation.previousCompany
            : '',
        noticePeriod:
          payload.professionalInformation.experienceType === 'Experienced'
            ? payload.professionalInformation.noticePeriod
            : ''
      },
      skills: payload.skills.map((s) => ({ ...s })),
      projects: payload.projects.map((p) => ({ ...p })),
      accountInformation: {
        username: payload.accountInformation.username,
        acceptTerms: payload.accountInformation.acceptTerms
      }
    };

    this.applications = [record, ...this.applications];
    return record;
  }

  getAllApplications(): JobApplication[] {
    return [...this.applications];
  }

  getApplicationById(id: number): JobApplication | undefined {
    return this.applications.find((app) => app.id === id);
  }

  deleteApplication(id: number): void {
    this.applications = this.applications.filter((app) => app.id !== id);
  }
}
