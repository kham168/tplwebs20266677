<template>
  <div id="Activity-Item">
    <div class="carousel">
      <Carousel />
    </div>
    <section class="activity" v-if="empty">
      <div class="container">
        <!-- image -->
        <div class="image">
          <v-img
            v-for="(img, i) in image"
            :key="i"
            :src="img.image"
            :alt="Data.title"
            :title="Data.title"
          ></v-img>
        </div>

        <!-- title -->
        <div class="title">
          <h3>{{ Data.title }}</h3>
        </div>

        <!-- description -->
        <div class="description">
          <div class="subtitle">
            <h3>{{ $t('Activity.description') }}</h3>
          </div>

          <!-- content -->
          <div class="content" v-html="Data.description"></div>
        </div>

        <!-- end date -->
        <div class="d-flex justify-space-between mx-1">
          <span
            >{{ $t('Activity.endDate') }}:
            {{ $moment(endDate).format('DD/MM/YYYY') }}
          </span>
          <v-btn
            @click="$store.commit('SET_SHARE')"
            small
            rounded
            color="success"
          >
            share
            <v-icon x-small class="ml-2">fas fa-share</v-icon>
          </v-btn>
        </div>
      </div>
    </section>
    <Loading v-else />
    <SocialShare :title="Data.title" />
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'
import Loading from '../../components/Loading.vue'
import SocialShare from '../../components/Popup/Social-sharing.vue'
import { mapActions } from 'vuex'
export default {
  name: 'Activity',
  components: {
    Carousel,
    Loading,
    SocialShare,
  },
  layout: 'public',
  head() {
    return {
      title: this.Data.title,
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: this.Data.title,
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.Data.description,
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: this.seo_image,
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
      Data: {},
      empty: false,
      image: null,
      endDate: null,
      seo_image:null,
    }
  },
  created() {},

  mounted() {
    this.fatchData()
  },

  methods: {
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),
    async fatchData() {
      await this.$axios
        .get(`posts/slug/${this.$route.params.activity}`)
        .then((res) => {
          const data = res.data.data
          this.endDate = data.endDate
          if (this.$store.getters.locale == 'en') {
            this.Data = data.PostTrans[0]
            this.image = data.PostImageTrans
          } else {
            this.Data = data
            this.image = data.PostImages
          }
          this.empty = true
          this.seo_image = this.image[0].image
        })
        .catch((error) => {
          this.warning(this.$t('Notific.warning') + '' + error.response.status)
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.activity {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  .container {
    width: 800px;
    background-color: $white;
    .image {
      width: 100%;
      overflow: hidden;
      object-fit: cover;
      border-radius: 0.3rem;
    }
    .title {
      width: 100%;
      padding: 10px 5px;

      h3 {
        font-size: 18px;
        font-weight: 500;
        letter-spacing: 1.5px;
        color: $black;
      }
    }
    .description {
      width: 100%;
      padding: 0 5px;
      .subtitle {
        padding: 1rem 0;
        font-size: 16px;
        color: $black;
      }
      .content {
        font-size: 14px;
        font-weight: 500;
        color: $gray-dark;
      }
    }
  }
}

.text-center {
  width: 100%;
  height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}

@media (max-width: 768px) {
  .activity {
    width: 100%;
    margin: 1rem 0;
    .container {
      width: 100%;
    }
  }
}
</style>
