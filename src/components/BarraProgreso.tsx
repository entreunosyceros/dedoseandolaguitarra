interface PropsBarraProgreso {
  porcentaje: number
  etiqueta?: string
}

/** Barra visual de avance (0–100 %). */
export function BarraProgreso({ porcentaje, etiqueta }: PropsBarraProgreso) {
  const limitado = Math.min(100, Math.max(0, porcentaje))
  return (
    <div>
      {etiqueta ? (
        <p style={{ marginBottom: '0.5rem', color: 'var(--muted)', fontSize: '0.95rem' }}>
          {etiqueta}
        </p>
      ) : null}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={limitado}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={etiqueta ?? 'Progreso'}
      >
        <div className="progress-fill" style={{ width: `${limitado}%` }} />
      </div>
    </div>
  )
}
