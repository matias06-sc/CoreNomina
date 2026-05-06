import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { liquidarEmpleado } from '../services/calculos.js'

export const empleadosRouter = Router()

empleadosRouter.get('/', async (req, res, next) => {
  try {
    const { empresaId } = req.query
    const data = await prisma.empleado.findMany({
      where: empresaId ? { empresaId: String(empresaId) } : undefined,
      include: { empresa: true },
      orderBy: [{ apellidos: 'asc' }, { nombres: 'asc' }],
    })
    res.json(data)
  } catch (e) {
    next(e)
  }
})

empleadosRouter.get('/:id/preview', async (req, res, next) => {
  try {
    const item = await prisma.empleado.findUnique({
      where: { id: req.params.id },
      include: { empresa: true },
    })
    if (!item) return res.status(404).json({ error: 'Empleado no encontrado' })
    const liquidacion = await liquidarEmpleado(item.empresa, item)
    res.json(liquidacion)
  } catch (e) {
    next(e)
  }
})

empleadosRouter.get('/:id', async (req, res, next) => {
  try {
    const item = await prisma.empleado.findUnique({
      where: { id: req.params.id },
      include: { empresa: true },
    })
    if (!item) return res.status(404).json({ error: 'Empleado no encontrado' })
    res.json(item)
  } catch (e) {
    next(e)
  }
})

empleadosRouter.post('/', async (req, res, next) => {
  try {
    const body = req.body ?? {}
    const created = await prisma.empleado.create({
      data: {
        empresaId: String(body.empresaId ?? ''),
        nombres: String(body.nombres ?? ''),
        apellidos: String(body.apellidos ?? ''),
        dni: String(body.dni ?? ''),
        regimenLaboral: body.regimenLaboral === 'MYPE' ? 'MYPE' : 'GENERAL',
        afpNombre: body.afpNombre ?? null,
        afpPorcentajePersonalizado: body.afpPorcentajePersonalizado ?? null,
        sueldoBruto: body.sueldoBruto ?? 0,
        derechoAsignacionFamiliar: body.derechoAsignacionFamiliar !== false,
        activo: body.activo !== false,
      },
      include: { empresa: true },
    })
    res.status(201).json(created)
  } catch (e) {
    next(e)
  }
})

empleadosRouter.put('/:id', async (req, res, next) => {
  try {
    const body = req.body ?? {}
    const updated = await prisma.empleado.update({
      where: { id: req.params.id },
      data: {
        ...(body.empresaId != null && { empresaId: String(body.empresaId) }),
        ...(body.nombres != null && { nombres: String(body.nombres) }),
        ...(body.apellidos != null && { apellidos: String(body.apellidos) }),
        ...(body.dni != null && { dni: String(body.dni) }),
        ...(body.regimenLaboral != null && {
          regimenLaboral: body.regimenLaboral === 'MYPE' ? 'MYPE' : 'GENERAL',
        }),
        ...(Object.prototype.hasOwnProperty.call(body, 'afpNombre') && {
          afpNombre: body.afpNombre,
        }),
        ...(Object.prototype.hasOwnProperty.call(body, 'afpPorcentajePersonalizado') && {
          afpPorcentajePersonalizado: body.afpPorcentajePersonalizado,
        }),
        ...(body.sueldoBruto != null && { sueldoBruto: body.sueldoBruto }),
        ...(body.derechoAsignacionFamiliar != null && {
          derechoAsignacionFamiliar: Boolean(body.derechoAsignacionFamiliar),
        }),
        ...(body.activo != null && { activo: Boolean(body.activo) }),
      },
      include: { empresa: true },
    })
    res.json(updated)
  } catch (e) {
    if (e.code === 'P2025') {
      return res.status(404).json({ error: 'Empleado no encontrado' })
    }
    next(e)
  }
})

empleadosRouter.delete('/:id', async (req, res, next) => {
  try {
    await prisma.empleado.delete({ where: { id: req.params.id } })
    res.status(204).end()
  } catch (e) {
    if (e.code === 'P2025') {
      return res.status(404).json({ error: 'Empleado no encontrado' })
    }
    next(e)
  }
})
