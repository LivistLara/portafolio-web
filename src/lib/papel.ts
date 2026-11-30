// Papel recortado: generadores compartidos por el pie, el núcleo de la órbita, los bordes de sección
// y los checks. Todo corre al compilar con semilla fija, así que cada recorte es estable entre builds.

/** Generador pseudoaleatorio (Park–Miller) con semilla. */
export function azar(semilla: number) {
  let v = semilla;
  return () => {
    v = (v * 16807) % 2147483647;
    return (v - 1) / 2147483646;
  };
}

/**
 * Perfil irregular por desplazamiento de punto medio: `n + 1` alturas, con la amplitud dada
 * en el primer corte y reduciéndose un 40% en cada subdivisión. `n` tiene que ser potencia de 2.
 */
export function perfil(semilla: number, amplitud: number, n = 128) {
  const r = azar(semilla);
  const h = new Array(n + 1).fill(0);
  h[0] = (r() - 0.5) * amplitud * 0.5;
  h[n] = (r() - 0.5) * amplitud * 0.5;
  let paso = n;
  let escala = amplitud;
  while (paso > 1) {
    const medio = paso / 2;
    for (let i = medio; i < n; i += paso) h[i] = (h[i - medio] + h[i + medio]) / 2 + (r() - 0.5) * escala;
    escala *= 0.6;
    paso = medio;
  }
  return h as number[];
}

/**
 * Disco cortado a tijera dentro de un lienzo de 200 × 200 centrado en (100, 100):
 * ondulación suave (armónicos 2, 3 y 5) más quiebres chicos.
 */
export function disco(semilla: number, radio: number, irregular: number) {
  const r = azar(semilla);
  const ondas = [2, 3, 5].map((k) => ({ k, fase: r() * Math.PI * 2, amp: (r() * 0.6 + 0.4) / k }));
  const n = 54;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const onda = ondas.reduce((s, o) => s + Math.sin(a * o.k + o.fase) * o.amp, 0);
    const rr = radio * (1 + irregular * onda * 0.55 + (r() - 0.5) * irregular * 0.35);
    pts.push(`${(100 + Math.cos(a) * rr).toFixed(1)},${(100 + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}
