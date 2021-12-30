
export const state = () => ({})

export const getters = {}

export const mutations = {}

export const actions = {
   userRegister(context, data) {
     return new Promise ((resolve,reject)=>{
        if (data) {
            this.$axios
              .$post('user/register', {
                firstName: data.name,
                surName: data.surname,
                phone: data.tel,
                password: data.password,
              })
              .then((response) => {
                  resolve(response)
              })
              .catch((err) => {
                  reject(err)
              })
          }
     })

  },

  userOtp(context,data){
      return new Promise((resolve,reject)=>{
          this.$axios.$post('customer/verification',{
              phone:data.tel,
              otp:data.otp
          }).then((response)=>{
              resolve(response)
          }).catch((error)=>{
              reject(error)
          })
      })
  }
}
