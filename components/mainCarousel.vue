<template>
  <div id="Main-Carousel">
    <swiper class="swiper" :options="swiperOption">
      <swiper-slide v-for="(item, i) in Banners" :key="i">
        <a :href="item.link" target="_blank">
          <div class="banner">
            <!-- w 1280 h 350 -->
            <v-img
              :src="item.image"
              :alt="item.banName"
              :lazy-src="require('@/assets/images/banner-lazy.png')"
            ></v-img>
          </div>
        </a>
      </swiper-slide>
      <div class="swiper-pagination" slot="pagination"></div>
    </swiper>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
import 'swiper/css/swiper.css'
export default {
  name: 'Maincarousel',
  components: {
    Swiper,
    SwiperSlide,
  },
  props: ['Banner'],
  data() {
    return {
      Banners: [],
      swiperOption: {
        spaceBetween: 20,
        centeredSlides: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
      },
    }
  },

  created() {
    this.fatchBanner()
  },
  mounted() {},
  computed: {
    banners() {
      return this.Banners.map((item) => item.BanImages)
    },
  },
  methods: {
    async fatchBanner() {
      await this.$axios
        .get('banner')
        .then((res) => {
          if (res.status == 200) {
            if(this.$store.getters.locale == 'en'){
              this.Banners = res.data.data.map(item => item.BannerTrans[0])
            }else{
              this.Banners = res.data.data
            }
          }
        })
        .catch((error) => {
          console.log(error)
        })
    },
  },
}
</script>

<style  scoped>
.banner {
  width: 100%;
  height: 350px;
  object-fit: cover;
}

@media (max-width:768px) {
  .banner{
    width: 100%;
    height: 100%;
  }
}
</style>