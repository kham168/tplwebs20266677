<template>
  <div id="Sim-card">
    <router-link to="#">
      <swiper class="swiper" :options="swiperOption">
        <swiper-slide class="swiper-slide" v-for="(item,i) in ImageList" :key="i">
            <v-img :src="require(`@/assets/images/${item.src}.jpg`)" alt="SIM Card Promotion"></v-img>
        </swiper-slide>
        <div class="swiper-button-prev" slot="button-prev"></div>
        <div class="swiper-button-next" slot="button-next"></div>
      </swiper>
    </router-link>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
  import 'swiper/css/swiper.css'
export default {
  name: 'Simcard',
  props:['ImageList'],
  components: {
      Swiper,
      SwiperSlide
    },
  data() {
    return {
        swiperOption: {
          spaceBetween: 20,
          centeredSlides: true,
          loop:true,
          autoplay: {
            delay: 6000,
            disableOnInteraction: false
          },
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
          }
        }
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.swiper-slide{
    width: 100%;
    height: 200px;
    object-fit: cover;
    overflow: hidden;
    border-radius: .3rem;
}

.swiper-button-prev:after, .swiper-button-next:after {
    font-size: 14px;
    color: $primary-color;
    padding: .5rem .6rem;
    border-radius: 50%;
    background-color: $gray-light;
    box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
    text-align: center;
}
</style>