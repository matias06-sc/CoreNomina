import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client'

const emptyForm = {
  ruc: '',
  razonSocial: '',
  activa: true,
  afpPorcentajeDefecto: 10,
  essaludPorcentajeGeneral: 9,
  essaludPorcentajeMype: 9,
  asignacionFamiliarMonto: 102.5,
  asignacionFamiliarTopeSueldo: '',
}

export function EmpresasPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const data = await api.getEmpresas()
      setItems(data)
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

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEdit(row) {
    setEditingId(row.id)
    setForm({
      ruc: row.ruc,
      razonSocial: row.razonSocial,
      activa: row.activa,
      afpPorcentajeDefecto: Number(row.afpPorcentajeDefecto),
      essaludPorcentajeGeneral: Number(row.essaludPorcentajeGeneral),
      essaludPorcentajeMype: Number(row.essaludPorcentajeMype),
      asignacionFamiliarMonto: Number(row.asignacionFamiliarMonto),
      asignacionFamiliarTopeSueldo:
        row.asignacionFamiliarTopeSueldo != null
          ? String(row.asignacionFamiliarTopeSueldo)
          : '',
    })
    setModalOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        ruc: form.ruc.trim(),
        razonSocial: form.razonSocial.trim(),
        activa: form.activa,
        afpPorcentajeDefecto: Number(form.afpPorcentajeDefecto),
        essaludPorcentajeGeneral: Number(form.essaludPorcentajeGeneral),
        essaludPorcentajeMype: Number(form.essaludPorcentajeMype),
        asignacionFamiliarMonto: Number(form.asignacionFamiliarMonto),
        asignacionFamiliarTopeSueldo:
          form.asignacionFamiliarTopeSueldo === '' ||
          form.asignacionFamiliarTopeSueldo == null
            ? null
            : Number(form.asignacionFamiliarTopeSueldo),
      }
      if (editingId) {
        await api.updateEmpresa(editingId, payload)
      } else {
        await api.createEmpresa(payload)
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
    if (!confirm('¿Eliminar esta empresa y sus datos relacionados?')) return
    try {
      await api.deleteEmpresa(id)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Empresas</h2>
          <p className="mt-1 text-slate-600">
            Registro maestro y parámetros legales que alimentan los cálculos de planilla.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Nueva empresa
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">RUC</th>
                <th className="px-4 py-3">Razón social</th>
                <th className="px-4 py-3">AFP %</th>
                <th className="px-4 py-3">ESSALUD G/M</th>
                <th className="px-4 py-3">Estado</th>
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
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No hay empresas. Crea la primera para comenzar.
                  </td>
                </tr>
              ) : (
                items.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-800">{row.ruc}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.razonSocial}</td>
                    <td className="px-4 py-3 tabular-nums text-slate-700">
                      {Number(row.afpPorcentajeDefecto)}%
                    </td>
                    <td className="px-4 py-3 tabular-nums text-slate-700">
                      {Number(row.essaludPorcentajeGeneral)}% /{' '}
                      {Number(row.essaludPorcentajeMype)}%
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          row.activa
                            ? 'inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800'
                            : 'inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600'
                        }
                      >
                        {row.activa ? 'Activa' : 'Inactiva'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 sm:items-center">
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            role="dialog"
            aria-modal="true"
          >
            <h3 className="text-lg font-semibold text-slate-900">
              {editingId ? 'Editar empresa' : 'Nueva empresa'}
            </h3>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <Field
                label="RUC"
                value={form.ruc}
                onChange={(v) => setForm((f) => ({ ...f, ruc: v }))}
                required
              />
              <Field
                label="Razón social"
                value={form.razonSocial}
                onChange={(v) => setForm((f) => ({ ...f, razonSocial: v }))}
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <NumberField
                  label="AFP % defecto"
                  value={form.afpPorcentajeDefecto}
                  onChange={(v) => setForm((f) => ({ ...f, afpPorcentajeDefecto: v }))}
                  step="0.01"
                />
                <NumberField
                  label="Asign. familiar (S/)"
                  value={form.asignacionFamiliarMonto}
                  onChange={(v) => setForm((f) => ({ ...f, asignacionFamiliarMonto: v }))}
                  step="0.01"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <NumberField
                  label="ESSALUD general %"
                  value={form.essaludPorcentajeGeneral}
                  onChange={(v) => setForm((f) => ({ ...f, essaludPorcentajeGeneral: v }))}
                  step="0.01"
                />
                <NumberField
                  label="ESSALUD MYPE %"
                  value={form.essaludPorcentajeMype}
                  onChange={(v) => setForm((f) => ({ ...f, essaludPorcentajeMype: v }))}
                  step="0.01"
                />
              </div>
              <NumberField
                label="Tope sueldo asign. familiar (opcional)"
                value={form.asignacionFamiliarTopeSueldo}
                onChange={(v) => setForm((f) => ({ ...f, asignacionFamiliarTopeSueldo: v }))}
                step="0.01"
                placeholder="Vacío = sin tope"
              />
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.activa}
                  onChange={(e) => setForm((f) => ({ ...f, activa: e.target.checked }))}
                  className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                Empresa activa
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

function Field({ label, value, onChange, required, placeholder }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <input
        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
      />
    </label>
  )
}

function NumberField({ label, value, onChange, step, placeholder }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <input
        type="number"
        step={step || '1'}
        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
        value={value}
        onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
        placeholder={placeholder}
      />
    </label>
  )
}
