/**
 * Cálculos de planilla (Perú) — montos orientativos según parámetros de {@link Empresa} y datos del {@link Empleado}.
 * Las tasas legales cambian; este módulo delega en la configuración de empresa para adaptarse.
 *
 * Todas las funciones son asíncronas (Promesas) para permitir I/O futuro (tablas legales, APIs SUNAT, etc.).
 */

const delay = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms))

function toNumber(value) {
  if (value == null) return 0
  if (typeof value === 'number') return value
  if (typeof value === 'object' && typeof value.toNumber === 'function') {
    return value.toNumber()
  }
  return Number(value)
}

function redondear2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

/**
 * Aporte AFP del trabajador (sobre base imponible; aquí: sueldo bruto configurable).
 * @param {number} sueldoBruto
 * @param {number} porcentajeAfp - ej. 10, 10.25
 */
export async function calcularAFP(sueldoBruto, porcentajeAfp) {
  await delay(0)
  const base = toNumber(sueldoBruto)
  const pct = toNumber(porcentajeAfp)
  return redondear2((base * pct) / 100)
}

/**
 * ESSALUD a cargo del empleador (no descuenta del trabajador; costo empresa).
 * @param {number} sueldoBruto
 * @param {number} porcentajeEssalud - según régimen configurado en empresa
 */
export async function calcularEssaludEmpleador(sueldoBruto, porcentajeEssalud) {
  await delay(0)
  const base = toNumber(sueldoBruto)
  const pct = toNumber(porcentajeEssalud)
  return redondear2((base * pct) / 100)
}

/**
 * Asignación familiar según política de empresa (monto y tope de sueldo).
 * @param {object} empresa - registro Prisma Empresa
 * @param {object} empleado - registro Prisma Empleado
 */
export async function calcularAsignacionFamiliar(empresa, empleado) {
  await delay(0)
  if (!empleado.derechoAsignacionFamiliar) {
    return 0
  }
  const monto = toNumber(empresa.asignacionFamiliarMonto)
  const tope = empresa.asignacionFamiliarTopeSueldo
  if (tope != null) {
    const sueldo = toNumber(empleado.sueldoBruto)
    const topeN = toNumber(tope)
    if (sueldo > topeN) return 0
  }
  return redondear2(monto)
}

/**
 * Sueldo neto aproximado del trabajador: bruto + asignación − AFP (sin quinta categoría ni otros descuentos).
 * @param {object} empresa
 * @param {object} empleado
 */
export async function calcularSueldoNeto(empresa, empleado) {
  await delay(0)
  const bruto = toNumber(empleado.sueldoBruto)
  const pctAfp =
    empleado.afpPorcentajePersonalizado != null
      ? toNumber(empleado.afpPorcentajePersonalizado)
      : toNumber(empresa.afpPorcentajeDefecto)

  const [afp, asignacion] = await Promise.all([
    calcularAFP(bruto, pctAfp),
    calcularAsignacionFamiliar(empresa, empleado),
  ])

  return redondear2(bruto + asignacion - afp)
}

/**
 * Liquidación completa para una línea de planilla o vista previa.
 * @param {object} empresa
 * @param {object} empleado
 */
export async function liquidarEmpleado(empresa, empleado) {
  await delay(0)
  const bruto = toNumber(empleado.sueldoBruto)
  const pctEssalud =
    empleado.regimenLaboral === 'MYPE'
      ? toNumber(empresa.essaludPorcentajeMype)
      : toNumber(empresa.essaludPorcentajeGeneral)
  const pctAfp =
    empleado.afpPorcentajePersonalizado != null
      ? toNumber(empleado.afpPorcentajePersonalizado)
      : toNumber(empresa.afpPorcentajeDefecto)

  const [afpMonto, essaludMontoEmpleador, asignacionFamiliar, sueldoNeto] =
    await Promise.all([
      calcularAFP(bruto, pctAfp),
      calcularEssaludEmpleador(bruto, pctEssalud),
      calcularAsignacionFamiliar(empresa, empleado),
      calcularSueldoNeto(empresa, empleado),
    ])

  return {
    afpPorcentajeAplicado: pctAfp,
    essaludPorcentajeAplicado: pctEssalud,
    afpMonto,
    essaludMontoEmpleador,
    asignacionFamiliar,
    sueldoNeto,
    sueldoBruto: bruto,
  }
}
