import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'

export function DashboardPage() {
  const [counts, setCounts] = useState({ empresas: 0, empleados: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        const [empresas, empleados] = await Promise.all([
          api.getEmpresas(),
          api.getEmpleados(),
        ])
        if (!cancelled) {
          setCounts({ empresas: empresas.length, empleados: empleados.length })
          setError(null)
        }
      } catch (e) {
        if (!cancelled) setError(e.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Resumen</h2>
        <p className="mt-1 text-slate-600">
          Vista general del ecosistema de planillas y parámetros por empresa.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          No se pudo conectar con la API: {error}. Asegúrate de que el backend esté en{' '}
          <code className="rounded bg-amber-100 px-1">localhost:4000</code>.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Empresas activas"
          value={loading ? '…' : counts.empresas}
          hint="Cada una con su propia configuración legal."
          to="/empresas"
        />
        <StatCard
          title="Colaboradores"
          value={loading ? '…' : counts.empleados}
          hint="Régimen MYPE o General, AFP y sueldos."
          to="/empleados"
        />
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-medium text-slate-500">Próximos pasos</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li className="flex gap-2">
              <span className="text-brand-600">1.</span>
              <Link className="text-brand-600 hover:underline" to="/empresas">
                Registrar empresa y tasas
              </Link>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-600">2.</span>
              <Link className="text-brand-600 hover:underline" to="/empleados">
                Cargar empleados
              </Link>
            </li>
            <li className="flex gap-2">
              <span className="text-slate-400">3.</span>
              <span>Generar planillas por periodo (API lista)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, hint, to }) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-500/30 hover:shadow-md"
    >
      <div className="text-sm font-medium text-slate-500">{title}</div>
      <div className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">{value}</div>
      <p className="mt-3 text-sm text-slate-600">{hint}</p>
      <span className="mt-4 inline-flex text-sm font-medium text-brand-600 group-hover:underline">
        Ir a sección →
      </span>
    </Link>
  )
}
