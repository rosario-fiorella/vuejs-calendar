import vuetify from 'eslint-config-vuetify'

if (!Object.groupBy) {
  Object.groupBy = (items, callbackFn) => {
    const result = Object.create(null)
    let index = 0
    for (const item of items) {
      const key = callbackFn(item, index++)
      if (!result[key]) {
        result[key] = []
      }
      result[key].push(item)
    }
    return result
  }
}

export default vuetify({
  ts: false,
})
