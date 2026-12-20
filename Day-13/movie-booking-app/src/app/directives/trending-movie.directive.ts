import { Directive, ElementRef, Input, OnChanges, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovieDirective implements OnInit, OnChanges {
  @Input('appTrendingMovie') rating = 0;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    this.applyTrendingBorder();
  }

  ngOnChanges(): void {
    this.applyTrendingBorder();
  }

  private applyTrendingBorder(): void {
    if (this.rating >= 8.5) {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid #ffc107');
      this.renderer.setStyle(
        this.el.nativeElement,
        'box-shadow',
        '0 0.5rem 1.25rem rgba(255, 193, 7, 0.28)'
      );
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'border');
      this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
    }
  }
}
