import type { ReactNode } from 'react'
import { AlertTriangle, ArrowLeft, Building2, CalendarDays, Check, Clock, Eye, FileText, Mail, Phone, User } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import { diasDesde, estadoKind, type Process, type StepStatus } from './data'

interface Props {
  proceso: Process
  onBack: () => void
}

const fecha = (iso?: string) => (iso ? format(parseISO(iso), "d MMM yyyy", { locale: es }) : '—')

const iconoPaso: Record<StepStatus, ReactNode> = {
  completado: <Check size={14} strokeWidth={3} />,
  actual: <Clock size={14} />,
  pendiente: null,
}

const etiquetaPaso: Record<StepStatus, string> = {
  completado: 'Completado',
  actual: 'Paso actual',
  pendiente: 'Pendiente',
}

export default function ProcessDetail({ proceso: p, onBack }: Props) {
  const dias = diasDesde(p.fechaRecepcionEncargado)
  const atrasado = dias > 90

  return (
    <div className="pagina">
      <header className="encabezado encabezado--compacto">
        <div className="contenedor">
          <button type="button" className="btn-volver" onClick={onBack}>
            <ArrowLeft size={16} /> Volver a la lista
          </button>
        </div>
      </header>

      <main className="contenedor detalle">
        <section className="tarjeta">
          <div className="detalle__titulo">
            <div>
              <h1>{p.carrera}</h1>
              <p className="tarjeta__meta">
                <span className="chip chip--codigo">{p.codigo}</span>
                <span className="chip">{p.tipo}</span>
              </p>
            </div>
            <span className={`badge badge--${estadoKind(p.estado)}`}>{p.estado}</span>
          </div>
          <dl className="datos">
            <div><dt>Tipo</dt><dd>{p.tipo}</dd></div>
            <div><dt>Nivel</dt><dd>{p.nivel}</dd></div>
            <div><dt>Modalidad</dt><dd>{p.modalidad}</dd></div>
            <div><dt>Centro</dt><dd>{p.centro}</dd></div>
            <div><dt>Unidad académica</dt><dd>{p.unidadAcademica}</dd></div>
            <div><dt>Fecha de inicio</dt><dd>{fecha(p.fechaInicio)}</dd></div>
          </dl>
        </section>

        <section className={`tarjeta destacada ${atrasado ? 'destacada--alerta' : ''}`}>
          <h2>Encargado actual</h2>
          <div className="encargado">
            <div className="encargado__avatar"><User size={22} /></div>
            <div>
              <strong className="encargado__nombre">{p.encargado.nombre}</strong>
              <span className="encargado__cargo">{p.encargado.cargo}</span>
              <span className="encargado__unidad"><Building2 size={14} /> {p.encargado.unidad}</span>
            </div>
          </div>
          <div className="contacto">
            <a href={`mailto:${p.encargado.correo}`}><Mail size={15} /> {p.encargado.correo}</a>
            <span><Phone size={15} /> {p.encargado.telefono}</span>
          </div>
          <div className="recepcion">
            <div>
              <span className="etiqueta">Fecha de recepción</span>
              <strong>{fecha(p.fechaRecepcionEncargado)}</strong>
            </div>
            <div className={atrasado ? 'alerta-dias' : ''}>
              <span className="etiqueta">Días transcurridos</span>
              <strong>{dias} días</strong>
            </div>
          </div>
          {atrasado && (
            <p className="alerta">
              <AlertTriangle size={16} />
              Este trámite supera los 90 días en la unidad actual. Se recomienda gestión inmediata del encargado.
            </p>
          )}
        </section>

        <section className="tarjeta">
          <h2>Progreso del trámite</h2>
          <ol className="progreso">
            {p.pasos.map((s, i) => (
              <li key={s.id} className={`progreso__item progreso__item--${s.estado}`} title={s.titulo}>
                <span className="progreso__nodo">{s.estado === 'completado' ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
                <span className="progreso__nombre">{s.titulo.split('(')[0].trim()}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="tarjeta">
          <h2>Línea de tiempo</h2>
          <ol className="timeline">
            {p.pasos.map((s) => (
              <li key={s.id} className={`timeline__paso timeline__paso--${s.estado}`}>
                <span className="timeline__nodo">{iconoPaso[s.estado]}</span>
                <div className="timeline__cuerpo">
                  <div className="timeline__cab">
                    <h3>{s.titulo}</h3>
                    <span className={`badge badge--paso-${s.estado}`}>{etiquetaPaso[s.estado]}</span>
                  </div>
                  <p className="timeline__desc">{s.descripcion}</p>
                  <div className="timeline__fechas">
                    <span><CalendarDays size={14} /> Recepción: {fecha(s.fechaRecepcion)}</span>
                    <span><CalendarDays size={14} /> Salida: {fecha(s.fechaSalida)}</span>
                  </div>
                  {s.encargado && (
                    <p className="timeline__enc">
                      <User size={14} /> {s.encargado}
                      {s.correo && (
                        <>
                          {' · '}
                          <a href={`mailto:${s.correo}`}>{s.correo}</a>
                        </>
                      )}
                    </p>
                  )}
                  {s.nota && <p className="timeline__nota"><AlertTriangle size={14} /> {s.nota}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="tarjeta">
          <h2>Documentos</h2>
          <ul className="docs">
            {p.documentos.map((d) => (
              <li key={d.nombre}>
                <FileText size={18} />
                <div>
                  <strong>{d.nombre}</strong>
                  <span>{fecha(d.fecha)}</span>
                </div>
                <button type="button" className="btn-ver">
                  <Eye size={14} /> Ver
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="tarjeta">
          <h2>Historial de movimientos y observaciones</h2>
          <ul className="historial">
            {p.historial.map((h, i) => (
              <li key={i}>
                <span className="historial__fecha">{fecha(h.fecha)}</span>
                <div>
                  <p className="historial__ruta">
                    <strong>{h.de}</strong> <span>→</span> {h.a}
                  </p>
                  <p className="historial__motivo">{h.motivo}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
