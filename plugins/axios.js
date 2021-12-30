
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
        request.headers.common['content_language'] = store.getters.locale;
        return request
    })

    $axios.interceptors.response.use((config)=>{
        return config
    },
    async function (error){
        if(error.response.status === 401 && store.getters['user/getToken']){
           const response = await store.commit['user/RefreshToken']
           return response
        }

        return Promise.reject(error)
    })



      
}