// Arte generado para las carpetas de vidrio de Laboratorios: ruido fbm con dominio deformado, coloreado
// por rampa de color e iluminado con un normal-map falso. Se ejecuta solo en el navegador (usa canvas).
// Portado del componente de referencia en React; los colores salen de la paleta del sitio.

export type ArteId = 'violeta' | 'coral' | 'papel';

export type ArtRecipe = {
  /** `papel`: degradado suave con grano y fibras, como una hoja de papel de color. */
  style: "marble" | "streak" | "papel"
  colors: string[]
  /** Solo `papel`: intensidad del grano (0–1). */
  grain?: number
  scale?: number
  warp?: number
  angle?: number
  gloss?: number
  veins?: number
}

export const ART_PRESETS: Record<ArteId, ArtRecipe> = {
  // Papel de color: degradado de lavanda a violeta, con grano y fibras.
  violeta: { style: 'papel', colors: ['#f3efff', '#d8cdfd', '#a993f5', '#7652ee'], angle: -0.9, grain: 0.55 },
  // Papel durazno a coral.
  coral: { style: 'papel', colors: ['#fff6f0', '#ffd9c8', '#ffab8c', '#ff7655'], angle: -0.7, grain: 0.55 },
  // Papel crema casi blanco, con un velo lavanda.
  papel: { style: 'papel', colors: ['#ffffff', '#f7f3ec', '#efe9f7', '#e2daf6'], angle: -1.1, grain: 0.45 },
};

export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.trim().replace(/^#/, "")
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]
  const n = /^[0-9a-f]{6}$/i.test(h) ? parseInt(h, 16) : 0x808080
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashString(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

function makeFbm(seed: number): (x: number, y: number, octaves: number) => number {
  const r = rng(seed)
  const perm = new Uint8Array(512)
  const grad = new Float32Array(512)
  const p: number[] = []
  for (let i = 0; i < 256; i++) p.push(i)
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    const t = p[i]
    p[i] = p[j]
    p[j] = t
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]
  for (let i = 0; i < 256; i++) {
    const a = r() * Math.PI * 2
    grad[i * 2] = Math.cos(a)
    grad[i * 2 + 1] = Math.sin(a)
  }
  const noise = (x: number, y: number): number => {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const xf = x - xi
    const yf = y - yi
    const X = xi & 255
    const Y = yi & 255
    const h00 = perm[X + perm[Y]] * 2
    const h10 = perm[X + 1 + perm[Y]] * 2
    const h01 = perm[X + perm[Y + 1]] * 2
    const h11 = perm[X + 1 + perm[Y + 1]] * 2
    const d00 = grad[h00] * xf + grad[h00 + 1] * yf
    const d10 = grad[h10] * (xf - 1) + grad[h10 + 1] * yf
    const d01 = grad[h01] * xf + grad[h01 + 1] * (yf - 1)
    const d11 = grad[h11] * (xf - 1) + grad[h11 + 1] * (yf - 1)
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10)
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10)
    return d00 + u * (d10 - d00) + v * (d01 - d00 + u * (d11 - d01 - d10 + d00))
  }
  return (x, y, octaves) => {
    let sum = 0
    let amp = 0.5
    for (let i = 0; i < octaves; i++) {
      sum += amp * noise(x, y)
      const nx = 1.6 * x + 1.2 * y + 7.1
      y = -1.2 * x + 1.6 * y + 3.3
      x = nx
      amp *= 0.5
    }
    return sum
  }
}

export type ArtJob = {
  width: number
  height: number
  pixels: Uint8ClampedArray
  step: (rows: number) => boolean
}

export function createArtJob(width: number, height: number, recipe: ArtRecipe, seed: number): ArtJob {
  if (recipe.style === "papel") return createPaperJob(width, height, recipe, seed)
  const w = Math.max(1, Math.round(width))
  const h = Math.max(1, Math.round(height))
  const colors = recipe.colors.length >= 2 ? recipe.colors : ["#111111", "#eeeeee"]
  const stops = colors.map((c, i) => ({ t: i / (colors.length - 1), c: hexToRgb(c) }))
  const scale = recipe.scale ?? 0.7
  const warp = recipe.warp ?? 3
  const gloss = recipe.gloss ?? 0.4
  const veins = recipe.veins ?? 0
  const streak = recipe.style === "streak"
  const fbm = makeFbm(seed * 977 + 13)
  const r = rng(seed + 1)
  const ox = r() * 50
  const oy = r() * 50
  const angle = (recipe.angle ?? 0) + (r() - 0.5) * 0.5
  const ca = Math.cos(angle)
  const sa = Math.sin(angle)
  const m = Math.min(w, h)
  const gw = Math.ceil(w / 2) + 3
  const gh = Math.ceil(h / 2) + 3
  const G = new Float32Array(gw * gh)
  const GQ = new Float32Array(gw * gh)
  const F = new Float32Array(w * h)
  const Q = new Float32Array(w * h)
  const pixels = new Uint8ClampedArray(w * h * 4)
  let row = 0

  const field = (gy: number) => {
    for (let gx = 0; gx < gw; gx++) {
      const u = ((gx - 1) * 2 - w / 2) / m
      const v = ((gy - 1) * 2 - h / 2) / m
      let px = (u * ca - v * sa) * scale
      let py = (u * sa + v * ca) * scale
      if (streak) {
        px *= 0.14
        py *= 2.2
      }
      px += ox
      py += oy
      const qx = fbm(px, py, 3)
      const qy = fbm(px + 5.2, py + 1.3, 3)
      const rx = fbm(px + warp * qx + 1.7, py + warp * qy + 9.2, 3)
      const ry = fbm(px + warp * qx + 8.3, py + warp * qy + 2.8, 3)
      G[gy * gw + gx] = fbm(px + warp * rx, py + warp * ry, 4)
      GQ[gy * gw + gx] = Math.sqrt(qx * qx + qy * qy)
    }
  }

  const upsample = () => {
    const cr = (a: number, b: number, c: number, d: number) => (-a + 9 * b + 9 * c - d) / 16
    const T = new Float32Array(w * gh)
    for (let gy = 0; gy < gh; gy++) {
      const r = gy * gw
      for (let x = 0; x < w; x++) {
        const c = (x >> 1) + 1
        T[gy * w + x] = x & 1 ? cr(G[r + c - 1], G[r + c], G[r + c + 1], G[r + c + 2]) : G[r + c]
      }
    }
    for (let y = 0; y < h; y++) {
      const c = (y >> 1) + 1
      for (let x = 0; x < w; x++) {
        F[y * w + x] =
          y & 1 ? cr(T[(c - 1) * w + x], T[c * w + x], T[(c + 1) * w + x], T[(c + 2) * w + x]) : T[c * w + x]
        const gx = (x >> 1) + 1
        const q0 = GQ[c * gw + gx]
        const qx = x & 1 ? (q0 + GQ[c * gw + gx + 1]) / 2 : q0
        const q1 = y & 1 ? (x & 1 ? (GQ[(c + 1) * gw + gx] + GQ[(c + 1) * gw + gx + 1]) / 2 : GQ[(c + 1) * gw + gx]) : qx
        Q[y * w + x] = (qx + q1) / 2
      }
    }
  }

  const colorize = () => {
    const sample: number[] = []
    const stride = Math.max(1, Math.floor(F.length / 4096))
    for (let i = 0; i < F.length; i += stride) sample.push(F[i])
    sample.sort((a, b) => a - b)
    const lo = sample[Math.floor(sample.length * 0.02)]
    const hi = sample[Math.floor(sample.length * 0.98)]
    const k = 1 / (hi - lo || 1)
    const lx = -0.55
    const ly = -0.65
    const lz = 0.52
    const slope = k * m * 0.012
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x
        let t = (F[i] - lo) * k
        t = t < 0 ? 0 : t > 1 ? 1 : t
        let j = 1
        while (j < stops.length - 1 && stops[j].t < t) j++
        const a = stops[j - 1]
        const b = stops[j]
        let f = (t - a.t) / (b.t - a.t || 1)
        f = f < 0 ? 0 : f > 1 ? 1 : f
        f = f * f * (3 - 2 * f)
        const gx = (F[x < w - 1 ? i + 1 : i] - F[x > 0 ? i - 1 : i]) * slope
        const gy = (F[y < h - 1 ? i + w : i] - F[y > 0 ? i - w : i]) * slope
        const nd = (-gx * lx - gy * ly + lz) / Math.sqrt(gx * gx + gy * gy + 1)
        const spec = Math.pow(nd > 0 ? nd : 0, 24) * gloss * 255
        const silk = 1 + 0.035 * Math.sin(t * 150 + Q[i] * 24)
        const vein = veins * Math.max(0, 1 - Math.abs(Q[i] - 0.42) * 14) * 0.6
        const lit = (0.82 + 0.28 * nd) * silk * (1 - vein)
        pixels[i * 4] = (a.c[0] + (b.c[0] - a.c[0]) * f) * lit + spec
        pixels[i * 4 + 1] = (a.c[1] + (b.c[1] - a.c[1]) * f) * lit + spec
        pixels[i * 4 + 2] = (a.c[2] + (b.c[2] - a.c[2]) * f) * lit + spec
        pixels[i * 4 + 3] = 255
      }
    }
  }

  const step = (rows: number): boolean => {
    if (row >= gh) return true
    const end = Math.min(gh, row + Math.max(1, rows))
    while (row < end) field(row++)
    if (row < gh) return false
    upsample()
    colorize()
    return true
  }

  return { width: w, height: h, pixels, step }
}

export function fanSlot(index: number, count: number): number {
  return count <= 1 ? 0 : (index / (count - 1)) * 2 - 1
}

// Pintor compartido: todas las carpetas encolan su arte acá y la cola gasta ~7 ms por frame.
const artCache = new Map<string, Promise<HTMLCanvasElement>>();
const queue: { job: ArtJob; priority: number; done: (c: HTMLCanvasElement) => void }[] = [];
let pumping = false;

function pump(): void {
  if (pumping) return;
  pumping = true;
  const tick = () => {
    const until = performance.now() + 7;
    while (queue.length && performance.now() < until) {
      const head = queue[0];
      if (head.job.step(4)) {
        queue.shift();
        const c = document.createElement('canvas');
        c.width = head.job.width;
        c.height = head.job.height;
        c.getContext('2d')?.putImageData(new ImageData(head.job.pixels, c.width, c.height), 0, 0);
        head.done(c);
      }
    }
    if (queue.length) requestAnimationFrame(tick);
    else pumping = false;
  };
  requestAnimationFrame(tick);
}

/** Devuelve (y cachea) un canvas con el arte. Menor `priority` se pinta antes. */
export function paint(recipe: ArtRecipe, seed: number, w: number, h: number, priority: number): Promise<HTMLCanvasElement> {
  const key = JSON.stringify([recipe, seed, w, h]);
  let p = artCache.get(key);
  if (!p) {
    p = new Promise((done) => {
      let at = queue.length;
      while (at > 1 && queue[at - 1].priority > priority) at--;
      queue.splice(at, 0, { job: createArtJob(w, h, recipe, seed), priority, done });
      pump();
    });
    artCache.set(key, p);
  }
  return p;
}

// Geometría: el escenario se dibuja a 340 × 272 y se escala al ancho disponible.
export const W = 340;
export const H = 272;
export const HEADROOM = 54;
export const FRONT_TOP = 74;
export const FRONT_H = H - FRONT_TOP;
export const SHEET_W = 272;
export const SHEET_H = 184;
export const MAX_VISIBLE = 4;

export const BACK_PATH =
  'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z';
export const FRONT_PATH =
  'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 ' +
  (FRONT_H - 22) + 'A22 22 0 0 1 318 ' + FRONT_H + 'L22 ' + FRONT_H + 'A22 22 0 0 1 0 ' + (FRONT_H - 22) + 'Z';


/**
 * Papel: degradado diagonal entre los colores de la receta, con manchas muy suaves (fbm de baja amplitud),
 * fibras alargadas casi imperceptibles y grano fino por píxel. Sin brillo ni vetas: coherente con los
 * recortes de papel del resto del sitio.
 */
function createPaperJob(width: number, height: number, recipe: ArtRecipe, seed: number): ArtJob {
  const w = Math.max(1, Math.round(width))
  const h = Math.max(1, Math.round(height))
  const colors = recipe.colors.length >= 2 ? recipe.colors : ["#ffffff", "#eeeeee"]
  const stops = colors.map((c, i) => ({ t: i / (colors.length - 1), c: hexToRgb(c) }))
  const grain = recipe.grain ?? 0.5
  const fbm = makeFbm(seed * 613 + 7)
  const r = rng(seed + 3)
  const angle = (recipe.angle ?? -0.8) + (r() - 0.5) * 0.3
  const ca = Math.cos(angle)
  const sa = Math.sin(angle)
  // Proyección de las esquinas sobre la dirección del degradado, para normalizar t a 0–1.
  const proj = [0, w * ca, h * sa, w * ca + h * sa]
  const pmin = Math.min(...proj)
  const prange = Math.max(...proj) - pmin || 1
  const m = Math.min(w, h)
  const pixels = new Uint8ClampedArray(w * h * 4)
  let row = 0

  const pintarFila = (y: number) => {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const u = x / m
      const v = y / m
      // manchas suaves y fibras estiradas en diagonal
      const mancha = fbm(u * 1.6 + 3.1, v * 1.6 + 7.7, 3) * 0.16
      const fibra = fbm((u * ca + v * sa) * 3 + 11, (v * ca - u * sa) * 38 + 5, 2) * 0.05
      let t = ((x * ca + y * sa) - pmin) / prange + mancha
      t = t < 0 ? 0 : t > 1 ? 1 : t
      let j = 1
      while (j < stops.length - 1 && stops[j].t < t) j++
      const a = stops[j - 1]
      const b = stops[j]
      let f = (t - a.t) / (b.t - a.t || 1)
      f = f < 0 ? 0 : f > 1 ? 1 : f
      f = f * f * (3 - 2 * f)
      const ruido = (r() - 0.5) * 18 * grain + fibra * 255 * grain
      const sombra = 1 - Math.abs(mancha) * 0.25
      pixels[i] = (a.c[0] + (b.c[0] - a.c[0]) * f) * sombra + ruido
      pixels[i + 1] = (a.c[1] + (b.c[1] - a.c[1]) * f) * sombra + ruido
      pixels[i + 2] = (a.c[2] + (b.c[2] - a.c[2]) * f) * sombra + ruido
      pixels[i + 3] = 255
    }
  }

  const step = (rows: number): boolean => {
    // Es más liviano que el mármol: pinta varias filas por cada fila pedida.
    const end = Math.min(h, row + Math.max(1, rows) * 6)
    while (row < end) pintarFila(row++)
    return row >= h
  }

  return { width: w, height: h, pixels, step }
}
