<template>
  <div id="package-section-index">
    <div class="mycontainer">
      <div class="title">
        <h3 class="text-title">{{ $t('Main.package.title') }}</h3>
        <router-link :to="{ name: 'packages-index' }">
          <span class="show-all"
            >{{ $t('More.more') }} <i class="far fa-angle-right"></i
          ></span>
        </router-link>
      </div>
       <Loading v-if="isLoading"/>
      <div class="banner-image-shape" v-else>
        <v-img :src="bg_image">
          <v-row>
              <v-col cols="12" sm="2" md="4" xl="4" lg="4"></v-col>
            <v-col cols="12" sm="10" md="8" xl="8" lg="8">
              <div class="content-slide">
                <swiper class="swiper" :options="swiperOption">
                  <swiper-slide v-for="(item,i) in DataPackages" :key="i">
                    <Packages :listItem="item" />
                  </swiper-slide>
                  <div class="swiper-pagination" slot="pagination"></div>
                </swiper>
              </div>
            </v-col>
          </v-row>
        </v-img>
      </div>
    </div>
  </div>
</template>

<script>
import Packages from '../../components/Cards/Package.vue'
import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
import 'swiper/css/swiper.css'
import Loading from '@/components/Loading.vue'
export default {
  name: 'Index',
  components: {
    Swiper,
    SwiperSlide,
    Packages,
    Loading
  },
  head() {
    return {
      title: 'Postpaid Package',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Postpaid Package',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ດາຕ້າແພັກເກັດ',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: '/Og_image.jpeg',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://tplus.la/postpaid',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
        },
        {
          hid: `keywords`,
          name: 'keywords',
          keywords:
            'Laos,Teen,lao digital,telecommunication,lao telco,data package in laos, internet package, Laos 3G, 4G, luk 7,ຫລັກ7, ໄວລຸ້ນ, ໂທລະຄົມ, ດິຈິຕອນ',
        },
      ],
      link: [
        {
          hid: 'canonical',
          rel: 'canonical',
          href: 'https://tplus.la/',
        },
      ],
    }
  },
  data() {
    return {
      isLoading:true,
      bg_image:null,
        DataPackages:[],
        swiperOption: {
           autoplay: {
            delay: 4500,
            disableOnInteraction: false
          },
          breakpoints: {
          1024: {
            slidesPerView: 3,
            slidesPerGroup: 3,
            spaceBetween: 20,
            centeredSlides: this.centeredSlides,
          },
          768: {
            slidesPerView: 2,
            slidesPerGroup: 2,
            spaceBetween: 20,
          },
          640: {
            slidesPerView: 2,
            slidesPerGroup: 2,
            spaceBetween: 20,
          },
          320: {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 10,
          },
        },
          pagination: {
            el: '.swiper-pagination',
            clickable: true
          }
        }
    }
  },

  mounted() {},

  methods: {
   async fethchDataPackages(){
       this.isLoading = true;
       await this.$axios.get('home').then((res)=>{
         if(res.status == 200){
           const data = res.data.data[0].packages[1].postpaid
           this.bg_image = data.image
           this.getPackages(data.NewPackages)
         }
         this.isLoading = false;
       }).catch((error)=>{
         this.isLoading = false;
         console.log(error);
       })
    },
     getPackages(data){
      var obj =[]
      if(this.$store.getters.locale == 'en'){
        for (const i in data) {
           obj[i]={
             title:data[i].NewPackageTrans.find(item => item.name).name,
             image:data[i].NewPackageTrans.find(item => item.image).image,
             slug:data[i].NewPackageTrans.find(item => item.slug).slug
           }
        }
      }else{
       for (const i in data) {
           obj[i]={
             title:data[i].name,
             image:data[i].image,
             slug:data[i].slug
           }
        }
      }
      this.DataPackages = obj;
    }
  },

  created() {
    this.fethchDataPackages();
  },
  
}
</script>

<style lang="scss" scoped>
.mycontainer {
  width: 100%;
  background-color: $white;
  padding: 0;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    font-size: 24px;
    font-weight: 500;
  }

  .banner-image-shape {
    width: 100%;
    background-color: rgb(182, 178, 178);
    border-radius: 10px 10px 50px 0px;
    overflow: hidden;
    object-fit: contain;

    .content-slide{
        width: 100%;
        padding: 20px 15px;
    }
  }
}
</style>
