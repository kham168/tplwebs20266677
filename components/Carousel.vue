<template>
  <div id="Carousel">
    <div class="carousel">
        <v-carousel
        cycle
        :continuous="true"
        :show-arrows="false"
        hide-delimiter-background
        delimiter-icon="mdi-minus"
        
      >
        <v-carousel-item
          v-for="(item, i) in Listitem"
          :key="i"
          :src="require(`~/assets/images/${item.src}.jpg`)"
        ></v-carousel-item>
      </v-carousel>
        <!-- <swiper class="swiper" :options="swiperOption">
          <swiper-slide v-for="(item , i) in items" :key="i">
           <router-link to="#">
             <v-img :src="require(`~/assets/images/${item.src}.jpg`)" alt="carousel"></v-img>
           </router-link>
          </swiper-slide>
          <div slot="pagination" class="swiper-pagination"></div>
        </swiper> -->
    </div>
  </div>
</template>
<script>

export default {
  name: 'Carousel',
  props:['Listitem'],
  data() {
    return {

      //    swiperOption: {
      //     spaceBetween: 10,
      //     centeredSlides: true,
      //     autoplay: {
      //       delay: 500,
      //       disableOnInteraction: false
      //     },
      //     pagination: {
      //       el: '.swiper-pagination',
      //       clickable: true
      //     },
      //     loop: true,
      // },
    }
  },

  mounted() {

  },

  methods: {},
}
</script>

<style lang="scss" scoped>
.carousel{
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>