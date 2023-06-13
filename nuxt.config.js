import colors from 'vuetify/es5/util/colors'

export default {
  target: 'server',
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: '%s | TPLUS Teen People Like Us',
    title: 'Home',
    htmlAttrs: {
      lang: 'en',
    },
    script: [
      {
        src:`https://www.googletagmanager.com/gtag/js?id=${process.env.VUE_APP_GOOGLE_ANALYTIS_ID}`,
        async: true,
      },
    ],
    meta: [
      { charset: 'utf-8' },
      {
        hid: 'og:image',
        property: 'og:image',
        content: '/Black-Tplus-logo.png',
      },
      {
        hid: 'description',
        name: 'description',
        content: 'TPLUS Teen People Like Us',
      },
      {
        hid: `keywords`,
        name: 'keywords',
        keywords:
          'Laos,Teen,lao digital,telecommunication,lao telco,data package in laos, internet package, Laos 3G, 4G, luk 7,ຫລັກ7, ໄວລຸ້ນ, ໂທລະຄົມ, ດິຈິຕອນ',
      },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' },
      {
        name: 'msapplication-TileColor',
        content: '#ffffff',
      },
      {
        name: 'theme-color',
        content: '#ffffff',
      },
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/Black-Tplus-logo.png' },
    ],
  },
  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    '~layouts/css/app.css',
    '~layouts/fontawesome-pro-5.12.0/css/all.min.css',
    '~assets/scss/main.scss',
  ],

  router: {
    middleware: ['i18n'],
  },

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    '~/plugins/vue-i18n',
    '~/plugins/validate',
    '~/plugins/vue-otp-input',
    '~/plugins/axios',
    { src: '~/plugins/swiper', ssr: false },
    '@/plugins/gtag',
    '~/plugins/jsonld',
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/eslint
    // '@nuxtjs/eslint-module',
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
    '@nuxtjs/moment',
    '@nuxtjs/google-analytics',
    '@/modules/generate',
  ],

  googleAnalytics: {
    id: process.env.VUE_APP_GOOGLE_ANALYTIS_ID,
    layer: 'dataLayer',
    pageTracking: true,
    checkDuplicatedScript: true
    // autoTracking: {
    //   screenview: true,
    // },
  },

  publicRuntimeConfig: {
    googleAnalytics: {
      id: process.env.VUE_APP_GOOGLE_ANALYTIS_ID,
      layer: 'dataLayer',
      pageTracking: true,
      checkDuplicatedScript: true
      // autoTracking: {
      //   screenview: true,
      // }
    },
  },

  moment: {
    timezone: true,
    defaultTimezone: 'Laos',
  },

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    'cookie-universal-nuxt',
    'vue-social-sharing/nuxt',
    'nuxt-socket-io',
    '@nuxtjs/gtm',
    '@nuxtjs/sitemap',
  ],

  gtm: {
    id: process.env.VUE_APP_GOOGLE_ANALYTIS_ID,
    enabled: true,
  },

  publicRuntimeConfig: {
    gtm: {
      id: process.env.VUE_APP_GOOGLE_ANALYTIS_ID,
      enabled: true,
    },
  },


  sitemap: {
    hostname: process.env.VUE_APP_HOSTNAME,
    routes: [
      '/news',
      '/activity',
      '/tplus/about-us',
      '/help',
      '/packages/',
      '/new-number/sim/',
      '/refill/refill-by-card'
    ]
  },

  // io: {
  //   // module options
  //   sockets: [{
  //     name: 'home',
  //     url: 'http://128.199.104.34:7000'
  //   }]
  // },

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    baseURL: process.env.VUE_APP_BASE_API_URL,
  },

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: {
    customVariables: [
      '~/assets/variables.scss',
      '~/assets/scss/global/variables.scss',
    ],
    theme: {
      dark: false,
      themes: {
        dark: {
          primary: colors.blue.darken2,
          accent: colors.grey.darken3,
          secondary: colors.amber.darken3,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3,
        },
      },
    },
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    standalone: true,
  },
  server: {
    host: '0.0.0.0',
    port: 4000,
  },
}
