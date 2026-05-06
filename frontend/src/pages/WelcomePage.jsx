import { Link } from 'react-router-dom'

export function WelcomePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#003366]">
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12) 0%, transparent 45%), radial-gradient(circle at 80% 60%, rgba(0,180,220,0.15) 0%, transparent 40%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200/90">
            PlanSys · Suite de planillas
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Bienvenido
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            Soluciones de nómina y gestión humana para empresas que buscan precisión, cumplimiento y
            una experiencia profesional al estilo PlanSys.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              to="/dashboard"
              className="inline-flex w-full items-center justify-center rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-[#003366] shadow-lg transition hover:bg-slate-100 sm:w-auto"
            >
              Ir al panel
            </Link>
            <a
              href="#contacto"
              className="inline-flex w-full items-center justify-center rounded-xl border-2 border-white/40 bg-transparent px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Hablar con nosotros
            </a>
          </div>
        </div>
      </div>

      <section
        id="contacto"
        className="border-t border-white/10 bg-[#00264d] px-4 py-12 text-center sm:px-6"
      >
        <p className="text-sm text-slate-300">
          ¿Listo para modernizar tus planillas?{' '}
          <span className="font-medium text-white">contacto@plansys.example</span>
        </p>
      </section>
    </div>
  )
}
