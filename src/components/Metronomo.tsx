import { useEffect, useRef, useState } from 'react'
import { reproducirClic } from '../lib/audio'

interface PropsMetronomo {
  bpmPorDefecto?: number
}

/**
 * Metrónomo simple de 4 tiempos: emite un clic por negra
 * y acentúa el primer tiempo del compás.
 */
export function Metronomo({ bpmPorDefecto = 60 }: PropsMetronomo) {
  const [bpm, establecerBpm] = useState(bpmPorDefecto)
  const [enMarcha, establecerEnMarcha] = useState(false)
  const [tiempo, establecerTiempo] = useState(0)
  const tiempoRef = useRef(0)

  useEffect(() => {
    if (!enMarcha) return

    const intervaloMs = (60 / bpm) * 1000
    const id = window.setInterval(() => {
      const siguiente = (tiempoRef.current % 4) + 1
      tiempoRef.current = siguiente
      establecerTiempo(siguiente)
      void reproducirClic(siguiente === 1)
    }, intervaloMs)

    // Primer clic inmediato al arrancar
    tiempoRef.current = 1
    establecerTiempo(1)
    void reproducirClic(true)

    return () => window.clearInterval(id)
  }, [enMarcha, bpm])

  return (
    <div className="metronome" aria-label="Metrónomo">
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => establecerEnMarcha((activo) => !activo)}
      >
        {enMarcha ? 'Parar' : 'Iniciar'} metrónomo
      </button>
      <label>
        {bpm} BPM
        <input
          type="range"
          min={40}
          max={120}
          value={bpm}
          onChange={(e) => establecerBpm(Number(e.target.value))}
          aria-label="Velocidad en BPM"
        />
      </label>
      <div style={{ display: 'flex', gap: '0.4rem' }} aria-hidden>
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className={`metronome-beat${tiempo === n && enMarcha ? ' on' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
