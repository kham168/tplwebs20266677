
export default function({$axios,store}){

    
    $axios.onRequest(request =>{
        if(store.getters['user/isAuth']){
            request.headers.common['Authorization'] = `Bearer ${store.getters['user/getToken']}`
        }
        
        if(store.getters.locale){
            request.headers.common['content_language'] =  store.getters.locale
        }
        return request
    })
      
}