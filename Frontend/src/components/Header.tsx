import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronDown, ClipboardList, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { Usuario } from '../types'

export function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const { usuarioActual, usuarios, setUsuarioActualId, notificaciones, noLeidas, marcarComoLeida, marcarTodasComoLeidas } =
    useApp()
  const [abrirUsuario, setAbrirUsuario] = useState(false)
  const [abrirCampana, setAbrirCampana] = useState(false)
  const refUsuario = useRef<HTMLDivElement>(null)
  const refCampana = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function cerrar(e: MouseEvent) {
      if (refUsuario.current && !refUsuario.current.contains(e.target as Node)) setAbrirUsuario(false)
      if (refCampana.current && !refCampana.current.contains(e.target as Node)) setAbrirCampana(false)
    }
    document.addEventListener('mousedown', cerrar)
    return () => document.removeEventListener('mousedown', cerrar)
  }, [])

  const nombreIniciales = (u: Usuario) =>
    u.nombre
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')

  const pendientes = noLeidas

  function abrirNotificacion(procesoId: string, pasoId: string, id: string) {
    marcarComoLeida(id)
    setAbrirCampana(false)
    navigate(`/${procesoId}/pasos/${pasoId}`)
  }

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between bg-primary-blue px-4 text-white md:h-[100px] md:px-8">
      <button
        type="button"
        onClick={() => navigate('/procesos')}
        className={`flex min-w-0 items-center gap-3 text-left ${location.pathname === '/procesos' ? '' : 'cursor-pointer'}`}
      >
        <img src="/logo-unah-blanco.png" alt="UNAH" className="h-12 w-auto shrink-0 object-contain md:h-16" />
        <span className="hidden min-w-0 text-sm font-bold uppercase leading-tight tracking-wide sm:block md:text-base">
          Seguimiento de Diseños y Rediseños Curriculares
        </span>
      </button>

      <div className="flex shrink-0 items-center gap-3 md:gap-5">
        <button
          type="button"
          onClick={() => navigate('/procesos')}
          className="relative flex items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
          title="Pendientes"
        >
          <ClipboardList size={20} />
          <span className="hidden md:inline">Pendientes</span>
          {pendientes > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary-yellow px-1 text-[10px] font-bold text-primary-blue">
              {pendientes}
            </span>
          )}
        </button>

        <div className="relative" ref={refCampana}>
          <button
            type="button"
            aria-label="Notificaciones"
            onClick={() => setAbrirCampana((v) => !v)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          >
            <Bell size={20} />
            {noLeidas > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary-yellow px-1 text-[10px] font-bold text-primary-blue">
                {noLeidas}
              </span>
            )}
          </button>

          {abrirCampana && (
            <div className="absolute right-0 top-12 z-50 w-80 max-w-[90vw] overflow-hidden rounded-2xl bg-white text-gray-900 shadow-lg ring-1 ring-gray-200 md:w-96">
              <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
                <span className="text-sm font-semibold">Notificaciones</span>
                <button
                  type="button"
                  onClick={marcarTodasComoLeidas}
                  className="text-xs font-medium text-blue-600 hover:underline"
                >
                  Marcar todas como leídas
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notificaciones.length === 0 && (
                  <p className="px-4 py-6 text-center text-sm text-gray-500">No hay notificaciones.</p>
                )}
                {notificaciones.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => abrirNotificacion(n.procesoId, n.pasoId, n.id)}
                    className={`block w-full border-b border-gray-100 px-4 py-3 text-left transition-colors last:border-0 hover:bg-gray-50 ${n.leida ? 'bg-white' : 'bg-blue-50'}`}
                  >
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.leida ? 'bg-transparent' : 'bg-secondary-yellow'}`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900">{n.mensaje}</p>
                        <p className="mt-1 truncate text-xs text-gray-600">{n.carrera}</p>
                        <p className="mt-0.5 text-xs text-gray-400">{n.fecha}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={refUsuario}>
          <button
            type="button"
            onClick={() => setAbrirUsuario((v) => !v)}
            className="flex items-center gap-2 rounded-md px-1 py-1 text-left transition-colors hover:bg-white/10"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-yellow text-sm font-bold text-primary-blue">
              {nombreIniciales(usuarioActual)}
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-bold">{usuarioActual.nombre}</span>
              <span className="text-xs text-white/80">{usuarioActual.rol}</span>
            </span>
            <ChevronDown size={16} className="hidden sm:block" />
          </button>

          {abrirUsuario && (
            <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-2xl bg-white text-gray-900 shadow-lg ring-1 ring-gray-200">
              <div className="border-b border-gray-200 px-4 py-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <User size={14} /> Simular usuario
                </p>
              </div>
              <div className="py-1">
                {usuarios.map((u) => {
                  const activo = u.id === usuarioActual.id
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        setUsuarioActualId(u.id)
                        setAbrirUsuario(false)
                      }}
                      className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors hover:bg-gray-50 ${activo ? 'bg-blue-50 font-semibold text-primary-blue' : ''}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${activo ? 'bg-primary-blue' : 'bg-transparent'}`}
                      />
                      <span className="flex flex-col leading-tight">
                        <span>{u.nombre}</span>
                        <span className="text-xs font-normal text-gray-500">{u.rol}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
