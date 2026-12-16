import { differenceInCalendarDays, parseISO } from 'date-fns'

export type Estado = 'En revisión' | 'En subsanación' | 'Devuelto' | 'Aprobado' | 'Finalizado'

export type StepStatus = 'completado' | 'actual' | 'pendiente'

export interface Person {
  nombre: string
  cargo: string
  unidad: string
  correo: string
  telefono: string
}

export interface Step {
  id: string
  titulo: string
  descripcion: string
  estado: StepStatus
  fechaRecepcion?: string
  fechaSalida?: string
  encargado?: string
  correo?: string
  nota?: string
}

export interface DocItem {
  nombre: string
  fecha: string
}

export interface Movement {
  fecha: string
  de: string
  a: string
  motivo: string
}

export interface Process {
  id: string
  carrera: string
  codigo: string
  tipo: string
  estado: Estado
  etapaActual: string
  unidadAcademica: string
  nivel: string
  modalidad: string
  centro: string
  fechaInicio: string
  encargado: Person
  fechaRecepcionEncargado: string
  pasos: Step[]
  documentos: DocItem[]
  historial: Movement[]
}

export const PROCESOS: Process[] = [
  {
    id: 'DC-2026-014',
    carrera: 'Ingeniería en Ciencias de la Computación',
    codigo: 'DC-2026-014',
    tipo: 'Rediseño',
    estado: 'En revisión',
    etapaActual: 'JDU',
    unidadAcademica: 'Facultad de Ingeniería',
    nivel: 'Pregrado',
    modalidad: 'Presencial',
    centro: 'Ciudad Universitaria',
    fechaInicio: '2025-09-01',
    encargado: {
      nombre: 'M.Sc. Karen Lobo',
      cargo: 'Secretaria de la Junta Directiva Universitaria',
      unidad: 'Junta Directiva Universitaria',
      correo: 'karen.lobo@unah.hn',
      telefono: '+504 2216-6100 ext. 2104',
    },
    fechaRecepcionEncargado: '2026-10-30',
    pasos: [
      {
        id: 'a',
        titulo: 'Comisión de Diseño Curricular',
        descripcion: 'Diagnóstico, Factibilidad y Plan de Estudio',
        estado: 'completado',
        fechaRecepcion: '2025-09-01',
        fechaSalida: '2025-11-19',
        encargado: 'Dr. Manuel Rivas',
        correo: 'manuel.rivas@unah.hn',
      },
      {
        id: 'b',
        titulo: 'Claustro Docente',
        descripcion: 'Aprobación del diseño y levantamiento del acta',
        estado: 'completado',
        fechaRecepcion: '2025-11-20',
        fechaSalida: '2025-11-20',
        encargado: 'Dra. Ana Paredes',
        correo: 'ana.paredes@unah.hn',
      },
      {
        id: 'c',
        titulo: 'Dictamen técnico previo',
        descripcion: 'Revisión por Docencia, Posgrado o Formación Tecnológica',
        estado: 'completado',
        fechaRecepcion: '2025-11-24',
        fechaSalida: '2026-01-14',
        encargado: 'Ing. Carlos Mejía',
        correo: 'carlos.mejia@unah.hn',
      },
      {
        id: 'd',
        titulo: 'Decanato o Dirección de Centro',
        descripcion: 'Remite oficio a la VRA con expediente completo',
        estado: 'completado',
        fechaRecepcion: '2026-01-19',
        fechaSalida: '2026-01-30',
        encargado: 'Ing. Roberto Salazar',
        correo: 'decanatura.ingenieria@unah.hn',
      },
      {
        id: 'e',
        titulo: 'Vicerrectora asigna especialista',
        descripcion: 'Designación de especialista académico para el trámite',
        estado: 'completado',
        fechaRecepcion: '2026-02-02',
        fechaSalida: '2026-02-05',
        encargado: 'Dra. Lourdes Espinal',
        correo: 'vicerrectoria.academica@unah.hn',
      },
      {
        id: 'f',
        titulo: 'Especialista redacta Dictamen Integrado',
        descripcion: 'Revisión técnica integral del expediente',
        estado: 'completado',
        fechaRecepcion: '2026-02-06',
        fechaSalida: '2026-03-27',
        encargado: 'M.Sc. Daniel Fuentes',
        correo: 'daniel.fuentes@unah.hn',
      },
      {
        id: 'g',
        titulo: 'Vicerrectora aprueba y remite a JDU',
        descripcion: 'Aprobación del dictamen y remisión oficial',
        estado: 'completado',
        fechaRecepcion: '2026-03-30',
        fechaSalida: '2026-04-03',
        encargado: 'Dra. Lourdes Espinal',
        correo: 'vicerrectoria.academica@unah.hn',
      },
      {
        id: 'h',
        titulo: 'Junta Directiva Universitaria (JDU)',
        descripcion: 'Dictamen legal y financiero, resolución',
        estado: 'actual',
        fechaRecepcion: '2026-10-30',
        encargado: 'M.Sc. Karen Lobo',
        correo: 'jdu@unah.hn',
      },
      {
        id: 'i',
        titulo: 'Consejo Universitario',
        descripcion: 'Acuerdo de aprobación',
        estado: 'pendiente',
      },
      {
        id: 'j',
        titulo: 'Secretaría General',
        descripcion: 'Foliado y notificación a Admisiones',
        estado: 'pendiente',
      },
    ],
    documentos: [
      { nombre: 'Plan de Estudio rediseñado', fecha: '2025-11-19' },
      { nombre: 'Acta de Claustro Docente', fecha: '2025-11-20' },
      { nombre: 'Dictamen técnico previo', fecha: '2026-01-14' },
      { nombre: 'Oficio de remisión a VRA', fecha: '2026-01-30' },
      { nombre: 'Dictamen Integrado VRA', fecha: '2026-03-27' },
    ],
    historial: [
      {
        fecha: '2025-09-01',
        de: 'Facultad de Ingeniería',
        a: 'Comisión de Diseño Curricular',
        motivo: 'Inicio de la formulación del rediseño',
      },
      {
        fecha: '2025-11-20',
        de: 'Comisión de Diseño Curricular',
        a: 'Claustro Docente',
        motivo: 'Presentación del Plan de Estudio para aprobación',
      },
      {
        fecha: '2025-11-24',
        de: 'Claustro Docente',
        a: 'Dictamen técnico previo',
        motivo: 'Envío del expediente para dictamen técnico',
      },
      {
        fecha: '2026-01-30',
        de: 'Decanato de Ingeniería',
        a: 'Vice Rectoría Académica (VRA)',
        motivo: 'Remisión de oficio con expediente completo',
      },
      {
        fecha: '2026-04-03',
        de: 'Vice Rectoría Académica (VRA)',
        a: 'Junta Directiva Universitaria (JDU)',
        motivo: 'Aprobación de dictamen y remisión oficial',
      },
      {
        fecha: '2026-11-24',
        de: 'Junta Directiva Universitaria (JDU)',
        a: 'Junta Directiva Universitaria (JDU)',
        motivo: 'Reunión ordinaria programada para dictaminar resolución',
      },
    ],
  },
  {
    id: 'DC-2026-021',
    carrera: 'Maestría en Gestión de Proyectos',
    codigo: 'DC-2026-021',
    tipo: 'Diseño',
    estado: 'En revisión',
    etapaActual: 'VRA',
    unidadAcademica: 'Posgrados',
    nivel: 'Posgrado',
    modalidad: 'Virtual',
    centro: 'Centro Universitario Tecnológico (CUT)',
    fechaInicio: '2026-02-02',
    encargado: {
      nombre: 'M.Sc. Daniel Fuentes',
      cargo: 'Especialista Académico',
      unidad: 'Vice Rectoría Académica (VRA)',
      correo: 'daniel.fuentes@unah.hn',
      telefono: '+504 2216-6100 ext. 3120',
    },
    fechaRecepcionEncargado: '2026-10-20',
    pasos: [
      {
        id: 'a',
        titulo: 'Comisión de Diseño Curricular',
        descripcion: 'Diagnóstico, Factibilidad y Plan de Estudio',
        estado: 'completado',
        fechaRecepcion: '2026-02-02',
        fechaSalida: '2026-04-24',
        encargado: 'Dra. Sofía Arévalo',
        correo: 'sofia.arevalo@unah.hn',
      },
      {
        id: 'b',
        titulo: 'Claustro Docente',
        descripcion: 'Aprobación del diseño y levantamiento del acta',
        estado: 'completado',
        fechaRecepcion: '2026-04-27',
        fechaSalida: '2026-04-27',
        encargado: 'Dr. Héctor Molina',
        correo: 'hector.molina@unah.hn',
      },
      {
        id: 'c',
        titulo: 'Dictamen técnico previo',
        descripcion: 'Revisión por Formación Tecnológica (modalidad virtual)',
        estado: 'completado',
        fechaRecepcion: '2026-04-28',
        fechaSalida: '2026-06-10',
        encargado: 'Ing. Patricia Zelaya',
        correo: 'patricia.zelaya@unah.hn',
      },
      {
        id: 'd',
        titulo: 'Decanato o Dirección de Centro',
        descripcion: 'Remite oficio a la VRA con expediente completo',
        estado: 'completado',
        fechaRecepcion: '2026-06-11',
        fechaSalida: '2026-06-19',
        encargado: 'M.Sc. Jorge Núñez',
        correo: 'direccion.cut@unah.hn',
      },
      {
        id: 'e',
        titulo: 'Vicerrectora asigna especialista',
        descripcion: 'Designación de especialista académico para el trámite',
        estado: 'completado',
        fechaRecepcion: '2026-06-22',
        fechaSalida: '2026-06-24',
        encargado: 'Dra. Lourdes Espinal',
        correo: 'vicerrectoria.academica@unah.hn',
      },
      {
        id: 'f',
        titulo: 'Especialista redacta Dictamen Integrado',
        descripcion: 'Revisión técnica integral del expediente',
        estado: 'actual',
        fechaRecepcion: '2026-10-20',
        encargado: 'M.Sc. Daniel Fuentes',
        correo: 'daniel.fuentes@unah.hn',
        nota: 'En formulación del Dictamen Integrado. Pendiente dictamen de la Dirección de Educación a Distancia (SED/DIE) por modalidad virtual.',
      },
      {
        id: 'g',
        titulo: 'Vicerrectora aprueba y remite a JDU',
        descripcion: 'Aprobación del dictamen y remisión oficial',
        estado: 'pendiente',
      },
      {
        id: 'h',
        titulo: 'Junta Directiva Universitaria (JDU)',
        descripcion: 'Dictamen legal y financiero, resolución',
        estado: 'pendiente',
      },
      {
        id: 'i',
        titulo: 'Consejo Universitario',
        descripcion: 'Acuerdo de aprobación',
        estado: 'pendiente',
      },
      {
        id: 'j',
        titulo: 'Secretaría General',
        descripcion: 'Foliado y notificación a Admisiones',
        estado: 'pendiente',
      },
    ],
    documentos: [
      { nombre: 'Estudio de factibilidad', fecha: '2026-04-24' },
      { nombre: 'Acta de Claustro Docente', fecha: '2026-04-27' },
      { nombre: 'Dictamen técnico previo (Formación Tecnológica)', fecha: '2026-06-10' },
      { nombre: 'Oficio de remisión a VRA', fecha: '2026-06-19' },
    ],
    historial: [
      {
        fecha: '2026-02-02',
        de: 'Posgrados',
        a: 'Comisión de Diseño Curricular',
        motivo: 'Inicio de la formulación del nuevo diseño',
      },
      {
        fecha: '2026-06-19',
        de: 'Dirección del CUT',
        a: 'Vice Rectoría Académica (VRA)',
        motivo: 'Remisión de oficio con expediente completo',
      },
      {
        fecha: '2026-06-24',
        de: 'Vice Rectoría Académica (VRA)',
        a: 'M.Sc. Daniel Fuentes',
        motivo: 'Asignación de especialista académico',
      },
      {
        fecha: '2026-10-20',
        de: 'M.Sc. Daniel Fuentes',
        a: 'M.Sc. Daniel Fuentes',
        motivo: 'Solicitud de dictamen a SED/DIE por modalidad virtual',
      },
    ],
  },
  {
    id: 'DC-2026-009',
    carrera: 'Licenciatura en Administración de Empresas',
    codigo: 'DC-2026-009',
    tipo: 'Rediseño',
    estado: 'En subsanación',
    etapaActual: 'Subsanación (CU)',
    unidadAcademica: 'Facultad de Ciencias Económicas',
    nivel: 'Pregrado',
    modalidad: 'Presencial',
    centro: 'Ciudad Universitaria',
    fechaInicio: '2025-04-07',
    encargado: {
      nombre: 'Dra. Lourdes Espinal',
      cargo: 'Vicerrectora Académica',
      unidad: 'Vice Rectoría Académica (VRA)',
      correo: 'vicerrectoria.academica@unah.hn',
      telefono: '+504 2216-6100 ext. 2000',
    },
    fechaRecepcionEncargado: '2026-04-03',
    pasos: [
      {
        id: 'a',
        titulo: 'Comisión de Diseño Curricular',
        descripcion: 'Diagnóstico, Factibilidad y Plan de Estudio',
        estado: 'completado',
        fechaRecepcion: '2025-04-07',
        fechaSalida: '2025-07-18',
        encargado: 'M.Sc. Gloria Banegas',
        correo: 'gloria.banegas@unah.hn',
      },
      {
        id: 'b',
        titulo: 'Claustro Docente',
        descripcion: 'Aprobación del diseño y levantamiento del acta',
        estado: 'completado',
        fechaRecepcion: '2025-07-21',
        fechaSalida: '2025-07-21',
        encargado: 'Dr. Fernando Cáceres',
        correo: 'fernando.caceres@unah.hn',
      },
      {
        id: 'c',
        titulo: 'Dictamen técnico previo',
        descripcion: 'Revisión por Docencia, Posgrado o Formación Tecnológica',
        estado: 'completado',
        fechaRecepcion: '2025-07-22',
        fechaSalida: '2025-09-05',
        encargado: 'Ing. Carlos Mejía',
        correo: 'carlos.mejia@unah.hn',
      },
      {
        id: 'd',
        titulo: 'Decanato o Dirección de Centro',
        descripcion: 'Remite oficio a la VRA con expediente completo',
        estado: 'completado',
        fechaRecepcion: '2025-09-08',
        fechaSalida: '2025-09-26',
        encargado: 'M.Sc. Nelson Ordóñez',
        correo: 'decanatura.economicas@unah.hn',
      },
      {
        id: 'e',
        titulo: 'Vicerrectora asigna especialista',
        descripcion: 'Designación de especialista académico para el trámite',
        estado: 'completado',
        fechaRecepcion: '2025-09-29',
        fechaSalida: '2025-10-01',
        encargado: 'Dra. Lourdes Espinal',
        correo: 'vicerrectoria.academica@unah.hn',
      },
      {
        id: 'f',
        titulo: 'Especialista redacta Dictamen Integrado',
        descripcion: 'Revisión técnica integral del expediente',
        estado: 'completado',
        fechaRecepcion: '2025-10-02',
        fechaSalida: '2026-01-16',
        encargado: 'M.Sc. Daniel Fuentes',
        correo: 'daniel.fuentes@unah.hn',
      },
      {
        id: 'g',
        titulo: 'Vicerrectora aprueba y remite a JDU',
        descripcion: 'Aprobación del dictamen y remisión oficial',
        estado: 'completado',
        fechaRecepcion: '2026-01-19',
        fechaSalida: '2026-01-23',
        encargado: 'Dra. Lourdes Espinal',
        correo: 'vicerrectoria.academica@unah.hn',
      },
      {
        id: 'h',
        titulo: 'Junta Directiva Universitaria (JDU)',
        descripcion: 'Dictamen legal y financiero, resolución',
        estado: 'completado',
        fechaRecepcion: '2026-01-26',
        fechaSalida: '2026-03-13',
        encargado: 'M.Sc. Karen Lobo',
        correo: 'jdu@unah.hn',
      },
      {
        id: 'i',
        titulo: 'Consejo Universitario',
        descripcion: 'Acuerdo de aprobación',
        estado: 'actual',
        fechaRecepcion: '2026-03-16',
        encargado: 'Dr. Óscar Valladares',
        correo: 'secretaria.consejo@unah.hn',
        nota: 'Devuelto por el Consejo Universitario: códigos de asignaturas del Plan de Estudio no coinciden con el catálogo oficial. En subsanación en la Facultad desde el 03/04/2026.',
      },
      {
        id: 'j',
        titulo: 'Secretaría General',
        descripcion: 'Foliado y notificación a Admisiones',
        estado: 'pendiente',
      },
    ],
    documentos: [
      { nombre: 'Plan de Estudio rediseñado (v1)', fecha: '2025-07-18' },
      { nombre: 'Acta de Claustro Docente', fecha: '2025-07-21' },
      { nombre: 'Dictamen Integrado VRA', fecha: '2026-01-16' },
      { nombre: 'Resolución JDU', fecha: '2026-03-13' },
      { nombre: 'Oficio de devolución del Consejo Universitario', fecha: '2026-04-03' },
    ],
    historial: [
      {
        fecha: '2025-04-07',
        de: 'Facultad de Ciencias Económicas',
        a: 'Comisión de Diseño Curricular',
        motivo: 'Inicio de la formulación del rediseño',
      },
      {
        fecha: '2025-09-26',
        de: 'Decanato de Ciencias Económicas',
        a: 'Vice Rectoría Académica (VRA)',
        motivo: 'Remisión de oficio con expediente completo',
      },
      {
        fecha: '2026-01-23',
        de: 'Vice Rectoría Académica (VRA)',
        a: 'Junta Directiva Universitaria (JDU)',
        motivo: 'Aprobación de dictamen y remisión oficial',
      },
      {
        fecha: '2026-03-16',
        de: 'Junta Directiva Universitaria (JDU)',
        a: 'Consejo Universitario',
        motivo: 'Remisión de resolución para acuerdo de aprobación',
      },
      {
        fecha: '2026-04-03',
        de: 'Consejo Universitario',
        a: 'Vice Rectoría Académica (VRA)',
        motivo: 'Devolución: códigos de asignaturas erróneos en el Plan de Estudio',
      },
      {
        fecha: '2026-04-03',
        de: 'Vice Rectoría Académica (VRA)',
        a: 'Facultad de Ciencias Económicas',
        motivo: 'Solicitud de subsanación de códigos de asignaturas',
      },
    ],
  },
  {
    id: 'DC-2025-047',
    carrera: 'Licenciatura en Enfermería',
    codigo: 'DC-2025-047',
    tipo: 'Diseño',
    estado: 'Finalizado',
    etapaActual: 'Secretaría General',
    unidadAcademica: 'Facultad de Ciencias Médicas',
    nivel: 'Pregrado',
    modalidad: 'Presencial',
    centro: 'Ciudad Universitaria',
    fechaInicio: '2024-10-14',
    encargado: {
      nombre: 'M.Sc. Karla Matute',
      cargo: 'Secretaria General',
      unidad: 'Secretaría General',
      correo: 'secretaria.general@unah.hn',
      telefono: '+504 2216-6100 ext. 2400',
    },
    fechaRecepcionEncargado: '2026-11-03',
    pasos: [
      {
        id: 'a',
        titulo: 'Comisión de Diseño Curricular',
        descripcion: 'Diagnóstico, Factibilidad y Plan de Estudio',
        estado: 'completado',
        fechaRecepcion: '2024-10-14',
        fechaSalida: '2025-01-24',
        encargado: 'Dra. María Elena Suazo',
        correo: 'maria.suazo@unah.hn',
      },
      {
        id: 'b',
        titulo: 'Claustro Docente',
        descripcion: 'Aprobación del diseño y levantamiento del acta',
        estado: 'completado',
        fechaRecepcion: '2025-01-27',
        fechaSalida: '2025-01-27',
        encargado: 'Dr. Rafael Bonilla',
        correo: 'rafael.bonilla@unah.hn',
      },
      {
        id: 'c',
        titulo: 'Dictamen técnico previo',
        descripcion: 'Revisión por Docencia, Posgrado o Formación Tecnológica',
        estado: 'completado',
        fechaRecepcion: '2025-01-28',
        fechaSalida: '2025-03-21',
        encargado: 'Ing. Carlos Mejía',
        correo: 'carlos.mejia@unah.hn',
      },
      {
        id: 'd',
        titulo: 'Decanato o Dirección de Centro',
        descripcion: 'Remite oficio a la VRA con expediente completo',
        estado: 'completado',
        fechaRecepcion: '2025-03-24',
        fechaSalida: '2025-04-04',
        encargado: 'Dra. Carmen Lagos',
        correo: 'decanatura.medicas@unah.hn',
      },
      {
        id: 'e',
        titulo: 'Vicerrectora asigna especialista',
        descripcion: 'Designación de especialista académico para el trámite',
        estado: 'completado',
        fechaRecepcion: '2025-04-07',
        fechaSalida: '2025-04-08',
        encargado: 'Dra. Lourdes Espinal',
        correo: 'vicerrectoria.academica@unah.hn',
      },
      {
        id: 'f',
        titulo: 'Especialista redacta Dictamen Integrado',
        descripcion: 'Revisión técnica integral del expediente',
        estado: 'completado',
        fechaRecepcion: '2025-04-09',
        fechaSalida: '2025-06-27',
        encargado: 'M.Sc. Daniel Fuentes',
        correo: 'daniel.fuentes@unah.hn',
      },
      {
        id: 'g',
        titulo: 'Vicerrectora aprueba y remite a JDU',
        descripcion: 'Aprobación del dictamen y remisión oficial',
        estado: 'completado',
        fechaRecepcion: '2025-06-30',
        fechaSalida: '2025-07-04',
        encargado: 'Dra. Lourdes Espinal',
        correo: 'vicerrectoria.academica@unah.hn',
      },
      {
        id: 'h',
        titulo: 'Junta Directiva Universitaria (JDU)',
        descripcion: 'Dictamen legal y financiero, resolución',
        estado: 'completado',
        fechaRecepcion: '2025-07-07',
        fechaSalida: '2025-09-12',
        encargado: 'M.Sc. Karen Lobo',
        correo: 'jdu@unah.hn',
      },
      {
        id: 'i',
        titulo: 'Consejo Universitario',
        descripcion: 'Acuerdo de aprobación',
        estado: 'completado',
        fechaRecepcion: '2025-09-15',
        fechaSalida: '2025-10-24',
        encargado: 'Dr. Óscar Valladares',
        correo: 'secretaria.consejo@unah.hn',
      },
      {
        id: 'j',
        titulo: 'Secretaría General',
        descripcion: 'Foliado y notificación a Admisiones',
        estado: 'completado',
        fechaRecepcion: '2026-11-03',
        fechaSalida: '2026-11-10',
        encargado: 'M.Sc. Karla Matute',
        correo: 'secretaria.general@unah.hn',
      },
    ],
    documentos: [
      { nombre: 'Plan de Estudio', fecha: '2025-01-24' },
      { nombre: 'Acta de Claustro Docente', fecha: '2025-01-27' },
      { nombre: 'Dictamen técnico previo', fecha: '2025-03-21' },
      { nombre: 'Dictamen Integrado VRA', fecha: '2025-06-27' },
      { nombre: 'Resolución JDU', fecha: '2025-09-12' },
      { nombre: 'Acuerdo del Consejo Universitario', fecha: '2025-10-24' },
      { nombre: 'Constancia de foliado y notificación a Admisiones', fecha: '2026-11-10' },
    ],
    historial: [
      {
        fecha: '2024-10-14',
        de: 'Facultad de Ciencias Médicas',
        a: 'Comisión de Diseño Curricular',
        motivo: 'Inicio de la formulación del nuevo diseño',
      },
      {
        fecha: '2025-04-04',
        de: 'Decanato de Ciencias Médicas',
        a: 'Vice Rectoría Académica (VRA)',
        motivo: 'Remisión de oficio con expediente completo',
      },
      {
        fecha: '2025-07-04',
        de: 'Vice Rectoría Académica (VRA)',
        a: 'Junta Directiva Universitaria (JDU)',
        motivo: 'Aprobación de dictamen y remisión oficial',
      },
      {
        fecha: '2025-09-15',
        de: 'Junta Directiva Universitaria (JDU)',
        a: 'Consejo Universitario',
        motivo: 'Remisión de resolución para acuerdo de aprobación',
      },
      {
        fecha: '2026-11-03',
        de: 'Consejo Universitario',
        a: 'Secretaría General',
        motivo: 'Envío del acuerdo de aprobación para foliado',
      },
      {
        fecha: '2026-11-10',
        de: 'Secretaría General',
        a: 'Admisiones',
        motivo: 'Notificación oficial del diseño aprobado',
      },
    ],
  },
]

export const ESTADOS: Estado[] = ['En revisión', 'En subsanación', 'Devuelto', 'Aprobado', 'Finalizado']

export const TIPOS = ['Diseño', 'Rediseño']

export function diasDesde(fecha: string): number {
  return Math.max(0, differenceInCalendarDays(new Date(), parseISO(fecha)))
}

export function estadoKind(estado: Estado): 'proceso' | 'subsanacion' | 'devuelto' | 'aprobado' | 'finalizado' {
  switch (estado) {
    case 'En revisión':
      return 'proceso'
    case 'En subsanación':
      return 'subsanacion'
    case 'Devuelto':
      return 'devuelto'
    case 'Aprobado':
      return 'aprobado'
    case 'Finalizado':
      return 'finalizado'
  }
}
