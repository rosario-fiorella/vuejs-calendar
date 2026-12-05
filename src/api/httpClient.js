import { useAuthStore } from '@/stores/auth'

let isRefreshing = false
let refreshSubscribers = []

function subscribeTokenRefresh (callback) {
  refreshSubscribers.push(callback)
}

function onTokenRefreshed (newToken) {
  for (const callback of refreshSubscribers) {
    callback(newToken)
  }
  refreshSubscribers = []
}

async function parseResponse (response) {
  let payload
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok || (payload && payload.success === false)) {
    const error = new Error(payload?.message || `HTTP Error ${response.status}`)
    error.status = response.status
    error.code = payload?.code || 'http_error'
    error.payload = payload
    throw error
  }

  return payload
}

export async function httpClient (endpoint, options = {}) {
  const authStore = useAuthStore()
  const { skipAuth = false, _retry = false, headers = {}, ...restOptions } = options

  const requestHeaders = new Headers({
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    ...headers,
  })

  if (!skipAuth && authStore.token) {
    requestHeaders.set('Authorization', `Bearer ${authStore.token}`)
  }

  const response = await fetch(`/api${endpoint}`, {
    credentials: 'include',
    ...restOptions,
    headers: requestHeaders,
  })

  if (response.status === 401 && !skipAuth && !_retry) {
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        subscribeTokenRefresh(async newToken => {
          try {
            const retryHeaders = new Headers(requestHeaders)
            if (newToken) {
              retryHeaders.set('Authorization', `Bearer ${newToken}`)
            }
            const retryRes = await fetch(`/api${endpoint}`, {
              credentials: 'include',
              ...restOptions,
              headers: retryHeaders,
            })
            resolve(await parseResponse(retryRes))
          } catch (error) {
            reject(error)
          }
        })
      })
    }

    isRefreshing = true

    try {
      const refreshed = await authStore.refresh()
      isRefreshing = false

      if (refreshed) {
        onTokenRefreshed(authStore.token)
        return httpClient(endpoint, { ...options, _retry: true })
      }
    } catch {
      isRefreshing = false
      refreshSubscribers = []
    }

    authStore.clearSession()
  }

  return parseResponse(response)
}
