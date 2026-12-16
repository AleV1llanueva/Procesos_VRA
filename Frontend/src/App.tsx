import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { Header } from './components/Header'
import ProcesosPage from './pages/ProcesosPage'
import PasosPage from './pages/PasosPage'
import PasoDetallePage from './pages/PasoDetallePage'

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="min-h-full">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Navigate to="/procesos" replace />} />
              <Route path="/procesos" element={<ProcesosPage />} />
              <Route path="/:id/pasos" element={<PasosPage />} />
              <Route path="/:id/pasos/:pasoId" element={<PasoDetallePage />} />
              <Route path="*" element={<Navigate to="/procesos" replace />} />
            </Routes>
          </main>
        </div>
      </AppProvider>
    </BrowserRouter>
  )
}
