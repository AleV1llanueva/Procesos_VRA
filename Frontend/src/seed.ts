import { DOCUMENTOS_POR_PASO, PASOS_DEFINICION } from './constants'
import type { Documento, Notificacion, Paso, PasoDefinicion, Proceso } from './types'

export function crearPasos(): Paso[] {
  return PASOS_DEFINICION.map((def) => ({
    definicionId: def.id,
    estado: 'No iniciado',
    documentos: [],
  }))
}

export function crearDocumentos(def: PasoDefinicion): Documento[] {
  return (DOCUMENTOS_POR_PASO[def.id] ?? []).map((nombre, i) => ({
    id: `${def.id}-doc-${i}`,
    nombre,
    estado: 'Pendiente',
  }))
}

function paso(defId: string, estado: Paso['estado'], fechaEnvio?: string): Paso {
  return {
    definicionId: defId,
    estado,
    fechaEnvio,
    documentos: [],
  }
}

export const PROCESOS_INICIALES: Proceso[] = [
  {
    id: 'p1',
    carrera: 'Ingeniería en Sistemas',
    codigo: 'IS-2026',
    tipo: 'Rediseño',
    fechaInicio: '2026-01-15',
    estado: 'En progreso',
    pasoActualId: 'comision',
    historial: [],
    pasos: [
      paso('comision', 'En progreso', '2026-01-15'),
      ...PASOS_DEFINICION.slice(1).map((d) => paso(d.id, 'No iniciado')),
    ],
  },
  {
    id: 'p2',
    carrera: 'Técnico en Gestión Ambiental',
    codigo: 'GA-2026',
    tipo: 'Diseño',
    fechaInicio: '2025-09-01',
    estado: 'En progreso',
    pasoActualId: 'especialista-vra',
    historial: [
      {
        fecha: '2025-09-01',
        accion: 'Aprobado',
        pasoTitulo: 'Comisión de Diseño Curricular',
        usuario: 'Carlos Mejía',
      },
      {
        fecha: '2025-09-20',
        accion: 'Aprobado',
        pasoTitulo: 'Claustro Docente',
        usuario: 'Jorge Castellanos',
      },
      {
        fecha: '2025-10-05',
        accion: 'Aprobado',
        pasoTitulo: 'Dictamen técnico previo',
        usuario: 'Ana Suazo',
      },
      {
        fecha: '2025-10-18',
        accion: 'Aprobado',
        pasoTitulo: 'Decanato remite a VRA',
        usuario: 'Carlos Mejía',
      },
    ],
    pasos: [
      paso('comision', 'Finalizado', '2025-09-01'),
      paso('claustro', 'Finalizado', '2025-09-20'),
      paso('dictamen-tecnico', 'Finalizado', '2025-10-05'),
      paso('decanato-vra', 'Finalizado', '2025-10-18'),
      {
        definicionId: 'especialista-vra',
        estado: 'En progreso',
        fechaEnvio: '2025-10-18',
        documentos: (DOCUMENTOS_POR_PASO['especialista-vra'] ?? []).map((nombre, i) => ({
          id: `esp-doc-${i}`,
          nombre,
          estado: 'Cargado' as const,
        })),
      },
      ...PASOS_DEFINICION.slice(5).map((d) => paso(d.id, 'No iniciado')),
    ],
  },
  {
    id: 'p3',
    carrera: 'Licenciatura en Administración Industrial',
    codigo: 'AI-2025',
    tipo: 'Rediseño',
    fechaInicio: '2025-06-10',
    estado: 'En progreso',
    pasoActualId: 'decanato-vra',
    historial: [
      {
        fecha: '2025-06-10',
        accion: 'Aprobado',
        pasoTitulo: 'Comisión de Diseño Curricular',
        usuario: 'Carlos Mejía',
      },
      {
        fecha: '2025-07-02',
        accion: 'Aprobado',
        pasoTitulo: 'Claustro Docente',
        usuario: 'Jorge Castellanos',
      },
      {
        fecha: '2025-07-20',
        accion: 'Aprobado',
        pasoTitulo: 'Dictamen técnico previo',
        usuario: 'Ana Suazo',
      },
      {
        fecha: '2025-07-25',
        accion: 'Devuelto',
        pasoTitulo: 'Decanato remite a VRA',
        usuario: 'Carlos Mejía',
        motivo: 'Falta el oficio de remisión firmado por el Decano.',
      },
    ],
    pasos: [
      paso('comision', 'Finalizado', '2025-06-10'),
      paso('claustro', 'Finalizado', '2025-07-02'),
      paso('dictamen-tecnico', 'Finalizado', '2025-07-20'),
      {
        definicionId: 'decanato-vra',
        estado: 'En progreso',
        fechaEnvio: '2025-07-25',
        revertido: true,
        motivoDevolucion: 'Falta el oficio de remisión firmado por el Decano.',
        documentos: [],
      },
      ...PASOS_DEFINICION.slice(4).map((d) => paso(d.id, 'No iniciado')),
    ],
  },
  {
    id: 'p4',
    carrera: 'Licenciatura en Enfermería',
    codigo: 'EN-2024',
    tipo: 'Rediseño',
    fechaInicio: '2024-03-01',
    estado: 'Finalizado',
    pasoActualId: null,
    historial: [
      {
        fecha: '2024-03-01',
        accion: 'Aprobado',
        pasoTitulo: 'Comisión de Diseño Curricular',
        usuario: 'Carlos Mejía',
      },
      {
        fecha: '2024-04-15',
        accion: 'Aprobado',
        pasoTitulo: 'Claustro Docente',
        usuario: 'Jorge Castellanos',
      },
      {
        fecha: '2024-05-10',
        accion: 'Aprobado',
        pasoTitulo: 'Dictamen técnico previo',
        usuario: 'Ana Suazo',
      },
      {
        fecha: '2024-05-22',
        accion: 'Aprobado',
        pasoTitulo: 'Decanato remite a VRA',
        usuario: 'Carlos Mejía',
      },
      {
        fecha: '2024-06-18',
        accion: 'Aprobado',
        pasoTitulo: 'Especialista VRA',
        usuario: 'Ana Suazo',
      },
      {
        fecha: '2024-07-05',
        accion: 'Aprobado',
        pasoTitulo: 'Vicerrectora aprueba',
        usuario: 'Martha Rivera',
      },
      {
        fecha: '2024-08-01',
        accion: 'Aprobado',
        pasoTitulo: 'JDU (legal y financiero)',
        usuario: 'Jorge Castellanos',
      },
      {
        fecha: '2024-09-10',
        accion: 'Aprobado',
        pasoTitulo: 'Consejo Universitario',
        usuario: 'Martha Rivera',
      },
      {
        fecha: '2024-09-25',
        accion: 'Aprobado',
        pasoTitulo: 'Secretaría General (foliado)',
        usuario: 'Leyla Fúnez',
      },
    ],
    pasos: PASOS_DEFINICION.map((d, i) => paso(d.id, 'Finalizado', `2024-0${(i % 9) + 1}-15`)),
  },
]

export const NOTIFICACIONES_INICIALES: Notificacion[] = [
  {
    id: 'n1',
    mensaje: 'Tiene pendiente el paso "Comisión de Diseño Curricular".',
    carrera: 'Ingeniería en Sistemas',
    fecha: '2026-01-15',
    leida: false,
    procesoId: 'p1',
    pasoId: 'comision',
  },
  {
    id: 'n2',
    mensaje: 'Hay documentos por validar en "Especialista VRA".',
    carrera: 'Técnico en Gestión Ambiental',
    fecha: '2025-10-18',
    leida: false,
    procesoId: 'p2',
    pasoId: 'especialista-vra',
  },
  {
    id: 'n3',
    mensaje: 'El paso "Decanato remite a VRA" fue devuelto con observaciones.',
    carrera: 'Licenciatura en Administración Industrial',
    fecha: '2025-07-25',
    leida: false,
    procesoId: 'p3',
    pasoId: 'decanato-vra',
  },
]
