import type { PasoDefinicion, Usuario } from './types'

export const USUARIOS: Usuario[] = [
  { id: 'decano', nombre: 'Carlos Mejía', rol: 'Decano' },
  { id: 'vra', nombre: 'Ana Suazo', rol: 'Especialista VRA' },
  { id: 'vicerrectora', nombre: 'Martha Rivera', rol: 'Vicerrectora' },
  { id: 'jdu', nombre: 'Jorge Castellanos', rol: 'JDU' },
  { id: 'secretaria', nombre: 'Leyla Fúnez', rol: 'Secretaría General' },
]

export const USUARIO_ACTUAL_ID = 'decano'

export const PASOS_DEFINICION: PasoDefinicion[] = [
  {
    id: 'comision',
    nombre: 'Comisión de Diseño Curricular',
    descripcion:
      'La Comisión de Diseño Curricular de la carrera elabora la propuesta y carga el expediente inicial.',
    responsableNombre: 'Rosa Elena Pineda',
    responsableCargo: 'Coordinadora de Comisión de Diseño Curricular',
    responsableCorreo: 'rosa.pineda@unah.edu.hn',
    responsableTelefono: '2216-6100 ext. 101',
    rolResponsable: 'Decano',
    rolTipo: 'carga',
  },
  {
    id: 'claustro',
    nombre: 'Claustro Docente',
    descripcion: 'El Claustro Docente discute y aprueba la propuesta curricular.',
    responsableNombre: 'Jorge Castellanos',
    responsableCargo: 'Secretario del Claustro',
    responsableCorreo: 'jorge.castellanos@unah.edu.hn',
    responsableTelefono: '2216-6100 ext. 115',
    rolResponsable: 'JDU',
    rolTipo: 'carga',
  },
  {
    id: 'dictamen-tecnico',
    nombre: 'Dictamen técnico previo',
    descripcion: 'Unidad técnica revisa el expediente y emite el dictamen técnico previo.',
    responsableNombre: 'Ana Suazo',
    responsableCargo: 'Especialista VRA',
    responsableCorreo: 'ana.suazo@unah.edu.hn',
    responsableTelefono: '2216-6300 ext. 201',
    rolResponsable: 'Especialista VRA',
    rolTipo: 'carga',
  },
  {
    id: 'decanato-vra',
    nombre: 'Decanato remite a VRA',
    descripcion: 'El Decanato de la facultad remite formalmente la propuesta a la VRA.',
    responsableNombre: 'Carlos Mejía',
    responsableCargo: 'Decano de Facultad',
    responsableCorreo: 'carlos.mejia@unah.edu.hn',
    responsableTelefono: '2216-6100 ext. 100',
    rolResponsable: 'Decano',
    rolTipo: 'carga',
  },
  {
    id: 'especialista-vra',
    nombre: 'Especialista VRA',
    descripcion:
      'El Especialista VRA elabora el Dictamen Integrado; cuando el programa es virtual o a distancia se acompaña de SED/DIE.',
    responsableNombre: 'Ana Suazo',
    responsableCargo: 'Especialista VRA',
    responsableCorreo: 'ana.suazo@unah.edu.hn',
    responsableTelefono: '2216-6300 ext. 201',
    rolResponsable: 'Especialista VRA',
    rolTipo: 'revision',
  },
  {
    id: 'vicerrectora',
    nombre: 'Vicerrectora aprueba',
    descripcion: 'La Vicerrectora revisa el dictamen integrado y aprueba la propuesta.',
    responsableNombre: 'Martha Rivera',
    responsableCargo: 'Vicerrectora Académica',
    responsableCorreo: 'martha.rivera@unah.edu.hn',
    responsableTelefono: '2216-6300 ext. 210',
    rolResponsable: 'Vicerrectora',
    rolTipo: 'carga',
  },
  {
    id: 'jdu',
    nombre: 'JDU (legal y financiero)',
    descripcion: 'La Jefatura de Desarrollo Universitario revisa la viabilidad legal y financiera.',
    responsableNombre: 'Jorge Castellanos',
    responsableCargo: 'Director de JDU',
    responsableCorreo: 'jorge.castellanos@unah.edu.hn',
    responsableTelefono: '2216-6200 ext. 150',
    rolResponsable: 'JDU',
    rolTipo: 'carga',
  },
  {
    id: 'consejo',
    nombre: 'Consejo Universitario',
    descripcion: 'El Consejo Universitario conoce y aprueba la propuesta.',
    responsableNombre: 'Martha Rivera',
    responsableCargo: 'Secretaria del Consejo Universitario',
    responsableCorreo: 'martha.rivera@unah.edu.hn',
    responsableTelefono: '2216-6300 ext. 210',
    rolResponsable: 'Vicerrectora',
    rolTipo: 'carga',
  },
  {
    id: 'secretaria',
    nombre: 'Secretaría General (foliado)',
    descripcion: 'La Secretaría General folia y archiva el acuerdo final.',
    responsableNombre: 'Leyla Fúnez',
    responsableCargo: 'Secretaria General',
    responsableCorreo: 'leyla.funez@unah.edu.hn',
    responsableTelefono: '2216-6300 ext. 220',
    rolResponsable: 'Secretaría General',
    rolTipo: 'revision',
  },
]

export const PASO_POR_ID = Object.fromEntries(PASOS_DEFINICION.map((p) => [p.id, p]))

export const ESTADOS_TRAMITE = ['No iniciado', 'En progreso', 'Finalizado', 'Anulado'] as const
export const TIPOS_TRAMITE = ['Diseño', 'Rediseño'] as const

export const DOCUMENTOS_POR_PASO: Record<string, string[]> = {
  comision: [
    'Propuesta curricular',
    'Plan de estudios',
    'Programas de asignatura',
    'Justificación de la propuesta',
    'Acta de la Comisión',
  ],
  claustro: ['Acta del Claustro Docente', 'Plan de estudios ajustado'],
  'dictamen-tecnico': ['Dictamen técnico previo'],
  'decanato-vra': ['Oficio de remisión del Decanato'],
  'especialista-vra': [
    'Dictamen Integrado',
    'Boleta de aprobación',
    'Ficha de viabilidad',
  ],
  vicerrectora: ['Resolución de aprobación'],
  jdu: ['Dictamen legal', 'Dictamen financiero'],
  consejo: ['Acta del Consejo Universitario'],
  secretaria: ['Acuerdo final foliado'],
}
