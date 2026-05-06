import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client'

function money(n) {
  if (n == null || Number.isNaN(Number(n))) return '—'
  return `S/ ${Number(n).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

const emptyForm = {
  empresaId: '',
  nombres: '',
  apellidos: '',
  dni: '',
  regimenLaboral: 'GENERAL',
  afpNombre: '',
  afpPorcentajePersonalizado: '',
  sueldoBruto: '',
  derechoAsignacionFamiliar: true,
  activo: true,
}

export function EmpleadosPage() {
  const [empleados, setEmpleados] = useState([])
  const [empresas, setEmpresas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState(null)
  const [previewFor, setPreviewFor] = useState(null)
  const [previewLoading, setPreviewLoading] = useState(false)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const [em, emp] = await Promise.all([api.getEmpleados(), api.getEmpresas()])
      setEmpleados(em)
      setEmpresas(emp)
      setError(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const empresaMap = Object.fromEntries(empresas.map((e) => [e.id, e]))

  function openCreate() {
    setEditingId(null)
    setForm({
      ...emptyForm,
      empresaId: empresas[0]?.id || '',
    })
    setModalOpen(true)
  }

  function openEdit(row) {
    setEditingId(row.id)
    setForm({
      empresaId: row.empresaId,
      nombres: row.nombres,
      apellidos: row.apellidos,
      dni: row.dni,
      regimenLaboral: row.regimenLaboral,
      afpNombre: row.afpNombre || '',
      afpPorcentajePersonalizado:
        row.afpPorcentajePersonalizado != null ? String(row.afpPorcentajePersonalizado) : '',
      sueldoBruto: String(row.sueldoBruto),
      derechoAsignacionFamiliar: row.derechoAsignacionFamiliar,
      activo: row.activo,
    })
    setModalOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        empresaId: form.empresaId,
        nombres: form.nombres.trim(),
        apellidos: form.apellidos.trim(),
        dni: form.dni.trim(),
        regimenLaboral: form.regimenLaboral,
        afpNombre: form.afpNombre.trim() || null,
        afpPorcentajePersonalizado:
          form.afpPorcentajePersonalizado === '' ? null : Number(form.afpPorcentajePersonalizado),
        sueldoBruto: Number(form.sueldoBruto),
        derechoAsignacionFamiliar: form.derechoAsignacionFamiliar,
        activo: form.activo,
      }
      if (editingId) {
        await api.updateEmpleado(editingId, payload)
      } else {
        await api.createEmpleado(payload)
      }
      setModalOpen(false)
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('¿Eliminar este empleado?')) return
    try {
      await api.deleteEmpleado(id)
      if (previewFor === id) {
        setPreview(null)
        setPreviewFor(null)
      }
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function showPreview(id) {
    setPreviewFor(id)
    setPreviewLoading(true)
    setPreview(null)
    try {
      const data = await api.previewEmpleado(id)
      setPreview(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setPreviewLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Empleados</h2>
          <p className="mt-1 text-slate-600">
            Alta, edición y baja de colaboradores con régimen laboral y datos de AFP.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          disabled={empresas.length === 0}
          className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Nuevo empleado
        </button>
      </div>

      {empresas.length === 0 && !loading && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Registra al menos una empresa antes de crear empleados.
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Colaborador</th>
                    <th className="px-4 py-3">DNI</th>
                    <th className="px-4 py-3">Empresa</th>
                    <th className="px-4 py-3">Régimen</th>
                    <th className="px-4 py-3">Bruto</th>
                    <th className="px-4 py-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        Cargando…
                      </td>
                    </tr>
                  ) : empleados.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        No hay empleados registrados.
                      </td>
                    </tr>
                  ) : (
                    empleados.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <div className="font-medium text-slate-900">
                            {row.nombres} {row.apellidos}
                          </div>
                          <div className="text-xs text-slate-500">{row.afpNombre || 'AFP según empresa'}</div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-700">{row.dni}</td>
                        <td className="px-4 py-3 text-slate-700">
                          {empresaMap[row.empresaId]?.razonSocial ?? '—'}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                            {row.regimenLaboral}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-800">
                          {money(row.sueldoBruto)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => showPreview(row.id)}
                            className="mr-2 text-slate-600 hover:text-brand-600 hover:underline"
                          >
                            Liquidación
                          </button>
                          <button
                            type="button"
                            onClick={() => openEdit(row)}
                            className="mr-2 text-brand-600 hover:underline"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(row.id)}
                            className="text-red-600 hover:underline"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">Vista previa de liquidación</h3>
          <p className="mt-1 text-xs text-slate-500">
            Usa los parámetros de la empresa y del colaborador. ESSALUD es costo empleador.
          </p>
          {!previewFor && (
            <p className="mt-6 text-sm text-slate-500">Selecciona &quot;Liquidación&quot; en una fila.</p>
          )}
          {previewLoading && <p className="mt-6 text-sm text-slate-500">Calculando…</p>}
          {preview && !previewLoading && (
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Sueldo bruto" value={money(preview.sueldoBruto)} />
              <Row label="AFP trabajador" value={money(preview.afpMonto)} sub={`${preview.afpPorcentajeAplicado}%`} />
              <Row
                label="ESSALUD (empleador)"
                value={money(preview.essaludMontoEmpleador)}
                sub={`${preview.essaludPorcentajeAplicado}%`}
              />
              <Row label="Asignación familiar" value={money(preview.asignacionFamiliar)} />
              <div className="border-t border-slate-100 pt-3">
                <Row label="Sueldo neto (aprox.)" value={money(preview.sueldoNeto)} strong />
              </div>
            </dl>
          )}
        </aside>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 sm:items-center">
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            role="dialog"
            aria-modal="true"
          >
            <h3 className="text-lg font-semibold text-slate-900">
              {editingId ? 'Editar empleado' : 'Nuevo empleado'}
            </h3>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <label className="block text-sm">
                <span className="font-medium text-slate-700">Empresa</span>
                <select
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  value={form.empresaId}
                  onChange={(e) => setForm((f) => ({ ...f, empresaId: e.target.value }))}
                  required
                >
                  {empresas.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.razonSocial}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <ModalField
                  label="Nombres"
                  value={form.nombres}
                  onChange={(v) => setForm((f) => ({ ...f, nombres: v }))}
                  required
                />
                <ModalField
                  label="Apellidos"
                  value={form.apellidos}
                  onChange={(v) => setForm((f) => ({ ...f, apellidos: v }))}
                  required
                />
              </div>
              <ModalField
                label="DNI"
                value={form.dni}
                onChange={(v) => setForm((f) => ({ ...f, dni: v }))}
                required
              />
              <label className="block text-sm">
                <span className="font-medium text-slate-700">Régimen laboral</span>
                <select
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  value={form.regimenLaboral}
                  onChange={(e) => setForm((f) => ({ ...f, regimenLaboral: e.target.value }))}
                >
                  <option value="GENERAL">General</option>
                  <option value="MYPE">MYPE</option>
                </select>
              </label>
              <ModalField
                label="AFP (nombre)"
                value={form.afpNombre}
                onChange={(v) => setForm((f) => ({ ...f, afpNombre: v }))}
                placeholder="Opcional"
              />
              <ModalField
                label="AFP % personalizado"
                value={form.afpPorcentajePersonalizado}
                onChange={(v) => setForm((f) => ({ ...f, afpPorcentajePersonalizado: v }))}
                placeholder="Vacío = usar empresa"
                type="number"
                step="0.01"
              />
              <ModalField
                label="Sueldo bruto (S/)"
                value={form.sueldoBruto}
                onChange={(v) => setForm((f) => ({ ...f, sueldoBruto: v }))}
                type="number"
                step="0.01"
                required
              />
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.derechoAsignacionFamiliar}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, derechoAsignacionFamiliar: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                Derecho a asignación familiar
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.activo}
                  onChange={(e) => setForm((f) => ({ ...f, activo: e.target.checked }))}
                  className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                Activo
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
                >
                  {saving ? 'Guardando…' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function Row({ label, value, sub, strong }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <dt className="text-slate-600">{label}</dt>
      <dd className={`text-right tabular-nums ${strong ? 'text-base font-semibold text-slate-900' : 'text-slate-900'}`}>
        {value}
        {sub && <div className="text-xs font-normal text-slate-500">{sub}</div>}
      </dd>
    </div>
  )
}

function ModalField({ label, value, onChange, required, placeholder, type, step }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <input
        type={type || 'text'}
        step={step}
        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
      />
    </label>
  )
}
