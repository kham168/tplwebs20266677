<template>
  <v-app dark>
      <div class="page-not-found"  v-if="error.statusCode === 404">
        <div class="image">
          <v-img :src="require('@/assets/images/404.svg')" alt="not Found"></v-img>
        </div>
         <h1>{{ pageNotFound }}</h1>
         <nuxt-link to="/">
           Home page
           <i class="fas fa-long-arrow-alt-right"></i>
         </nuxt-link>
      </div>
   
     <div class="page-not-found" v-else>
       <div class="image">
          <v-img :src="require('@/assets/images/Page.svg')" alt="not Found"></v-img>
        </div>
         <h1>{{ pageNotFound }}</h1>
         <nuxt-link to="/">
           Home page
           <i class="fas fa-long-arrow-alt-right"></i>
         </nuxt-link>
         {{ otherError }}
     </div>
 
  </v-app>
</template>

<script>
export default {
  layout: 'empty',
  props: {
    error: {
      type: Object,
      default: null
    }
  },
  data () {
    return {
      pageNotFound: '404 Not Found',
      otherError: 'An error occurred'
    }
  },
  head () {
    const title =
      this.error.statusCode === 404 ? this.pageNotFound : this.otherError
    return {
      title
    }
  }
}
</script>

<style scoped>
h1 {
  font-size: 20px;
}

.page-not-found{
  width: 100%;
  height: 500px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.image{
  width: 400px;
  height: 350px;
}
.v-application a {
    cursor: pointer;
    color: #000;
    margin: 1rem 0;
    transition: .3s ease;
}
.v-application a:hover{
   color: yellow;
}
</style>
