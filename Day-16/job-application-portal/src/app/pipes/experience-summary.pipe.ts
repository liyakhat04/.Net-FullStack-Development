import { Pipe, PipeTransform } from '@angular/core';
import { ProfessionalInformation } from '../models/job-application.model';

@Pipe({
  name: 'experienceSummary',
  standalone: true
})
export class ExperienceSummaryPipe implements PipeTransform {
  transform(info: ProfessionalInformation | null | undefined): string {
    if (!info) {
      return 'N/A';
    }
    if (info.experienceType === 'Fresher') {
      return 'Fresher (0 Years)';
    }
    const yrs = info.yearsOfExperience ?? 0;
    const label = yrs === 1 ? '1 Year' : `${yrs} Years`;
    return info.previousCompany ? `${label} at ${info.previousCompany}` : label;
  }
}
