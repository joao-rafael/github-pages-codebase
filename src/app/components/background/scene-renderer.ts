type Point = { x: number; y: number; z: number };
type Color = { r: number; g: number; b: number };

// Reuse geometry and projection buffers across frames.
export class SceneRenderer {
  private readonly segments = 120;
  private readonly sides = 8;
  private readonly vertices = new Float32Array(this.segments * this.sides * 3);
  private readonly projected = new Float32Array(this.segments * this.sides * 3);
  private readonly faces: { a: number; b: number; c: number; d: number; side: number; depth: number }[] = [];
  private readonly rows = 32;
  private readonly cols = 48;
  private readonly grid = new Float32Array((this.rows + 1) * (this.cols + 1) * 2);
  private readonly sinX = new Float32Array(this.cols + 1);
  private readonly cosX = new Float32Array(this.cols + 1);
  private readonly sinZ = new Float32Array(this.rows + 1);
  private readonly cosZ = new Float32Array(this.rows + 1);

  constructor() {
    this.buildKnot();
    for (let j = 0; j <= this.cols; j++) {
      const angle = (j / this.cols - 0.5) * 15;
      this.sinX[j] = Math.sin(angle);
      this.cosX[j] = Math.cos(angle);
    }
    for (let i = 0; i <= this.rows; i++) {
      const angle = (i / this.rows - 0.5) * 12;
      this.sinZ[i] = Math.sin(angle);
      this.cosZ[i] = Math.cos(angle);
    }
  }

  private buildKnot(): void {
    const center = (u: number): Point => ({
      x: (2 + Math.cos(3 * u)) * Math.cos(2 * u) / 3,
      y: (2 + Math.cos(3 * u)) * Math.sin(2 * u) / 3,
      z: Math.sin(3 * u) / 3
    });
    for (let i = 0; i < this.segments; i++) {
      const t = i / this.segments * Math.PI * 2;
      const c = center(t);
      const next = center(t + 0.001);
      const length = Math.hypot(next.x - c.x, next.y - c.y, next.z - c.z);
      const tx = (next.x - c.x) / length;
      const ty = (next.y - c.y) / length;
      const tz = (next.z - c.z) / length;
      const n = Math.hypot(tx, ty) || 1;
      const nx = -ty / n;
      const ny = tx / n;
      const bx = -tz * ny;
      const by = tz * nx;
      const bz = tx * ny - ty * nx;
      for (let j = 0; j < this.sides; j++) {
        const a = j / this.sides * Math.PI * 2;
        const u = 0.085 * Math.cos(a);
        const v = 0.085 * Math.sin(a);
        const index = (i * this.sides + j) * 3;
        this.vertices[index] = c.x + nx * u + bx * v;
        this.vertices[index + 1] = c.y + ny * u + by * v;
        this.vertices[index + 2] = c.z + bz * v;
        const nextI = (i + 1) % this.segments;
        const nextJ = (j + 1) % this.sides;
        this.faces.push({
          a: index, b: (nextI * this.sides + j) * 3,
          c: (nextI * this.sides + nextJ) * 3,
          d: (i * this.sides + nextJ) * 3, side: j, depth: 0
        });
      }
    }
  }

  knot(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, color: Color, pointer: Point): void {
    const ax = 0.6 + Math.sin(time * 0.22) * 0.22 + pointer.y * 0.18;
    const ay = time * 0.22 + pointer.x * 0.22;
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
    // Use one scale for both axes so the knot keeps its proportions on phones.
    const size = Math.max(width * 0.52, height * 0.62);
    const out = this.projected;
    for (let i = 0; i < this.vertices.length; i += 3) {
      const x = this.vertices[i] * cy + this.vertices[i + 2] * sy;
      const z = -this.vertices[i] * sy + this.vertices[i + 2] * cy;
      const y = this.vertices[i + 1] * cx - z * sx;
      const depth = this.vertices[i + 1] * sx + z * cx;
      const scale = 3.8 / Math.max(1.8, 3.8 + depth);
      out[i] = width * 0.5 + x * scale * size;
      out[i + 1] = height * 0.5 + y * scale * size;
      out[i + 2] = depth;
    }
    for (const face of this.faces) {
      face.depth = out[face.a + 2] + out[face.b + 2] + out[face.c + 2] + out[face.d + 2];
    }
    this.faces.sort((a, b) => b.depth - a.depth);
    const fills = Array.from({ length: this.sides }, (_, j) => {
      const light = (0.45 + 0.3 * Math.cos(j / this.sides * Math.PI * 2 + ay)) * 0.55;
      const tint = (channel: number) => Math.round(channel + (255 - channel) * light);
      return `rgba(${tint(color.r)},${tint(color.g)},${tint(color.b)},0.19)`;
    });
    ctx.strokeStyle = `rgba(${color.r},${color.g},${color.b},0.12)`;
    ctx.lineWidth = 0.6;
    for (const face of this.faces) {
      ctx.fillStyle = fills[face.side];
      ctx.beginPath();
      ctx.moveTo(out[face.a], out[face.a + 1]);
      ctx.lineTo(out[face.b], out[face.b + 1]);
      ctx.lineTo(out[face.c], out[face.c + 1]);
      ctx.lineTo(out[face.d], out[face.d + 1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  terrain(ctx: CanvasRenderingContext2D, width: number, height: number, time: number, color: Color, pointer: Point): void {
    const size = Math.max(width * 0.42, height * 0.55);
    const ax = 0.75 + pointer.y * 0.12, ay = -0.35 + pointer.x * 0.18;
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
    const waveX = time * 0.7, waveZ = time * 0.45;
    const sinWX = Math.sin(waveX), cosWX = Math.cos(waveX);
    const sinWZ = Math.sin(waveZ), cosWZ = Math.cos(waveZ);
    const stride = this.cols + 1;
    for (let i = 0; i <= this.rows; i++) {
      const z = (i / this.rows - 0.5) * 4;
      const waveZValue = this.cosZ[i] * cosWZ + this.sinZ[i] * sinWZ;
      for (let j = 0; j <= this.cols; j++) {
        const x = (j / this.cols - 0.5) * 5;
        const y = (this.sinX[j] * cosWX + this.cosX[j] * sinWX) * waveZValue * 0.32;
        const rx = x * cy + z * sy;
        const rz = -x * sy + z * cy;
        const ry = y * cx - rz * sx;
        const depth = y * sx + rz * cx;
        const scale = 3.8 / Math.max(1.8, 3.8 + depth);
        const index = (i * stride + j) * 2;
        this.grid[index] = width * 0.5 + rx * scale * size;
        this.grid[index + 1] = height * 0.5 + ry * scale * size;
      }
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${color.r},${color.g},${color.b},0.17)`;
    ctx.beginPath();
    for (let i = 0; i <= this.rows; i++) {
      for (let j = 0; j <= this.cols; j++) {
        const k = (i * stride + j) * 2;
        if (j === 0) ctx.moveTo(this.grid[k], this.grid[k + 1]);
        else ctx.lineTo(this.grid[k], this.grid[k + 1]);
      }
    }
    for (let j = 0; j <= this.cols; j++) {
      for (let i = 0; i <= this.rows; i++) {
        const k = (i * stride + j) * 2;
        if (i === 0) ctx.moveTo(this.grid[k], this.grid[k + 1]);
        else ctx.lineTo(this.grid[k], this.grid[k + 1]);
      }
    }
    ctx.stroke();
  }
}
