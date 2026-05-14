const raw = import.meta.env.VITE_API_URL ?? ''

/** Origin without trailing slash, or empty to use same-origin (Vite dev proxies). */
export function apiOrigin() {
  return String(raw).replace(/\/$/, '')
}

/** Full URL for an API path (should start with `/api/...`). */
export function apiUrl(path) {
  const p = path.startsWith('/') ? path : `/${path}`
  const o = apiOrigin()
  return o ? `${o}${p}` : p
}

/** Static paths from the API server (`/uploads/...`, `/videos/...`). */
export function assetUrl(path) {
  if (!path) return ''
  if (path.startsWith('http') || path.startsWith('data:')) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  const o = apiOrigin()
  return o ? `${o}${normalized}` : normalized
}
