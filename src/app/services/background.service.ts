import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type BackgroundEffect = 'blob' | 'rain' | 'particles' | 'knot' | 'terrain';

@Injectable({ providedIn: 'root' })
export class BackgroundService {
  private readonly STORAGE_KEY = 'background-effect';
  private readonly effects: BackgroundEffect[] = ['blob', 'rain', 'particles', 'knot', 'terrain'];
  private selectedEffectSubject: BehaviorSubject<BackgroundEffect>;
  readonly effect$: Observable<BackgroundEffect>;

  constructor() {
    this.selectedEffectSubject = new BehaviorSubject<BackgroundEffect>(this.getCurrentEffect());
    this.effect$ = this.selectedEffectSubject.asObservable();
  }

  get selectedEffect(): BackgroundEffect {
    return this.selectedEffectSubject.value;
  }

  nextEffect(): void {
    const index = this.effects.indexOf(this.selectedEffect);
    this.setEffect(this.effects[(index + 1) % this.effects.length]);
  }

  randomizeEffect(): void {
    this.setEffect(this.getRandomEffect(this.selectedEffectSubject.value));
  }

  private setEffect(effect: BackgroundEffect): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, effect);
    }

    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-background-effect', effect);
    }

    this.selectedEffectSubject.next(effect);
  }

  private getCurrentEffect(): BackgroundEffect {
    if (typeof window === 'undefined') {
      return this.getRandomEffect();
    }

    const saved = localStorage.getItem(this.STORAGE_KEY) as BackgroundEffect | null;
    // Pick from every scene on a fresh load, including the two 3D scenes.
    const effect = this.getRandomEffect(saved);
    localStorage.setItem(this.STORAGE_KEY, effect);
    document.documentElement.setAttribute('data-background-effect', effect);
    return effect;
  }

  private getRandomEffect(previous?: BackgroundEffect | null): BackgroundEffect {
    const choices = this.effects.filter(effect => effect !== previous);
    return choices[Math.floor(Math.random() * choices.length)];
  }
}
