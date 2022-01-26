import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _eb53c02c = () => interopDefault(import('..\\pages\\activity\\index.vue' /* webpackChunkName: "pages/activity/index" */))
const _111fda0b = () => interopDefault(import('..\\pages\\call-abroad\\index.vue' /* webpackChunkName: "pages/call-abroad/index" */))
const _0f10b52a = () => interopDefault(import('..\\pages\\FindJobs\\index.vue' /* webpackChunkName: "pages/FindJobs/index" */))
const _30cf1ff8 = () => interopDefault(import('..\\pages\\help\\index.vue' /* webpackChunkName: "pages/help/index" */))
const _baac55b4 = () => interopDefault(import('..\\pages\\news\\index.vue' /* webpackChunkName: "pages/news/index" */))
const _2b77874c = () => interopDefault(import('..\\pages\\packages\\index.vue' /* webpackChunkName: "pages/packages/index" */))
const _2f038094 = () => interopDefault(import('..\\pages\\packages\\index\\index.vue' /* webpackChunkName: "pages/packages/index/index" */))
const _7a671738 = () => interopDefault(import('..\\pages\\packages\\index\\postpaid.vue' /* webpackChunkName: "pages/packages/index/postpaid" */))
const _33224532 = () => interopDefault(import('..\\pages\\packages\\index\\simnet.vue' /* webpackChunkName: "pages/packages/index/simnet" */))
const _616eb57f = () => interopDefault(import('..\\pages\\refill.vue' /* webpackChunkName: "pages/refill" */))
const _f2d97bba = () => interopDefault(import('..\\pages\\refill\\index.vue' /* webpackChunkName: "pages/refill/index" */))
const _54b59ca4 = () => interopDefault(import('..\\pages\\refill\\refill-by-card.vue' /* webpackChunkName: "pages/refill/refill-by-card" */))
const _1a1116aa = () => interopDefault(import('..\\pages\\refill\\transfer.vue' /* webpackChunkName: "pages/refill/transfer" */))
const _f543591e = () => interopDefault(import('..\\pages\\search\\index.vue' /* webpackChunkName: "pages/search/index" */))
const _12cd6779 = () => interopDefault(import('..\\pages\\login-form\\forgetpassword.vue' /* webpackChunkName: "pages/login-form/forgetpassword" */))
const _0e9e57f0 = () => interopDefault(import('..\\pages\\login-form\\login.vue' /* webpackChunkName: "pages/login-form/login" */))
const _280367d4 = () => interopDefault(import('..\\pages\\login-form\\register.vue' /* webpackChunkName: "pages/login-form/register" */))
const _2a7c43ee = () => interopDefault(import('..\\pages\\login-form\\resetpassword.vue' /* webpackChunkName: "pages/login-form/resetpassword" */))
const _a325b87e = () => interopDefault(import('..\\pages\\new-number\\buy-sim.vue' /* webpackChunkName: "pages/new-number/buy-sim" */))
const _a2a2c6f0 = () => interopDefault(import('..\\pages\\new-number\\sim.vue' /* webpackChunkName: "pages/new-number/sim" */))
const _7adc0efa = () => interopDefault(import('..\\pages\\new-number\\sim\\index.vue' /* webpackChunkName: "pages/new-number/sim/index" */))
const _7949d472 = () => interopDefault(import('..\\pages\\new-number\\sim\\excusive.vue' /* webpackChunkName: "pages/new-number/sim/excusive" */))
const _09fc2a1a = () => interopDefault(import('..\\pages\\tplus\\about-us.vue' /* webpackChunkName: "pages/tplus/about-us" */))
const _0e722d86 = () => interopDefault(import('..\\pages\\activity\\_activity.vue' /* webpackChunkName: "pages/activity/_activity" */))
const _56b2e272 = () => interopDefault(import('..\\pages\\FindJobs\\_apply.vue' /* webpackChunkName: "pages/FindJobs/_apply" */))
const _59323fbe = () => interopDefault(import('..\\pages\\news\\_newsID.vue' /* webpackChunkName: "pages/news/_newsID" */))
const _29c0e604 = () => interopDefault(import('..\\pages\\packages\\_slug.vue' /* webpackChunkName: "pages/packages/_slug" */))
const _562a0c99 = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages/index" */))
const _26d2cc6e = () => interopDefault(import('..\\pages\\index\\index.vue' /* webpackChunkName: "pages/index/index" */))
const _08412045 = () => interopDefault(import('..\\pages\\index\\postpaid.vue' /* webpackChunkName: "pages/index/postpaid" */))
const _9bd5a502 = () => interopDefault(import('..\\pages\\index\\simnet.vue' /* webpackChunkName: "pages/index/simnet" */))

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
    component: _eb53c02c,
    name: "activity"
  }, {
    path: "/call-abroad",
    component: _111fda0b,
    name: "call-abroad"
  }, {
    path: "/FindJobs",
    component: _0f10b52a,
    name: "FindJobs"
  }, {
    path: "/help",
    component: _30cf1ff8,
    name: "help"
  }, {
    path: "/news",
    component: _baac55b4,
    name: "news"
  }, {
    path: "/packages",
    component: _2b77874c,
    children: [{
      path: "",
      component: _2f038094,
      name: "packages-index"
    }, {
      path: "postpaid",
      component: _7a671738,
      name: "packages-index-postpaid"
    }, {
      path: "simnet",
      component: _33224532,
      name: "packages-index-simnet"
    }]
  }, {
    path: "/refill",
    component: _616eb57f,
    children: [{
      path: "",
      component: _f2d97bba,
      name: "refill"
    }, {
      path: "refill-by-card",
      component: _54b59ca4,
      name: "refill-refill-by-card"
    }, {
      path: "transfer",
      component: _1a1116aa,
      name: "refill-transfer"
    }]
  }, {
    path: "/search",
    component: _f543591e,
    name: "search"
  }, {
    path: "/login-form/forgetpassword",
    component: _12cd6779,
    name: "login-form-forgetpassword"
  }, {
    path: "/login-form/login",
    component: _0e9e57f0,
    name: "login-form-login"
  }, {
    path: "/login-form/register",
    component: _280367d4,
    name: "login-form-register"
  }, {
    path: "/login-form/resetpassword",
    component: _2a7c43ee,
    name: "login-form-resetpassword"
  }, {
    path: "/new-number/buy-sim",
    component: _a325b87e,
    name: "new-number-buy-sim"
  }, {
    path: "/new-number/sim",
    component: _a2a2c6f0,
    children: [{
      path: "",
      component: _7adc0efa,
      name: "new-number-sim"
    }, {
      path: "excusive",
      component: _7949d472,
      name: "new-number-sim-excusive"
    }]
  }, {
    path: "/tplus/about-us",
    component: _09fc2a1a,
    name: "tplus-about-us"
  }, {
    path: "/activity/:activity",
    component: _0e722d86,
    name: "activity-activity"
  }, {
    path: "/FindJobs/:apply",
    component: _56b2e272,
    name: "FindJobs-apply"
  }, {
    path: "/news/:newsID",
    component: _59323fbe,
    name: "news-newsID"
  }, {
    path: "/packages/:slug",
    component: _29c0e604,
    name: "packages-slug"
  }, {
    path: "/",
    component: _562a0c99,
    children: [{
      path: "",
      component: _26d2cc6e,
      name: "index"
    }, {
      path: "postpaid",
      component: _08412045,
      name: "index-postpaid"
    }, {
      path: "simnet",
      component: _9bd5a502,
      name: "index-simnet"
    }]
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
