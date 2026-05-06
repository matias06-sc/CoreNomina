import Header from "../components/Header";
import "../styles/landing.css";

export default function Landing() {
  return (
    <div className="lp">
      <Header />

      <main className="lp-main">
        <section className="lp-hero" id="inicio">
          <div className="lp-container lp-hero__inner">
            <div className="lp-hero__content">
              <p className="lp-eyebrow">CoreNomina · RRHH & Planillas</p>
              <h1 className="lp-title">
                Planillas claras, rápidas y sin errores para tu empresa
              </h1>
              <p className="lp-subtitle">
                Automatiza cálculos, centraliza la información y mantén auditoría
                completa. Un sistema moderno para operar planillas como un SaaS
                empresarial.
              </p>

              <div className="lp-hero__cta">
                <a className="lp-btn lp-btn--primary" href="#contacto">
                  Solicitar demo
                </a>
                <a className="lp-btn lp-btn--ghost" href="#beneficios">
                  Ver beneficios
                </a>
              </div>

              <div className="lp-metrics" aria-label="Métricas destacadas">
                <div className="lp-metric">
                  <div className="lp-metric__value">-60%</div>
                  <div className="lp-metric__label">tiempo operativo</div>
                </div>
                <div className="lp-metric">
                  <div className="lp-metric__value">100%</div>
                  <div className="lp-metric__label">trazabilidad</div>
                </div>
                <div className="lp-metric">
                  <div className="lp-metric__value">24/7</div>
                  <div className="lp-metric__label">disponibilidad</div>
                </div>
              </div>
            </div>

            <div className="lp-hero__visual" aria-hidden="true">
              <div className="lp-visualFrame">
                <img className="lp-visualFrame__img" src="/hero.png" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="lp-section" id="beneficios">
          <div className="lp-container">
            <h2 className="lp-h2">Beneficios para equipos de RRHH</h2>
            <p className="lp-lead">
              Diseñado para que la operación sea predecible: menos retrabajo,
              mejores cierres y más control.
            </p>

            <div className="lp-grid">
              <article className="lp-card">
                <h3 className="lp-card__title">Cálculo confiable</h3>
                <p className="lp-card__text">
                  Reglas claras, redondeos consistentes y validaciones para
                  minimizar errores antes del cierre.
                </p>
              </article>
              <article className="lp-card">
                <h3 className="lp-card__title">Control y auditoría</h3>
                <p className="lp-card__text">
                  Historial de cambios, responsables y evidencias listas para
                  auditorías internas o externas.
                </p>
              </article>
              <article className="lp-card">
                <h3 className="lp-card__title">Eficiencia operativa</h3>
                <p className="lp-card__text">
                  Estandariza procesos y reduce tareas manuales con flujos de
                  trabajo repetibles.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section--alt" id="funciones">
          <div className="lp-container">
            <h2 className="lp-h2">Funciones clave</h2>
            <div className="lp-grid lp-grid--2">
              <div className="lp-feature">
                <h3 className="lp-feature__title">Estructura por empresa</h3>
                <p className="lp-feature__text">
                  Organización por unidades, periodos y roles para operar con
                  orden desde el día uno.
                </p>
              </div>
              <div className="lp-feature">
                <h3 className="lp-feature__title">Reportes listos</h3>
                <p className="lp-feature__text">
                  Exportables y dashboards básicos para seguimiento de totales,
                  novedades y consistencia.
                </p>
              </div>
              <div className="lp-feature">
                <h3 className="lp-feature__title">Seguridad por permisos</h3>
                <p className="lp-feature__text">
                  Acceso por roles para separar responsabilidades entre RRHH,
                  contabilidad y administración.
                </p>
              </div>
              <div className="lp-feature">
                <h3 className="lp-feature__title">Integración futura</h3>
                <p className="lp-feature__text">
                  Arquitectura lista para conectar fuentes y automatizar
                  movimientos recurrentes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-section" id="contacto">
          <div className="lp-container">
            <div className="lp-cta">
              <div>
                <h2 className="lp-h2 lp-h2--tight">¿Listo para modernizar tus planillas?</h2>
                <p className="lp-lead">
                  Cuéntanos tu caso y coordinamos una demo. Respuesta en menos
                  de 24 horas hábiles.
                </p>
              </div>
              <div className="lp-cta__actions">
                <a className="lp-btn lp-btn--primary" href="#inicio">
                  Volver arriba
                </a>
                <a className="lp-btn lp-btn--ghost" href="mailto:contacto@corenomina.com">
                  contacto@corenomina.com
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="lp-footer">
          <div className="lp-container lp-footer__inner">
            <span className="lp-footer__brand">CoreNomina</span>
            <span className="lp-footer__meta">© {new Date().getFullYear()}</span>
          </div>
        </footer>
      </main>
    </div>
  );
}