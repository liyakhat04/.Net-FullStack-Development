import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * 1. Name Validator
 * Allows only alphabetic characters and spaces; rejects whitespace-only values.
 */
export function nameValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string | null | undefined;
  if (!value) {
    return null;
  }

  const trimmed = value.trim();
  const alphaSpacePattern = /^[A-Za-z ]+$/;
  if (trimmed.length === 0 || !alphaSpacePattern.test(value)) {
    return {
      invalidName: 'Name must contain only alphabetic characters and spaces.'
    };
  }
  return null;
}

/**
 * 2. Email Domain Validator (Parameterized)
 * Allows only emails belonging to the specified allowedDomains list.
 */
export function emailDomainValidator(allowedDomains: string[]): ValidatorFn {
  const normalized = allowedDomains.map((d) => d.toLowerCase());
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value as string | null | undefined)?.trim();
    if (!value || !value.includes('@')) {
      return null;
    }

    const domain = value.split('@')[1]?.toLowerCase() ?? '';
    if (!normalized.includes(domain)) {
      return {
        invalidDomain: 'Please enter an email with an allowed domain.'
      };
    }
    return null;
  };
}

/**
 * 3. Password Strength Validator
 * Returns granular error flags for each missing password requirement.
 */
export function passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
  const value = (control.value as string | null | undefined) ?? '';
  if (!value) {
    return null;
  }

  const errors: ValidationErrors = {};

  if (value.length < 6) {
    errors['minLength'] = true;
  }
  if (!/[A-Z]/.test(value)) {
    errors['missingUppercase'] = true;
  }
  if (!/[a-z]/.test(value)) {
    errors['missingLowercase'] = true;
  }
  if (!/[0-9]/.test(value)) {
    errors['missingNumber'] = true;
  }
  if (!/[^A-Za-z0-9\s]/.test(value)) {
    errors['missingSpecial'] = true;
  }
  if (/\s/.test(value)) {
    errors['hasWhitespace'] = true;
  }

  return Object.keys(errors).length > 0 ? { passwordStrength: errors } : null;
}

/**
 * 4. Confirm Password Validator (FormGroup-level cross-field validator)
 */
export function passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword
    ? null
    : { passwordMismatch: 'Password and Confirm Password do not match.' };
}

/**
 * 5. Age Validator (Parameterized)
 * Rejects future dates and enforces a minimum age in years.
 */
export function minimumAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string | null | undefined;
    if (!value) {
      return null;
    }

    const dob = new Date(value);
    if (Number.isNaN(dob.getTime())) {
      return { invalidDate: true };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dob > today) {
      return { futureDate: 'Date of birth cannot be in the future.' };
    }

    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    if (age < minAge) {
      return {
        minimumAge: {
          requiredAge: minAge,
          actualAge: age,
          message: `Applicant must be at least ${minAge} years old.`
        }
      };
    }

    return null;
  };
}

/**
 * 6. Username Validator
 * Must start with a letter and contain only letters, numbers, and underscores (no spaces).
 */
export function usernameValidator(control: AbstractControl): ValidationErrors | null {
  const value = (control.value as string | null | undefined) ?? '';
  if (!value) {
    return null;
  }

  const pattern = /^[A-Za-z][A-Za-z0-9_]*$/;
  if (!pattern.test(value)) {
    return {
      invalidUsername:
        'Username must start with a letter and contain only letters, numbers, and underscores (no spaces).'
    };
  }
  return null;
}

/**
 * FormArray Validator: Prevent duplicate skill names (case-insensitive)
 */
export function uniqueSkillsValidator(control: AbstractControl): ValidationErrors | null {
  const array = control as FormArray;
  if (!array || !array.controls) {
    return null;
  }

  const seen = new Set<string>();
  for (const group of array.controls) {
    const name = ((group.get('skillName')?.value as string) || '').trim().toLowerCase();
    if (!name) {
      continue;
    }
    if (seen.has(name)) {
      return { duplicateSkills: 'Duplicate skill names are not allowed.' };
    }
    seen.add(name);
  }
  return null;
}
