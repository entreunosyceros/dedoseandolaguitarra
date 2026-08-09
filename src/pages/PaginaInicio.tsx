import { Link } from 'react-router-dom'
import { BarraProgreso } from '../components/BarraProgreso'
import { useProgreso } from '../hooks/useProgreso'

/** Página de inicio / bienvenida con el logo y accesos principales. */
export function PaginaInicio() {
  const { porcentaje, cantidadCompletadas, siguienteLeccion } = useProgreso()

  return (
    <section className="hero">
      <h1 className="hero-brand">
        <img
          src="/logo.png"
          alt="Dedoseando la Guitarra"
          className="hero-logo"
          width={420}
          height={420}
        />
        <span className="visually-hidden">Dedoseando la Guitarra</span>
      </h1>
      <p className="hero-lead">
        Aprende guitarra eléctrica desde cero, con pasos cortos y un ritmo que no te agobia.
      </p>
      <div className="hero-ctas">
        <Link
          className="btn btn-primary"
          to={siguienteLeccion ? `/leccion/${siguienteLeccion.id}` : '/aprender'}
        >
          {cantidadCompletadas === 0 ? 'Empezar' : 'Seguir aprendiendo'}
        </Link>
        <Link className="btn btn-ghost" to="/afinar">
          Afinar
        </Link>
      </div>
      {cantidadCompletadas > 0 ? (
        <div
          style={{
            maxWidth: '20rem',
            marginTop: '1.5rem',
            animation: 'fadeUp 0.7s ease 0.3s both',
          }}
        >
          <BarraProgreso
            porcentaje={porcentaje}
            etiqueta={`${porcentaje}% del camino completado`}
          />
        </div>
      ) : null}
    </section>
  )
}
