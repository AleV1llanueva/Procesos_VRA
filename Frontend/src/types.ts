export type EstadoTramite = 'No iniciado' | 'En progreso' | 'Finalizado' | 'Anulado'
export type EstadoPaso = 'No iniciado' | 'En progreso' | 'Finalizado'
export type EstadoDocumento = 'Pendiente' | 'Cargado' | 'Validado' | 'Observado'
export type RolPaso = 'carga' | 'revision'
export type RolUsuario = 'Decano' | 'Especialista VRA' | 'Vicerrectora' | 'JDU' | 'Secretaría General'
export type TipoTramite = 'Diseño' | 'Rediseño'

export interface Usuario {
  id: string
  nombre: string
  rol: RolUsuario
}

export interface PasoDefinicion {
  id: string
  nombre: string
  descripcion: string
  responsableNombre: string
  responsableCargo: string
  responsableCorreo: string
  responsableTelefono: string
  rolResponsable: RolUsuario
  rolTipo: RolPaso
}

export interface Documento {
  id: string
  nombre: string
  estado: EstadoDocumento
  motivo?: string
}

export interface Paso {
  definicionId: string
  estado: EstadoPaso
  fechaEnvio?: string
  revertido?: boolean
  motivoDevolucion?: string
  documentos: Documento[]
}

export interface Proceso {
  id: string
  carrera: string
  codigo: string
  tipo: TipoTramite
  fechaInicio: string
  estado: EstadoTramite
  pasoActualId: string | null
  pasos: Paso[]
  historial: HistorialMovimiento[]
}

export interface HistorialMovimiento {
  fecha: string
  accion: 'Enviado' | 'Aprobado' | 'Devuelto'
  pasoTitulo: string
  usuario: string
  motivo?: string
}

export interface Notificacion {
  id: string
  mensaje: string
  carrera: string
  fecha: string
  leida: boolean
  procesoId: string
  pasoId: string
}
