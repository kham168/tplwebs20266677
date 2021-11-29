<template>
  <div id="Main-Carousel">
   <swiper class="swiper" :options="swiperOption">
    <swiper-slide v-for="item in Banner" :key="item.key">
       <router-link to="#">
          <div class="banner">  
            <!-- w 1280 h 350 -->
           <v-img :src="require(`~/assets/images/${item.src}.jpg`)" alt="Banner"></v-img>
        </div>
       </router-link>
    </swiper-slide>
    <div class="swiper-pagination" slot="pagination"></div>
  </swiper>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
import "swiper/css/swiper.css"
export default {
  name: 'Maincarousel',
  components: {
      Swiper,
      SwiperSlide
    },
  props:['Banner'],
  data() {
    return {
        swiperOption: {
          spaceBetween: 20,
          centeredSlides: true,
          autoplay: {
            delay: 5000,
            disableOnInteraction: false
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true
          }
        }
  }
  },
  mounted() {
     
  },
  computed: {
      
    },
  methods: {},
}
</script>

<style  scoped>

.banner{
    width: 1280px;
    height: 350px;
    object-fit: cover;
}
</style>