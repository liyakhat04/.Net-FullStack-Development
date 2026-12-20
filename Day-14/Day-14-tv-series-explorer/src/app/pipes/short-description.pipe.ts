import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: true
})
export class ShortDescriptionPipe implements PipeTransform {
  transform(description: string | null | undefined, maxLength: number = 120): string {
    if (!description) {
      return 'No description available.';
    }

    const plainText = description.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    if (!plainText) {
      return 'No description available.';
    }

    if (plainText.length <= maxLength) {
      return plainText;
    }

    return `${plainText.slice(0, maxLength).trimEnd()}...`;
  }
}
