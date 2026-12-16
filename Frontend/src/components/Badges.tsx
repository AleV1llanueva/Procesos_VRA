import type { EstadoDocumento, EstadoPaso, EstadoTramite } from '../types'

const BASE_PILL =
  'inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold'

const TRAMITE_CLASES: Record<EstadoTramite, string> = {
  'No iniciado': 'bg-gray-100 text-gray-600',
  'En progreso': 'bg-blue-100 text-primary-blue',
  Finalizado: 'bg-brand-green/15 text-brand-green',
  Anulado: 'bg-red-100 text-red-700',
}

export function BadgeTramite({ estado }: { estado: EstadoTramite }) {
  return <span className={`${BASE_PILL} ${TRAMITE_CLASES[estado]}`}>{estado}</span>
}

const PASO_CLASES: Record<EstadoPaso, string> = {
  'No iniciado': 'bg-white text-gray-700 border border-gray-300',
  'En progreso': 'bg-[#0f0e0a] text-white border border-[#0f0e0a]',
  Finalizado: 'bg-brand-green text-white border border-brand-green',
}

export function BadgePaso({ estado }: { estado: EstadoPaso }) {
  return <span className={`${BASE_PILL} ${PASO_CLASES[estado]}`}>{estado}</span>
}

const DOC_CLASES: Record<EstadoDocumento, string> = {
  Pendiente: 'bg-gray-100 text-gray-600',
  Cargado: 'bg-blue-100 text-blue-700',
  Validado: 'bg-brand-green/15 text-brand-green',
  Observado: 'bg-red-100 text-red-700',
}

export function BadgeDocumento({ estado }: { estado: EstadoDocumento }) {
  return <span className={`${BASE_PILL} ${DOC_CLASES[estado]}`}>{estado}</span>
}
