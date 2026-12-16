import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { esES } from '@mui/x-data-grid/locales'
import { Search } from 'lucide-react'
import { ESTADOS_TRAMITE, PASO_POR_ID, TIPOS_TRAMITE } from '../constants'
import { useApp } from '../context/AppContext'
import { BadgeTramite } from '../components/Badges'
import { BotonVer } from '../components/Botones'
import type { Proceso } from '../types'

function formatearFecha(iso: string) {
  const [anio, mes, dia] = iso.split('-')
  return `${dia}/${mes}/${anio}`
}

export default function ProcesosPage() {
  const navigate = useNavigate()
  const { procesos } = useApp()
  const [busqueda, setBusqueda] = useState('')
  const [tipo, setTipo] = useState('')
  const [estado, setEstado] = useState('')

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    return procesos.filter((p) => {
      const coincide =
        !q || p.carrera.toLowerCase().includes(q) || p.codigo.toLowerCase().includes(q)
      return coincide && (!tipo || p.tipo === tipo) && (!estado || p.estado === estado)
    })
  }, [procesos, busqueda, tipo, estado])

  const columns = useMemo<GridColDef<Proceso>[]>(
    () => [
      {
        field: 'carrera',
        headerName: 'Carrera',
        flex: 1.4,
        minWidth: 220,
        renderCell: (params) => (
          <div className="flex flex-col leading-tight">
            <span className="font-medium text-gray-900">{params.row.carrera}</span>
            <span className="text-xs text-gray-500">{params.row.codigo}</span>
          </div>
        ),
      },
      {
        field: 'fechaInicio',
        headerName: 'Fecha inicio',
        flex: 0.8,
        minWidth: 120,
        valueFormatter: (value: string) => formatearFecha(value),
      },
      {
        field: 'tipo',
        headerName: 'Tipo',
        flex: 0.6,
        minWidth: 100,
      },
      {
        field: 'pasoActual',
        headerName: 'Paso actual',
        flex: 1.2,
        minWidth: 200,
        valueGetter: (_value, row) =>
          row.pasoActualId ? (PASO_POR_ID[row.pasoActualId]?.nombre ?? '—') : 'Proceso finalizado',
      },
      {
        field: 'encargado',
        headerName: 'Encargado',
        flex: 1,
        minWidth: 170,
        valueGetter: (_value, row) =>
          row.pasoActualId ? (PASO_POR_ID[row.pasoActualId]?.responsableNombre ?? '—') : '—',
      },
      {
        field: 'estado',
        headerName: 'Estado',
        flex: 0.8,
        minWidth: 140,
        renderCell: (params) => <BadgeTramite estado={params.row.estado} />,
      },
      {
        field: 'acciones',
        headerName: 'Acciones',
        width: 100,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
          <BotonVer onClick={() => navigate(`/${params.row.id}/pasos`)} />
        ),
      },
    ],
    [navigate],
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <h1 className="mb-6 text-center text-2xl font-bold text-primary-blue md:text-3xl">
        Procesos curriculares
      </h1>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-md bg-blue-50 p-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-600">
            Código / Carrera
          </label>
          <div className="flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3">
            <Search size={16} className="shrink-0 text-gray-400" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por código o carrera"
              className="w-full border-0 bg-transparent py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="rounded-md bg-blue-50 p-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-600">
            Tipo
          </label>
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none"
          >
            <option value="">Todos</option>
            {TIPOS_TRAMITE.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-md bg-blue-50 p-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-600">
            Estado
          </label>
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none"
          >
            <option value="">Todos</option>
            {ESTADOS_TRAMITE.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-gray-200">
        <DataGrid
          rows={filtrados}
          columns={columns}
          localeText={esES.components.MuiDataGrid.defaultProps.localeText}
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 20]}
          initialState={{
            pagination: { paginationModel: { pageSize: 10, page: 0 } },
          }}
          getRowHeight={() => 'auto'}
          sx={{
            border: 0,
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#eff6ff',
              color: '#00386B',
              fontWeight: 700,
            },
            '& .MuiDataGrid-cell': {
              display: 'flex',
              alignItems: 'center',
              py: 1,
            },
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 700,
            },
          }}
        />
      </div>
    </div>
  )
}
