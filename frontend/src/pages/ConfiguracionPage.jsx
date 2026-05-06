export function ConfiguracionPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Configuración</h2>
        <p className="mt-1 text-slate-600">
          Los parámetros legales y comerciales se definen <strong>por empresa</strong>, para que el
          mismo producto sirva a distintos sectores y tamaños de organización.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Qué puedes ajustar en cada empresa
        </h3>
        <ul className="list-inside list-disc space-y-2 text-sm text-slate-700">
          <li>
            <strong>AFP por defecto</strong> y porcentaje personalizado por colaborador cuando la
            AFP lo requiera.
          </li>
          <li>
            <strong>ESSALUD empleador</strong> con tasas distintas para régimen{' '}
            <em>General</em> y <em>MYPE</em>.
          </li>
          <li>
            <strong>Asignación familiar</strong>: monto y tope de sueldo (si aplica según su
            política interna y normativa vigente).
          </li>
        </ul>
        <p className="text-sm text-slate-600">
          Edita estos valores en <span className="font-medium text-slate-900">Empresas</span> al
          crear o modificar un registro. El motor de cálculo del backend los lee en tiempo real al
          liquidar o previsualizar un empleado.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
        Los porcentajes y montos mostrados son plantillas; actualízalos según normativa SUNAT / MTPE
        y acuerdos colectivos. Este sistema no sustituye asesoría legal o contable.
      </div>
    </div>
  )
}
