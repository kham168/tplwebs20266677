export const state = () => ({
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
  });
  export const getters = {
    locales: state => state.locales,
  };
  export const mutations = {
    // set language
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
    }
  };
  export const actions = {
  };