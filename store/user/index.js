export const state = () => ({
  token: null,
  userProfile: {},
  msgErrors: '',
})

export const getters = {
  LoggedIn(state) {
    return state.token !== null
  },
  getUserType(state) {
    let profile = localStorage.getItem('user_profile')
    if (profile) {
      try {
        profile = JSON.parse(profile)
      } catch (err) {
        profile = {}
      }
    } else {
      profile = {}
    }

    if (Object.keys(state.userProfile).length) {
      return state.userProfile
    }
    return profile.role_user
  },
  getToken(state) {
    return state.token
  },
  isAuth(state) {
    return state.token && state.token !== null
  },
  ShowMsgErrors(state) {
    return state.msgErrors
  },
}

export const mutations = {
  AdminSigIn(state, token) {
    state.token = token
  },
  destroyToken(state) {
    state.token = null
  },
  setUserProfile(state, payload) {
    state.userProfile = payload
  },
  Commit_ErrorLogin(state, payload) {
    state.msgErrors = payload
  },
}

export const actions = {
  LoginUser(context, data) {
    return new Promise((resolve, reject) => {
      this.$axios
        .$post('customer/login', {
          phone: data.phone,
          password: data.password,
        })
        .then((response) => {
          if (response) {
            resolve(response)
            // const token = response.data.accessToken;
            this.$cookies.set('access_token', response.accessToken)
            this.$cookies.set('refresh_token', response.refreshToken) // ເກັບ Token ໄວ້ໃນ Localstorage ເພື່ອຈະນຳໄປໃຊ້ຂໍຂໍ້ມູນ
            context.commit('AdminSigIn', response.accessToken)
            // context.commit('setUserProfile', response.data.authUser.roleUser)

            // localStorage.setItem(
            //   'user_profile',
            //   JSON.stringify(response.data.authUser.roleUser)
            // )
            // this.$axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
            this.$router.push({ name: 'index' })
            // setTimeout(() => {
            //   window.location.reload()
            // }, 3000)
          } else {
            // context.commit('error_msg_login', response.data.msg);
            // setTimeout(() => {
            //    context.commit('error_msg_login', '');
            // }, 3000);
          }
        })
        .catch((error) => {
          reject(error)
          if (error.response.status === 401) {
            context.commit(
              'Commit_ErrorLogin',
              'ເບີໂທ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ...phone number or password fail'
            )
            setTimeout(() => {
              context.commit('Commit_ErrorLogin', '')
            }, 3000)
          } else if (error.response.status === 422) {
            context.commit(
              'Commit_ErrorLogin',
              'ເບີໂທ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ...phone number or password fail'
            )
            setTimeout(() => {
              context.commit('Commit_ErrorLogin', '')
            }, 3000)
          }
        })
    })
  },

  destroyToken(context) {
    if (context.getters.LoggedIn) {
      // $axios.defaults.headers.common['Authorization'] = 'Bearer ' + context.state.token
      // $axios
      //   .post('auth/logout')
      //   .then((response) => {
      //     resolve(response)
      //   })
      //   .catch((error) => {
      //     reject(error)
      //   })
      //   .finally((response) => {
      this.$cookies.remove('access_token') // Remove Item Of Localstorage...
      this.$cookies.remove('refresh_token')
      context.commit('destroyToken')
      this.$router.push({
        name: 'index',
      })
      setTimeout(() => {
        window.location.reload()
      }, 300)
    }
  },
}
