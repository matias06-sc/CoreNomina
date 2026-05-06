const base = import.meta.env.VITE_API_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  const url = `${base.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })
  if (res.status === 204) return null
  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  if (!res.ok) {
    const msg = data?.error || res.statusText || 'Error en la solicitud'
    throw new Error(msg)
  }
  return data
}

export const api = {
  async getEmpresas() {
    return request('/api/empresas')
  },
  async getEmpresa(id) {
    return request(`/api/empresas/${id}`)
  },
  async createEmpresa(body) {
    return request('/api/empresas', { method: 'POST', body: JSON.stringify(body) })
  },
  async updateEmpresa(id, body) {
    return request(`/api/empresas/${id}`, { method: 'PUT', body: JSON.stringify(body) })
  },
  async deleteEmpresa(id) {
    return request(`/api/empresas/${id}`, { method: 'DELETE' })
  },

  async getEmpleados(empresaId) {
    const q = empresaId ? `?empresaId=${encodeURIComponent(empresaId)}` : ''
    return request(`/api/empleados${q}`)
  },
  async getEmpleado(id) {
    return request(`/api/empleados/${id}`)
  },
  async previewEmpleado(id) {
    return request(`/api/empleados/${id}/preview`)
  },
  async createEmpleado(body) {
    return request('/api/empleados', { method: 'POST', body: JSON.stringify(body) })
  },
  async updateEmpleado(id, body) {
    return request(`/api/empleados/${id}`, { method: 'PUT', body: JSON.stringify(body) })
  },
  async deleteEmpleado(id) {
    return request(`/api/empleados/${id}`, { method: 'DELETE' })
  },
}
