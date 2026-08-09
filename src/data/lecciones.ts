/**
 * Datos de las 15 lecciones del camino de aprendizaje.
 * Cada lección desbloquea la siguiente al completarse.
 */
import type { FormaAcorde } from './acordes'
import { ACORDES } from './acordes'

/** Contenido de una lección del camino de aprendizaje. */
export interface Leccion {
  id: string
  numero: number
  titulo: string
  objetivo: string
  explicacion: string
  ejercicio: string
  consejo: string
  rutaRelacionada?: string
  etiquetaRelacionada?: string
  /** Si true, se muestra el metrónomo en la página de la lección. */
  tieneMetronomo?: boolean
  /** Diagramas de acordes a mostrar en la lección. */
  acordes?: FormaAcorde[]
}

export const lecciones: Leccion[] = [
  {
    id: 'conoce-tu-guitarra',
    numero: 1,
    titulo: 'Conoce tu guitarra',
    objetivo: 'Reconocer las partes básicas y sentarte bien antes de tocar.',
    explicacion:
      'La guitarra eléctrica tiene cuerdas, trastes, clavijas (para afinar), pastillas y un jack para el cable. Siéntate erguido, apoya la guitarra sobre el muslo derecho (si eres diestro) y sujeta el mango con la mano izquierda sin apretar el cuello. La púa se sujeta entre el pulgar y el índice, con la punta saliendo un poco.',
    ejercicio:
      'Sin enchufar aún: nombra en voz alta clavijas, trastes, cuerdas y pastillas. Luego coloca la púa y pasa suavemente por las 6 cuerdas al aire, de grave a agudo.',
    consejo: 'Si te cuesta: olvida el amplificador. Solo postura y púa. Cinco minutos bastan.',
  },
  {
    id: 'como-afinar',
    numero: 2,
    titulo: 'Cómo afinar',
    objetivo: 'Afinar las 6 cuerdas con tu afinador de pinza y la guía del programa.',
    explicacion:
      'Una guitarra desafinada hace que todo suene mal aunque toques bien. Usa tu afinador de pinza: colócalo en el clavijero, toca una cuerda al aire y ajusta la clavija hasta que marque la nota correcta en el centro. La guía del programa te indica qué nota es cada cuerda (E A D G B E). Orden: de la 6 (grave) a la 1 (aguda).',
    ejercicio:
      'Abre la guía de afinación, afina las 6 cuerdas con tu afinador de pinza y marca el checklist al terminar.',
    consejo: 'Si te cuesta: asegúrate de que la pinza esté bien apretada en el clavijero y toca suave; el afinador lee la vibración de la madera.',
    rutaRelacionada: '/afinar',
    etiquetaRelacionada: 'Ir a la guía de afinación',
  },
  {
    id: 'notas-al-aire',
    numero: 3,
    titulo: 'Notas al aire',
    objetivo: 'Memorizar las 6 notas al aire: E A D G B E (de grave a agudo).',
    explicacion:
      'Las cuerdas al aire (sin pisar) suenan: 6=Mi (E), 5=La (A), 4=Re (D), 3=Sol (G), 2=Si (B), 1=Mi (E). Truco: “Eddie Ate Dynamite, Good Bye Eddie”. Toca despacio y di el nombre en voz alta.',
    ejercicio:
      'Toca cada cuerda al aire de la 6 a la 1. Di el nombre. Repite al revés (1 a 6). Hazlo 3 veces seguidas sin mirar el tip.',
    consejo: 'Si te cuesta: escribe E-A-D-G-B-E en un papel y tápalo cuerda a cuerda.',
  },
  {
    id: 'mano-izquierda-un-dedo',
    numero: 4,
    titulo: 'Mano izquierda: un dedo',
    objetivo: 'Pisar limpio el 1.er traste en las cuerdas 1 y 2.',
    explicacion:
      'Usa el dedo índice justo detrás del traste (no encima del metal). Pulsa la cuerda hacia el mástil con la yema, sin aplastar las otras. La mano derecha toca solo esa cuerda. Empieza por la cuerda 1 (la más fina) y luego la 2.',
    ejercicio:
      'Cuerda 1, traste 1: toca 8 veces despacio. Luego cuerda 2, traste 1: otras 8. Alterna 4 veces. Si suena “apagado”, acerca el dedo al traste.',
    consejo: 'Si te cuesta: baja la fuerza. Muchos principiantes aprietan de más. Menos presión, más cerca del traste.',
  },
  {
    id: 'cambios-lentos',
    numero: 5,
    titulo: 'Cambios lentos',
    objetivo: 'Cambiar con calma entre dos cuerdas en el mismo traste.',
    explicacion:
      'La precisión importa más que la velocidad. Mantén el dedo índice en el 1.er traste y cambia solo de cuerda (1 ↔ 2). Escucha que cada nota suene limpia antes de pasar a la siguiente.',
    ejercicio:
      'Patrón: cuerda 1 → cuerda 2 → cuerda 1 → cuerda 2. Cuatro repeticiones a tempo muy lento. Luego descansa 20 segundos y repite.',
    consejo: 'Si te cuesta: toca una nota, suelta, espera un segundo, toca la otra. Sin prisa.',
  },
  {
    id: 'acorde-em',
    numero: 6,
    titulo: 'Acorde básico: Em',
    objetivo: 'Colocar y rasguear el acorde Mi menor (Em), el más fácil.',
    explicacion:
      'Los acordes básicos se tocan cerca de la cejuela (trastes 1–3). Em usa solo dos dedos: corazón en cuerda 5 traste 2, anular en cuerda 4 traste 2. Mira el diagrama, coloca los dedos y rasguea las 6 cuerdas de grave a agudo.',
    ejercicio:
      'Coloca Em. Toca cuerda a cuerda (6→1) y corrige las que suenen apagadas. Luego rasguea 8 veces despacio. Suelta la mano, vuelve a Em y repite 5 veces.',
    consejo: 'Si te cuesta: pon un dedo, suena esa cuerda; luego el segundo. Une al final.',
    acordes: [ACORDES.Em],
  },
  {
    id: 'acorde-am',
    numero: 7,
    titulo: 'Acorde básico: Am',
    objetivo: 'Aprender La menor (Am), el otro acorde “fácil” de principiante.',
    explicacion:
      'Am usa tres dedos. Importante: no rasguees la cuerda 6 (la más grave). Empieza desde la cuerda 5. Coloca primero el índice (cuerda 2, traste 1) y después los otros dos en el traste 2.',
    ejercicio:
      'Forma Am. Revisa cuerda a cuerda desde la 5. Rasguea 8 veces. Alterna Em → Am → Em → Am muy despacio (sin metrónomo aún).',
    consejo: 'Si te cuesta: deja el índice de Am fijo y mueve solo los otros dedos al cambiar desde Em.',
    acordes: [ACORDES.Am, ACORDES.Em],
  },
  {
    id: 'acorde-e',
    numero: 8,
    titulo: 'Acorde básico: E',
    objetivo: 'Pasar de Em a Mi mayor (E) añadiendo un solo dedo.',
    explicacion:
      'E es casi igual que Em. Mantén los dos dedos de Em y añade el índice en la cuerda 3, traste 1. Así ves que los acordes se relacionan: a veces solo cambia un dedo.',
    ejercicio:
      'Coloca E y revisa cuerda a cuerda. Practica el cambio Em ↔ E (quitar y poner solo el índice) 10 veces. Luego rasguea E durante 30 segundos.',
    consejo: 'Si te cuesta: no levantes los dedos de Em al poner el índice. Muévelo despacio hasta el sitio.',
    acordes: [ACORDES.E, ACORDES.Em],
  },
  {
    id: 'acorde-a',
    numero: 9,
    titulo: 'Acorde básico: A',
    objetivo: 'Colocar La mayor (A) con tres dedos en el mismo traste.',
    explicacion:
      'En A, tres dedos van juntos en el 2.º traste (cuerdas 4, 3 y 2). No toques la cuerda 6. Si los dedos no caben cómodos, apíñalos un poco de lado; es normal al principio.',
    ejercicio:
      'Forma A y limpia cada cuerda desde la 5. Rasguea 8 veces. Cambia A → Am → A (solo mueve el índice de la cuerda 2).',
    consejo: 'Si te cuesta: prueba a usar dedos 2, 3 y 4 en vez de 1, 2 y 3 si te resulta más holgado.',
    acordes: [ACORDES.A, ACORDES.Am],
  },
  {
    id: 'acorde-d',
    numero: 10,
    titulo: 'Acorde básico: D',
    objetivo: 'Aprender Re mayor (D), forma de triángulo en las cuerdas agudas.',
    explicacion:
      'D se toca en las cuerdas 4, 3, 2 y 1. No rasguees las cuerdas 5 ni 6. La forma parece un triángulo pequeño. Coloca los dedos mirando el diagrama y suena cada cuerda por separado.',
    ejercicio:
      'Coloca D. Revisa desde la cuerda 4. Rasguea 8 veces solo esas cuerdas. Practica D → A → D despacio.',
    consejo: 'Si te cuesta: toca primero solo cuerdas 3-2-1; cuando suenen bien, añade la 4 al aire.',
    acordes: [ACORDES.D],
  },
  {
    id: 'acorde-c',
    numero: 11,
    titulo: 'Acorde básico: C',
    objetivo: 'Colocar Do mayor (C), un acorde muy usado en canciones.',
    explicacion:
      'C reparte los dedos en tres trastes distintos. No toques la cuerda 6. Ve de grave a agudo: anular (cuerda 5 traste 3), corazón (cuerda 4 traste 2), índice (cuerda 2 traste 1).',
    ejercicio:
      'Arma C con calma. Limpia cuerda a cuerda desde la 5. Rasguea 8 veces. Cambia C → Am → C (comparten forma parecida).',
    consejo: 'Si te cuesta: coloca un dedo, comprueba su cuerda, y solo entonces pon el siguiente.',
    acordes: [ACORDES.C, ACORDES.Am],
  },
  {
    id: 'acorde-g',
    numero: 12,
    titulo: 'Acorde básico: G',
    objetivo: 'Aprender Sol mayor (G), cerrando el set de acordes abiertos básicos.',
    explicacion:
      'G usa las cuerdas graves y la más aguda. Pisa bien la 6 y la 1; las del medio pueden ir al aire. Con Em, Am, E, A, D, C y G ya tienes los acordes abiertos básicos para muchísimas canciones.',
    ejercicio:
      'Coloca G y revisa las 6 cuerdas. Rasguea 8 veces. Practica G → Em → G y luego G → C → G.',
    consejo: 'Si te cuesta: primero solo cuerda 6 traste 3 y cuerda 1 traste 3; luego añade el dedo de la cuerda 5.',
    acordes: [ACORDES.G],
  },
  {
    id: 'cambios-acordes',
    numero: 13,
    titulo: 'Cambios entre acordes',
    objetivo: 'Cambiar con calma entre Em, G, D y A (progresión muy común).',
    explicacion:
      'Ahora unes lo aprendido. Una progresión clásica de principiante: Em → G → D → A. Un compás (4 golpes) por acorde. No pares si un cambio sale mal: vuelve en el siguiente ciclo.',
    ejercicio:
      'Sin prisa: Em (4 golpes) → G (4) → D (4) → A (4). Repite 6 vueltas. Luego usa el metrónomo a 50–60.',
    consejo: 'Si te cuesta: deja 2 tiempos “vacíos” entre acordes solo para recolocar la mano. Luego acórtalos.',
    tieneMetronomo: true,
    acordes: [ACORDES.Em, ACORDES.G, ACORDES.D, ACORDES.A],
  },
  {
    id: 'ritmo-con-acordes',
    numero: 14,
    titulo: 'Ritmo con acordes',
    objetivo: 'Mantener un pulso estable rasgueando acordes básicos.',
    explicacion:
      'El ritmo hace que los acordes suenen a canción. Usa negras: un rasgueo por tiempo (1-2-3-4). Empieza con un solo acorde (Em) y cuando el pulso sea firme, cambia cada 4 tiempos a Am.',
    ejercicio:
      'Metrónomo a 60. Em durante 1 minuto a negras. Luego Em (4) → Am (4) durante 2 minutos sin acelerar.',
    consejo: 'Si te cuesta: baja a 50 BPM. Mejor lento y redondo que rápido y irregular.',
    tieneMetronomo: true,
    acordes: [ACORDES.Em, ACORDES.Am],
  },
  {
    id: 'cancion-minima',
    numero: 15,
    titulo: 'Canción mínima',
    objetivo: 'Tocar una canción corta con G–D–Em–C (progresión pop básica).',
    explicacion:
      'Esta progresión (G–D–Em–C) aparece en muchísimas canciones. 4 tiempos por acorde, en loop. Ya conoces los cuatro diagramas: concéntrate en el cambio y el pulso, no en la velocidad.',
    ejercicio:
      'Metrónomo a 60. Loop: G → D → Em → C. Toca 3 minutos. Si puedes, grábate y comprueba que el tempo se mantiene.',
    consejo: 'Si te cuesta: 2 tiempos por acorde en vez de 4. Alarga cuando fluya.',
    tieneMetronomo: true,
    acordes: [ACORDES.G, ACORDES.D, ACORDES.Em, ACORDES.C],
  },
]

/** Busca una lección por su identificador de ruta. */
export function obtenerLeccionPorId(id: string): Leccion | undefined {
  return lecciones.find((leccion) => leccion.id === id)
}

/** Busca una lección por su número en el camino (1…N). */
export function obtenerLeccionPorNumero(n: number): Leccion | undefined {
  return lecciones.find((leccion) => leccion.numero === n)
}

/** Cantidad total de lecciones del programa. */
export const TOTAL_LECCIONES = lecciones.length
