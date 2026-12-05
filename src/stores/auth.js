import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { loginRequest, refreshTokenRequest, validateTokenRequest } from '@/api/auth'
import { getDeviceId } from '@/utils/device'

const TOKEN_STORAGE_KEY = 'calendar_access_token'
const USER_STORAGE_KEY = 'calendar_user'

function loadStoredUser () {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_STORAGE_KEY) || null)
  const user = ref(loadStoredUser())
  const deviceId = ref(getDeviceId())
  const sessionChecked = ref(false)

  const isAuthenticated = computed(() => Boolean(token.value))
  const userDisplayName = computed(() => user.value?.displayName || user.value?.nicename || '')

  function setSession ({ token: newToken, user: newUser }) {
    if (newToken) {
      token.value = newToken
      localStorage.setItem(TOKEN_STORAGE_KEY, newToken)
    }
    if (newUser) {
      user.value = newUser
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser))
    }
  }

  function clearSession () {
    token.value = null
    user.value = null
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    localStorage.removeItem(USER_STORAGE_KEY)
  }

  async function login ({ username, password }) {
    const response = await loginRequest({
      username,
      password,
      device: deviceId.value,
    })

    const { token: accessToken, ...userData } = response.data
    setSession({ token: accessToken, user: userData })
    sessionChecked.value = true

    return response
  }

  async function validate () {
    if (!token.value) {
      sessionChecked.value = true
      return false
    }

    try {
      await validateTokenRequest()
      sessionChecked.value = true
      return true
    } catch {
      return refresh()
    }
  }

  async function refresh () {
    try {
      const response = await refreshTokenRequest({ device: deviceId.value })
      const newToken = response?.data?.token || null
      if (newToken) {
        setSession({ token: newToken })
      }
      sessionChecked.value = true
      return true
    } catch {
      clearSession()
      sessionChecked.value = true
      return false
    }
  }

  function logout () {
    clearSession()
  }

  return {
    token,
    user,
    deviceId,
    sessionChecked,
    isAuthenticated,
    userDisplayName,
    setSession,
    clearSession,
    login,
    validate,
    refresh,
    logout,
  }
})
