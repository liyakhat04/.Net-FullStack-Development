import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
  standalone: true
})
export class RuntimeFormatPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    if (minutes === null || minutes === undefined || minutes <= 0) {
      return 'N/A';
    }

    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;

    const hrLabel = hrs === 1 ? '1 hr' : `${hrs} hrs`;
    const minLabel = mins === 1 ? '1 min' : `${mins} mins`;

    if (hrs > 0 && mins > 0) {
      return `${hrLabel} ${minLabel}`;
    }
    if (hrs > 0) {
      return hrLabel;
    }
    return minLabel;
  }
}
