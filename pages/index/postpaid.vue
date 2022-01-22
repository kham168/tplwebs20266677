<template>
  <div id="package-section-index">
    <div class="mycontainer">
      <div class="title">
        <h3 class="text-title">{{ $t('Main.package.title') }}</h3>
        <router-link :to="{ name: 'packages' }">
          <span class="show-all"
            >{{ $t('More.more') }} <i class="far fa-angle-right"></i
          ></span>
        </router-link>
      </div>
      <div class="banner-image-shape">
        <v-img :src="require('@/assets/images/4g_tab.jpg')">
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
export default {
  name: 'Index',
  components: {
    Swiper,
    SwiperSlide,
    Packages
  },
  data() {
    return {
        DataPackages:[
            {
            title:'aaaa',
            image:'https://scontent.flpq1-1.fna.fbcdn.net/v/t39.30808-6/s960x960/272026250_4966771446677811_323861399053665582_n.jpg?_nc_cat=107&ccb=1-5&_nc_sid=8bfeb9&_nc_eui2=AeE_ZxQIkVS3bOOJ5CIHyUDbFoV4mcGVaF4WhXiZwZVoXp1al2o5zVNpGNosUzGeykZvL2h-SQWuxxsX8IclkhFE&_nc_ohc=o1XKHStTJssAX9JuPFy&tn=OjrKnrAfamZmPj2t&_nc_ht=scontent.flpq1-1.fna&oh=00_AT-bNsXrNXy1UACjzJ-M2CmENKhSbTaIg6m3sMiufX68xg&oe=61F166A3',
            slug:'aaaa'
            },
             {
            title:'aaaa',
            image:'https://scontent.flpq1-1.fna.fbcdn.net/v/t39.30808-6/s960x960/272026250_4966771446677811_323861399053665582_n.jpg?_nc_cat=107&ccb=1-5&_nc_sid=8bfeb9&_nc_eui2=AeE_ZxQIkVS3bOOJ5CIHyUDbFoV4mcGVaF4WhXiZwZVoXp1al2o5zVNpGNosUzGeykZvL2h-SQWuxxsX8IclkhFE&_nc_ohc=o1XKHStTJssAX9JuPFy&tn=OjrKnrAfamZmPj2t&_nc_ht=scontent.flpq1-1.fna&oh=00_AT-bNsXrNXy1UACjzJ-M2CmENKhSbTaIg6m3sMiufX68xg&oe=61F166A3',
            slug:'aaaa'
            },
             {
            title:'aaaa',
            image:'https://scontent.flpq1-1.fna.fbcdn.net/v/t39.30808-6/s960x960/272026250_4966771446677811_323861399053665582_n.jpg?_nc_cat=107&ccb=1-5&_nc_sid=8bfeb9&_nc_eui2=AeE_ZxQIkVS3bOOJ5CIHyUDbFoV4mcGVaF4WhXiZwZVoXp1al2o5zVNpGNosUzGeykZvL2h-SQWuxxsX8IclkhFE&_nc_ohc=o1XKHStTJssAX9JuPFy&tn=OjrKnrAfamZmPj2t&_nc_ht=scontent.flpq1-1.fna&oh=00_AT-bNsXrNXy1UACjzJ-M2CmENKhSbTaIg6m3sMiufX68xg&oe=61F166A3',
            slug:'aaaa'
            },
             {
            title:'aaaa',
            image:'https://scontent.flpq1-1.fna.fbcdn.net/v/t39.30808-6/s960x960/272026250_4966771446677811_323861399053665582_n.jpg?_nc_cat=107&ccb=1-5&_nc_sid=8bfeb9&_nc_eui2=AeE_ZxQIkVS3bOOJ5CIHyUDbFoV4mcGVaF4WhXiZwZVoXp1al2o5zVNpGNosUzGeykZvL2h-SQWuxxsX8IclkhFE&_nc_ohc=o1XKHStTJssAX9JuPFy&tn=OjrKnrAfamZmPj2t&_nc_ht=scontent.flpq1-1.fna&oh=00_AT-bNsXrNXy1UACjzJ-M2CmENKhSbTaIg6m3sMiufX68xg&oe=61F166A3',
            slug:'aaaa'
            },
             {
            title:'aaaa',
            image:'https://scontent.flpq1-1.fna.fbcdn.net/v/t39.30808-6/s960x960/272026250_4966771446677811_323861399053665582_n.jpg?_nc_cat=107&ccb=1-5&_nc_sid=8bfeb9&_nc_eui2=AeE_ZxQIkVS3bOOJ5CIHyUDbFoV4mcGVaF4WhXiZwZVoXp1al2o5zVNpGNosUzGeykZvL2h-SQWuxxsX8IclkhFE&_nc_ohc=o1XKHStTJssAX9JuPFy&tn=OjrKnrAfamZmPj2t&_nc_ht=scontent.flpq1-1.fna&oh=00_AT-bNsXrNXy1UACjzJ-M2CmENKhSbTaIg6m3sMiufX68xg&oe=61F166A3',
            slug:'aaaa'
            },
             {
            title:'aaaa',
            image:'https://scontent.flpq1-1.fna.fbcdn.net/v/t39.30808-6/s960x960/272026250_4966771446677811_323861399053665582_n.jpg?_nc_cat=107&ccb=1-5&_nc_sid=8bfeb9&_nc_eui2=AeE_ZxQIkVS3bOOJ5CIHyUDbFoV4mcGVaF4WhXiZwZVoXp1al2o5zVNpGNosUzGeykZvL2h-SQWuxxsX8IclkhFE&_nc_ohc=o1XKHStTJssAX9JuPFy&tn=OjrKnrAfamZmPj2t&_nc_ht=scontent.flpq1-1.fna&oh=00_AT-bNsXrNXy1UACjzJ-M2CmENKhSbTaIg6m3sMiufX68xg&oe=61F166A3',
            slug:'aaaa'
            },
        ],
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

  methods: {},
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
