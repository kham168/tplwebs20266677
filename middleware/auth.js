export default function({redirect,store }){
    if(!store.getters['user/isAuth']){
      redirect({name:'LoginForm-login'})
    }
}