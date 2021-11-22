
export const state = () => ({
  success: {
    modal: false,
    message: '',
  },
  warning: {
    modal: false,
    message: '',
  },
  error: {
    modal: false,
    message: '',
  },
})

export const getters = {
    Modalsuccess(state){
        return state.success
    },
    Modalwarning(state){
        return state.warning
    },
    Modalerror(state){
        return state.error
    },
}

export const mutations = {
  SUCCESS(state, data) {
      console.log(data);
    state.success.message = data
    state.success.modal = true
  },
  WARNING(state, data) {
    state.warning.message = data
    state.warning.modal = true
  },
  ERROR(state, data) {
    state.error.message = data
    state.error.modal = true
  },
}

export const actions = {
    setSuccess(context,data){
      return new Promise((reslove,reject)=>{
        context.commit('SUCCESS',data)
        reslove();
      })
    },
    setWarning(context,data){
        return new Promise((reslove,reject)=>{
          context.commit('WARNING',data)
          reslove();
        })
      },
      setError(context,data){
        return new Promise((reslove,reject)=>{
          context.commit('ERROR',data)
          reslove();
        })
      }
}



