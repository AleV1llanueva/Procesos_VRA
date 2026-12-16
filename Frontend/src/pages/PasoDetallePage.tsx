import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronDown, ChevronRight, FileText, Mail, Phone, Upload, Eye } from 'lucide-react'
import { PASOS_DEFINICION, PASO_POR_ID } from '../constants'
import { esEncargadoDelPaso, useApp } from '../context/AppContext'
import { BadgeDocumento, BadgePaso } from '../components/Badges'
import { BotonAprobar, BotonPrincipal, BotonRechazar, BotonVolver } from '../components/Botones'
import type { Documento } from '../types'

function TarjetaContacto({
  nombre,
  cargo,
  correo,
  telefono,
}: {
  nombre: string
  cargo: string
  correo: string
  telefono: string
}) {
  return (
    <div className="mt-3 rounded-md bg-blue-50 p-3">
      <p className="text-sm font-semibold text-gray-900">{nombre}</p>
      <p className="text-xs text-gray-600">{cargo}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
        <span className="inline-flex items-center gap-1">
          <Mail size={12} /> {correo}
        </span>
        <span className="inline-flex items-center gap-1">
          <Phone size={12} /> {telefono}
        </span>
      </div>
    </div>
  )
}

export default function PasoDetallePage() {
  const { id, pasoId } = useParams()
  const navigate = useNavigate()
  const {
    procesos,
    usuarioActual,
    cargarDocumento,
    validarDocumento,
    observarDocumento,
    enviarPaso,
    aprobarYAvanzar,
    devolverPaso,
  } = useApp()

  const proceso = procesos.find((p) => p.id === id)
  const def = pasoId ? PASO_POR_ID[pasoId] : undefined
  const idx = PASOS_DEFINICION.findIndex((d) => d.id === pasoId)
  const defAnterior = idx > 0 ? PASOS_DEFINICION[idx - 1] : undefined
  const defSiguiente = idx >= 0 && idx < PASOS_DEFINICION.length - 1 ? PASOS_DEFINICION[idx + 1] : undefined

  const [abrirAnterior, setAbrirAnterior] = useState(false)
  const [motivos, setMotivos] = useState<Record<string, string>>({})
  const [motivoDevolucion, setMotivoDevolucion] = useState('')
  const [accionAbierta, setAccionAbierta] = useState<'devolver' | null>(null)
  const [verDoc, setVerDoc] = useState<Documento | null>(null)

  const paso = proceso?.pasos.find((p) => p.definicionId === pasoId)
  const pasoAnterior = proceso?.pasos.find((p) => p.definicionId === defAnterior?.id)

  const esEncargado = useMemo(
    () => (def ? esEncargadoDelPaso(usuarioActual, def) : false),
    [def, usuarioActual],
  )

  if (!proceso || !def || !paso) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 text-center">
        <p className="text-gray-600">Paso no encontrado.</p>
      </div>
    )
  }

  const esRevision = def.rolTipo === 'revision'
  const activo = paso.estado === 'En progreso'
  const puedeActuar = esEncargado && activo
  const todosCargados =
    paso.documentos.length > 0 && paso.documentos.every((d) => d.estado !== 'Pendiente')
  const docOk = (d: Documento) => d.estado === 'Validado'
  const todosValidados = paso.documentos.length > 0 && paso.documentos.every(docOk)
  const hayObservados = paso.documentos.some((d) => d.estado === 'Observado')

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:px-6 md:py-8">
      <div className="mb-6 flex items-start gap-3">
        <BotonVolver />
        <div className="min-w-0 flex-1 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {proceso.carrera} · {proceso.codigo}
          </p>
          <h1 className="mt-1 text-xl font-bold text-primary-blue md:text-2xl">{def.nombre}</h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-600">{def.descripcion}</p>
          <div className="mt-2 flex justify-center">
            <BadgePaso estado={paso.estado} />
          </div>
        </div>
        <div className="w-10 shrink-0" />
      </div>

      {paso.revertido && (
        <div className="mb-4 rounded-md border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-700">
          <p className="font-bold uppercase tracking-wide">Paso revertido</p>
          {paso.motivoDevolucion && <p className="mt-1">{paso.motivoDevolucion}</p>}
        </div>
      )}

      {defAnterior && (
        <section className="mb-4 rounded-2xl border border-gray-200 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setAbrirAnterior((v) => !v)}
            className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
          >
            <span className="flex items-center gap-2 font-semibold text-gray-900">
              {abrirAnterior ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              Paso anterior
            </span>
            <span className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <span className="hidden sm:inline">{defAnterior.nombre}</span>
              {pasoAnterior?.estado && <BadgePaso estado={pasoAnterior.estado} />}
            </span>
          </button>
          {abrirAnterior && (
            <div className="border-t border-gray-100 px-4 py-4">
              <p className="text-sm font-semibold text-gray-900">{defAnterior.nombre}</p>
              <p className="mt-1 text-sm text-gray-600">{defAnterior.descripcion}</p>
              <TarjetaContacto
                nombre={defAnterior.responsableNombre}
                cargo={defAnterior.responsableCargo}
                correo={defAnterior.responsableCorreo}
                telefono={defAnterior.responsableTelefono}
              />
              {pasoAnterior?.documentos.length ? (
                <ul className="mt-3 space-y-2">
                  {pasoAnterior.documentos.map((d) => (
                    <li
                      key={d.id}
                      className="flex items-center justify-between gap-2 rounded-md border border-gray-100 px-3 py-2"
                    >
                      <span className="flex min-w-0 items-center gap-2 text-sm text-gray-800">
                        <FileText size={16} className="shrink-0 text-gray-400" />
                        <span className="truncate">{d.nombre}</span>
                      </span>
                      <BadgeDocumento estado={d.estado} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-gray-500">El paso anterior no tiene documentos.</p>
              )}
            </div>
          )}
        </section>
      )}

      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-gray-900">Paso actual</h2>
          <BadgePaso estado={paso.estado} />
        </div>

        <div className="mt-3 rounded-md bg-gray-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Encargado</p>
          <TarjetaContacto
            nombre={def.responsableNombre}
            cargo={def.responsableCargo}
            correo={def.responsableCorreo}
            telefono={def.responsableTelefono}
          />
        </div>

        <div className="mt-4">
          <h3 className="mb-2 text-sm font-semibold text-gray-700">Documentos</h3>
          {paso.documentos.length === 0 && (
            <p className="text-sm text-gray-500">Este paso aún no tiene documentos.</p>
          )}
          <ul className="space-y-2">
            {paso.documentos.map((doc) => {
              const motivo = motivos[doc.id] ?? ''
              const puedeValidar = puedeActuar && esRevision && doc.estado === 'Cargado'
              return (
                <li key={doc.id} className="rounded-md border border-gray-200 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-gray-900">
                      <FileText size={16} className="shrink-0 text-gray-400" />
                      <span className="truncate">{doc.nombre}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <BadgeDocumento estado={doc.estado} />
                      <button
                        type="button"
                        onClick={() => setVerDoc(doc)}
                        className="inline-flex items-center gap-1 rounded-md bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-600 hover:bg-blue-200"
                      >
                        <Eye size={13} /> Ver
                      </button>
                    </div>
                  </div>

                  {doc.motivo && (
                    <p className="mt-2 rounded bg-red-50 px-2 py-1 text-xs text-red-700">
                      Motivo de observación: {doc.motivo}
                    </p>
                  )}

                  {puedeActuar && !esRevision && doc.estado === 'Pendiente' && (
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={() => cargarDocumento(proceso.id, def.id, doc.id)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-primary-blue px-3 py-1.5 text-xs font-medium text-primary-blue hover:bg-blue-50"
                      >
                        <Upload size={14} /> Subir archivo (simulado)
                      </button>
                    </div>
                  )}

                  {puedeValidar && (
                    <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => validarDocumento(proceso.id, def.id, doc.id)}
                          className="rounded-md bg-brand-green px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
                        >
                          Validar
                        </button>
                        <button
                          type="button"
                          disabled={!motivo.trim()}
                          onClick={() => observarDocumento(proceso.id, def.id, doc.id, motivo.trim())}
                          className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Observar
                        </button>
                      </div>
                      <input
                        value={motivo}
                        onChange={(e) => setMotivos((m) => ({ ...m, [doc.id]: e.target.value }))}
                        placeholder="Motivo de observación (obligatorio para observar)"
                        className="w-full rounded-md border border-gray-200 px-3 py-1.5 text-sm outline-none focus:border-primary-blue"
                      />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        {!esEncargado && activo && (
          <div className="mt-4 rounded-md border-l-4 border-blue-500 bg-blue-50 px-4 py-3 text-sm text-primary-blue">
            Solo lectura: el encargado de este paso es {def.responsableNombre} ({def.rolResponsable}).
          </div>
        )}

        {puedeActuar && !esRevision && (
          <div className="mt-5 flex justify-end">
            <BotonPrincipal
              onClick={() => enviarPaso(proceso.id, def.id)}
              disabled={!todosCargados}
            >
              Enviar
            </BotonPrincipal>
          </div>
        )}

        {puedeActuar && esRevision && (
          <div className="mt-5 space-y-3">
            {hayObservados && (
              <div className="rounded-md border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-700">
                Hay documentos observados. Corríjalos antes de aprobar o devuelva el paso.
              </div>
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <BotonAprobar
                disabled={!todosValidados || hayObservados}
                onClick={() => aprobarYAvanzar(proceso.id, def.id)}
              >
                Aprobar y avanzar
              </BotonAprobar>
              <BotonRechazar onClick={() => setAccionAbierta(accionAbierta === 'devolver' ? null : 'devolver')}>
                Devolver
              </BotonRechazar>
            </div>
            {accionAbierta === 'devolver' && (
              <div className="rounded-md border border-red-200 bg-red-50 p-3">
                <label className="mb-1 block text-xs font-semibold text-red-700">
                  Motivo de devolución
                </label>
                <textarea
                  value={motivoDevolucion}
                  onChange={(e) => setMotivoDevolucion(e.target.value)}
                  rows={2}
                  className="w-full rounded-md border border-red-200 bg-white px-3 py-2 text-sm outline-none focus:border-red-500"
                  placeholder="Describa el motivo de la devolución"
                />
                <div className="mt-2 flex justify-end">
                  <BotonRechazar
                    disabled={!motivoDevolucion.trim()}
                    onClick={() => {
                      devolverPaso(proceso.id, def.id, motivoDevolucion.trim())
                      setMotivoDevolucion('')
                      setAccionAbierta(null)
                    }}
                  >
                    Confirmar devolución
                  </BotonRechazar>
                </div>
              </div>
            )}
          </div>
        )}

        {paso.estado === 'Finalizado' && defSiguiente && (
          <div className="mt-5 flex justify-end">
            <BotonPrincipal onClick={() => navigate(`/${proceso.id}/pasos/${defSiguiente.id}`)}>
              Ir al paso siguiente
            </BotonPrincipal>
          </div>
        )}
      </section>

      {verDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setVerDoc(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-gray-900">{verDoc.nombre}</h3>
            <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
              Estado: <BadgeDocumento estado={verDoc.estado} />
            </p>
            {verDoc.motivo && (
              <p className="mt-2 rounded bg-red-50 px-2 py-1 text-sm text-red-700">
                Motivo: {verDoc.motivo}
              </p>
            )}
            <p className="mt-3 text-sm text-gray-500">
              Vista simulada del documento. En este prototipo no hay archivos reales.
            </p>
            <div className="mt-4 flex justify-end">
              <BotonPrincipal onClick={() => setVerDoc(null)}>Cerrar</BotonPrincipal>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
