import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Aplicacion from './Aplicacion.tsx'
import './styles/global.css'

/** Punto de entrada: monta la aplicación React en #root. */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Aplicacion />
  </StrictMode>,
)
