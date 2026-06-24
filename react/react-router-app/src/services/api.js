const API_BASE_URL = (import.meta.env.VITE_BACKEND_URL || '').replace(/\/$/, '')

const ACCESS_TOKEN_KEY = 'social_access_token'
const REFRESH_TOKEN_KEY = 'social_refresh_token'
const USER_KEY = 'social_user'

class ApiError extends Error {
  constructor(message, status, details) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

function endpoint(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE_URL}${normalizedPath}`
}

function authHeader() {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY)
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function parseResponse(response) {
  if (response.status === 204) {
    return null
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json()
  }

  return response.text()
}

function errorMessage(payload, fallback) {
  if (!payload) {
    return fallback
  }

  if (typeof payload === 'string') {
    return payload
  }

  return payload.message || payload.error || fallback
}

function extractPayload(payload) {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return payload.data
  }

  return payload
}

function asArray(payload, keys = []) {
  const value = extractPayload(payload)

  if (Array.isArray(value)) {
    return value
  }

  for (const key of keys) {
    if (Array.isArray(value?.[key])) {
      return value[key]
    }
  }

  return []
}

async function apiRequest(path, options = {}, { auth = true, retry = true } = {}) {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.body && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }

  if (auth) {
    Object.entries(authHeader()).forEach(([key, value]) => headers.set(key, value))
  }

  const response = await fetch(endpoint(path), {
    ...options,
    headers,
  })
  const payload = await parseResponse(response)

  if (response.ok) {
    return payload
  }

  if (response.status === 401 && auth && retry && (await refreshSession())) {
    return apiRequest(path, options, { auth, retry: false })
  }

  throw new ApiError(errorMessage(payload, 'Request failed'), response.status, payload)
}

function extractSession(payload) {
  const data = extractPayload(payload) || {}
  const accessToken =
    data.accessToken || data.access_token || data.token || data.jwt || null
  const refreshToken = data.refreshToken || data.refresh_token || null
  const user = data.user || data.profile || data.account || null

  return { accessToken, refreshToken, user }
}

export function getStoredSession() {
  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY)
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY)
  const storedUser = localStorage.getItem(USER_KEY)

  return {
    accessToken,
    refreshToken,
    user: storedUser ? JSON.parse(storedUser) : null,
  }
}

export function saveSession(session) {
  if (session.accessToken) {
    localStorage.setItem(ACCESS_TOKEN_KEY, session.accessToken)
  }

  if (session.refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, session.refreshToken)
  }

  if (session.user) {
    localStorage.setItem(USER_KEY, JSON.stringify(session.user))
  }
}

export function clearSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export async function refreshSession() {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY)

  if (!refreshToken) {
    return false
  }

  try {
    const payload = await apiRequest(
      '/api/auth/refresh-token',
      {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
      },
      { auth: false, retry: false },
    )
    saveSession(extractSession(payload))
    return true
  } catch {
    clearSession()
    return false
  }
}

export async function loginUser(credentials) {
  const payload = await apiRequest(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify(credentials),
    },
    { auth: false },
  )
  const session = extractSession(payload)
  saveSession(session)
  return session
}

export async function registerUser(values) {
  const payload = await apiRequest(
    '/api/auth/register',
    {
      method: 'POST',
      body: JSON.stringify(values),
    },
    { auth: false },
  )
  const session = extractSession(payload)
  saveSession(session)
  return session
}

export async function getPosts() {
  return asArray(await apiRequest('/api/posts'), ['posts', 'items', 'results'])
}

export async function getPost(postId) {
  try {
    return extractPayload(await apiRequest(`/api/posts/${postId}`))
  } catch (error) {
    if (error.status !== 404) {
      throw error
    }

    return getPosts().then((posts) =>
      posts.find((post) => String(post.id || post._id) === String(postId)),
    )
  }
}

export async function createPost(values) {
  return apiRequest('/api/posts', {
    method: 'POST',
    body: JSON.stringify(values),
  })
}

export async function getUser(userId) {
  return extractPayload(await apiRequest(`/api/users/${userId}`))
}
