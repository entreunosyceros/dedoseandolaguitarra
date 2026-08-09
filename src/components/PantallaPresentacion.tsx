import { useEffect, useRef, useState } from 'react'

/** Duración máxima total del splash (carga + desaparición), en ms. */
const MAXIMO_MS = 3000
/** Duración del fundido de salida. */
const FUNDIDO_MS = 400
/** Tiempo de la barra de carga (el resto se reserva al fundido). */
const CARGA_MS = MAXIMO_MS - FUNDIDO_MS

interface PropsPantallaPresentacion {
  /** Se llama cuando el splash termina y debe ocultarse. */
  alTerminar: () => void
}

/**
 * Pantalla de presentación al arrancar la app:
 * muestra el logo y una barra de progreso (máx. 3 s).
 */
export function PantallaPresentacion({ alTerminar }: PropsPantallaPresentacion) {
  const [progreso, establecerProgreso] = useState(0)
  const [saliendo, establecerSaliendo] = useState(false)
  const terminado = useRef(false)

  useEffect(() => {
    const inicio = performance.now()
    let fotograma = 0
    let temporizadorSalida = 0

    const finalizar = () => {
      if (terminado.current) return
      terminado.current = true
      establecerProgreso(100)
      establecerSaliendo(true)
      temporizadorSalida = window.setTimeout(alTerminar, FUNDIDO_MS)
    }

    /** Actualiza el % de la barra con una curva ease-out. */
    const tick = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / CARGA_MS)
      const suavizado = 1 - Math.pow(1 - t, 2.4)
      establecerProgreso(Math.round(suavizado * 100))

      if (t < 1) {
        fotograma = requestAnimationFrame(tick)
      } else {
        finalizar()
      }
    }

    fotograma = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(fotograma)
      window.clearTimeout(temporizadorSalida)
    }
  }, [alTerminar])

  return (
    <div
      className={`splash${saliendo ? ' splash-leave' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy={!saliendo}
      aria-label="Cargando Dedoseando la Guitarra"
    >
      <img
        src="/logo.png"
        alt="Dedoseando la Guitarra"
        className="splash-logo"
        width={320}
        height={320}
      />
      <div className="splash-bar-wrap">
        <div
          className="splash-bar"
          style={{ width: `${progreso}%` }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progreso}
        />
      </div>
      <p className="splash-label">{progreso}%</p>
    </div>
  )
}
