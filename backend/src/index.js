import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { empresasRouter } from './routes/empresas.js'
import { empleadosRouter } from './routes/empleados.js'
import { planillasRouter } from './routes/planillas.js'

const app = express()
const PORT = Number(process.env.PORT) || 4000

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
)
app.use(express.json())

app.get('/api/health', async (_req, res) => {
  res.json({ ok: true, service: 'planillas-backend' })
})

app.use('/api/empresas', empresasRouter)
app.use('/api/empleados', empleadosRouter)
app.use('/api/planillas', planillasRouter)

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: err.message ?? 'Error interno' })
})

app.listen(PORT, () => {
  console.log(`API en http://localhost:${PORT}`)
})
