import { Link } from 'react-router-dom'
import { BarraProgreso } from '../components/BarraProgreso'
import { lecciones, TOTAL_LECCIONES } from '../data/lecciones'
import { useProgreso } from '../hooks/useProgreso'

/** Resumen del avance del alumno y opción de reiniciar. */
export function PaginaProgreso() {
  const {
    porcentaje,
    cantidadCompletadas,
    idsCompletados,
    idUltimaVista,
    siguienteLeccion,
    reiniciarProgreso,
  } = useProgreso()

  const ultima = lecciones.find((leccion) => leccion.id === idUltimaVista)

  return (
    <div className="section-block">
      <h1 className="page-title">Tu progreso</h1>
      <p className="page-lead">
        Todo se guarda en este navegador. Puedes cerrar y seguir otro día por donde lo dejaste.
      </p>

      <div style={{ maxWidth: '32rem', marginBottom: '0.5rem' }}>
        <BarraProgreso porcentaje={porcentaje} etiqueta={`${porcentaje}% completado`} />
      </div>

      <div className="stats-row">
        <div className="stat">
          <strong>
            {cantidadCompletadas}/{TOTAL_LECCIONES}
          </strong>
          <span>Lecciones hechas</span>
        </div>
        <div className="stat">
          <strong>{siguienteLeccion ? siguienteLeccion.numero : '✓'}</strong>
          <span>{siguienteLeccion ? 'Siguiente lección' : 'Camino terminado'}</span>
        </div>
        <div className="stat">
          <strong>{ultima ? ultima.numero : '—'}</strong>
          <span>Última vista</span>
        </div>
      </div>

      <div className="lesson-actions" style={{ marginBottom: '2rem' }}>
        {siguienteLeccion ? (
          <Link className="btn btn-primary" to={`/leccion/${siguienteLeccion.id}`}>
            Continuar: {siguienteLeccion.titulo}
          </Link>
        ) : (
          <Link className="btn btn-primary" to="/aprender">
            Revisar lecciones
          </Link>
        )}
        <Link className="btn btn-ghost" to="/afinar">
          Repasar afinación
        </Link>
      </div>

      <h2 style={{ fontSize: '1.25rem' }}>Completadas</h2>
      {idsCompletados.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>Aún no has marcado ninguna lección.</p>
      ) : (
        <ul className="lesson-list" style={{ marginTop: '0.75rem' }}>
          {lecciones
            .filter((leccion) => idsCompletados.includes(leccion.id))
            .map((leccion) => (
              <li key={leccion.id}>
                <Link className="lesson-row" to={`/leccion/${leccion.id}`}>
                  <span className="lesson-num">
                    {String(leccion.numero).padStart(2, '0')}
                  </span>
                  <div className="lesson-meta">
                    <strong>{leccion.titulo}</strong>
                    <span>{leccion.objetivo}</span>
                  </div>
                  <span className="badge done">Hecha</span>
                </Link>
              </li>
            ))}
        </ul>
      )}

      <div className="footer-note">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            if (window.confirm('¿Borrar todo el progreso de este navegador?')) {
              reiniciarProgreso()
            }
          }}
        >
          Reiniciar progreso
        </button>
      </div>
    </div>
  )
}
