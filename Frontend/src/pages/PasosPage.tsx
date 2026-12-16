import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronDown, ChevronUp, Mail, Phone } from 'lucide-react'
import { PASOS_DEFINICION } from '../constants'
import { useApp } from '../context/AppContext'
import { BadgePaso, BadgeTramite } from '../components/Badges'
import { BotonPrincipal, BotonVer, BotonVolver } from '../components/Botones'
import type { EstadoPaso } from '../types'

type PasoItem = {
  numero: number
  id: string
  nombre: string
  estado: EstadoPaso
  responsableNombre: string
  responsableCargo: string
  responsableCorreo: string
  responsableTelefono: string
  fechaEnvio?: string
  revertido?: boolean
  motivoDevolucion?: string
}

function circuloClases(estado: EstadoPaso) {
  if (estado === 'Finalizado') return 'bg-brand-green text-white'
  if (estado === 'En progreso') return 'bg-[#0f0e0a] text-white'
  return 'bg-white text-gray-500 ring-1 ring-gray-300'
}

function TarjetaPaso({ paso, onVer }: { paso: PasoItem; onVer: () => void }) {
  const esActual = paso.estado === 'En progreso'
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${circuloClases(paso.estado)}`}
        >
          {paso.numero}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-gray-900">{paso.nombre}</h3>
            <BadgePaso estado={paso.estado} />
          </div>
          <p className="mt-1 text-sm text-gray-600">
            <span className="font-medium text-gray-700">Responsable:</span> {paso.responsableNombre}
            <span className="text-gray-400"> · </span>
            {paso.responsableCargo}
          </p>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1">
              <Mail size={12} /> {paso.responsableCorreo}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone size={12} /> {paso.responsableTelefono}
            </span>
          </div>
          {paso.fechaEnvio && (
            <p className="mt-1 text-xs text-gray-500">Fecha de envío: {paso.fechaEnvio}</p>
          )}
        </div>

        <div className="shrink-0">
          {esActual ? (
            <BotonPrincipal onClick={onVer}>Editar</BotonPrincipal>
          ) : (
            <BotonVer onClick={onVer}>Ver</BotonVer>
          )}
        </div>
      </div>
    </div>
  )
}

export default function PasosPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { procesos } = useApp()
  const [mostrarAnteriores, setMostrarAnteriores] = useState(false)

  const proceso = procesos.find((p) => p.id === id)

  const pasos = useMemo<PasoItem[]>(() => {
    if (!proceso) return []
    return PASOS_DEFINICION.map((def, i) => {
      const data = proceso.pasos.find((p) => p.definicionId === def.id)
      return {
        numero: i + 1,
        id: def.id,
        nombre: def.nombre,
        estado: data?.estado ?? 'No iniciado',
        responsableNombre: def.responsableNombre,
        responsableCargo: def.responsableCargo,
        responsableCorreo: def.responsableCorreo,
        responsableTelefono: def.responsableTelefono,
        fechaEnvio: data?.fechaEnvio,
        revertido: data?.revertido,
        motivoDevolucion: data?.motivoDevolucion,
      }
    })
  }, [proceso])

  if (!proceso) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 text-center">
        <p className="text-gray-600">Proceso no encontrado.</p>
      </div>
    )
  }

  const pasoActualIdx = pasos.findIndex((p) => p.estado === 'En progreso')
  const actual = pasoActualIdx >= 0 ? pasos[pasoActualIdx] : null
  const anteriores = pasoActualIdx >= 0 ? pasos.slice(0, pasoActualIdx) : pasos
  const visiblesAnteriores = mostrarAnteriores ? anteriores : []
  const siguientes = pasoActualIdx >= 0 ? pasos.slice(pasoActualIdx + 1) : []

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:px-6 md:py-8">
      <div className="mb-6 flex items-center gap-3">
        <BotonVolver />
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-bold leading-tight text-gray-900 md:text-xl">
            {proceso.carrera}
          </h1>
          <p className="text-sm text-gray-500">
            {proceso.codigo} · {proceso.tipo}
          </p>
        </div>
        <BadgeTramite estado={proceso.estado} />
      </div>

      {anteriores.length > 0 && (
        <div className="mb-5">
          <button
            type="button"
            onClick={() => setMostrarAnteriores((v) => !v)}
            className="mb-3 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-primary-blue transition-colors hover:bg-blue-50"
          >
            {mostrarAnteriores ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {mostrarAnteriores
              ? 'Ocultar pasos anteriores'
              : `Mostrar ${anteriores.length} pasos anteriores`}
          </button>
          {mostrarAnteriores && (
            <div className="mb-5 space-y-3">
              {visiblesAnteriores.map((paso) => (
                <TarjetaPaso
                  key={paso.id}
                  paso={paso}
                  onVer={() => navigate(`/${proceso.id}/pasos/${paso.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {actual && (
        <div className="mb-5">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
            Paso actual
          </h2>
          {actual.revertido && (
            <div className="mb-3 rounded-md border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-700">
              <p className="font-bold uppercase tracking-wide">Paso revertido</p>
              {actual.motivoDevolucion && <p className="mt-1">{actual.motivoDevolucion}</p>}
            </div>
          )}
          <TarjetaPaso
            paso={actual}
            onVer={() => navigate(`/${proceso.id}/pasos/${actual.id}`)}
          />
        </div>
      )}

      {siguientes.length > 0 && (
        <div className="space-y-3">
          {siguientes.map((paso) => (
            <TarjetaPaso
              key={paso.id}
              paso={paso}
              onVer={() => navigate(`/${proceso.id}/pasos/${paso.id}`)}
            />
          ))}
        </div>
      )}

      {!actual && proceso.estado === 'Finalizado' && (
        <div className="rounded-md border-l-4 border-brand-green bg-green-50 px-4 py-3 text-sm font-medium text-brand-green">
          El proceso culminó correctamente. Todos los pasos fueron finalizados.
        </div>
      )}
    </div>
  )
}
