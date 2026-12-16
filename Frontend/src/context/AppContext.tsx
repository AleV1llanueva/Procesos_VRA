import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { PASOS_DEFINICION, PASO_POR_ID, USUARIOS, USUARIO_ACTUAL_ID } from '../constants'
import { NOTIFICACIONES_INICIALES, PROCESOS_INICIALES, crearDocumentos } from '../seed'
import type { Notificacion, Paso, Proceso, RolUsuario, Usuario } from '../types'

interface AppContextValue {
  usuarioActual: Usuario
  usuarios: Usuario[]
  setUsuarioActualId: (id: string) => void
  procesos: Proceso[]
  notificaciones: Notificacion[]
  noLeidas: number
  marcarComoLeida: (id: string) => void
  marcarTodasComoLeidas: () => void
  cargarDocumento: (procesoId: string, pasoId: string, documentoId: string) => void
  validarDocumento: (procesoId: string, pasoId: string, documentoId: string) => void
  observarDocumento: (procesoId: string, pasoId: string, documentoId: string, motivo: string) => void
  enviarPaso: (procesoId: string, pasoId: string) => void
  aprobarYAvanzar: (procesoId: string, pasoId: string) => void
  devolverPaso: (procesoId: string, pasoId: string, motivo: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

function hoy(): string {
  return new Date().toISOString().slice(0, 10)
}

function siguienteDe(pasoId: string) {
  const i = PASOS_DEFINICION.findIndex((d) => d.id === pasoId)
  return i >= 0 && i < PASOS_DEFINICION.length - 1 ? PASOS_DEFINICION[i + 1] : null
}

function anteriorDe(pasoId: string) {
  const i = PASOS_DEFINICION.findIndex((d) => d.id === pasoId)
  return i > 0 ? PASOS_DEFINICION[i - 1] : null
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [usuarioActualId, setUsuarioActualId] = useState(USUARIO_ACTUAL_ID)
  const [procesos, setProcesos] = useState<Proceso[]>(PROCESOS_INICIALES)
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>(NOTIFICACIONES_INICIALES)

  const usuarioActual = USUARIOS.find((u) => u.id === usuarioActualId) ?? USUARIOS[0]

  const agregarNotificacion = useCallback(
    (n: Omit<Notificacion, 'id' | 'fecha' | 'leida'>) => {
      setNotificaciones((prev) => [
        {
          ...n,
          id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          fecha: hoy(),
          leida: false,
        },
        ...prev,
      ])
    },
    [],
  )

  const avanzar = useCallback(
    (procesoId: string, pasoId: string, accion: 'Enviado' | 'Aprobado') => {
      const proceso = procesos.find((p) => p.id === procesoId)
      const paso = proceso?.pasos.find((ps) => ps.definicionId === pasoId)
      if (!proceso || !paso) return
      const def = PASO_POR_ID[pasoId]
      const siguiente = siguienteDe(pasoId)
      const fecha = hoy()

      setProcesos((prev) =>
        prev.map((p) => {
          if (p.id !== procesoId) return p
          const pasos: Paso[] = p.pasos.map((ps) => {
            if (ps.definicionId === pasoId) {
              return {
                ...ps,
                estado: 'Finalizado',
                fechaEnvio: ps.fechaEnvio ?? fecha,
                revertido: false,
                motivoDevolucion: undefined,
              }
            }
            if (siguiente && ps.definicionId === siguiente.id) {
              return {
                ...ps,
                estado: 'En progreso',
                fechaEnvio: ps.fechaEnvio ?? fecha,
                documentos: ps.documentos.length ? ps.documentos : crearDocumentos(siguiente),
              }
            }
            return ps
          })
          return {
            ...p,
            pasos,
            pasoActualId: siguiente ? siguiente.id : null,
            estado: siguiente ? 'En progreso' : 'Finalizado',
            historial: [
              { fecha, accion, pasoTitulo: def.nombre, usuario: usuarioActual.nombre },
              ...p.historial,
            ],
          }
        }),
      )

      if (siguiente) {
        agregarNotificacion({
          mensaje:
            accion === 'Enviado'
              ? `El paso "${def.nombre}" fue enviado. Ahora corresponde a "${siguiente.nombre}".`
              : `El paso "${def.nombre}" fue aprobado. Ahora corresponde a "${siguiente.nombre}".`,
          carrera: proceso.carrera,
          procesoId,
          pasoId: siguiente.id,
        })
      }
    },
    [procesos, usuarioActual, agregarNotificacion],
  )

  const value = useMemo<AppContextValue>(() => {
    const noLeidas = notificaciones.filter((n) => !n.leida).length

    const actualizarDocumento = (
      procesoId: string,
      pasoId: string,
      docId: string,
      fn: (d: Paso['documentos'][number]) => Paso['documentos'][number],
      soloSi?: (d: Paso['documentos'][number]) => boolean,
    ) => {
      setProcesos((prev) =>
        prev.map((p) =>
          p.id !== procesoId
            ? p
            : {
                ...p,
                pasos: p.pasos.map((paso) =>
                  paso.definicionId !== pasoId
                    ? paso
                    : {
                        ...paso,
                        documentos: paso.documentos.map((d) =>
                          d.id === docId && (!soloSi || soloSi(d)) ? fn(d) : d,
                        ),
                      },
                ),
              },
        ),
      )
    }

    return {
      usuarioActual,
      usuarios: USUARIOS,
      setUsuarioActualId,
      procesos,
      notificaciones,
      noLeidas,

      marcarComoLeida: (id) =>
        setNotificaciones((prev) => prev.map((n) => (n.id === id ? { ...n, leida: true } : n))),
      marcarTodasComoLeidas: () =>
        setNotificaciones((prev) => prev.map((n) => ({ ...n, leida: true }))),

      cargarDocumento: (procesoId, pasoId, docId) =>
        actualizarDocumento(
          procesoId,
          pasoId,
          docId,
          (d) => ({ ...d, estado: 'Cargado' }),
          (d) => d.estado === 'Pendiente',
        ),

      validarDocumento: (procesoId, pasoId, docId) =>
        actualizarDocumento(procesoId, pasoId, docId, (d) => ({
          ...d,
          estado: 'Validado',
          motivo: undefined,
        })),

      observarDocumento: (procesoId, pasoId, docId, motivo) =>
        actualizarDocumento(procesoId, pasoId, docId, (d) => ({
          ...d,
          estado: 'Observado',
          motivo,
        })),

      enviarPaso: (procesoId, pasoId) => {
        const proceso = procesos.find((p) => p.id === procesoId)
        const paso = proceso?.pasos.find((ps) => ps.definicionId === pasoId)
        if (!paso) return
        const completo =
          paso.documentos.length > 0 && paso.documentos.every((d) => d.estado !== 'Pendiente')
        if (!completo) return
        avanzar(procesoId, pasoId, 'Enviado')
      },

      aprobarYAvanzar: (procesoId, pasoId) => avanzar(procesoId, pasoId, 'Aprobado'),

      devolverPaso: (procesoId, pasoId, motivo) => {
        const proceso = procesos.find((p) => p.id === procesoId)
        const paso = proceso?.pasos.find((ps) => ps.definicionId === pasoId)
        if (!proceso || !paso) return
        const def = PASO_POR_ID[pasoId]
        const anterior = anteriorDe(pasoId)
        const fecha = hoy()

        setProcesos((prev) =>
          prev.map((p) => {
            if (p.id !== procesoId) return p
            const pasos: Paso[] = p.pasos.map((ps) => {
              if (ps.definicionId === pasoId) {
                return { ...ps, estado: 'No iniciado', motivoDevolucion: motivo }
              }
              if (anterior && ps.definicionId === anterior.id) {
                return {
                  ...ps,
                  estado: 'En progreso',
                  revertido: true,
                  motivoDevolucion: motivo,
                  fechaEnvio: ps.fechaEnvio ?? fecha,
                  documentos: ps.documentos.length ? ps.documentos : crearDocumentos(anterior),
                }
              }
              return ps
            })
            return {
              ...p,
              pasos,
              pasoActualId: anterior ? anterior.id : p.pasoActualId,
              estado: 'En progreso',
              historial: [
                {
                  fecha,
                  accion: 'Devuelto',
                  pasoTitulo: def.nombre,
                  usuario: usuarioActual.nombre,
                  motivo,
                },
                ...p.historial,
              ],
            }
          }),
        )

        if (anterior) {
          agregarNotificacion({
            mensaje: `El paso "${def.nombre}" fue devuelto: ${motivo}`,
            carrera: proceso.carrera,
            procesoId,
            pasoId: anterior.id,
          })
        }
      },
    }
  }, [usuarioActual, procesos, notificaciones, avanzar, agregarNotificacion])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider')
  return ctx
}

export function esEncargadoDelPaso(usuario: Usuario, pasoDef: { rolResponsable: RolUsuario }) {
  return usuario.rol === pasoDef.rolResponsable
}
