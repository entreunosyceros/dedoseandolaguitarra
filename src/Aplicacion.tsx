import { useCallback, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PantallaPresentacion } from './components/PantallaPresentacion'
import { Plantilla } from './components/Plantilla'
import { PaginaAfinar } from './pages/PaginaAfinar'
import { PaginaAprender } from './pages/PaginaAprender'
import { PaginaInicio } from './pages/PaginaInicio'
import { PaginaLeccion } from './pages/PaginaLeccion'
import { PaginaProgreso } from './pages/PaginaProgreso'

/**
 * Componente raíz: muestra el splash al arrancar
 * y monta el enrutado de las páginas de la app.
 */
export default function Aplicacion() {
  const [mostrarPresentacion, establecerMostrarPresentacion] = useState(true)
  const alTerminarPresentacion = useCallback(
    () => establecerMostrarPresentacion(false),
    [],
  )

  return (
    <>
      {mostrarPresentacion ? (
        <PantallaPresentacion alTerminar={alTerminarPresentacion} />
      ) : null}
      <div
        className={mostrarPresentacion ? 'app-behind-splash' : undefined}
        aria-hidden={mostrarPresentacion}
      >
        <BrowserRouter>
          <Routes>
            <Route element={<Plantilla />}>
              <Route index element={<PaginaInicio />} />
              <Route path="afinar" element={<PaginaAfinar />} />
              <Route path="aprender" element={<PaginaAprender />} />
              <Route path="leccion/:id" element={<PaginaLeccion />} />
              <Route path="progreso" element={<PaginaProgreso />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}
