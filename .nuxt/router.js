import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _51a212d8 = () => interopDefault(import('..\\pages\\Activity\\index.vue' /* webpackChunkName: "pages/Activity/index" */))
const _b0d841fe = () => interopDefault(import('..\\pages\\call-abroad\\index.vue' /* webpackChunkName: "pages/call-abroad/index" */))
const _1135c3f4 = () => interopDefault(import('..\\pages\\FindJobs\\index.vue' /* webpackChunkName: "pages/FindJobs/index" */))
const _c6b1e3e0 = () => interopDefault(import('..\\pages\\Games\\index.vue' /* webpackChunkName: "pages/Games/index" */))
const _2221dba2 = () => interopDefault(import('..\\pages\\Help\\index.vue' /* webpackChunkName: "pages/Help/index" */))
const _165f0277 = () => interopDefault(import('..\\pages\\mypackage\\index.vue' /* webpackChunkName: "pages/mypackage/index" */))
const _d806de60 = () => interopDefault(import('..\\pages\\News\\index.vue' /* webpackChunkName: "pages/News/index" */))
const _2d9c9616 = () => interopDefault(import('..\\pages\\packages\\index.vue' /* webpackChunkName: "pages/packages/index" */))
const _e48c0916 = () => interopDefault(import('..\\pages\\refill.vue' /* webpackChunkName: "pages/refill" */))
const _f93d0926 = () => interopDefault(import('..\\pages\\refill\\index.vue' /* webpackChunkName: "pages/refill/index" */))
const _5801cba4 = () => interopDefault(import('..\\pages\\refill\\refill-by-card.vue' /* webpackChunkName: "pages/refill/refill-by-card" */))
const _5c8de120 = () => interopDefault(import('..\\pages\\refill\\transfer.vue' /* webpackChunkName: "pages/refill/transfer" */))
const _6cf0cc9b = () => interopDefault(import('..\\pages\\Search\\index.vue' /* webpackChunkName: "pages/Search/index" */))
const _fe7fd322 = () => interopDefault(import('..\\pages\\login-form\\forgetpassword.vue' /* webpackChunkName: "pages/login-form/forgetpassword" */))
const _05cd5852 = () => interopDefault(import('..\\pages\\login-form\\login.vue' /* webpackChunkName: "pages/login-form/login" */))
const _1cebf16c = () => interopDefault(import('..\\pages\\login-form\\register.vue' /* webpackChunkName: "pages/login-form/register" */))
const _40e27853 = () => interopDefault(import('..\\pages\\login-form\\resetpassword.vue' /* webpackChunkName: "pages/login-form/resetpassword" */))
const _330c84ea = () => interopDefault(import('..\\pages\\new-number\\buy-sim.vue' /* webpackChunkName: "pages/new-number/buy-sim" */))
const _9e58a95c = () => interopDefault(import('..\\pages\\new-number\\sim.vue' /* webpackChunkName: "pages/new-number/sim" */))
const _058eae20 = () => interopDefault(import('..\\pages\\new-number\\sim\\index.vue' /* webpackChunkName: "pages/new-number/sim/index" */))
const _612b2288 = () => interopDefault(import('..\\pages\\new-number\\sim\\excusive.vue' /* webpackChunkName: "pages/new-number/sim/excusive" */))
const _1b0b01dd = () => interopDefault(import('..\\pages\\Tplus\\About-Us.vue' /* webpackChunkName: "pages/Tplus/About-Us" */))
const _f7590f5a = () => interopDefault(import('..\\pages\\Tplus\\mynetwork.vue' /* webpackChunkName: "pages/Tplus/mynetwork" */))
const _004b9f30 = () => interopDefault(import('..\\pages\\Activity\\_activity.vue' /* webpackChunkName: "pages/Activity/_activity" */))
const _1723593d = () => interopDefault(import('..\\pages\\FindJobs\\_apply.vue' /* webpackChunkName: "pages/FindJobs/_apply" */))
const _8a0d4d6a = () => interopDefault(import('..\\pages\\News\\_newsID.vue' /* webpackChunkName: "pages/News/_newsID" */))
const _2be5f4ce = () => interopDefault(import('..\\pages\\packages\\_slug.vue' /* webpackChunkName: "pages/packages/_slug" */))
const _05032fe3 = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages/index" */))

const emptyFn = () => {}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: '/',
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/Activity",
    component: _51a212d8,
    name: "Activity"
  }, {
    path: "/call-abroad",
    component: _b0d841fe,
    name: "call-abroad"
  }, {
    path: "/FindJobs",
    component: _1135c3f4,
    name: "FindJobs"
  }, {
    path: "/Games",
    component: _c6b1e3e0,
    name: "Games"
  }, {
    path: "/Help",
    component: _2221dba2,
    name: "Help"
  }, {
    path: "/mypackage",
    component: _165f0277,
    name: "mypackage"
  }, {
    path: "/News",
    component: _d806de60,
    name: "News"
  }, {
    path: "/packages",
    component: _2d9c9616,
    name: "packages"
  }, {
    path: "/refill",
    component: _e48c0916,
    children: [{
      path: "",
      component: _f93d0926,
      name: "refill"
    }, {
      path: "refill-by-card",
      component: _5801cba4,
      name: "refill-refill-by-card"
    }, {
      path: "transfer",
      component: _5c8de120,
      name: "refill-transfer"
    }]
  }, {
    path: "/Search",
    component: _6cf0cc9b,
    name: "Search"
  }, {
    path: "/login-form/forgetpassword",
    component: _fe7fd322,
    name: "login-form-forgetpassword"
  }, {
    path: "/login-form/login",
    component: _05cd5852,
    name: "login-form-login"
  }, {
    path: "/login-form/register",
    component: _1cebf16c,
    name: "login-form-register"
  }, {
    path: "/login-form/resetpassword",
    component: _40e27853,
    name: "login-form-resetpassword"
  }, {
    path: "/new-number/buy-sim",
    component: _330c84ea,
    name: "new-number-buy-sim"
  }, {
    path: "/new-number/sim",
    component: _9e58a95c,
    children: [{
      path: "",
      component: _058eae20,
      name: "new-number-sim"
    }, {
      path: "excusive",
      component: _612b2288,
      name: "new-number-sim-excusive"
    }]
  }, {
    path: "/Tplus/About-Us",
    component: _1b0b01dd,
    name: "Tplus-About-Us"
  }, {
    path: "/Tplus/mynetwork",
    component: _f7590f5a,
    name: "Tplus-mynetwork"
  }, {
    path: "/Activity/:activity",
    component: _004b9f30,
    name: "Activity-activity"
  }, {
    path: "/FindJobs/:apply",
    component: _1723593d,
    name: "FindJobs-apply"
  }, {
    path: "/News/:newsID",
    component: _8a0d4d6a,
    name: "News-newsID"
  }, {
    path: "/packages/:slug",
    component: _2be5f4ce,
    name: "packages-slug"
  }, {
    path: "/",
    component: _05032fe3,
    name: "index"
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
