import Vue from 'vue'
import Vuex from 'vuex'
import Meta from 'vue-meta'
import ClientOnly from 'vue-client-only'
import NoSsr from 'vue-no-ssr'
import { createRouter } from './router.js'
import NuxtChild from './components/nuxt-child.js'
import NuxtError from '..\\layouts\\error.vue'
import Nuxt from './components/nuxt.js'
import App from './App.js'
import { setContext, getLocation, getRouteData, normalizeError } from './utils'
import { createStore } from './store.js'

/* Plugins */

<<<<<<< HEAD
import nuxt_plugin_plugin_69ad3040 from 'nuxt_plugin_plugin_69ad3040' // Source: .\\components\\plugin.js (mode: 'all')
import nuxt_plugin_plugin_2e2273b4 from 'nuxt_plugin_plugin_2e2273b4' // Source: .\\vuetify\\plugin.js (mode: 'all')
import nuxt_plugin_nuxtsocketio_5a22225f from 'nuxt_plugin_nuxtsocketio_5a22225f' // Source: .\\nuxt-socket-io.js (mode: 'all')
import nuxt_plugin_vuesocialsharingplugin_2205a048 from 'nuxt_plugin_vuesocialsharingplugin_2205a048' // Source: .\\vue-social-sharing-plugin.js (mode: 'all')
import nuxt_plugin_cookieuniversalnuxt_b3c503ea from 'nuxt_plugin_cookieuniversalnuxt_b3c503ea' // Source: .\\cookie-universal-nuxt.js (mode: 'all')
import nuxt_plugin_axios_a409f73a from 'nuxt_plugin_axios_a409f73a' // Source: .\\axios.js (mode: 'all')
import nuxt_plugin_moment_20111995 from 'nuxt_plugin_moment_20111995' // Source: .\\moment.js (mode: 'all')
=======
import nuxt_plugin_plugin_5ccd42f2 from 'nuxt_plugin_plugin_5ccd42f2' // Source: .\\components\\plugin.js (mode: 'all')
import nuxt_plugin_plugin_163ea37c from 'nuxt_plugin_plugin_163ea37c' // Source: .\\vuetify\\plugin.js (mode: 'all')
import nuxt_plugin_nuxtsocketio_20e05ced from 'nuxt_plugin_nuxtsocketio_20e05ced' // Source: .\\nuxt-socket-io.js (mode: 'all')
import nuxt_plugin_vuesocialsharingplugin_acff1ee4 from 'nuxt_plugin_vuesocialsharingplugin_acff1ee4' // Source: .\\vue-social-sharing-plugin.js (mode: 'all')
import nuxt_plugin_cookieuniversalnuxt_10b0e7bd from 'nuxt_plugin_cookieuniversalnuxt_10b0e7bd' // Source: .\\cookie-universal-nuxt.js (mode: 'all')
import nuxt_plugin_axios_37a7dbd6 from 'nuxt_plugin_axios_37a7dbd6' // Source: .\\axios.js (mode: 'all')
import nuxt_plugin_moment_9ffc7bba from 'nuxt_plugin_moment_9ffc7bba' // Source: .\\moment.js (mode: 'all')
>>>>>>> fc05e408536b8faf7ec83680db9ffe1a537a7796
import nuxt_plugin_vuei18n_9dc1c90a from 'nuxt_plugin_vuei18n_9dc1c90a' // Source: ..\\plugins\\vue-i18n (mode: 'all')
import nuxt_plugin_validate_c33f42e8 from 'nuxt_plugin_validate_c33f42e8' // Source: ..\\plugins\\validate (mode: 'all')
import nuxt_plugin_vueotpinput_3c17012a from 'nuxt_plugin_vueotpinput_3c17012a' // Source: ..\\plugins\\vue-otp-input (mode: 'all')
import nuxt_plugin_axios_3566aa80 from 'nuxt_plugin_axios_3566aa80' // Source: ..\\plugins\\axios (mode: 'all')
import nuxt_plugin_swiper_3a1c5924 from 'nuxt_plugin_swiper_3a1c5924' // Source: ..\\plugins\\swiper (mode: 'client')

// Component: <ClientOnly>
Vue.component(ClientOnly.name, ClientOnly)

// TODO: Remove in Nuxt 3: <NoSsr>
Vue.component(NoSsr.name, {
  ...NoSsr,
  render (h, ctx) {
    if (process.client && !NoSsr._warned) {
      NoSsr._warned = true

      console.warn('<no-ssr> has been deprecated and will be removed in Nuxt 3, please use <client-only> instead')
    }
    return NoSsr.render(h, ctx)
  }
})

// Component: <NuxtChild>
Vue.component(NuxtChild.name, NuxtChild)
Vue.component('NChild', NuxtChild)

// Component NuxtLink is imported in server.js or client.js

// Component: <Nuxt>
Vue.component(Nuxt.name, Nuxt)

Object.defineProperty(Vue.prototype, '$nuxt', {
  get() {
    const globalNuxt = this.$root.$options.$nuxt
    if (process.client && !globalNuxt && typeof window !== 'undefined') {
      return window.$nuxt
    }
    return globalNuxt
  },
  configurable: true
})

Vue.use(Meta, {"keyName":"head","attribute":"data-n-head","ssrAttribute":"data-n-head-ssr","tagIDKeyName":"hid"})

const defaultTransition = {"name":"page","mode":"out-in","appear":false,"appearClass":"appear","appearActiveClass":"appear-active","appearToClass":"appear-to"}

const originalRegisterModule = Vuex.Store.prototype.registerModule

function registerModule (path, rawModule, options = {}) {
  const preserveState = process.client && (
    Array.isArray(path)
      ? !!path.reduce((namespacedState, path) => namespacedState && namespacedState[path], this.state)
      : path in this.state
  )
  return originalRegisterModule.call(this, path, rawModule, { preserveState, ...options })
}

async function createApp(ssrContext, config = {}) {
  const router = await createRouter(ssrContext, config)

  const store = createStore(ssrContext)
  // Add this.$router into store actions/mutations
  store.$router = router

  // Fix SSR caveat https://github.com/nuxt/nuxt.js/issues/3757#issuecomment-414689141
  store.registerModule = registerModule

  // Create Root instance

  // here we inject the router and store to all child components,
  // making them available everywhere as `this.$router` and `this.$store`.
  const app = {
<<<<<<< HEAD
    head: {"titleTemplate":"%s  ","title":"tplus laos","htmlAttrs":{"lang":"en"},"meta":[{"charset":"utf-8"},{"name":"viewport","content":"width=device-width, initial-scale=1"},{"hid":"description","name":"description","content":""},{"name":"format-detection","content":"telephone=no"}],"link":[{"rel":"icon","type":"image\u002Fx-icon","href":"\u002FWhite-tplus-logo.png"},{"rel":"stylesheet","type":"text\u002Fcss","href":"https:\u002F\u002Ffonts.googleapis.com\u002Fcss?family=Roboto:100,300,400,500,700,900&display=swap"},{"rel":"stylesheet","type":"text\u002Fcss","href":"https:\u002F\u002Fcdn.jsdelivr.net\u002Fnpm\u002F@mdi\u002Ffont@latest\u002Fcss\u002Fmaterialdesignicons.min.css"}],"style":[],"script":[]},
=======
    head: {"titleTemplate":"%s - tplus-nuxt-project","title":"tplus-nuxt-project","htmlAttrs":{"lang":"en"},"meta":[{"charset":"utf-8"},{"name":"viewport","content":"width=device-width, initial-scale=1"},{"hid":"description","name":"description","content":""},{"name":"format-detection","content":"telephone=no"}],"link":[{"rel":"icon","type":"image\u002Fx-icon","href":"\u002Ffavicon.ico"},{"rel":"stylesheet","type":"text\u002Fcss","href":"https:\u002F\u002Ffonts.googleapis.com\u002Fcss?family=Roboto:100,300,400,500,700,900&display=swap"},{"rel":"stylesheet","type":"text\u002Fcss","href":"https:\u002F\u002Fcdn.jsdelivr.net\u002Fnpm\u002F@mdi\u002Ffont@latest\u002Fcss\u002Fmaterialdesignicons.min.css"}],"style":[],"script":[]},
>>>>>>> fc05e408536b8faf7ec83680db9ffe1a537a7796

    store,
    router,
    nuxt: {
      defaultTransition,
      transitions: [defaultTransition],
      setTransitions (transitions) {
        if (!Array.isArray(transitions)) {
          transitions = [transitions]
        }
        transitions = transitions.map((transition) => {
          if (!transition) {
            transition = defaultTransition
          } else if (typeof transition === 'string') {
            transition = Object.assign({}, defaultTransition, { name: transition })
          } else {
            transition = Object.assign({}, defaultTransition, transition)
          }
          return transition
        })
        this.$options.nuxt.transitions = transitions
        return transitions
      },

      err: null,
      dateErr: null,
      error (err) {
        err = err || null
        app.context._errored = Boolean(err)
        err = err ? normalizeError(err) : null
        let nuxt = app.nuxt // to work with @vue/composition-api, see https://github.com/nuxt/nuxt.js/issues/6517#issuecomment-573280207
        if (this) {
          nuxt = this.nuxt || this.$options.nuxt
        }
        nuxt.dateErr = Date.now()
        nuxt.err = err
        // Used in src/server.js
        if (ssrContext) {
          ssrContext.nuxt.error = err
        }
        return err
      }
    },
    ...App
  }

  // Make app available into store via this.app
  store.app = app

  const next = ssrContext ? ssrContext.next : location => app.router.push(location)
  // Resolve route
  let route
  if (ssrContext) {
    route = router.resolve(ssrContext.url).route
  } else {
    const path = getLocation(router.options.base, router.options.mode)
    route = router.resolve(path).route
  }

  // Set context to app.context
  await setContext(app, {
    store,
    route,
    next,
    error: app.nuxt.error.bind(app),
    payload: ssrContext ? ssrContext.payload : undefined,
    req: ssrContext ? ssrContext.req : undefined,
    res: ssrContext ? ssrContext.res : undefined,
    beforeRenderFns: ssrContext ? ssrContext.beforeRenderFns : undefined,
    ssrContext
  })

  function inject(key, value) {
    if (!key) {
      throw new Error('inject(key, value) has no key provided')
    }
    if (value === undefined) {
      throw new Error(`inject('${key}', value) has no value provided`)
    }

    key = '$' + key
    // Add into app
    app[key] = value
    // Add into context
    if (!app.context[key]) {
      app.context[key] = value
    }

    // Add into store
    store[key] = app[key]

    // Check if plugin not already installed
    const installKey = '__nuxt_' + key + '_installed__'
    if (Vue[installKey]) {
      return
    }
    Vue[installKey] = true
    // Call Vue.use() to install the plugin into vm
    Vue.use(() => {
      if (!Object.prototype.hasOwnProperty.call(Vue.prototype, key)) {
        Object.defineProperty(Vue.prototype, key, {
          get () {
            return this.$root.$options[key]
          }
        })
      }
    })
  }

  // Inject runtime config as $config
  inject('config', config)

  if (process.client) {
    // Replace store state before plugins execution
    if (window.__NUXT__ && window.__NUXT__.state) {
      store.replaceState(window.__NUXT__.state)
    }
  }

  // Add enablePreview(previewData = {}) in context for plugins
  if (process.static && process.client) {
    app.context.enablePreview = function (previewData = {}) {
      app.previewData = Object.assign({}, previewData)
      inject('preview', previewData)
    }
  }
  // Plugin execution

<<<<<<< HEAD
  if (typeof nuxt_plugin_plugin_69ad3040 === 'function') {
    await nuxt_plugin_plugin_69ad3040(app.context, inject)
  }

  if (typeof nuxt_plugin_plugin_2e2273b4 === 'function') {
    await nuxt_plugin_plugin_2e2273b4(app.context, inject)
  }

  if (typeof nuxt_plugin_nuxtsocketio_5a22225f === 'function') {
    await nuxt_plugin_nuxtsocketio_5a22225f(app.context, inject)
  }

  if (typeof nuxt_plugin_vuesocialsharingplugin_2205a048 === 'function') {
    await nuxt_plugin_vuesocialsharingplugin_2205a048(app.context, inject)
  }

  if (typeof nuxt_plugin_cookieuniversalnuxt_b3c503ea === 'function') {
    await nuxt_plugin_cookieuniversalnuxt_b3c503ea(app.context, inject)
  }

  if (typeof nuxt_plugin_axios_a409f73a === 'function') {
    await nuxt_plugin_axios_a409f73a(app.context, inject)
  }

  if (typeof nuxt_plugin_moment_20111995 === 'function') {
    await nuxt_plugin_moment_20111995(app.context, inject)
=======
  if (typeof nuxt_plugin_plugin_5ccd42f2 === 'function') {
    await nuxt_plugin_plugin_5ccd42f2(app.context, inject)
  }

  if (typeof nuxt_plugin_plugin_163ea37c === 'function') {
    await nuxt_plugin_plugin_163ea37c(app.context, inject)
  }

  if (typeof nuxt_plugin_nuxtsocketio_20e05ced === 'function') {
    await nuxt_plugin_nuxtsocketio_20e05ced(app.context, inject)
  }

  if (typeof nuxt_plugin_vuesocialsharingplugin_acff1ee4 === 'function') {
    await nuxt_plugin_vuesocialsharingplugin_acff1ee4(app.context, inject)
  }

  if (typeof nuxt_plugin_cookieuniversalnuxt_10b0e7bd === 'function') {
    await nuxt_plugin_cookieuniversalnuxt_10b0e7bd(app.context, inject)
  }

  if (typeof nuxt_plugin_axios_37a7dbd6 === 'function') {
    await nuxt_plugin_axios_37a7dbd6(app.context, inject)
  }

  if (typeof nuxt_plugin_moment_9ffc7bba === 'function') {
    await nuxt_plugin_moment_9ffc7bba(app.context, inject)
>>>>>>> fc05e408536b8faf7ec83680db9ffe1a537a7796
  }

  if (typeof nuxt_plugin_vuei18n_9dc1c90a === 'function') {
    await nuxt_plugin_vuei18n_9dc1c90a(app.context, inject)
  }

  if (typeof nuxt_plugin_validate_c33f42e8 === 'function') {
    await nuxt_plugin_validate_c33f42e8(app.context, inject)
  }

  if (typeof nuxt_plugin_vueotpinput_3c17012a === 'function') {
    await nuxt_plugin_vueotpinput_3c17012a(app.context, inject)
  }

  if (typeof nuxt_plugin_axios_3566aa80 === 'function') {
    await nuxt_plugin_axios_3566aa80(app.context, inject)
  }

  if (process.client && typeof nuxt_plugin_swiper_3a1c5924 === 'function') {
    await nuxt_plugin_swiper_3a1c5924(app.context, inject)
  }

  // Lock enablePreview in context
  if (process.static && process.client) {
    app.context.enablePreview = function () {
      console.warn('You cannot call enablePreview() outside a plugin.')
    }
  }

  // Wait for async component to be resolved first
  await new Promise((resolve, reject) => {
    // Ignore 404s rather than blindly replacing URL in browser
    if (process.client) {
      const { route } = router.resolve(app.context.route.fullPath)
      if (!route.matched.length) {
        return resolve()
      }
    }
    router.replace(app.context.route.fullPath, resolve, (err) => {
      // https://github.com/vuejs/vue-router/blob/v3.4.3/src/util/errors.js
      if (!err._isRouter) return reject(err)
      if (err.type !== 2 /* NavigationFailureType.redirected */) return resolve()

      // navigated to a different route in router guard
      const unregister = router.afterEach(async (to, from) => {
        if (process.server && ssrContext && ssrContext.url) {
          ssrContext.url = to.fullPath
        }
        app.context.route = await getRouteData(to)
        app.context.params = to.params || {}
        app.context.query = to.query || {}
        unregister()
        resolve()
      })
    })
  })

  return {
    store,
    app,
    router
  }
}

export { createApp, NuxtError }
