import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'

type BotonProps = {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit'
}

export function BotonPrincipal({ children, onClick, disabled, className = '', type = 'button' }: BotonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-md bg-primary-blue px-4 py-2 font-medium text-white transition-colors hover:bg-[#0465bd] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  )
}

export function BotonVer({ children = 'Ver', onClick }: { children?: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-md bg-blue-100 px-3 py-1.5 font-medium text-blue-600 transition-colors hover:bg-blue-200"
    >
      {children}
    </button>
  )
}

export function BotonAprobar({ children, onClick, disabled }: BotonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded-md bg-brand-green px-4 py-2 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  )
}

export function BotonRechazar({ children, onClick, disabled }: BotonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded-md bg-red-600 px-4 py-2 font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  )
}

export function BotonVolver() {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      aria-label="Volver"
      onClick={() => navigate(-1)}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-blue text-white transition-colors hover:bg-secondary-yellow hover:text-primary-blue"
    >
      <ArrowLeft size={20} />
    </button>
  )
}
