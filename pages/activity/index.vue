<template>
  <div id="Index">
    <div class="carousel">
      <Carousel />
    </div>
    <section class="activity section-Item">
      <div class="title">
        <h3>{{ $t('Main.activity.title') }}</h3>
      </div>
      <div class="activity-content Item" v-if="acloading">
        <v-row>
          <v-col
            v-for="(item, i) in Activity"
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
      <Loading v-else />
      <Empty v-show="acNoData" />
    </section>
    <section class="promotion section-Item">
      <div class="title">
        <h3>{{ $t('Main.promotion') }}</h3>
      </div>
      <div class="promotion-content Item" v-if="loading">
        <v-row>
          <v-col
            v-for="(item, i) in Promotions"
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
      <Loading v-else />
      <Empty v-show="Promotions.length == 0" />
    </section>
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'
import Activity from '../../components/Cards/Activity.vue'
import Empty from '../../components/DataEmpty.vue'
import Loading from '../../components/Loading.vue'
export default {
  name: 'Index',
  components: {
    Carousel,
    Activity,
    Empty,
    Loading,
  },
  layout: 'public',
  head() {
    return {
      title: 'Activties & Promotions',
      meta: [
      {
        hid: 'og:title',
        property: 'og:title',
        content: 'Activties and Promotions',
      },
      {
        hid: 'og:description',
        property: 'og:description',
        content: 'ກິດຈະກຳ ແລະ ໂປຣໂມຊັນ',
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
        content: 'https://tplus.la/activity'
      },
      {
        property: 'og:locale',
        content: 'en',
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
      Activity: [],
      Promotions: [],
      noData: false,
      loading: false,
      acloading: false,
      acNoData: false,
    }
  },
  created() {
    this.fatchDataPromotion()
    this.fatchDataActivity()
  },

  mounted() {},

  methods: {
    async fatchDataPromotion() {
      await this.$axios
        .get('posts-promotion-cli')
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data
            const obj = []
            if (data.length > 0) {
              this.noData = false
              if (this.$store.getters.locale == 'en') {
                const arr = data.find((item) => item.Posts).Posts
                for (const i in arr) {
                  obj[i] = {
                    title: arr[i].PostTrans.find((item) => item.title).title,
                    slug: arr[i].PostTrans.find((item) => item.slug).slug,
                    image: arr[i].PostImageTrans.find((item) => item.image)
                      .image,
                  }
                }
              } else {
                const arr = data.find((item) => item.Posts).Posts
                for (const i in arr) {
                  obj[i] = {
                    title: arr[i].title,
                    slug: arr[i].slug,
                    image: arr[i].PostImages.find((item) => item.image).image,
                  }
                }
              }
            } else {
              this.noData = true
            }

            this.Promotions = obj
          }
          this.loading = true
        })
        .catch((error) => {
          this.loading = true
          if (error.response.status == 401) {
            this.noData = true
          }
        })
    },
    async fatchDataActivity() {
      await this.$axios
        .get('posts-event-cli')
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data.find((item) => item.Posts).Posts
            if (!data.length == 0) {
              this.acNoData = false
              if (this.$store.getters.locale == 'en') {
                const arr = data
                for (const i in arr) {
                  this.Activity[i] = {
                    title: arr[i].PostTrans.find((item) => item.title).title,
                    slug: arr[i].PostTrans.find((item) => item.slug).slug,
                    image: arr[i].PostImageTrans.find((item) => item.image)
                      .image,
                  }
                }
              } else {
                const arr = data
                for (const i in arr) {
                  this.Activity[i] = {
                    title: arr[i].title,
                    slug: arr[i].slug,
                    image: arr[i].PostImages.find((item) => item.image).image,
                  }
                }
              }
            } else {
              this.acNoData = true
            }
          }
          this.acloading = true
        })
        .catch((error) => {
          console.log(error)
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.section-Item {
  width: 100%;
  margin: 1rem 0;
  .title {
    width: 100%;
    padding: 1rem 0;
    h3 {
      font-size: 24px;
      font-weight: 500;
      color: $black;
    }
  }
  .Item {
    width: 100%;
    padding: 1rem 0;
  }
}

.promotion {
  width: 100%;
  background-color: $gray-light;
}
</style>
