import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discountPrice',
  standalone: true
})
export class DiscountPricePipe implements PipeTransform {
  transform(price: number, discountPercentage: number): number {
    if (!price || price <= 0) {
      return 0;
    }
    if (!discountPercentage || discountPercentage <= 0) {
      return price;
    }
    return Math.round(price * (1 - discountPercentage));
  }
}
