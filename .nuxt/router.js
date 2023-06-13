import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _edc3f9d2 = () => interopDefault(import('../pages/activity/index.vue' /* webpackChunkName: "pages/activity/index" */))
const _6755655e = () => interopDefault(import('../pages/call-abroad/index.vue' /* webpackChunkName: "pages/call-abroad/index" */))
const _641bc5d7 = () => interopDefault(import('../pages/FindJobs/index.vue' /* webpackChunkName: "pages/FindJobs/index" */))
const _9db0b16e = () => interopDefault(import('../pages/help/index.vue' /* webpackChunkName: "pages/help/index" */))
const _0faa945b = () => interopDefault(import('../pages/news/index.vue' /* webpackChunkName: "pages/news/index" */))
const _5f3db116 = () => interopDefault(import('../pages/packages/index.vue' /* webpackChunkName: "pages/packages/index" */))
const _d0a4fb90 = () => interopDefault(import('../pages/packages/index/index.vue' /* webpackChunkName: "pages/packages/index/index" */))
const _31d8a514 = () => interopDefault(import('../pages/packages/index/postpaid.vue' /* webpackChunkName: "pages/packages/index/postpaid" */))
const _4a021fbc = () => interopDefault(import('../pages/packages/index/category-package/_cateIdLoggined.vue' /* webpackChunkName: "pages/packages/index/category-package/_cateIdLoggined" */))
const _c6886b40 = () => interopDefault(import('../pages/packages/index/category-post/_postId.vue' /* webpackChunkName: "pages/packages/index/category-post/_postId" */))
const _47db403c = () => interopDefault(import('../pages/packages/index/category/_cateId.vue' /* webpackChunkName: "pages/packages/index/category/_cateId" */))
const _4359e83a = () => interopDefault(import('../pages/popup/index.vue' /* webpackChunkName: "pages/popup/index" */))
const _3351c67b = () => interopDefault(import('../pages/refill.vue' /* webpackChunkName: "pages/refill" */))
const _42d044be = () => interopDefault(import('../pages/refill/index.vue' /* webpackChunkName: "pages/refill/index" */))
const _0961ed73 = () => interopDefault(import('../pages/refill/refill-by-card.vue' /* webpackChunkName: "pages/refill/refill-by-card" */))
const _cc396ba2 = () => interopDefault(import('../pages/refill/transfer.vue' /* webpackChunkName: "pages/refill/transfer" */))
const _026c1ea7 = () => interopDefault(import('../pages/roaming/index.vue' /* webpackChunkName: "pages/roaming/index" */))
const _f6525ca0 = () => interopDefault(import('../pages/search/index.vue' /* webpackChunkName: "pages/search/index" */))
const _f8d5adcc = () => interopDefault(import('../pages/login-form/forgetpassword.vue' /* webpackChunkName: "pages/login-form/forgetpassword" */))
const _59b78947 = () => interopDefault(import('../pages/login-form/login.vue' /* webpackChunkName: "pages/login-form/login" */))
const _33a13635 = () => interopDefault(import('../pages/login-form/register.vue' /* webpackChunkName: "pages/login-form/register" */))
const _75ca3770 = () => interopDefault(import('../pages/login-form/resetpassword.vue' /* webpackChunkName: "pages/login-form/resetpassword" */))
const _f8f22748 = () => interopDefault(import('../pages/new-number/buy-sim.vue' /* webpackChunkName: "pages/new-number/buy-sim" */))
const _ddba2aba = () => interopDefault(import('../pages/new-number/sim.vue' /* webpackChunkName: "pages/new-number/sim" */))
const _37a0aa34 = () => interopDefault(import('../pages/new-number/sim/index.vue' /* webpackChunkName: "pages/new-number/sim/index" */))
const _71f7a106 = () => interopDefault(import('../pages/new-number/sim/excusive.vue' /* webpackChunkName: "pages/new-number/sim/excusive" */))
const _00dca422 = () => interopDefault(import('../pages/roaming/roaming-in-laos.vue' /* webpackChunkName: "pages/roaming/roaming-in-laos" */))
const _1a9e56f8 = () => interopDefault(import('../pages/tplus/about-us.vue' /* webpackChunkName: "pages/tplus/about-us" */))
const _2b62ec1d = () => interopDefault(import('../pages/index.vue' /* webpackChunkName: "pages/index" */))
const _2b39ae40 = () => interopDefault(import('../pages/index/index.vue' /* webpackChunkName: "pages/index/index" */))
const _2ffeb464 = () => interopDefault(import('../pages/index/postpaid.vue' /* webpackChunkName: "pages/index/postpaid" */))
const _6dda8148 = () => interopDefault(import('../pages/index/simnet.vue' /* webpackChunkName: "pages/index/simnet" */))
const _59ea9b9a = () => interopDefault(import('../pages/activity/_activity.vue' /* webpackChunkName: "pages/activity/_activity" */))
const _20fd93ba = () => interopDefault(import('../pages/FindJobs/_apply.vue' /* webpackChunkName: "pages/FindJobs/_apply" */))
const _0334a616 = () => interopDefault(import('../pages/news/_newsID.vue' /* webpackChunkName: "pages/news/_newsID" */))
const _62aaf3a6 = () => interopDefault(import('../pages/packages/_slug.vue' /* webpackChunkName: "pages/packages/_slug" */))

const emptyFn = () => {}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: '/',
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/activity",
    component: _edc3f9d2,
    name: "activity"
  }, {
    path: "/call-abroad",
    component: _6755655e,
    name: "call-abroad"
  }, {
    path: "/FindJobs",
    component: _641bc5d7,
    name: "FindJobs"
  }, {
    path: "/help",
    component: _9db0b16e,
    name: "help"
  }, {
    path: "/news",
    component: _0faa945b,
    name: "news"
  }, {
    path: "/packages",
    component: _5f3db116,
    children: [{
      path: "",
      component: _d0a4fb90,
      name: "packages-index"
    }, {
      path: "postpaid",
      component: _31d8a514,
      name: "packages-index-postpaid"
    }, {
      path: "category-package/:cateIdLoggined?",
      component: _4a021fbc,
      name: "packages-index-category-package-cateIdLoggined"
    }, {
      path: "category-post/:postId?",
      component: _c6886b40,
      name: "packages-index-category-post-postId"
    }, {
      path: "category/:cateId?",
      component: _47db403c,
      name: "packages-index-category-cateId"
    }]
  }, {
    path: "/popup",
    component: _4359e83a,
    name: "popup"
  }, {
    path: "/refill",
    component: _3351c67b,
    children: [{
      path: "",
      component: _42d044be,
      name: "refill"
    }, {
      path: "refill-by-card",
      component: _0961ed73,
      name: "refill-refill-by-card"
    }, {
      path: "transfer",
      component: _cc396ba2,
      name: "refill-transfer"
    }]
  }, {
    path: "/roaming",
    component: _026c1ea7,
    name: "roaming"
  }, {
    path: "/search",
    component: _f6525ca0,
    name: "search"
  }, {
    path: "/login-form/forgetpassword",
    component: _f8d5adcc,
    name: "login-form-forgetpassword"
  }, {
    path: "/login-form/login",
    component: _59b78947,
    name: "login-form-login"
  }, {
    path: "/login-form/register",
    component: _33a13635,
    name: "login-form-register"
  }, {
    path: "/login-form/resetpassword",
    component: _75ca3770,
    name: "login-form-resetpassword"
  }, {
    path: "/new-number/buy-sim",
    component: _f8f22748,
    name: "new-number-buy-sim"
  }, {
    path: "/new-number/sim",
    component: _ddba2aba,
    children: [{
      path: "",
      component: _37a0aa34,
      name: "new-number-sim"
    }, {
      path: "excusive",
      component: _71f7a106,
      name: "new-number-sim-excusive"
    }]
  }, {
    path: "/roaming/roaming-in-laos",
    component: _00dca422,
    name: "roaming-roaming-in-laos"
  }, {
    path: "/tplus/about-us",
    component: _1a9e56f8,
    name: "tplus-about-us"
  }, {
    path: "/",
    component: _2b62ec1d,
    children: [{
      path: "",
      component: _2b39ae40,
      name: "index"
    }, {
      path: "postpaid",
      component: _2ffeb464,
      name: "index-postpaid"
    }, {
      path: "simnet",
      component: _6dda8148,
      name: "index-simnet"
    }]
  }, {
    path: "/activity/:activity",
    component: _59ea9b9a,
    name: "activity-activity"
  }, {
    path: "/FindJobs/:apply",
    component: _20fd93ba,
    name: "FindJobs-apply"
  }, {
    path: "/news/:newsID",
    component: _0334a616,
    name: "news-newsID"
  }, {
    path: "/packages/:slug",
    component: _62aaf3a6,
    name: "packages-slug"
  }],

  fallback: false
}

export function createRouter (ssrContext, config) {
  const base = (config._app && config._app.basePath) || routerOptions.base
  const router = new Router({ ...routerOptions, base  })

  // TODO: remove in Nuxt 3
  const originalPush = router.push
  router.push = function push (location, onComplete = emptyFn, onAbort) {
    return originalPush.call(this, location, onComplete, onAbort)
  }

  const resolve = router.resolve.bind(router)
  router.resolve = (to, current, append) => {
    if (typeof to === 'string') {
      to = normalizeURL(to)
    }
    return resolve(to, current, append)
  }

  return router
}
