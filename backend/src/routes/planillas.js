import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { liquidarEmpleado } from '../services/calculos.js'

export const planillasRouter = Router()

planillasRouter.get('/', async (req, res, next) => {
  try {
    const { empresaId } = req.query
    const data = await prisma.planilla.findMany({
      where: empresaId ? { empresaId: String(empresaId) } : undefined,
      orderBy: [{ anio: 'desc' }, { mes: 'desc' }],
    })
    res.json(data)
  } catch (e) {
    next(e)
  }
})

planillasRouter.get('/:id', async (req, res, next) => {
  try {
    const item = await prisma.planilla.findUnique({
      where: { id: req.params.id },
    })
    if (!item) return res.status(404).json({ error: 'Planilla no encontrada' })
    res.json(item)
  } catch (e) {
    next(e)
  }
})

/** Genera o actualiza ítems de planilla liquidando todos los empleados activos de la empresa. */
planillasRouter.post('/:id/recalcular', async (req, res, next) => {
  try {
    const planilla = await prisma.planilla.findUnique({
      where: { id: req.params.id },
      include: { empresa: true },
    })
    if (!planilla) return res.status(404).json({ error: 'Planilla no encontrada' })

    const empleados = await prisma.empleado.findMany({
      where: { empresaId: planilla.empresaId, activo: true },
    })

    const items = await Promise.all(
      empleados.map(async (emp) => {
        const liq = await liquidarEmpleado(planilla.empresa, emp)
        return {
          empleadoId: emp.id,
          nombres: emp.nombres,
          apellidos: emp.apellidos,
          dni: emp.dni,
          regimenLaboral: emp.regimenLaboral,
          ...liq,
        }
      }),
    )

    const updated = await prisma.planilla.update({
      where: { id: planilla.id },
      data: { items },
    })
    res.json(updated)
  } catch (e) {
    next(e)
  }
})

planillasRouter.post('/', async (req, res, next) => {
  try {
    const body = req.body ?? {}
    const empresaId = String(body.empresaId ?? '')
    const anio = Number(body.anio)
    const mes = Number(body.mes)

    const empresa = await prisma.empresa.findUnique({ where: { id: empresaId } })
    if (!empresa) return res.status(400).json({ error: 'Empresa no válida' })

    const created = await prisma.planilla.create({
      data: {
        empresaId,
        anio,
        mes,
        estado: body.estado ?? 'BORRADOR',
        items: [],
      },
    })
    res.status(201).json(created)
  } catch (e) {
    if (e.code === 'P2002') {
      return res
        .status(409)
        .json({ error: 'Ya existe planilla para ese periodo y empresa' })
    }
    next(e)
  }
})

planillasRouter.put('/:id', async (req, res, next) => {
  try {
    const body = req.body ?? {}
    const updated = await prisma.planilla.update({
      where: { id: req.params.id },
      data: {
        ...(body.estado != null && { estado: String(body.estado) }),
        ...(body.items != null && { items: body.items }),
      },
    })
    res.json(updated)
  } catch (e) {
    if (e.code === 'P2025') {
      return res.status(404).json({ error: 'Planilla no encontrada' })
    }
    next(e)
  }
})

planillasRouter.delete('/:id', async (req, res, next) => {
  try {
    await prisma.planilla.delete({ where: { id: req.params.id } })
    res.status(204).end()
  } catch (e) {
    if (e.code === 'P2025') {
      return res.status(404).json({ error: 'Planilla no encontrada' })
    }
    next(e)
  }
})
