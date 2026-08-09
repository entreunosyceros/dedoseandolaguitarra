import { useCallback, useEffect, useMemo, useState } from 'react'
import { lecciones, TOTAL_LECCIONES } from '../data/lecciones'

/** Clave de localStorage donde se persiste el avance del alumno. */
const CLAVE_ALMACEN = 'dedoseando-progress-v1'

/** Estado de progreso guardado en el navegador. */
export interface EstadoProgreso {
  idsCompletados: string[]
  idUltimaVista: string | null
}

const estadoPorDefecto: EstadoProgreso = {
  idsCompletados: [],
  idUltimaVista: null,
}

/**
 * Lee el progreso desde localStorage.
 * También acepta el formato antiguo (completedIds / lastViewedId) por compatibilidad.
 */
function cargar(): EstadoProgreso {
  try {
    const crudo = localStorage.getItem(CLAVE_ALMACEN)
    if (!crudo) return { ...estadoPorDefecto }
    const parseado = JSON.parse(crudo) as Record<string, unknown>
    const ids =
      (parseado.idsCompletados as string[] | undefined) ??
      (parseado.completedIds as string[] | undefined) ??
      []
    const ultima =
      (parseado.idUltimaVista as string | null | undefined) ??
      (parseado.lastViewedId as string | null | undefined) ??
      null
    return {
      idsCompletados: Array.isArray(ids) ? ids : [],
      idUltimaVista: ultima ?? null,
    }
  } catch {
    return { ...estadoPorDefecto }
  }
}

/** Guarda el progreso en localStorage. */
function guardar(estado: EstadoProgreso) {
  localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(estado))
}

/**
 * Hook de progreso del alumno: lecciones completadas, desbloqueo secuencial
 * y persistencia en el navegador.
 */
export function useProgreso() {
  const [estado, establecerEstado] = useState<EstadoProgreso>(() => cargar())

  useEffect(() => {
    guardar(estado)
  }, [estado])

  const conjuntoCompletadas = useMemo(
    () => new Set(estado.idsCompletados),
    [estado.idsCompletados],
  )

  const cantidadCompletadas = estado.idsCompletados.length
  const porcentaje = Math.round((cantidadCompletadas / TOTAL_LECCIONES) * 100)

  const estaCompletada = useCallback(
    (id: string) => conjuntoCompletadas.has(id),
    [conjuntoCompletadas],
  )

  /** Una lección se desbloquea si es la 1 o si la anterior ya está completada. */
  const estaDesbloqueada = useCallback(
    (id: string) => {
      const leccion = lecciones.find((item) => item.id === id)
      if (!leccion) return false
      if (leccion.numero === 1) return true
      const anterior = lecciones.find((item) => item.numero === leccion.numero - 1)
      if (!anterior) return false
      return conjuntoCompletadas.has(anterior.id)
    },
    [conjuntoCompletadas],
  )

  /** Primera lección desbloqueada que aún no se ha completado. */
  const siguienteLeccion = useMemo(() => {
    return (
      lecciones.find(
        (leccion) =>
          !conjuntoCompletadas.has(leccion.id) && estaDesbloqueada(leccion.id),
      ) ?? null
    )
  }, [conjuntoCompletadas, estaDesbloqueada])

  const marcarCompletada = useCallback((id: string) => {
    establecerEstado((previo) => {
      if (previo.idsCompletados.includes(id)) return previo
      return {
        ...previo,
        idsCompletados: [...previo.idsCompletados, id],
        idUltimaVista: id,
      }
    })
  }, [])

  const establecerUltimaVista = useCallback((id: string) => {
    establecerEstado((previo) => ({ ...previo, idUltimaVista: id }))
  }, [])

  const reiniciarProgreso = useCallback(() => {
    establecerEstado({ ...estadoPorDefecto })
  }, [])

  return {
    idsCompletados: estado.idsCompletados,
    idUltimaVista: estado.idUltimaVista,
    cantidadCompletadas,
    porcentaje,
    estaCompletada,
    estaDesbloqueada,
    siguienteLeccion,
    marcarCompletada,
    establecerUltimaVista,
    reiniciarProgreso,
  }
}
