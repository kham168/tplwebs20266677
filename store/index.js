export const state = () => ({
  locales: [
    {
      name: 'Lao',
      value: 'la',
      flag: require('/assets/images/flag_laos.jpg'),
    },
    {
      name: 'English',
      value: 'en',
      flag: require('/assets/images/flag_amarica.png'),
    },
  ],
  locale: 'en',
  OptPopup: false,
  package_detail: false,
  Chatapp: false,
  Chatbutton: false,
  websignLogo: null,
  socialShare: false,
  zoomImage: false,
  Chat_Image: null,
})

export const getters = {
  locales: (state) => state.locales,
  locale: (state) => state.locale,
  Logo: (state) => state.websignLogo,
  activities: (state) => state.activity,
  getChatImage: (state) => state.Chat_Image,
}

export const mutations = {
  //set language
  SET_LANG(state, locale) {
    state.locale = locale
    this.$cookies.set('lang', locale)
  },
  SET_OTP_POPUP(state) {
    state.OptPopup = !state.OptPopup
  },
  SET_PACKAGE_DETAIL(state) {
    state.package_detail = !state.package_detail
  },
  SET_CHATAPP(state) {
    state.Chatapp = !state.Chatapp
    state.Chatbutton = !state.Chatbutton
  },
  SET_SHARE(state) {
    state.socialShare = !state.socialShare
  },
  SET_ZOOMIMAGE(state, img) {
    if (img) {
      state.zoomImage = !state.zoomImage
      state.Chat_Image = img
    }else{
      state.zoomImage = !state.zoomImage
    }
  },
  SET_LOGO(state, img) {
    state.websignLogo = img.img
  },
}

export const actions = {
  async nuxtServerInit({ commit, dispatch }, { req, app }) {
    const token = this.$cookies.get('access_token')
    if (token) {
      commit('user/AdminSigIn', token)
    } else {
      commit('user/AdminSigIn', null)
    }
  },
  set_webLogo({ commit }, img) {
    if (img) {
      commit('SET_LOGO', img)
    }
  },

  ChatImageAction({ commit }, img) {
    if (img) {
      commit('SET_ZOOMIMAGE', img)
    } else {
      commit('SET_ZOOMIMAGE', null)
    }
  },
}

export const strict = false
