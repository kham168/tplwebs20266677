import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _7f3f9e9c = () => interopDefault(import('..\\pages\\activity\\index.vue' /* webpackChunkName: "pages/activity/index" */))
const _7da2f3ce = () => interopDefault(import('..\\pages\\call-abroad\\index.vue' /* webpackChunkName: "pages/call-abroad/index" */))
const _03fa33dc = () => interopDefault(import('..\\pages\\FindJobs\\index.vue' /* webpackChunkName: "pages/FindJobs/index" */))
const _0e97c7aa = () => interopDefault(import('..\\pages\\help\\index.vue' /* webpackChunkName: "pages/help/index" */))
const _ff1b0650 = () => interopDefault(import('..\\pages\\news\\index.vue' /* webpackChunkName: "pages/news/index" */))
const _206105fe = () => interopDefault(import('..\\pages\\packages\\index.vue' /* webpackChunkName: "pages/packages/index" */))
const _5a1c34c4 = () => interopDefault(import('..\\pages\\packages\\index\\index.vue' /* webpackChunkName: "pages/packages/index/index" */))
const _370f5f6a = () => interopDefault(import('..\\pages\\packages\\index\\postpaid.vue' /* webpackChunkName: "pages/packages/index/postpaid" */))
const _50be860b = () => interopDefault(import('..\\pages\\packages\\index\\category-package\\_cateIdLoggined.vue' /* webpackChunkName: "pages/packages/index/category-package/_cateIdLoggined" */))
const _769bf249 = () => interopDefault(import('..\\pages\\packages\\index\\category-post\\_postId.vue' /* webpackChunkName: "pages/packages/index/category-post/_postId" */))
const _484d20c6 = () => interopDefault(import('..\\pages\\packages\\index\\category\\_cateId.vue' /* webpackChunkName: "pages/packages/index/category/_cateId" */))
const _ccf50658 = () => interopDefault(import('..\\pages\\privacy-policy\\index.vue' /* webpackChunkName: "pages/privacy-policy/index" */))
const _f4f6f2e6 = () => interopDefault(import('..\\pages\\refill.vue' /* webpackChunkName: "pages/refill" */))
const _14d0c555 = () => interopDefault(import('..\\pages\\refill\\index.vue' /* webpackChunkName: "pages/refill/index" */))
const _474326bc = () => interopDefault(import('..\\pages\\refill\\refill-by-card.vue' /* webpackChunkName: "pages/refill/refill-by-card" */))
const _7b512390 = () => interopDefault(import('..\\pages\\refill\\transfer.vue' /* webpackChunkName: "pages/refill/transfer" */))
const _b02f6220 = () => interopDefault(import('..\\pages\\roaming\\index.vue' /* webpackChunkName: "pages/roaming/index" */))
const _139bd6a3 = () => interopDefault(import('..\\pages\\search\\index.vue' /* webpackChunkName: "pages/search/index" */))
const _29a3b4f2 = () => interopDefault(import('..\\pages\\login-form\\forgetpassword.vue' /* webpackChunkName: "pages/login-form/forgetpassword" */))
const _59356e3a = () => interopDefault(import('..\\pages\\login-form\\login.vue' /* webpackChunkName: "pages/login-form/login" */))
const _0f174862 = () => interopDefault(import('..\\pages\\login-form\\register.vue' /* webpackChunkName: "pages/login-form/register" */))
const _b12bb38a = () => interopDefault(import('..\\pages\\login-form\\resetpassword.vue' /* webpackChunkName: "pages/login-form/resetpassword" */))
const _0033f973 = () => interopDefault(import('..\\pages\\new-number\\buy-sim.vue' /* webpackChunkName: "pages/new-number/buy-sim" */))
const _b8cfc98c = () => interopDefault(import('..\\pages\\new-number\\sim.vue' /* webpackChunkName: "pages/new-number/sim" */))
const _270bf7f0 = () => interopDefault(import('..\\pages\\new-number\\sim\\index.vue' /* webpackChunkName: "pages/new-number/sim/index" */))
const _35f21ca4 = () => interopDefault(import('..\\pages\\new-number\\sim\\excusive.vue' /* webpackChunkName: "pages/new-number/sim/excusive" */))
const _5213cd2b = () => interopDefault(import('..\\pages\\roaming\\roaming-in-laos.vue' /* webpackChunkName: "pages/roaming/roaming-in-laos" */))
const _20292cb6 = () => interopDefault(import('..\\pages\\tplus\\about-us.vue' /* webpackChunkName: "pages/tplus/about-us" */))
const _7aa23c6a = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages/index" */))
const _703a2f52 = () => interopDefault(import('..\\pages\\index\\index.vue' /* webpackChunkName: "pages/index/index" */))
const _05aac212 = () => interopDefault(import('..\\pages\\index\\postpaid.vue' /* webpackChunkName: "pages/index/postpaid" */))
const _4052b0b1 = () => interopDefault(import('..\\pages\\index\\simnet.vue' /* webpackChunkName: "pages/index/simnet" */))
const _60390338 = () => interopDefault(import('..\\pages\\activity\\_activity.vue' /* webpackChunkName: "pages/activity/_activity" */))
const _7cece655 = () => interopDefault(import('..\\pages\\FindJobs\\_apply.vue' /* webpackChunkName: "pages/FindJobs/_apply" */))
const _61a46353 = () => interopDefault(import('..\\pages\\news\\_newsID.vue' /* webpackChunkName: "pages/news/_newsID" */))
const _1eaa64b6 = () => interopDefault(import('..\\pages\\packages\\_slug.vue' /* webpackChunkName: "pages/packages/_slug" */))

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
    component: _7f3f9e9c,
    name: "activity"
  }, {
    path: "/call-abroad",
    component: _7da2f3ce,
    name: "call-abroad"
  }, {
    path: "/FindJobs",
    component: _03fa33dc,
    name: "FindJobs"
  }, {
    path: "/help",
    component: _0e97c7aa,
    name: "help"
  }, {
    path: "/news",
    component: _ff1b0650,
    name: "news"
  }, {
    path: "/packages",
    component: _206105fe,
    children: [{
      path: "",
      component: _5a1c34c4,
      name: "packages-index"
    }, {
      path: "postpaid",
      component: _370f5f6a,
      name: "packages-index-postpaid"
    }, {
      path: "category-package/:cateIdLoggined?",
      component: _50be860b,
      name: "packages-index-category-package-cateIdLoggined"
    }, {
      path: "category-post/:postId?",
      component: _769bf249,
      name: "packages-index-category-post-postId"
    }, {
      path: "category/:cateId?",
      component: _484d20c6,
      name: "packages-index-category-cateId"
    }]
  }, {
    path: "/privacy-policy",
    component: _ccf50658,
    name: "privacy-policy"
  }, {
    path: "/refill",
    component: _f4f6f2e6,
    children: [{
      path: "",
      component: _14d0c555,
      name: "refill"
    }, {
      path: "refill-by-card",
      component: _474326bc,
      name: "refill-refill-by-card"
    }, {
      path: "transfer",
      component: _7b512390,
      name: "refill-transfer"
    }]
  }, {
    path: "/roaming",
    component: _b02f6220,
    name: "roaming"
  }, {
    path: "/search",
    component: _139bd6a3,
    name: "search"
  }, {
    path: "/login-form/forgetpassword",
    component: _29a3b4f2,
    name: "login-form-forgetpassword"
  }, {
    path: "/login-form/login",
    component: _59356e3a,
    name: "login-form-login"
  }, {
    path: "/login-form/register",
    component: _0f174862,
    name: "login-form-register"
  }, {
    path: "/login-form/resetpassword",
    component: _b12bb38a,
    name: "login-form-resetpassword"
  }, {
    path: "/new-number/buy-sim",
    component: _0033f973,
    name: "new-number-buy-sim"
  }, {
    path: "/new-number/sim",
    component: _b8cfc98c,
    children: [{
      path: "",
      component: _270bf7f0,
      name: "new-number-sim"
    }, {
      path: "excusive",
      component: _35f21ca4,
      name: "new-number-sim-excusive"
    }]
  }, {
    path: "/roaming/roaming-in-laos",
    component: _5213cd2b,
    name: "roaming-roaming-in-laos"
  }, {
    path: "/tplus/about-us",
    component: _20292cb6,
    name: "tplus-about-us"
  }, {
    path: "/",
    component: _7aa23c6a,
    children: [{
      path: "",
      component: _703a2f52,
      name: "index"
    }, {
      path: "postpaid",
      component: _05aac212,
      name: "index-postpaid"
    }, {
      path: "simnet",
      component: _4052b0b1,
      name: "index-simnet"
    }]
  }, {
    path: "/activity/:activity",
    component: _60390338,
    name: "activity-activity"
  }, {
    path: "/FindJobs/:apply",
    component: _7cece655,
    name: "FindJobs-apply"
  }, {
    path: "/news/:newsID",
    component: _61a46353,
    name: "news-newsID"
  }, {
    path: "/packages/:slug",
    component: _1eaa64b6,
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
