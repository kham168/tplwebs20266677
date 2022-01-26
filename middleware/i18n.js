export default function (context) {
  // Universal keys
  const { app, store } = context
  // Server-side
  // console.log('process', process.server)
  if (process.server) {
    const locale = app.$cookies.get('lang')
    // console.log('i18n:', 'in if')
    if (locale) {
      // console.log('locale:', locale)
      store.commit('SET_LANG', locale)
    } else {
      app.$cookies.set('lang', 'en')
    }
  }
}
