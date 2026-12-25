export const API_URL =
  import.meta.env.VITE_API_URL || 'https://sublime-laughter-production.up.railway.app'

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('token')
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok || data.success === false) {
    throw new Error(data.message || data.error || `HTTP ${response.status}`)
  }

  return data.data ?? data
}
