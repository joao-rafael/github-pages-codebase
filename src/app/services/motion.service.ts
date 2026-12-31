import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly key = 'animations-disabled';
  private readonly preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  private saved = localStorage.getItem(this.key);
  private readonly state = signal(this.saved === null ? this.preference.matches : this.saved === 'true');
  readonly disabled = this.state.asReadonly();
  private readonly changes = new BehaviorSubject(this.state());
  readonly disabled$ = this.changes.asObservable();

  constructor() {
    this.apply(this.state());
    this.preference.addEventListener('change', event => {
      if (this.saved === null) this.apply(event.matches);
    });
  }

  toggle(): void {
    const disabled = !this.state();
    this.saved = String(disabled);
    localStorage.setItem(this.key, this.saved);
    this.apply(disabled);
  }

  private apply(disabled: boolean): void {
    document.documentElement.setAttribute('data-motion', disabled ? 'off' : 'on');
    this.state.set(disabled);
    this.changes.next(disabled);
  }
}
