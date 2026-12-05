const DEVICE_STORAGE_KEY = 'calendar_device_id'

export function getDeviceId () {
  let deviceId = localStorage.getItem(DEVICE_STORAGE_KEY)

  if (!deviceId) {
    const randomPart = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : Math.random().toString(36).slice(2, 18)

    deviceId = `webclient-${randomPart}`
    localStorage.setItem(DEVICE_STORAGE_KEY, deviceId)
  }

  return deviceId
}
