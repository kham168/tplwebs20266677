<template>
  <div id="Home-page">
    <!-- Banner -->
    <div class="sectionItem home-container">
      <Banner />
    </div>
    <!-- end -->
        <section class="mb-5">
            <Policy />
        </section>
    <!-- Main Menu -->
    <section class="sectionItem menu-card">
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
      <PackagesSection v-if="$store.getters['user/isAuth'] == null" />
      <div class="package-content" v-else>
        <NormalSectionPackage />
      </div>
    </section>
    <!-- end -->
    <!-- Activity -->
    <section
      class="sectionItem activity-section"
      :style="{ order: topping.activity }"
      v-if="DataActivity.length > 0"
    >
      <div class="title">
        <h3 class="text-title">{{ $t('Main.activity.title') }}</h3>
        <router-link :to="{ name: 'activity' }">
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
      v-if="DataPromotions.length > 0"
    >
      <div class="title">
        <h3 class="text-title">{{ $t('Main.promotion') }}</h3>
        <router-link :to="{ name: 'activity' }">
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
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <!--end-->
    <section class="chat-button">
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
import PackagesSection from '../components/Sections/packageSection.vue'
import NormalSectionPackage from '../components/Sections/NormalSection.vue'
import Policy from '../components/Popup/Privacy_Policy.vue'
import { mapActions } from 'vuex'
export default {
  name: 'Home',
  components: {
    Policy,
    Banner,
    CardMenu,
    Packages,
    Chatbutton,
    Activity,
    PackagesSection,
    NormalSectionPackage,
},
  layout: 'public',
  head() {
    return {
      title: 'Home',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'ໜ້າຫຼັກ',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'TPLUS Teen People Like Us',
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
          content: 'https://tplus.la/',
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
      DataPackages: [],
      topping: {
        package: 1,
        activity: 2,
        promotion: 3,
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
  mounted() {},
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
          if (res) {
            var data = res.data.data
            this.DataHome = data
            this.getPromotion()
            this.getActivity()
            this.topping = {
              package: data.map((item) => item.priority)[0],
              activity: data.map((item) => item.priority)[1],
              promotion: data.map((item) => item.priority)[2],
            }
          }
        })
        .catch((error) => {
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
        const arr = acivity.activities.find((item) => item.Posts).Posts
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
        const arr = promotion.promotions.find((item, i) => item.Posts).Posts
        for (const i in arr) {
          obj[i] = {
            title: arr[i].PostTrans.find((item) => item.title).title,
            slug: arr[i].PostTrans.find((item) => item.slug).slug,
            image: arr[i].PostImageTrans.find((item) => item.image).image,
          }
        }
      } else {
        const arr = promotion.promotions.find((item) => item.Posts).Posts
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
    .text-title {
      font-size: 24px;
      color: $black;
      font-weight: 500;
    }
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

    .text-title {
      font-size: 24px;
      color: $black;
      font-weight: 500;
    }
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
