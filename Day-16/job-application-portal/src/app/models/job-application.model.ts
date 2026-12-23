export interface Skill {
  skillName: string;
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ProjectDetail {
  title: string;
  technologies: string;
  description: string;
  githubUrl?: string;
}

export interface PersonalInformation {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  city: string;
  pinCode: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  collegeName: string;
  graduationYear: number;
  percentage: number;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: 'Fresher' | 'Experienced';
  yearsOfExperience?: number | null;
  previousCompany?: string;
  expectedSalary: number;
  preferredLocation: string;
  noticePeriod?: string;
  applicationSource?: string;
}

export interface AccountSummary {
  username: string;
  acceptTerms: boolean;
}

export interface JobApplicationFormPayload {
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  skills: Skill[];
  projects: ProjectDetail[];
  accountInformation: {
    username: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
  };
}

export interface JobApplication {
  id: number;
  submittedAt: string;
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  skills: Skill[];
  projects: ProjectDetail[];
  accountInformation: AccountSummary;
}

export const QUALIFICATIONS: string[] = [
  'B.Tech',
  'B.E',
  'B.Sc',
  'BCA',
  'MCA',
  'M.Tech',
  'MBA'
];

export const JOB_ROLES: string[] = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Software Tester',
  'Data Analyst',
  'UI/UX Designer'
];

export const PROFICIENCY_LEVELS: Array<'Beginner' | 'Intermediate' | 'Advanced'> = [
  'Beginner',
  'Intermediate',
  'Advanced'
];

export const ALLOWED_EMAIL_DOMAINS: string[] = [
  'gmail.com',
  'outlook.com',
  'yahoo.com'
];
