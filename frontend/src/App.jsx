import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { BaseLayout } from './layouts/BaseLayout'
import { ShellLayout } from './layouts/ShellLayout'
import { WelcomePage } from './pages/WelcomePage'
import { DashboardPage } from './pages/DashboardPage'
import { EmpresasPage } from './pages/EmpresasPage'
import { EmpleadosPage } from './pages/EmpleadosPage'
import { ConfiguracionPage } from './pages/ConfiguracionPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route path="/" element={<WelcomePage />} />
        </Route>

        <Route element={<ShellLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/empresas" element={<EmpresasPage />} />
          <Route path="/empleados" element={<EmpleadosPage />} />
          <Route path="/configuracion" element={<ConfiguracionPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
