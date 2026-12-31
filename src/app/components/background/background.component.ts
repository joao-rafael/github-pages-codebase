import {
  Component, OnDestroy, ElementRef,
  ViewChild, AfterViewInit, NgZone
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackgroundService, BackgroundEffect } from '../../services/background.service';
import { ThemeService } from '../../services/theme.service';
import { Subscription } from 'rxjs';
import { SceneRenderer } from './scene-renderer';
import { DepthScenes } from './depth-scenes';
import { MotionService } from '../../services/motion.service';

@Component({
  selector: 'app-background',
  standalone: true,
  imports: [CommonModule],
  template: `<canvas #canvas class="bg-canvas" aria-hidden="true"></canvas>`,
  styles: [`
    .bg-canvas {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 0;
    }
  `]
})
export class BackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private animFrame!: number;
  private primaryColor = '#2D54DF';
  private effect: BackgroundEffect;
  private effectSubscription?: Subscription;
  private themeSubscription?: Subscription;
  private motionSubscription?: Subscription;
  private readonly scenes = new SceneRenderer();
  private readonly depthScenes = new DepthScenes();
  private pointer = { x: 0, y: 0, z: 0 };
  private targetPointer = { x: 0, y: 0 };
  private lastFrame = 0;
  private readonly onResize = () => {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    this.restartEffect();
  };
  private readonly onPointer = (event: PointerEvent) => {
    this.targetPointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
    this.targetPointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
  };

  constructor(
    private bgService: BackgroundService,
    private themeService: ThemeService,
    private motionService: MotionService,
    private ngZone: NgZone
  ) {
    this.effect = bgService.selectedEffect;
  }

  ngAfterViewInit(): void {
    this.primaryColor = this.themeService.getCurrentTheme().primary;
    this.initCanvas();
    this.ngZone.runOutsideAngular(() => this.startEffect());
    this.effectSubscription = this.bgService.effect$.subscribe(effect => {
      if (effect === this.effect) return;
      this.effect = effect;
      this.primaryColor = this.themeService.getCurrentTheme().primary;
      this.restartEffect();
    });
    this.themeSubscription = this.themeService.getTheme().subscribe(theme => {
      if (theme.primary === this.primaryColor) return;
      this.primaryColor = theme.primary;
      this.restartEffect();
    });
    this.motionSubscription = this.motionService.disabled$.subscribe(disabled => {
      if (disabled) {
        // Keep the last frame visible while the background fades out.
        cancelAnimationFrame(this.animFrame);
      } else {
        this.restartEffect();
      }
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animFrame);
    this.effectSubscription?.unsubscribe();
    this.themeSubscription?.unsubscribe();
    this.motionSubscription?.unsubscribe();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onPointer);
  }

  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    this.ctx = canvas.getContext('2d')!;

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('resize', this.onResize);
      window.addEventListener('pointermove', this.onPointer, { passive: true });
    });
  }

  private nextFrame(draw: () => void): void {
    if (this.motionService.disabled()) return;
    this.animFrame = requestAnimationFrame(timestamp => {
      const elapsed = this.lastFrame ? Math.min(50, timestamp - this.lastFrame) : 16.67;
      this.lastFrame = timestamp;
      const ease = 1 - Math.exp(-elapsed / 110);
      this.pointer.x += (this.targetPointer.x - this.pointer.x) * ease;
      this.pointer.y += (this.targetPointer.y - this.pointer.y) * ease;
      draw();
    });
  }

  private frameClock(): () => number {
    let previous = performance.now();
    return () => {
      const now = performance.now();
      const step = Math.min(3, (now - previous) / (1000 / 60));
      previous = now;
      return step;
    };
  }

  private hexToRgb(hex: string): { r: number; g: number; b: number } {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? { r: parseInt(r[1], 16), g: parseInt(r[2], 16), b: parseInt(r[3], 16) }
             : { r: 45, g: 84, b: 223 };
  }

  private startEffect(): void {
    this.runScene();
  }

  private runScene(): void {
    const color = this.hexToRgb(this.primaryColor);
    const canvas = this.canvasRef.nativeElement;
    const clock = this.frameClock();
    let time = 0;
    const draw = () => {
      time += clock() / 60;
      this.ctx.clearRect(0, 0, canvas.width, canvas.height);
      const effect = this.effect;
      if (effect === 'knot' || effect === 'terrain') {
        this.scenes[effect](this.ctx, canvas.width, canvas.height, time, color, this.pointer);
      } else {
        this.depthScenes[effect](this.ctx, canvas.width, canvas.height, time, color, this.pointer);
      }
      this.nextFrame(draw);
    };
    draw();
  }

  private restartEffect(): void {
    cancelAnimationFrame(this.animFrame);
    this.lastFrame = 0;
    this.ctx.clearRect(0, 0, this.canvasRef.nativeElement.width, this.canvasRef.nativeElement.height);
    this.ngZone.runOutsideAngular(() => this.startEffect());
  }

}
