<template>
  <div id="Home-page">
    <!-- Banner -->
    <div class="sectionItem home-container" :style="{ order: topping.banner }">
      <Banner />
    </div>
    <!-- end -->

    <!-- Main Menu -->
    <section class="sectionItem menu-card" :style="{ order: topping.mainmenu }">
      <div class="menu-content">
        <CardMenu :items="item" v-for="(item, i) in $t('MainMenu')" :key="i" />
      </div>
    </section>
    <!-- end -->

    <!-- Package -->
    <section
      class="sectionItem package-section"
      :style="{ order: topping.package }"
    >
      <div class="title">
        <h3 class="text-title">{{ $t('Main.package.title') }}</h3>
        <router-link :to="{ name: 'Packages' }">
          <span class="show-all"
            >{{ $t('More.more') }} <i class="far fa-angle-right"></i
          ></span>
        </router-link>
      </div>
      <div class="package-content">
        <v-row>
          <v-col
            v-for="(item, i) in DataPackages"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Packages :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <!-- end -->
    <!-- <section class="sectionItem Sim-Card">
      <div class="title">
        <h3 class="text-title">{{$t('Main.simcard.title')}}</h3>
      </div>
      <div class="package-content">
       <SIMCard :ImageList="ImageList"/>
      </div>
    </section> -->
    <!-- Activity -->
    <section
      class="sectionItem activity-section"
      :style="{ order: topping.activity }"
    >
      <div class="title">
        <h3 class="text-title">{{ $t('Main.activity.title') }}</h3>
        <router-link :to="{ name: 'Activity' }">
          <span class="show-all"
            >{{ $t('More.more') }} <i class="far fa-angle-right"></i
          ></span>
        </router-link>
      </div>
      <div class="activity-content">
        <v-row>
          <v-col
            v-for="(item, i) in DataActivity"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <!--end-->
    <!-- Promotions -->
    <section
      class="sectionItem promotion"
      :style="{ order: topping.promotion }"
    >
      <div class="title">
        <h3 class="text-title">{{ $t('Main.promotion') }}</h3>
        <router-link :to="{ name: 'Activity' }">
          <span class="show-all"
            >{{ $t('More.more') }} <i class="far fa-angle-right"></i
          ></span>
        </router-link>
      </div>
      <div class="activity-content">
        <v-row>
          <v-col
            v-for="(item, i) in DataPromotions"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Activity :listItem="item"/>
          </v-col>
        </v-row>
      </div>
    </section>
    <!--end-->
    <section class="chat-button" style="order: 6">
      <Chatbutton />
    </section>
  </div>
</template>

<script>
import Banner from '@/components/mainCarousel.vue'
import CardMenu from '@/components/Cards/CardMenu.vue'
import Packages from '@/components/Cards/Package.vue'
import Chatbutton from '../components/Chat/buttonChat.vue'
import Activity from '../components/Cards/Activity.vue'
import { mapActions } from 'vuex'
export default {
  name: 'Home',
  components: {
    Banner,
    CardMenu,
    Packages,
    Chatbutton,
    Activity,
  },
  layout: 'public',
  data() {
    return {
      DataPackages: [],
      topping: {
        banner: 1,
        mainmenu: 2,
        package: 3,
        activity: 4,
        promotion: 5,
      },
      DataPackages: [],
      DataActivity: [],
      DataPromotions: [],
      DataHome: [],
    }
  },
  created() {
   this.fatchHomeData()
  },
  mounted() {
     
  },
  computed: {},
  methods: {
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),
    async fatchHomeData() {
      await this.$axios
        .get('home')
        .then((res) => {
          if (res.status == 200) {
            var data = res.data.data
            this.DataHome = data
            this.getPromotion();
            this.getActivity();
            this.getPackages();
          }
        })
        .catch((error) => {
          console.log(error)
          this.error(this.$t('Notific.error') + '' + error.response.status)
        })
    },
    getActivity() {
      const acivity = this.DataHome.find((item) => item.activities)
      var obj = []
      if (this.$store.getters.locale == 'en') {
        const arr = acivity.activities.find((item, i) => item.Posts).Posts
        for (const i in arr) {
          obj[i] = {
            title: arr[i].PostTrans.find((item) => item.title).title,
            slug: arr[i].PostTrans.find((item) => item.slug).slug,
            image: arr[i].PostImageTrans.find((item) => item.image).image,
          }
        }
      } else {
        const arr = acivity.activities.find(item => item.Posts).Posts
        for (const i in arr) {
          obj[i] = {
            title: arr[i].title,
            image: arr[i].PostImages.find((item) => item.image).image,
            slug: arr[i].slug,
          }
        }
      }
      this.DataActivity = obj
    },
    getPromotion() {
      const promotion = this.DataHome.find((item) => item.promotions)
            var obj = []
            if (this.$store.getters.locale == 'en') {
              const arr = promotion.promotions.find(
                (item, i) => item.Posts
              ).Posts
              for (const i in arr) {
                obj[i] = {
                  title: arr[i].PostTrans.find((item) => item.title).title,
                  slug: arr[i].PostTrans.find((item) => item.slug).slug,
                  image: arr[i].PostImageTrans.find((item) => item.image).image,
                }
              }
            } else {
              const arr = promotion.promotions.Posts
              for (const i in arr) {
                obj[i] = {
                  title: arr[i].title,
                  image: arr[i].PostImages.find((item) => item.image).image,
                  slug: arr[i].slug,
                }
              }
            }

            this.DataPromotions = obj
    },
    getPackages(){
      const data = this.DataHome.find(item => item.packages).packages
      var obj =[]
      if(this.$store.getters.locale == 'en'){
        for (const i in data) {
           obj[i]={
             title:data[i].en_name,
             image:data[i].image,
             slug:data[i].id
           }
        }
      }else{
       for (const i in data) {
           obj[i]={
             title:data[i].la_name,
             image:data[i].image,
             slug:data[i].id
           }
        }
      }
      this.DataPackages = obj;
    }
  },
}
</script>

<style lang="scss" scoped>
// ************* topping ************

#Home-page {
  width: 100%;

  -ms-box-orient: horizontal;
  display: -webkit-box;
  display: -moz-box;
  display: -ms-flexbox;
  display: -moz-flex;
  display: -webkit-flex;
  display: flex;
  flex-direction: column;
}

// ************** end ****************

.menu-card {
  width: 100%;
  height: 100%;
  background-image: url('~/assets/images/bg-menu-title.svg');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  overflow: hidden;
  background-color: $primary-color;
  padding: 3rem 0;

  .menu-content {
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 2rem;
  }
}

.package-section {
  width: 100%;
  background-color: $white;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    font-size: 18px;
    font-weight: 500;
  }
  .package-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.activity-section {
  width: 100%;
  background-color: $white;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0;
  }
  .activity-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.promotion {
  width: 100%;
  background-color: $gray-light;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0;
  }
  .activity-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.Sim-Card {
  width: 100%;
  background-color: $gray-light;
  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .package-content {
    width: 100%;
    padding: 1rem 0;
  }
}

.text-title {
  font-size: 20px;
  font-weight: 500;
  color: $black;
}
</style>
