import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import {
  ALLOWED_EMAIL_DOMAINS,
  JOB_ROLES,
  JobApplicationFormPayload,
  PROFICIENCY_LEVELS,
  QUALIFICATIONS
} from '../../models/job-application.model';
import { ApplicationService } from '../../services/application.service';
import {
  emailDomainValidator,
  minimumAgeValidator,
  nameValidator,
  passwordMatchValidator,
  passwordStrengthValidator,
  uniqueSkillsValidator,
  usernameValidator
} from '../../validators/custom.validators';

@Component({
  selector: 'app-job-application-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './job-application-form.component.html',
  styleUrl: './job-application-form.component.css'
})
export class JobApplicationFormComponent implements OnInit, OnDestroy {
  applicationForm!: FormGroup;
  qualifications = QUALIFICATIONS;
  jobRoles = JOB_ROLES;
  proficiencyLevels = PROFICIENCY_LEVELS;
  currentYear = new Date().getFullYear();

  submittedSuccessMessage = '';
  lastSubmittedId: number | null = null;
  showValuePreview = false;

  private expSub?: Subscription;

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.setupExperienceConditionalValidation();
  }

  ngOnDestroy(): void {
    this.expSub?.unsubscribe();
  }

  private buildForm(): void {
    this.applicationForm = this.fb.group({
      personalInformation: this.fb.group({
        fullName: new FormControl('', [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(60),
          nameValidator
        ]),
        email: [
          '',
          [
            Validators.required,
            Validators.email,
            emailDomainValidator(ALLOWED_EMAIL_DOMAINS)
          ]
        ],
        phoneNumber: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[0-9]{10}$/),
            Validators.maxLength(10)
          ]
        ],
        dateOfBirth: ['', [Validators.required, minimumAgeValidator(18)]],
        gender: ['', Validators.required],
        address: ['', [Validators.required, Validators.minLength(10)]],
        city: ['', Validators.required],
        pinCode: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[0-9]{6}$/),
            Validators.maxLength(6)
          ]
        ]
      }),

      educationalInformation: this.fb.group({
        qualification: ['', Validators.required],
        specialization: ['', Validators.required],
        collegeName: ['', Validators.required],
        graduationYear: [
          null,
          [
            Validators.required,
            Validators.min(1970),
            Validators.max(this.currentYear)
          ]
        ],
        percentage: [
          null,
          [Validators.required, Validators.min(0), Validators.max(100)]
        ]
      }),

      professionalInformation: this.fb.group({
        jobRole: ['', Validators.required],
        experienceType: ['Fresher', Validators.required],
        yearsOfExperience: [null],
        previousCompany: [''],
        expectedSalary: [null, [Validators.required, Validators.min(15000)]],
        preferredLocation: ['', Validators.required],
        noticePeriod: [''],
        // Disabled control to demonstrate getRawValue()
        applicationSource: [{ value: 'Online Portal', disabled: true }]
      }),

      skills: this.fb.array([this.createSkillGroup()], [uniqueSkillsValidator]),

      projects: this.fb.array([]),

      accountInformation: this.fb.group(
        {
          username: [
            '',
            [Validators.required, Validators.minLength(5), usernameValidator]
          ],
          password: [
            '',
            [
              Validators.required,
              Validators.minLength(6),
              passwordStrengthValidator
            ]
          ],
          confirmPassword: ['', Validators.required],
          acceptTerms: [false, Validators.requiredTrue]
        },
        { validators: passwordMatchValidator }
      )
    });
  }

  private setupExperienceConditionalValidation(): void {
    const profGroup = this.professionalInfo;
    const expTypeCtrl = profGroup.get('experienceType')!;

    this.applyExperienceValidators(expTypeCtrl.value);

    this.expSub = expTypeCtrl.valueChanges.subscribe((value: string) => {
      this.applyExperienceValidators(value);
    });
  }

  private applyExperienceValidators(experienceType: string): void {
    const yearsCtrl = this.professionalInfo.get('yearsOfExperience')!;
    const companyCtrl = this.professionalInfo.get('previousCompany')!;
    const noticeCtrl = this.professionalInfo.get('noticePeriod')!;

    if (experienceType === 'Experienced') {
      yearsCtrl.setValidators([
        Validators.required,
        Validators.min(1),
        Validators.max(50)
      ]);
      companyCtrl.setValidators([Validators.required, Validators.minLength(2)]);
      noticeCtrl.setValidators([Validators.required]);
    } else {
      yearsCtrl.clearValidators();
      companyCtrl.clearValidators();
      noticeCtrl.clearValidators();
      yearsCtrl.setValue(null);
      companyCtrl.setValue('');
      noticeCtrl.setValue('');
    }

    yearsCtrl.updateValueAndValidity();
    companyCtrl.updateValueAndValidity();
    noticeCtrl.updateValueAndValidity();
  }

  // Group & Array Getters
  get personalInfo(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInfo(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInfo(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInfo(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  get isExperienced(): boolean {
    return this.professionalInfo.get('experienceType')?.value === 'Experienced';
  }

  // Dynamic FormArray: Skills
  createSkillGroup(skillName = '', proficiency = 'Intermediate'): FormGroup {
    return this.fb.group({
      skillName: [skillName, Validators.required],
      proficiency: [proficiency, Validators.required]
    });
  }

  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkillGroup());
    }
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  // Dynamic FormArray: Projects
  createProjectGroup(): FormGroup {
    return this.fb.group({
      title: ['', Validators.required],
      technologies: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(20)]],
      githubUrl: [
        '',
        Validators.pattern(/^https?:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+\/?$/i)
      ]
    });
  }

  addProject(): void {
    this.projects.push(this.createProjectGroup());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  // Validation UI helper
  isInvalid(control: AbstractControl | null): boolean {
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  isValid(control: AbstractControl | null): boolean {
    return !!(control && control.valid && (control.touched || control.dirty));
  }

  // Task 6: setValue() - Populate complete sample application
  populateSampleApplication(): void {
    while (this.skills.length > 2) {
      this.skills.removeAt(this.skills.length - 1);
    }
    while (this.skills.length < 2) {
      this.skills.push(this.createSkillGroup());
    }

    while (this.projects.length > 1) {
      this.projects.removeAt(this.projects.length - 1);
    }
    while (this.projects.length < 1) {
      this.projects.push(this.createProjectGroup());
    }

    this.applicationForm.setValue({
      personalInformation: {
        fullName: 'Rahul Sharma',
        email: 'rahul.sharma@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2000-05-15',
        gender: 'Male',
        address: '12-4-56 MG Road, Benz Circle',
        city: 'Vijayawada',
        pinCode: '520010'
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'KL University',
        graduationYear: 2022,
        percentage: 86
      },
      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Experienced',
        yearsOfExperience: 3,
        previousCompany: 'Infosys Limited',
        expectedSalary: 95000,
        preferredLocation: 'Hyderabad',
        noticePeriod: '30 Days',
        applicationSource: 'Online Portal'
      },
      skills: [
        { skillName: 'Angular', proficiency: 'Advanced' },
        { skillName: 'C# & .NET Core', proficiency: 'Advanced' }
      ],
      projects: [
        {
          title: 'Hospital Appointment System',
          technologies: 'Angular 17, ASP.NET Core, SQL Server, Bootstrap 5',
          description:
            'Developed a responsive multi-specialty hospital booking platform with role-based scheduling and notifications.',
          githubUrl: 'https://github.com/rahulsharma/hospital-portal'
        }
      ],
      accountInformation: {
        username: 'rahul_dev01',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        acceptTerms: true
      }
    });

    this.applicationForm.markAllAsTouched();
  }

  // Task 6: patchValue() - Update selected personal information
  patchSamplePersonalInfo(): void {
    this.applicationForm.patchValue({
      personalInformation: {
        city: 'Bengaluru',
        pinCode: '560001'
      }
    });
    this.personalInfo.get('city')?.markAsDirty();
    this.personalInfo.get('pinCode')?.markAsDirty();
  }

  // Task 6: reset() - Clear the application form
  resetForm(): void {
    this.applicationForm.reset({
      professionalInformation: {
        experienceType: 'Fresher',
        applicationSource: 'Online Portal'
      },
      accountInformation: {
        acceptTerms: false
      }
    });

    this.skills.clear();
    this.skills.push(this.createSkillGroup());
    this.projects.clear();
    this.submittedSuccessMessage = '';
    this.lastSubmittedId = null;
  }

  // Task 6: markAllAsTouched() & getRawValue()
  onSubmit(): void {
    this.submittedSuccessMessage = '';

    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    const rawPayload = this.applicationForm.getRawValue() as JobApplicationFormPayload;
    const saved = this.applicationService.addApplication(rawPayload);

    this.lastSubmittedId = saved.id;
    this.submittedSuccessMessage = `Application #${saved.id} submitted successfully for ${saved.personalInformation.fullName}!`;
    this.resetForm();
    this.lastSubmittedId = saved.id;
    this.submittedSuccessMessage = `Application #${saved.id} submitted successfully for ${saved.personalInformation.fullName}!`;
  }
}
