/**
 * Formas de acordes abiertos básicos para los diagramas de las lecciones.
 * La digitación usa cuerdas 6 (grave) → 1 (aguda).
 */

/** Número de dedo de la mano izquierda: 1 índice … 4 meñique. */
export type Dedo = 1 | 2 | 3 | 4

/** Una nota pisada en el mástil. */
export interface PosicionDedo {
  cuerda: 1 | 2 | 3 | 4 | 5 | 6
  traste: number
  dedo: Dedo
}

/** Forma completa de un acorde abierto. */
export interface FormaAcorde {
  id: string
  nombre: string
  nombreCompleto: string
  /** Trastes de la cuerda 6 a la 1: número, 0 = al aire, 'x' = no tocar. */
  trastes: (number | 'x')[]
  digitacion: PosicionDedo[]
  consejo: string
}

/** Catálogo de acordes abiertos usados en el camino de aprendizaje. */
export const ACORDES: Record<string, FormaAcorde> = {
  Em: {
    id: 'Em',
    nombre: 'Em',
    nombreCompleto: 'Mi menor',
    trastes: [0, 2, 2, 0, 0, 0],
    digitacion: [
      { cuerda: 5, traste: 2, dedo: 2 },
      { cuerda: 4, traste: 2, dedo: 3 },
    ],
    consejo: 'Solo dos dedos. El resto de cuerdas suenan al aire.',
  },
  Am: {
    id: 'Am',
    nombre: 'Am',
    nombreCompleto: 'La menor',
    trastes: ['x', 0, 2, 2, 1, 0],
    digitacion: [
      { cuerda: 2, traste: 1, dedo: 1 },
      { cuerda: 4, traste: 2, dedo: 2 },
      { cuerda: 3, traste: 2, dedo: 3 },
    ],
    consejo: 'No toques la cuerda 6. Empieza el rasgueo desde la cuerda 5.',
  },
  E: {
    id: 'E',
    nombre: 'E',
    nombreCompleto: 'Mi mayor',
    trastes: [0, 2, 2, 1, 0, 0],
    digitacion: [
      { cuerda: 3, traste: 1, dedo: 1 },
      { cuerda: 5, traste: 2, dedo: 2 },
      { cuerda: 4, traste: 2, dedo: 3 },
    ],
    consejo: 'Parecido a Em, pero añades el índice en la cuerda 3, traste 1.',
  },
  A: {
    id: 'A',
    nombre: 'A',
    nombreCompleto: 'La mayor',
    trastes: ['x', 0, 2, 2, 2, 0],
    digitacion: [
      { cuerda: 4, traste: 2, dedo: 1 },
      { cuerda: 3, traste: 2, dedo: 2 },
      { cuerda: 2, traste: 2, dedo: 3 },
    ],
    consejo: 'Tres dedos juntos en el 2.º traste. No toques la cuerda 6.',
  },
  D: {
    id: 'D',
    nombre: 'D',
    nombreCompleto: 'Re mayor',
    trastes: ['x', 'x', 0, 2, 3, 2],
    digitacion: [
      { cuerda: 3, traste: 2, dedo: 1 },
      { cuerda: 1, traste: 2, dedo: 2 },
      { cuerda: 2, traste: 3, dedo: 3 },
    ],
    consejo: 'Forma de triángulo. Rasguea solo desde la cuerda 4 (no 5 ni 6).',
  },
  C: {
    id: 'C',
    nombre: 'C',
    nombreCompleto: 'Do mayor',
    trastes: ['x', 3, 2, 0, 1, 0],
    digitacion: [
      { cuerda: 2, traste: 1, dedo: 1 },
      { cuerda: 4, traste: 2, dedo: 2 },
      { cuerda: 5, traste: 3, dedo: 3 },
    ],
    consejo: 'No toques la cuerda 6. Coloca los dedos de grave a agudo con calma.',
  },
  G: {
    id: 'G',
    nombre: 'G',
    nombreCompleto: 'Sol mayor',
    trastes: [3, 2, 0, 0, 0, 3],
    digitacion: [
      { cuerda: 5, traste: 2, dedo: 1 },
      { cuerda: 6, traste: 3, dedo: 2 },
      { cuerda: 1, traste: 3, dedo: 3 },
    ],
    consejo: 'Pisa bien la cuerda 6 y la 1. Las del medio pueden ir al aire.',
  },
}
