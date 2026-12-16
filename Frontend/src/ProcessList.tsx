import { useMemo, useState } from 'react'
import { CalendarClock, ChevronRight, Search } from 'lucide-react'
import { ESTADOS, TIPOS, diasDesde, estadoKind, type Estado, type Process } from './data'

interface Props {
  procesos: Process[]
  onSelect: (id: string) => void
}

const contador = (etiqueta: string, valor: number, tono: string) => (
  <div className={`contador contador--${tono}`}>
    <span className="contador__valor">{valor}</span>
    <span className="contador__etiqueta">{etiqueta}</span>
  </div>
)

export default function ProcessList({ procesos, onSelect }: Props) {
  const [query, setQuery] = useState('')
  const [tipo, setTipo] = useState('')
  const [estado, setEstado] = useState<Estado | ''>('')

  const resumen = useMemo(() => {
    const enProceso = procesos.filter((p) => p.estado === 'En revisión' || p.estado === 'Aprobado').length
    const enSubsanacion = procesos.filter((p) => p.estado === 'En subsanación' || p.estado === 'Devuelto').length
    const finalizados = procesos.filter((p) => p.estado === 'Finalizado').length
    return { enProceso, enSubsanacion, finalizados }
  }, [procesos])

  const filtrados = useMemo(() => {
    const q = query.trim().toLowerCase()
    return procesos.filter((p) => {
      const coincide = !q || p.codigo.toLowerCase().includes(q) || p.carrera.toLowerCase().includes(q)
      const tipoOk = !tipo || p.tipo === tipo
      const estadoOk = !estado || p.estado === estado
      return coincide && tipoOk && estadoOk
    })
  }, [procesos, query, tipo, estado])

  return (
    <div className="pagina">
      <header className="encabezado">
        <div className="contenedor">
          <p className="encabezado__marca">Universidad Nacional Autónoma de Honduras · Vicerrectoría Académica</p>
          <h1>Seguimiento de Diseños y Rediseños Curriculares</h1>
          <p className="encabezado__sub">
            Consulte en tiempo real la etapa en que se encuentra cada trámite académico.
          </p>
        </div>
      </header>

      <main className="contenedor">
        <section className="contadores">
          {contador('En proceso', resumen.enProceso, 'azul')}
          {contador('En subsanación', resumen.enSubsanacion, 'rojo')}
          {contador('Finalizados', resumen.finalizados, 'verde')}
        </section>

        <section className="filtros">
          <label className="buscador">
            <Search size={18} />
            <input
              type="search"
              placeholder="Buscar por código o carrera..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="filtros__selects">
            <select value={tipo} onChange={(e) => setTipo(e.target.value)} aria-label="Tipo">
              <option value="">Todos los tipos</option>
              {TIPOS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select value={estado} onChange={(e) => setEstado(e.target.value as Estado | '')} aria-label="Estado">
              <option value="">Todos los estados</option>
              {ESTADOS.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>
        </section>

        {filtrados.length === 0 ? (
          <p className="vacio">No se encontraron trámites con los criterios seleccionados.</p>
        ) : (
          <ul className="lista">
            {filtrados.map((p) => (
              <li key={p.id}>
                <button type="button" className="tarjeta tarjeta--clic" onClick={() => onSelect(p.id)}>
                  <div className="tarjeta__cabecera">
                    <div>
                      <h2>{p.carrera}</h2>
                      <p className="tarjeta__meta">
                        <span className="chip chip--codigo">{p.codigo}</span>
                        <span className="chip">{p.tipo}</span>
                        <span>{p.unidadAcademica}</span>
                      </p>
                    </div>
                    <span className={`badge badge--${estadoKind(p.estado)}`}>{p.estado}</span>
                  </div>
                  <div className="tarjeta__pie">
                    <div>
                      <span className="etiqueta">Etapa actual</span>
                      <strong>{p.etapaActual}</strong>
                    </div>
                    <div>
                      <span className="etiqueta">Encargado</span>
                      <strong>{p.encargado.nombre}</strong>
                    </div>
                    <div className={diasDesde(p.fechaRecepcionEncargado) > 90 ? 'alerta-dias' : ''}>
                      <span className="etiqueta">
                        <CalendarClock size={14} /> Días en la unidad
                      </span>
                      <strong>{diasDesde(p.fechaRecepcionEncargado)} días</strong>
                    </div>
                    <ChevronRight className="tarjeta__flecha" size={20} />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
