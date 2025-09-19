import { Directive, ElementRef, HostListener, Input ,inject} from '@angular/core';

@Directive({
  selector: '[highlightText]'
})
export class HighlightText {
  @Input() highlightColor: string = 'orange';

  private el = inject(ElementRef);

  constructor() {
    this.el.nativeElement.style.backgroundColor = 'yellow';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.color = this.highlightColor;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.color = '';
  }

  

}
