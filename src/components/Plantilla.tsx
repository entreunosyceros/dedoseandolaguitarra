import { NavLink, Outlet } from 'react-router-dom'

/**
 * Plantilla general de la app: cabecera de navegación,
 * contenido de la ruta actual y pie de créditos.
 */
export function Plantilla() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <NavLink to="/" className="brand-link" end>
            <img
              src="/logo.png"
              alt="Dedoseando la Guitarra"
              className="brand-logo"
              width={48}
              height={48}
            />
            <span className="brand-text">
              Dedoseando <span>la Guitarra</span>
            </span>
          </NavLink>
          <nav className="nav-links" aria-label="Principal">
            <NavLink to="/aprender" className={({ isActive }) => (isActive ? 'active' : '')}>
              Aprender
            </NavLink>
            <NavLink to="/afinar" className={({ isActive }) => (isActive ? 'active' : '')}>
              Afinar
            </NavLink>
            <NavLink to="/progreso" className={({ isActive }) => (isActive ? 'active' : '')}>
              Progreso
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>
            Aplicación creada por{' '}
            <a href="https://entreunosyceros.net" target="_blank" rel="noopener noreferrer">
              entreunosyceros
            </a>
            . Repositorio en{' '}
            <a
              href="https://github.com/entreunosyceros/dedoseandolaguitarra"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  )
}
