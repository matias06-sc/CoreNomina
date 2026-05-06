export default function Header() {
  return (
    <header className="lp-header">
      <div className="lp-container lp-header__inner">
        <a className="lp-brand" href="#inicio" aria-label="CoreNomina - inicio">
          <span className="lp-brand__mark" aria-hidden="true" />
          <span className="lp-brand__text">CoreNomina</span>
        </a>

        <nav className="lp-nav" aria-label="Navegación principal">
          <a className="lp-nav__link" href="#beneficios">
            Beneficios
          </a>
          <a className="lp-nav__link" href="#funciones">
            Funciones
          </a>
          <a className="lp-nav__link" href="#contacto">
            Contacto
          </a>
        </nav>

        <div className="lp-header__actions">
          <a className="lp-btn lp-btn--ghost" href="#contacto">
            Hablar con ventas
          </a>
          <a className="lp-btn lp-btn--primary" href="#contacto">
            Empezar
          </a>
        </div>
      </div>
    </header>
  );
}