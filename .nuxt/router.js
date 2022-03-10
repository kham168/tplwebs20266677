import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _2951fb56 = () => interopDefault(import('..\\pages\\activity\\index.vue' /* webpackChunkName: "pages/activity/index" */))
const _770c5bc0 = () => interopDefault(import('..\\pages\\call-abroad\\index.vue' /* webpackChunkName: "pages/call-abroad/index" */))
const _70119795 = () => interopDefault(import('..\\pages\\FindJobs\\index.vue' /* webpackChunkName: "pages/FindJobs/index" */))
const _27dfefe3 = () => interopDefault(import('..\\pages\\help\\index.vue' /* webpackChunkName: "pages/help/index" */))
const _cc8ab5de = () => interopDefault(import('..\\pages\\news\\index.vue' /* webpackChunkName: "pages/news/index" */))
const _e70f2c92 = () => interopDefault(import('..\\pages\\packages\\index.vue' /* webpackChunkName: "pages/packages/index" */))
const _c78e422a = () => interopDefault(import('..\\pages\\packages\\index\\index.vue' /* webpackChunkName: "pages/packages/index/index" */))
const _8667a03a = () => interopDefault(import('..\\pages\\packages\\index\\postpaid.vue' /* webpackChunkName: "pages/packages/index/postpaid" */))
const _2c78009c = () => interopDefault(import('..\\pages\\packages\\index\\category-package\\_cateIdLoggined.vue' /* webpackChunkName: "pages/packages/index/category-package/_cateIdLoggined" */))
const _0261fb02 = () => interopDefault(import('..\\pages\\packages\\index\\category-post\\_postId.vue' /* webpackChunkName: "pages/packages/index/category-post/_postId" */))
const _2c3d1744 = () => interopDefault(import('..\\pages\\packages\\index\\category\\_cateId.vue' /* webpackChunkName: "pages/packages/index/category/_cateId" */))
const _60705eb4 = () => interopDefault(import('..\\pages\\refill.vue' /* webpackChunkName: "pages/refill" */))
const _06a07964 = () => interopDefault(import('..\\pages\\refill\\index.vue' /* webpackChunkName: "pages/refill/index" */))
const _ed405e3a = () => interopDefault(import('..\\pages\\refill\\refill-by-card.vue' /* webpackChunkName: "pages/refill/refill-by-card" */))
const _4da6fcc2 = () => interopDefault(import('..\\pages\\refill\\transfer.vue' /* webpackChunkName: "pages/refill/transfer" */))
const _882ddfd2 = () => interopDefault(import('..\\pages\\roaming\\index.vue' /* webpackChunkName: "pages/roaming/index" */))
const _090a56c8 = () => interopDefault(import('..\\pages\\search\\index.vue' /* webpackChunkName: "pages/search/index" */))
const _1d0b642e = () => interopDefault(import('..\\pages\\login-form\\forgetpassword.vue' /* webpackChunkName: "pages/login-form/forgetpassword" */))
const _1d02c7b3 = () => interopDefault(import('..\\pages\\login-form\\login.vue' /* webpackChunkName: "pages/login-form/login" */))
const _76535f6e = () => interopDefault(import('..\\pages\\login-form\\register.vue' /* webpackChunkName: "pages/login-form/register" */))
const _2d26f6b4 = () => interopDefault(import('..\\pages\\login-form\\resetpassword.vue' /* webpackChunkName: "pages/login-form/resetpassword" */))
const _0610d8ac = () => interopDefault(import('..\\pages\\new-number\\buy-sim.vue' /* webpackChunkName: "pages/new-number/buy-sim" */))
const _0faf7ef3 = () => interopDefault(import('..\\pages\\new-number\\sim.vue' /* webpackChunkName: "pages/new-number/sim" */))
const _2e96ae2f = () => interopDefault(import('..\\pages\\new-number\\sim\\index.vue' /* webpackChunkName: "pages/new-number/sim/index" */))
const _88a225c6 = () => interopDefault(import('..\\pages\\new-number\\sim\\excusive.vue' /* webpackChunkName: "pages/new-number/sim/excusive" */))
const _7fae8992 = () => interopDefault(import('..\\pages\\roaming\\roaming-in-laos.vue' /* webpackChunkName: "pages/roaming/roaming-in-laos" */))
const _5c02cd5e = () => interopDefault(import('..\\pages\\tplus\\about-us.vue' /* webpackChunkName: "pages/tplus/about-us" */))
const _6615e271 = () => interopDefault(import('..\\pages\\activity\\_activity.vue' /* webpackChunkName: "pages/activity/_activity" */))
const _d87c0c88 = () => interopDefault(import('..\\pages\\FindJobs\\_apply.vue' /* webpackChunkName: "pages/FindJobs/_apply" */))
const _4983614c = () => interopDefault(import('..\\pages\\news\\_newsID.vue' /* webpackChunkName: "pages/news/_newsID" */))
const _ea7c6f22 = () => interopDefault(import('..\\pages\\packages\\_slug.vue' /* webpackChunkName: "pages/packages/_slug" */))
const _5e63e8c4 = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages/index" */))
const _50c07184 = () => interopDefault(import('..\\pages\\index\\index.vue' /* webpackChunkName: "pages/index/index" */))
const _694202b0 = () => interopDefault(import('..\\pages\\index\\postpaid.vue' /* webpackChunkName: "pages/index/postpaid" */))
const _2831aeaa = () => interopDefault(import('..\\pages\\index\\simnet.vue' /* webpackChunkName: "pages/index/simnet" */))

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
    component: _2951fb56,
    name: "activity"
  }, {
    path: "/call-abroad",
    component: _770c5bc0,
    name: "call-abroad"
  }, {
    path: "/FindJobs",
    component: _70119795,
    name: "FindJobs"
  }, {
    path: "/help",
    component: _27dfefe3,
    name: "help"
  }, {
    path: "/news",
    component: _cc8ab5de,
    name: "news"
  }, {
    path: "/packages",
    component: _e70f2c92,
    children: [{
      path: "",
      component: _c78e422a,
      name: "packages-index"
    }, {
      path: "postpaid",
      component: _8667a03a,
      name: "packages-index-postpaid"
    }, {
      path: "category-package/:cateIdLoggined?",
      component: _2c78009c,
      name: "packages-index-category-package-cateIdLoggined"
    }, {
      path: "category-post/:postId?",
      component: _0261fb02,
      name: "packages-index-category-post-postId"
    }, {
      path: "category/:cateId?",
      component: _2c3d1744,
      name: "packages-index-category-cateId"
    }]
  }, {
    path: "/refill",
    component: _60705eb4,
    children: [{
      path: "",
      component: _06a07964,
      name: "refill"
    }, {
      path: "refill-by-card",
      component: _ed405e3a,
      name: "refill-refill-by-card"
    }, {
      path: "transfer",
      component: _4da6fcc2,
      name: "refill-transfer"
    }]
  }, {
    path: "/roaming",
    component: _882ddfd2,
    name: "roaming"
  }, {
    path: "/search",
    component: _090a56c8,
    name: "search"
  }, {
    path: "/login-form/forgetpassword",
    component: _1d0b642e,
    name: "login-form-forgetpassword"
  }, {
    path: "/login-form/login",
    component: _1d02c7b3,
    name: "login-form-login"
  }, {
    path: "/login-form/register",
    component: _76535f6e,
    name: "login-form-register"
  }, {
    path: "/login-form/resetpassword",
    component: _2d26f6b4,
    name: "login-form-resetpassword"
  }, {
    path: "/new-number/buy-sim",
    component: _0610d8ac,
    name: "new-number-buy-sim"
  }, {
    path: "/new-number/sim",
    component: _0faf7ef3,
    children: [{
      path: "",
      component: _2e96ae2f,
      name: "new-number-sim"
    }, {
      path: "excusive",
      component: _88a225c6,
      name: "new-number-sim-excusive"
    }]
  }, {
    path: "/roaming/roaming-in-laos",
    component: _7fae8992,
    name: "roaming-roaming-in-laos"
  }, {
    path: "/tplus/about-us",
    component: _5c02cd5e,
    name: "tplus-about-us"
  }, {
    path: "/activity/:activity",
    component: _6615e271,
    name: "activity-activity"
  }, {
    path: "/FindJobs/:apply",
    component: _d87c0c88,
    name: "FindJobs-apply"
  }, {
    path: "/news/:newsID",
    component: _4983614c,
    name: "news-newsID"
  }, {
    path: "/packages/:slug",
    component: _ea7c6f22,
    name: "packages-slug"
  }, {
    path: "/",
    component: _5e63e8c4,
    children: [{
      path: "",
      component: _50c07184,
      name: "index"
    }, {
      path: "postpaid",
      component: _694202b0,
      name: "index-postpaid"
    }, {
      path: "simnet",
      component: _2831aeaa,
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
