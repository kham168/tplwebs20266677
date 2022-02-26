import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _0c3ce69b = () => interopDefault(import('..\\pages\\activity\\index.vue' /* webpackChunkName: "pages/activity/index" */))
const _50686c8c = () => interopDefault(import('..\\pages\\call-abroad\\index.vue' /* webpackChunkName: "pages/call-abroad/index" */))
const _de11084a = () => interopDefault(import('..\\pages\\FindJobs\\index.vue' /* webpackChunkName: "pages/FindJobs/index" */))
const _e98231ae = () => interopDefault(import('..\\pages\\help\\index.vue' /* webpackChunkName: "pages/help/index" */))
const _05ccc752 = () => interopDefault(import('..\\pages\\news\\index.vue' /* webpackChunkName: "pages/news/index" */))
const _a5436406 = () => interopDefault(import('..\\pages\\packages\\index.vue' /* webpackChunkName: "pages/packages/index" */))
const _d9868036 = () => interopDefault(import('..\\pages\\packages\\index\\index.vue' /* webpackChunkName: "pages/packages/index/index" */))
const _292df4a9 = () => interopDefault(import('..\\pages\\packages\\index\\postpaid.vue' /* webpackChunkName: "pages/packages/index/postpaid" */))
const _4e3d05ac = () => interopDefault(import('..\\pages\\packages\\index\\category-package\\_cateIdLoggined.vue' /* webpackChunkName: "pages/packages/index/category-package/_cateIdLoggined" */))
const _2e10ed48 = () => interopDefault(import('..\\pages\\packages\\index\\category-post\\_postId.vue' /* webpackChunkName: "pages/packages/index/category-post/_postId" */))
const _4865513e = () => interopDefault(import('..\\pages\\packages\\index\\category\\_cateId.vue' /* webpackChunkName: "pages/packages/index/category/_cateId" */))
const _038d18a4 = () => interopDefault(import('..\\pages\\refill.vue' /* webpackChunkName: "pages/refill" */))
const _042e0114 = () => interopDefault(import('..\\pages\\refill\\index.vue' /* webpackChunkName: "pages/refill/index" */))
const _ff389c46 = () => interopDefault(import('..\\pages\\refill\\refill-by-card.vue' /* webpackChunkName: "pages/refill/refill-by-card" */))
const _55f9b3ce = () => interopDefault(import('..\\pages\\refill\\transfer.vue' /* webpackChunkName: "pages/refill/transfer" */))
const _b79ae9de = () => interopDefault(import('..\\pages\\roaming\\index.vue' /* webpackChunkName: "pages/roaming/index" */))
const _02f91262 = () => interopDefault(import('..\\pages\\search\\index.vue' /* webpackChunkName: "pages/search/index" */))
const _3ce23828 = () => interopDefault(import('..\\pages\\login-form\\forgetpassword.vue' /* webpackChunkName: "pages/login-form/forgetpassword" */))
const _c7fe9b0e = () => interopDefault(import('..\\pages\\login-form\\login.vue' /* webpackChunkName: "pages/login-form/login" */))
const _191bb07a = () => interopDefault(import('..\\pages\\login-form\\register.vue' /* webpackChunkName: "pages/login-form/register" */))
const _ccee890c = () => interopDefault(import('..\\pages\\login-form\\resetpassword.vue' /* webpackChunkName: "pages/login-form/resetpassword" */))
const _8581ac1c = () => interopDefault(import('..\\pages\\new-number\\buy-sim.vue' /* webpackChunkName: "pages/new-number/buy-sim" */))
const _30956339 = () => interopDefault(import('..\\pages\\new-number\\sim.vue' /* webpackChunkName: "pages/new-number/sim" */))
const _259a8f29 = () => interopDefault(import('..\\pages\\new-number\\sim\\index.vue' /* webpackChunkName: "pages/new-number/sim/index" */))
const _2810b1e3 = () => interopDefault(import('..\\pages\\new-number\\sim\\excusive.vue' /* webpackChunkName: "pages/new-number/sim/excusive" */))
const _7583d7e8 = () => interopDefault(import('..\\pages\\roaming\\roaming-in-laos.vue' /* webpackChunkName: "pages/roaming/roaming-in-laos" */))
const _7ce8b1a4 = () => interopDefault(import('..\\pages\\tplus\\about-us.vue' /* webpackChunkName: "pages/tplus/about-us" */))
const _1d4433b7 = () => interopDefault(import('..\\pages\\activity\\_activity.vue' /* webpackChunkName: "pages/activity/_activity" */))
const _e0cec394 = () => interopDefault(import('..\\pages\\FindJobs\\_apply.vue' /* webpackChunkName: "pages/FindJobs/_apply" */))
const _51019f12 = () => interopDefault(import('..\\pages\\news\\_newsID.vue' /* webpackChunkName: "pages/news/_newsID" */))
const _a8b0a696 = () => interopDefault(import('..\\pages\\packages\\_slug.vue' /* webpackChunkName: "pages/packages/_slug" */))
const _d5f166ec = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages/index" */))
const _3fc08e90 = () => interopDefault(import('..\\pages\\index\\index.vue' /* webpackChunkName: "pages/index/index" */))
const _ebb03214 = () => interopDefault(import('..\\pages\\index\\postpaid.vue' /* webpackChunkName: "pages/index/postpaid" */))
const _2fafec70 = () => interopDefault(import('..\\pages\\index\\simnet.vue' /* webpackChunkName: "pages/index/simnet" */))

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
    component: _0c3ce69b,
    name: "activity"
  }, {
    path: "/call-abroad",
    component: _50686c8c,
    name: "call-abroad"
  }, {
    path: "/FindJobs",
    component: _de11084a,
    name: "FindJobs"
  }, {
    path: "/help",
    component: _e98231ae,
    name: "help"
  }, {
    path: "/news",
    component: _05ccc752,
    name: "news"
  }, {
    path: "/packages",
    component: _a5436406,
    children: [{
      path: "",
      component: _d9868036,
      name: "packages-index"
    }, {
      path: "postpaid",
      component: _292df4a9,
      name: "packages-index-postpaid"
    }, {
      path: "category-package/:cateIdLoggined?",
      component: _4e3d05ac,
      name: "packages-index-category-package-cateIdLoggined"
    }, {
      path: "category-post/:postId?",
      component: _2e10ed48,
      name: "packages-index-category-post-postId"
    }, {
      path: "category/:cateId?",
      component: _4865513e,
      name: "packages-index-category-cateId"
    }]
  }, {
    path: "/refill",
    component: _038d18a4,
    children: [{
      path: "",
      component: _042e0114,
      name: "refill"
    }, {
      path: "refill-by-card",
      component: _ff389c46,
      name: "refill-refill-by-card"
    }, {
      path: "transfer",
      component: _55f9b3ce,
      name: "refill-transfer"
    }]
  }, {
    path: "/roaming",
    component: _b79ae9de,
    name: "roaming"
  }, {
    path: "/search",
    component: _02f91262,
    name: "search"
  }, {
    path: "/login-form/forgetpassword",
    component: _3ce23828,
    name: "login-form-forgetpassword"
  }, {
    path: "/login-form/login",
    component: _c7fe9b0e,
    name: "login-form-login"
  }, {
    path: "/login-form/register",
    component: _191bb07a,
    name: "login-form-register"
  }, {
    path: "/login-form/resetpassword",
    component: _ccee890c,
    name: "login-form-resetpassword"
  }, {
    path: "/new-number/buy-sim",
    component: _8581ac1c,
    name: "new-number-buy-sim"
  }, {
    path: "/new-number/sim",
    component: _30956339,
    children: [{
      path: "",
      component: _259a8f29,
      name: "new-number-sim"
    }, {
      path: "excusive",
      component: _2810b1e3,
      name: "new-number-sim-excusive"
    }]
  }, {
    path: "/roaming/roaming-in-laos",
    component: _7583d7e8,
    name: "roaming-roaming-in-laos"
  }, {
    path: "/tplus/about-us",
    component: _7ce8b1a4,
    name: "tplus-about-us"
  }, {
    path: "/activity/:activity",
    component: _1d4433b7,
    name: "activity-activity"
  }, {
    path: "/FindJobs/:apply",
    component: _e0cec394,
    name: "FindJobs-apply"
  }, {
    path: "/news/:newsID",
    component: _51019f12,
    name: "news-newsID"
  }, {
    path: "/packages/:slug",
    component: _a8b0a696,
    name: "packages-slug"
  }, {
    path: "/",
    component: _d5f166ec,
    children: [{
      path: "",
      component: _3fc08e90,
      name: "index"
    }, {
      path: "postpaid",
      component: _ebb03214,
      name: "index-postpaid"
    }, {
      path: "simnet",
      component: _2fafec70,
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
