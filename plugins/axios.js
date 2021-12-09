
export default function({$axios,store}){

    $axios.interceptors.request.use((config) => {
        config.params = config.params || {};
        config.params['lang'] = store.getters.locale;
        return config;
    });

    $axios.onRequest(request =>{
        if(store.getters['user/isAuth']){
            request.headers.common['Authorization'] = `Bearer ${store.getters['user/getToken']}`
        }
        return request
    })
      
}