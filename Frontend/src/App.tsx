import { useState } from 'react'
import { PROCESOS } from './data'
import ProcessList from './ProcessList'
import ProcessDetail from './ProcessDetail'

export default function App() {
  const [seleccionado, setSeleccionado] = useState<string | null>(null)
  const proceso = PROCESOS.find((p) => p.id === seleccionado)

  if (proceso) {
    return <ProcessDetail proceso={proceso} onBack={() => setSeleccionado(null)} />
  }
  return <ProcessList procesos={PROCESOS} onSelect={setSeleccionado} />
}
