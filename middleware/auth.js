export default function({redirect,store,route }){
    if(!store.getters['user/isAuth']){
      redirect({name:'login-form-login'})
    }
}