import { Link } from 'react-router-dom'
import { BarraProgreso } from '../components/BarraProgreso'
import { lecciones } from '../data/lecciones'
import { useProgreso } from '../hooks/useProgreso'

/** Lista del camino de aprendizaje con desbloqueo secuencial. */
export function PaginaAprender() {
  const { porcentaje, cantidadCompletadas, estaCompletada, estaDesbloqueada } = useProgreso()

  return (
    <div className="section-block">
      <h1 className="page-title">Camino de aprendizaje</h1>
      <p className="page-lead">
        Quince lecciones cortas: primero bases, luego los acordes abiertos básicos (Em, Am, E, A, D,
        C, G), cambios y una canción mínima. Completa una para desbloquear la siguiente.
      </p>

      <div style={{ maxWidth: '28rem', marginBottom: '1.75rem' }}>
        <BarraProgreso
          porcentaje={porcentaje}
          etiqueta={`${cantidadCompletadas} de ${lecciones.length} lecciones`}
        />
      </div>

      <ol className="lesson-list">
        {lecciones.map((leccion) => {
          const desbloqueada = estaDesbloqueada(leccion.id)
          const hecha = estaCompletada(leccion.id)

          if (!desbloqueada) {
            return (
              <li key={leccion.id}>
                <div className="lesson-row locked" aria-disabled="true">
                  <span className="lesson-num">
                    {String(leccion.numero).padStart(2, '0')}
                  </span>
                  <div className="lesson-meta">
                    <strong>{leccion.titulo}</strong>
                    <span>{leccion.objetivo}</span>
                  </div>
                  <span className="badge lock">Bloqueada</span>
                </div>
              </li>
            )
          }

          return (
            <li key={leccion.id}>
              <Link className="lesson-row" to={`/leccion/${leccion.id}`}>
                <span className="lesson-num">
                  {String(leccion.numero).padStart(2, '0')}
                </span>
                <div className="lesson-meta">
                  <strong>{leccion.titulo}</strong>
                  <span>{leccion.objetivo}</span>
                </div>
                <span className={`badge${hecha ? ' done' : ''}`}>
                  {hecha ? 'Hecha' : 'Abierta'}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
