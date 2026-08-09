import type { FormaAcorde } from '../data/acordes'

interface PropsDiagramaAcorde {
  acorde: FormaAcorde
}

/** Cuántos trastes se dibujan bajo la cejuela. */
const TRASTES_VISIBLES = 3

/**
 * Diagrama vertical de un acorde abierto:
 * cejuela arriba, cuerdas 6→1 de izquierda a derecha.
 */
export function DiagramaAcorde({ acorde }: PropsDiagramaAcorde) {
  const trasteInicial = 1
  const cantidadCuerdas = 6

  return (
    <figure
      className="chord-diagram"
      aria-label={`Diagrama del acorde ${acorde.nombreCompleto} (${acorde.nombre})`}
    >
      <figcaption className="chord-diagram-title">
        <strong>{acorde.nombre}</strong>
        <span>{acorde.nombreCompleto}</span>
      </figcaption>

      <svg className="chord-diagram-svg" viewBox="0 0 160 200" role="img" aria-hidden="true">
        {/* Marcadores ○ (al aire) y × (no tocar) encima de la cejuela */}
        {acorde.trastes.map((traste, indice) => {
          const x = 20 + indice * 24
          if (traste === 0) {
            return (
              <circle
                key={`o-${indice}`}
                cx={x}
                cy={14}
                r={6}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            )
          }
          if (traste === 'x') {
            return (
              <text
                key={`x-${indice}`}
                x={x}
                y={18}
                textAnchor="middle"
                className="chord-mute"
              >
                ×
              </text>
            )
          }
          return null
        })}

        {/* Cejuela */}
        <line
          x1="20"
          y1="28"
          x2="140"
          y2="28"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Líneas de traste */}
        {Array.from({ length: TRASTES_VISIBLES + 1 }, (_, i) => {
          const y = 28 + i * 36
          return (
            <line
              key={`traste-${i}`}
              x1="20"
              y1={y}
              x2="140"
              y2={y}
              stroke="currentColor"
              strokeWidth={i === 0 ? 0 : 2}
              opacity={0.85}
            />
          )
        })}

        {/* Cuerdas */}
        {Array.from({ length: cantidadCuerdas }, (_, i) => {
          const x = 20 + i * 24
          return (
            <line
              key={`cuerda-${i}`}
              x1={x}
              y1="28"
              x2={x}
              y2={28 + TRASTES_VISIBLES * 36}
              stroke="currentColor"
              strokeWidth={i === 0 ? 2.4 : i === 5 ? 1.2 : 1.6}
              opacity={0.9}
            />
          )
        })}

        {/* Puntos de digitación */}
        {acorde.digitacion.map((pos) => {
          const indiceCuerda = 6 - pos.cuerda
          const x = 20 + indiceCuerda * 24
          const y = 28 + (pos.traste - trasteInicial + 0.5) * 36
          return (
            <g key={`${pos.cuerda}-${pos.traste}-${pos.dedo}`}>
              <circle cx={x} cy={y} r={11} className="chord-dot" />
              <text x={x} y={y + 4} textAnchor="middle" className="chord-finger">
                {pos.dedo}
              </text>
            </g>
          )
        })}

        {/* Números de cuerda (6 … 1) */}
        {[6, 5, 4, 3, 2, 1].map((n, i) => (
          <text
            key={`n-${n}`}
            x={20 + i * 24}
            y={28 + TRASTES_VISIBLES * 36 + 18}
            textAnchor="middle"
            className="chord-string-num"
          >
            {n}
          </text>
        ))}
      </svg>

      <p className="chord-diagram-tip">{acorde.consejo}</p>
      <p className="chord-diagram-legend">
        Números = dedos (1 índice, 2 corazón, 3 anular, 4 meñique). ○ al aire · × no tocar.
      </p>
    </figure>
  )
}
