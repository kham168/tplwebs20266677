
export default function({$axios,store}){
    
    $axios.onRequest(request =>{
        if(store.getters['user/isAuth']){
            request.headers.common['Authorization'] = `Bearer ${store.getters['user/getToken']}`
        }

        return request
    })
      
}