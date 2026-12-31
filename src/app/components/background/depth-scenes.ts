type Color = { r: number; g: number; b: number };
type Pointer = { x: number; y: number };
type Point = { x: number; y: number; z: number };

export class DepthScenes {
  private readonly seeds = Array.from({ length: 600 }, (_, i) => {
    const random = (n: number) => {
      const value = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
      return value - Math.floor(value);
    };
    return { x: random(1), y: random(2), z: random(3), phase: random(4) * Math.PI * 2 };
  });
  private spriteColor = '';
  private glow!: HTMLCanvasElement;
  private streak!: HTMLCanvasElement;

  private project(p: Point, width: number, height: number, pointer: Pointer) {
    const scale = 3 / Math.max(0.65, p.z);
    const shift = Math.min(width, height) * 0.035;
    return {
      x: width / 2 + (p.x - pointer.x * shift) * scale,
      y: height / 2 + (p.y - pointer.y * shift) * scale,
      scale
    };
  }

  private prepareSprites(c: Color): void {
    const key = `${c.r},${c.g},${c.b}`;
    if (key === this.spriteColor) return;
    this.spriteColor = key;
    this.glow = document.createElement('canvas');
    this.glow.width = this.glow.height = 64;
    const g = this.glow.getContext('2d')!;
    const radial = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    radial.addColorStop(0, `rgba(${key},1)`);
    radial.addColorStop(0.25, `rgba(${key},0.65)`);
    radial.addColorStop(1, `rgba(${key},0)`);
    g.fillStyle = radial;
    g.fillRect(0, 0, 64, 64);

    this.streak = document.createElement('canvas');
    this.streak.width = 8;
    this.streak.height = 96;
    const s = this.streak.getContext('2d')!;
    const linear = s.createLinearGradient(0, 0, 0, 96);
    linear.addColorStop(0, `rgba(${key},0)`);
    linear.addColorStop(1, `rgba(${key},1)`);
    s.fillStyle = linear;
    s.beginPath();
    s.moveTo(4, 0);
    s.lineTo(6, 94);
    s.quadraticCurveTo(4, 98, 2, 94);
    s.closePath();
    s.fill();
  }

  blob(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, c: Color, pointer: Pointer): void {
    const wide = w >= h;
    const unit = Math.min(w, h);
    const anchors = wide
      ? [[0.04, 0.12], [0.29, 0.97], [0.72, 0.03], [0.96, 0.78]]
      : [[0.06, 0.08], [0.94, 0.32], [0.06, 0.69], [0.94, 0.94]];
    const blobs = Array.from({ length: 4 }, (_, i) => ({
      x: ((anchors[i][0] - 0.5) * w + Math.sin(t * 0.17 + i * 2) * unit * 0.025) / 3,
      y: ((anchors[i][1] - 0.5) * h + Math.cos(t * 0.17 + i * 2) * unit * 0.025) / 3,
      z: 3 + Math.sin(t * 0.23 + i * 1.8) * 0.75,
      radius: unit * (0.26 + i * 0.025) / 3,
      phase: i * 1.7
    })).sort((a, b) => b.z - a.z);

    for (const b of blobs) {
      const center = this.project(b, w, h, pointer);
      const radius = b.radius * center.scale * (1 + 0.05 * Math.sin(t * 0.6 + b.phase));
      ctx.save();
      ctx.translate(center.x, center.y);
      ctx.rotate(Math.sin(t * 0.22 + b.phase) * 0.55);
      ctx.scale(1, 0.72 + 0.08 * Math.cos(t * 0.3 + b.phase));
      const glow = ctx.createRadialGradient(-radius * 0.18, -radius * 0.2, 0, 0, 0, radius);
      glow.addColorStop(0, `rgba(${c.r},${c.g},${c.b},0.18)`);
      glow.addColorStop(0.45, `rgba(${c.r},${c.g},${c.b},0.10)`);
      glow.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(-radius * 1.3, -radius * 1.3, radius * 2.6, radius * 2.6);
      ctx.restore();
    }
  }

  rain(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, c: Color, pointer: Pointer): void {
    this.prepareSprites(c);
    const count = Math.min(this.seeds.length, Math.max(180, Math.round(w * h / 3000)));
    for (let i = 0; i < count; i++) {
      const seed = this.seeds[i];
      const depth = 1.5 + seed.z * 4;
      const progress = (seed.y + t * (0.045 + 0.035 / depth)) % 1;
      const x = (seed.x - 0.5) * w * 2.1 + Math.sin(t * 0.35 + seed.phase) * 12;
      const y = (progress - 0.5) * h * 2.3;
      const head = this.project({ x, y, z: depth }, w, h, pointer);
      const tail = this.project({ x: x - 12 / depth, y: y - (35 + 45 / depth), z: depth + 0.18 }, w, h, pointer);
      const length = Math.max(8, head.y - tail.y);
      const width = Math.max(1.4, 4 / depth);
      ctx.globalAlpha = Math.min(0.5, 0.17 + 0.24 / depth);
      ctx.setTransform(1, 0, (head.x - tail.x) / length, 1, head.x, head.y);
      ctx.drawImage(this.streak, -width / 2, -length, width, length);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
  }

  particles(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, c: Color, pointer: Pointer): void {
    this.prepareSprites(c);
    const count = Math.min(360, Math.max(120, Math.round(w * h / 4800)));
    for (let i = 0; i < count; i++) {
      const seed = this.seeds[i];
      const depth = 2 + seed.z * 3 + Math.sin(t * 0.23 + seed.phase) * 0.35;
      const p = this.project({
        x: (seed.x - 0.5) * w * 1.6 + Math.sin(t * 0.3 + seed.phase) * 24,
        y: (seed.y - 0.5) * h * 1.6 + Math.cos(t * 0.27 + seed.phase) * 20,
        z: depth
      }, w, h, pointer);
      const radius = p.scale * (2 + seed.z * 3);
      ctx.globalAlpha = 0.14 + 0.08 * Math.sin(t * 1.2 + seed.phase);
      ctx.drawImage(this.glow, p.x - radius * 2, p.y - radius * 2, radius * 4, radius * 4);
    }
    ctx.globalAlpha = 1;
  }
}
