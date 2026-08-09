/**
 * Utilidades de audio: muestras reales de guitarra eléctrica para afinar
 * y clics del metrónomo.
 */

/** Contexto de audio compartido en toda la app (se crea al primer uso). */
let contextoCompartido: AudioContext | null = null
/** Fuente de la nota que está sonando ahora (para poder cortarla). */
let fuenteActiva: AudioBufferSourceNode | null = null
/** Ganancia asociada a la nota activa. */
let gananciaActiva: GainNode | null = null
/** Caché de muestras ya decodificadas, indexadas por nombre de nota (p. ej. E2). */
const cacheBuffers = new Map<string, AudioBuffer>()

/** Devuelve (o crea) el AudioContext del navegador. */
function obtenerContexto(): AudioContext {
  if (!contextoCompartido) {
    contextoCompartido = new AudioContext()
  }
  return contextoCompartido
}

/** Asegura que el contexto de audio esté activo (necesario tras un gesto del usuario). */
export async function asegurarAudioListo(): Promise<AudioContext> {
  const contexto = obtenerContexto()
  if (contexto.state === 'suspended') {
    await contexto.resume()
  }
  return contexto
}

/** Detiene la nota en curso con un fundido corto para evitar clics. */
function detenerNotaActiva(segundosFundido = 0.04) {
  if (!fuenteActiva || !gananciaActiva || !contextoCompartido) return
  const ahora = contextoCompartido.currentTime
  try {
    gananciaActiva.gain.cancelScheduledValues(ahora)
    gananciaActiva.gain.setValueAtTime(Math.max(gananciaActiva.gain.value, 0.0001), ahora)
    gananciaActiva.gain.exponentialRampToValueAtTime(0.0001, ahora + segundosFundido)
    fuenteActiva.stop(ahora + segundosFundido + 0.02)
  } catch {
    /* Ya estaba detenida */
  }
  fuenteActiva = null
  gananciaActiva = null
}

/** Carga y decodifica un MP3 de /sounds/{nota}.mp3 (usa caché si existe). */
async function cargarMuestra(nota: string): Promise<AudioBuffer> {
  const enCache = cacheBuffers.get(nota)
  if (enCache) return enCache

  const contexto = await asegurarAudioListo()
  const respuesta = await fetch(`/sounds/${nota}.mp3`)
  if (!respuesta.ok) {
    throw new Error(`No se pudo cargar la muestra ${nota}`)
  }
  const datos = await respuesta.arrayBuffer()
  const buffer = await contexto.decodeAudioData(datos.slice(0))
  cacheBuffers.set(nota, buffer)
  return buffer
}

/**
 * Reproduce una muestra real de cuerda al aire de guitarra eléctrica.
 * @param nota Nombre científico: E2, A2, D3, G3, B3 o E4.
 * @param duracionSegundos Cuánto tiempo máximo dejar sonar.
 */
export async function reproducirCuerdaGuitarra(
  nota: string,
  duracionSegundos = 2.2,
): Promise<void> {
  const contexto = await asegurarAudioListo()
  const buffer = await cargarMuestra(nota)
  detenerNotaActiva()

  const ahora = contexto.currentTime
  const fuente = contexto.createBufferSource()
  fuente.buffer = buffer

  const ganancia = contexto.createGain()
  ganancia.gain.setValueAtTime(0.0001, ahora)
  ganancia.gain.exponentialRampToValueAtTime(0.9, ahora + 0.01)
  const fin = ahora + Math.min(duracionSegundos, buffer.duration)
  ganancia.gain.setValueAtTime(0.9, Math.max(ahora + 0.01, fin - 0.35))
  ganancia.gain.exponentialRampToValueAtTime(0.0001, fin)

  fuente.connect(ganancia)
  ganancia.connect(contexto.destination)
  fuente.start(ahora)
  fuente.stop(fin + 0.05)

  fuenteActiva = fuente
  gananciaActiva = ganancia

  fuente.onended = () => {
    if (fuenteActiva === fuente) {
      fuenteActiva = null
      gananciaActiva = null
    }
  }
}

/**
 * Reproduce un clic corto para el metrónomo.
 * @param acentuado Si es el primer tiempo del compás (más agudo/fuerte).
 */
export async function reproducirClic(acentuado = false): Promise<void> {
  const contexto = await asegurarAudioListo()
  const ahora = contexto.currentTime

  const oscilador = contexto.createOscillator()
  const ganancia = contexto.createGain()

  oscilador.type = 'square'
  oscilador.frequency.value = acentuado ? 1200 : 800

  ganancia.gain.setValueAtTime(0, ahora)
  ganancia.gain.linearRampToValueAtTime(acentuado ? 0.22 : 0.12, ahora + 0.005)
  ganancia.gain.exponentialRampToValueAtTime(0.001, ahora + 0.06)

  oscilador.connect(ganancia)
  ganancia.connect(contexto.destination)

  oscilador.start(ahora)
  oscilador.stop(ahora + 0.08)
}

/**
 * Precarga las muestras de las cuerdas al aire para que el primer
 * “Escuchar” responda al instante.
 */
export async function precargarCuerdasGuitarra(
  notas: string[] = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
): Promise<void> {
  await asegurarAudioListo()
  await Promise.all(notas.map((nota) => cargarMuestra(nota).catch(() => undefined)))
}
