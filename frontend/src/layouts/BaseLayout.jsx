import { Link, Outlet } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Líneas de negocio', href: '#lineas' },
  { label: 'Suite Plansys', href: '#suite' },
  { label: 'Blog', href: '#blog' },
]

export function BaseLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md">
        {/* Barra superior: logo + contacto */}
        <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="relative z-10 flex shrink-0 items-center gap-2 font-semibold tracking-tight text-[#003366]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#003366] text-sm font-bold text-white shadow-sm">
              SYS
            </span>
            <span className="hidden text-lg sm:inline">PlanSys</span>
          </Link>

          {/* Menús centrados (desktop): posición absoluta para centrado real respecto al viewport */}
          <nav
            className="absolute left-1/2 top-1/2 hidden w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 md:block"
            aria-label="Principal"
          >
            <ul className="flex items-center justify-center gap-8 lg:gap-12">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-[#003366]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 shrink-0">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-lg bg-[#003366] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00264d] focus:outline-none focus:ring-2 focus:ring-[#003366]/40 focus:ring-offset-2 sm:px-5 sm:py-2.5"
            >
              Contacto
            </a>
          </div>
        </div>

        {/* Menús en móvil / tablet estrecha */}
        <nav
          className="border-t border-slate-100 bg-white px-4 py-2.5 md:hidden"
          aria-label="Principal móvil"
        >
          <ul className="flex items-center justify-center gap-5 overflow-x-auto whitespace-nowrap text-xs sm:text-sm sm:gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label} className="shrink-0">
                <a
                  href={href}
                  className="font-medium text-slate-600 transition-colors hover:text-[#003366]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
