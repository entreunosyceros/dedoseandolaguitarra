import { useEffect, useMemo, useState } from 'react'
import { precargarCuerdasGuitarra, reproducirCuerdaGuitarra } from '../lib/audio'

/** Datos de una cuerda al aire para la guía de afinación. */
interface CuerdaGuitarra {
  numero: number
  nota: string
  cientifica: string
  hz: number
  consejo: string
}

/** Las 6 cuerdas en afinación estándar, de grave (6) a aguda (1). */
const CUERDAS: CuerdaGuitarra[] = [
  {
    numero: 6,
    nota: 'E',
    cientifica: 'E2',
    hz: 82.41,
    consejo: 'Mi grave — en el afinador elige E2 (no el E agudo)',
  },
  { numero: 5, nota: 'A', cientifica: 'A2', hz: 110.0, consejo: 'La' },
  { numero: 4, nota: 'D', cientifica: 'D3', hz: 146.83, consejo: 'Re' },
  { numero: 3, nota: 'G', cientifica: 'G3', hz: 196.0, consejo: 'Sol' },
  { numero: 2, nota: 'B', cientifica: 'B3', hz: 246.94, consejo: 'Si' },
  {
    numero: 1,
    nota: 'E',
    cientifica: 'E4',
    hz: 329.63,
    consejo: 'Mi agudo — en el afinador elige E4 (no el E2 grave)',
  },
]

const CLAVE_CHECKLIST = 'dedoseando-tune-checklist-v1'

/** Carga qué cuerdas el alumno ya marcó como afinadas. */
function cargarMarcas(): Record<number, boolean> {
  try {
    const crudo = localStorage.getItem(CLAVE_CHECKLIST)
    return crudo ? (JSON.parse(crudo) as Record<number, boolean>) : {}
  } catch {
    return {}
  }
}

/**
 * Guía de afinación con afinador de pinza:
 * indica la nota de cada cuerda y ofrece audio de referencia opcional.
 */
export function PaginaAfinar() {
  const [seleccionada, establecerSeleccionada] = useState(6)
  const [marcas, establecerMarcas] = useState<Record<number, boolean>>(() => cargarMarcas())
  const [reproduciendo, establecerReproduciendo] = useState(false)

  useEffect(() => {
    void precargarCuerdasGuitarra(CUERDAS.map((c) => c.cientifica))
  }, [])

  const actual = useMemo(
    () => CUERDAS.find((c) => c.numero === seleccionada) ?? CUERDAS[0],
    [seleccionada],
  )

  const alternarMarca = (n: number) => {
    establecerMarcas((previo) => {
      const siguiente = { ...previo, [n]: !previo[n] }
      localStorage.setItem(CLAVE_CHECKLIST, JSON.stringify(siguiente))
      return siguiente
    })
  }

  const escuchar = async () => {
    establecerReproduciendo(true)
    try {
      await reproducirCuerdaGuitarra(actual.cientifica, 2.2)
    } finally {
      window.setTimeout(() => establecerReproduciendo(false), 2200)
    }
  }

  return (
    <div className="section-block">
      <h1 className="page-title">Cómo afinar</h1>
      <p className="page-lead">
        Usa tu <strong style={{ color: 'var(--cream)', fontWeight: 600 }}>afinador de pinza</strong>.
        Esta guía te dice qué nota debe marcar cada cuerda y cómo ajustar las clavijas. Las muestras
        de audio son opcionales, para comparar de oído.
      </p>

      <div className="pegs-note" style={{ marginTop: 0, marginBottom: '1.75rem' }}>
        <strong style={{ color: 'var(--cream)' }}>Con el afinador de pinza:</strong> enciéndelo en
        modo cromático (o “guitar”) y sujétalo al clavijero (la cabeza de la guitarra), bien
        apretado para que capte la vibración. Toca <em>una sola cuerda al aire</em> cada vez.
        Cuando la aguja o la luz quede en el centro y salga la nota correcta con su octava
        (E2, A2, D3, G3, B3 o E4), esa cuerda está afinada. Hay dos Mi: la cuerda 6 es{' '}
        <strong style={{ color: 'var(--cream)' }}>E2</strong> (grave) y la cuerda 1 es{' '}
        <strong style={{ color: 'var(--cream)' }}>E4</strong> (aguda).
      </div>

      <div className="tune-layout">
        <div>
          <div className="string-diagram" role="list" aria-label="Cuerdas de la guitarra">
            {CUERDAS.map((cuerda) => (
              <button
                key={cuerda.numero}
                type="button"
                role="listitem"
                className={`string-row${seleccionada === cuerda.numero ? ' active' : ''}`}
                data-thick={cuerda.numero}
                onClick={() => establecerSeleccionada(cuerda.numero)}
                aria-pressed={seleccionada === cuerda.numero}
              >
                <span className="string-label">
                  {cuerda.numero} · {cuerda.cientifica}
                </span>
                <span className="string-wire" />
                <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{cuerda.nota}</span>
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: '1.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => void escuchar()}
              disabled={reproduciendo}
            >
              {reproduciendo ? 'Sonando…' : `Escuchar referencia ${actual.cientifica}`}
            </button>
            <span style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
              Opcional · {actual.consejo}
            </span>
          </div>

          <div className="pegs-note">
            <strong style={{ color: 'var(--cream)' }}>Clavijas:</strong> si el afinador indica que
            la nota está <em>baja</em> (♭ / a la izquierda), tensa la cuerda (gira para subir el
            tono). Si está <em>alta</em> (♯ / a la derecha), afloja. Gira poco a poco y vuelve a
            tocar la cuerda tras cada ajuste. Afina de la 6 a la 1.
          </div>
        </div>

        <div>
          <ol className="steps">
            <li>
              <strong>Coloca el afinador de pinza</strong>
              Enciéndelo y pinzalo en el clavijero, bien sujeto.
            </li>
            <li>
              <strong>Elige la cuerda</strong>
              Empieza por la 6. El afinador debe marcar{' '}
              <strong style={{ color: 'var(--cream)' }}>{actual.cientifica}</strong>
              {actual.numero === 6
                ? ' (Mi grave; no confundir con E4)'
                : actual.numero === 1
                  ? ' (Mi agudo; no confundir con E2)'
                  : ` (${actual.nota})`}
              . Toca solo esa cuerda al aire.
            </li>
            <li>
              <strong>Mira la pantalla del afinador</strong>
              Ajusta la clavija hasta que la nota sea la correcta y la aguja/luz quede centrada.
            </li>
            <li>
              <strong>Marca y sigue</strong>
              Cuando esté al centro, marca el checklist y pasa a la siguiente cuerda.
            </li>
          </ol>

          <h2 style={{ fontSize: '1.2rem', marginTop: '2rem' }}>Checklist (afinador de pinza)</h2>
          <ul className="checklist">
            {CUERDAS.map((cuerda) => (
              <li key={cuerda.numero}>
                <label>
                  <input
                    type="checkbox"
                    checked={!!marcas[cuerda.numero]}
                    onChange={() => alternarMarca(cuerda.numero)}
                  />
                  Cuerda {cuerda.numero} — el afinador debe marcar{' '}
                  <strong>{cuerda.cientifica}</strong>
                  {cuerda.numero === 6
                    ? ' (Mi grave)'
                    : cuerda.numero === 1
                      ? ' (Mi agudo)'
                      : ''}
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
