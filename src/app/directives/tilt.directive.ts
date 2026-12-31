import { Directive, ElementRef, NgZone, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appTilt]',
  standalone: true
})
export class TiltDirective implements OnInit, OnDestroy {
  private bounds?: DOMRect;
  private frame = 0;
  private x = 0;
  private y = 0;
  private readonly enter = () => {
    this.bounds = this.element.nativeElement.getBoundingClientRect();
  };
  private readonly move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || document.documentElement.dataset['motion'] === 'off') return;
    if (!this.bounds) this.enter();
    const bounds = this.bounds!;
    this.x = (event.clientX - bounds.left) / bounds.width - 0.5;
    this.y = (event.clientY - bounds.top) / bounds.height - 0.5;
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      const style = this.element.nativeElement.style;
      style.setProperty('--tilt-x', `${-this.y * 10}deg`);
      style.setProperty('--tilt-y', `${this.x * 10}deg`);
    });
  };
  private readonly reset = () => {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.bounds = undefined;
    const style = this.element.nativeElement.style;
    ['--tilt-x', '--tilt-y'].forEach(key => style.removeProperty(key));
  };

  constructor(private element: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      const element = this.element.nativeElement;
      element.addEventListener('pointerenter', this.enter, { passive: true });
      element.addEventListener('pointermove', this.move, { passive: true });
      element.addEventListener('pointerleave', this.reset);
      element.addEventListener('pointercancel', this.reset);
    });
  }

  ngOnDestroy(): void {
    const element = this.element.nativeElement;
    cancelAnimationFrame(this.frame);
    element.removeEventListener('pointerenter', this.enter);
    element.removeEventListener('pointermove', this.move);
    element.removeEventListener('pointerleave', this.reset);
    element.removeEventListener('pointercancel', this.reset);
  }
}
