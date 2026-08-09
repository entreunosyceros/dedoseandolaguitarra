import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { DiagramaAcorde } from '../components/DiagramaAcorde'
import { Metronomo } from '../components/Metronomo'
import {
  lecciones,
  obtenerLeccionPorId,
  obtenerLeccionPorNumero,
} from '../data/lecciones'
import { useProgreso } from '../hooks/useProgreso'

/** Detalle de una lección: texto, diagramas, metrónomo y botón de completar. */
export function PaginaLeccion() {
  const { id } = useParams<{ id: string }>()
  const leccion = id ? obtenerLeccionPorId(id) : undefined
  const {
    estaDesbloqueada,
    estaCompletada,
    marcarCompletada,
    establecerUltimaVista,
  } = useProgreso()
  const [recienCompletada, establecerRecienCompletada] = useState(false)

  useEffect(() => {
    if (leccion && estaDesbloqueada(leccion.id)) {
      establecerUltimaVista(leccion.id)
    }
  }, [leccion, estaDesbloqueada, establecerUltimaVista])

  if (!leccion) {
    return <Navigate to="/aprender" replace />
  }

  if (!estaDesbloqueada(leccion.id)) {
    return (
      <div className="section-block">
        <h1 className="page-title">Lección bloqueada</h1>
        <p className="page-lead">Completa la lección anterior para continuar.</p>
        <Link className="btn btn-primary" to="/aprender">
          Volver al camino
        </Link>
      </div>
    )
  }

  const hecha = estaCompletada(leccion.id)
  const siguiente = obtenerLeccionPorNumero(leccion.numero + 1)
  const anterior = obtenerLeccionPorNumero(leccion.numero - 1)

  const alCompletar = () => {
    marcarCompletada(leccion.id)
    establecerRecienCompletada(true)
    window.setTimeout(() => establecerRecienCompletada(false), 600)
  }

  return (
    <article
      className={`section-block lesson-detail${recienCompletada ? ' complete-flash' : ''}`}
    >
      <p
        style={{
          color: 'var(--amber)',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          margin: 0,
        }}
      >
        Lección {leccion.numero} de {lecciones.length}
      </p>
      <h1 className="page-title">{leccion.titulo}</h1>

      <div className="lesson-block" style={{ borderTop: 'none', paddingTop: 0 }}>
        <h3>Objetivo</h3>
        <p>{leccion.objetivo}</p>
      </div>

      <div className="lesson-block">
        <h3>Explicación</h3>
        <p>{leccion.explicacion}</p>
        {leccion.rutaRelacionada ? (
          <p>
            <Link to={leccion.rutaRelacionada}>
              {leccion.etiquetaRelacionada ?? 'Ver guía'}
            </Link>
          </p>
        ) : null}
      </div>

      {leccion.acordes && leccion.acordes.length > 0 ? (
        <div className="lesson-block">
          <h3>
            {leccion.acordes.length === 1 ? 'Diagrama del acorde' : 'Diagramas de acordes'}
          </h3>
          <div className="chord-diagram-row">
            {leccion.acordes.map((acorde) => (
              <DiagramaAcorde key={acorde.id} acorde={acorde} />
            ))}
          </div>
        </div>
      ) : null}

      <div className="lesson-block">
        <h3>Ejercicio</h3>
        <p>{leccion.ejercicio}</p>
        {leccion.tieneMetronomo ? <Metronomo bpmPorDefecto={60} /> : null}
      </div>

      <div className="lesson-block tip-box">
        <h3>Si te cuesta</h3>
        <p style={{ marginBottom: 0 }}>{leccion.consejo}</p>
      </div>

      <div className="lesson-actions">
        {!hecha ? (
          <button type="button" className="btn btn-primary" onClick={alCompletar}>
            Marcar como completada
          </button>
        ) : (
          <span className="badge done" style={{ alignSelf: 'center' }}>
            Completada
          </span>
        )}
        {hecha && siguiente ? (
          <Link className="btn btn-primary" to={`/leccion/${siguiente.id}`}>
            Siguiente lección
          </Link>
        ) : null}
        {hecha && !siguiente ? (
          <Link className="btn btn-primary" to="/progreso">
            Ver tu progreso
          </Link>
        ) : null}
        <Link className="btn btn-ghost" to="/aprender">
          Todas las lecciones
        </Link>
        {anterior && estaDesbloqueada(anterior.id) ? (
          <Link className="btn btn-ghost" to={`/leccion/${anterior.id}`}>
            Anterior
          </Link>
        ) : null}
      </div>
    </article>
  )
}
