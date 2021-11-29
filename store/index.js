
export const state =()=>({
  locales: [
          {
            name: "LA",
            value: "la"
          },
          {
            name: "EN",
            value: "en"
          }
        ],
        locale: "la",
        OptPopup:false,
        package_detail:false,
        Chatapp:false,
        Chatbutton:false,
    
});

export const getters ={
  locales: state => state.locales,
  locale : state => state.locale,
}

export const mutations ={
//set language
    SET_LANG(state, locale) {
      state.locale = locale;
      this.$cookies.set('lang',locale);
    },
    SET_OTP_POPUP(state){
      state.OptPopup = !state.OptPopup;
    },
    SET_PACKAGE_DETAIL(state){
      state.package_detail = !state.package_detail;
      console.log(state.package_detail);
    },
    SET_CHATAPP(state){
      state.Chatapp = !state.Chatapp
      state.Chatbutton = !state.Chatbutton
    }
}

export const actions ={
  async nuxtServerInit ({ commit, dispatch }, { req, app }) {
    const token = this.$cookies.get('access_token')
     if(token){
      commit('user/AdminSigIn',token)
    }else{
      commit('user/AdminSigIn',null)
    }
  },
}

export const strict = false
