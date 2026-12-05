import { httpClient } from '@/api/httpClient'

const JWT_NAMESPACE = import.meta.env.VITE_JWT_NAMESPACE || '/wp-json/jwt-auth/v1'

export function loginRequest ({ username, password, device }) {
  return httpClient(`${JWT_NAMESPACE}/token`, {
    method: 'POST',
    skipAuth: true,
    body: JSON.stringify({ username, password, device }),
  })
}

export function validateTokenRequest () {
  return httpClient(`${JWT_NAMESPACE}/token/validate`, {
    method: 'POST',
    _retry: true,
    body: JSON.stringify({}),
  })
}

export function refreshTokenRequest ({ device }) {
  return httpClient(`${JWT_NAMESPACE}/token/refresh`, {
    method: 'POST',
    skipAuth: true,
    _retry: true,
    body: JSON.stringify({ device }),
  })
}
