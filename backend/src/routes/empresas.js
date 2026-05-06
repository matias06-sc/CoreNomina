import { Router } from 'express'
import { prisma } from '../lib/prisma.js'

export const empresasRouter = Router()

empresasRouter.get('/', async (_req, res, next) => {
  try {
    const data = await prisma.empresa.findMany({
      orderBy: { razonSocial: 'asc' },
    })
    res.json(data)
  } catch (e) {
    next(e)
  }
})

empresasRouter.get('/:id', async (req, res, next) => {
  try {
    const item = await prisma.empresa.findUnique({
      where: { id: req.params.id },
    })
    if (!item) return res.status(404).json({ error: 'Empresa no encontrada' })
    res.json(item)
  } catch (e) {
    next(e)
  }
})

empresasRouter.post('/', async (req, res, next) => {
  try {
    const body = req.body ?? {}
    const created = await prisma.empresa.create({
      data: {
        ruc: String(body.ruc ?? ''),
        razonSocial: String(body.razonSocial ?? ''),
        activa: body.activa !== false,
        afpPorcentajeDefecto: body.afpPorcentajeDefecto ?? 10,
        essaludPorcentajeGeneral: body.essaludPorcentajeGeneral ?? 9,
        essaludPorcentajeMype: body.essaludPorcentajeMype ?? 9,
        asignacionFamiliarMonto: body.asignacionFamiliarMonto ?? 102.5,
        asignacionFamiliarTopeSueldo: body.asignacionFamiliarTopeSueldo ?? null,
      },
    })
    res.status(201).json(created)
  } catch (e) {
    next(e)
  }
})

empresasRouter.put('/:id', async (req, res, next) => {
  try {
    const body = req.body ?? {}
    const updated = await prisma.empresa.update({
      where: { id: req.params.id },
      data: {
        ...(body.ruc != null && { ruc: String(body.ruc) }),
        ...(body.razonSocial != null && { razonSocial: String(body.razonSocial) }),
        ...(body.activa != null && { activa: Boolean(body.activa) }),
        ...(body.afpPorcentajeDefecto != null && {
          afpPorcentajeDefecto: body.afpPorcentajeDefecto,
        }),
        ...(body.essaludPorcentajeGeneral != null && {
          essaludPorcentajeGeneral: body.essaludPorcentajeGeneral,
        }),
        ...(body.essaludPorcentajeMype != null && {
          essaludPorcentajeMype: body.essaludPorcentajeMype,
        }),
        ...(body.asignacionFamiliarMonto != null && {
          asignacionFamiliarMonto: body.asignacionFamiliarMonto,
        }),
        ...(Object.prototype.hasOwnProperty.call(body, 'asignacionFamiliarTopeSueldo') && {
          asignacionFamiliarTopeSueldo: body.asignacionFamiliarTopeSueldo,
        }),
      },
    })
    res.json(updated)
  } catch (e) {
    if (e.code === 'P2025') {
      return res.status(404).json({ error: 'Empresa no encontrada' })
    }
    next(e)
  }
})

empresasRouter.delete('/:id', async (req, res, next) => {
  try {
    await prisma.empresa.delete({ where: { id: req.params.id } })
    res.status(204).end()
  } catch (e) {
    if (e.code === 'P2025') {
      return res.status(404).json({ error: 'Empresa no encontrada' })
    }
    next(e)
  }
})
