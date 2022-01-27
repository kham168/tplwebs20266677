import Vue from 'vue'
<<<<<<< HEAD
import Vuetify from 'vuetify'
=======
import Vuetify from 'vuetify/lib/framework'
>>>>>>> fc05e408536b8faf7ec83680db9ffe1a537a7796

import options from './options'

Vue.use(Vuetify, {
})

export default (ctx) => {
  const vuetifyOptions = typeof options === 'function' ? options(ctx) : options

  vuetifyOptions.icons = vuetifyOptions.icons || {}
  vuetifyOptions.icons.iconfont = 'mdi'

  const vuetify = new Vuetify(vuetifyOptions)

  ctx.app.vuetify = vuetify
  ctx.$vuetify = vuetify.framework
}
