<template>
  <div>
    <section class="news-container">
      <v-row>
        <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
          <div class="container" v-if="empty">
            <div class="banner">
              <v-img
                v-for="(img, i) in images"
                :key="i"
                :src="img.image"
                :alt="$route.params.newsID"
              ></v-img>
            </div>
            <div class="title">
              <h3>
                {{ aNews.title }}
              </h3>
            </div>
            <div class="date-post">
              <span
                >{{ $t('News.Postdate') }}:
                {{ $moment(aNews.createdAt).format('DD/MM/YYYY') }}</span
              >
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
            <div class="description" v-html="aNews.description"></div>
          </div>
          <Loading v-else />
        </v-col>
        <v-col cols="12" xs="12" sm="12" md="4" xl="4" lg="4">
          <div class="content">
            <div class="card-News" v-for="(item, i) in News[0]" :key="i">
              <NewsCard :ListItem="item" />
            </div>
          </div>
        </v-col>
      </v-row>
    </section>
    <!-- <section class="Activity">
      <div class="title">
        <h3 class="text-title">{{ $t('Main.activity.title') }}</h3>
      </div>
      <div class="activity-content">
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
    </section> -->
    <SocialSharing :title="aNews.title" />
  </div>
</template>

<script>
import Activity from '@/components/Cards/Activity.vue'
import NewsCard from '@/components/Cards/NewsCard.vue'
import Loading from '../../components/Loading.vue'
import SocialSharing from '../../components/Popup/Social-sharing'
import { mapActions } from 'vuex'
export default {
  name: 'Newsid',
  components: {
    Activity,
    NewsCard,
    Loading,
    SocialSharing,
  },
  layout: 'public',
  data() {
    return {
      Activity: [
        {
          src: 'News3',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
        {
          src: 'News3',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
        },
        {
          src: 'News3',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
        },
        {
          src: 'News3',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
      ],
      Packages: [
        {
          src: 'package1',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
        },
        {
          src: 'package2',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
        },
        {
          src: 'package3',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
        },
        {
          src: 'package1',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
        },
      ],
      News: [],
      aNews: {},
      images: null,
      empty: false,
    }
  },
  created() {
    this.getNews()
    this.fatchNews()
  },

  mounted() {},

  methods: {
    ...mapActions({
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),
    async getNews() {
      await this.$axios
        .get(`posts/slug/${this.$route.params.newsID}`)
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data
            if (this.$store.getters.locale == 'en') {
              this.aNews = data.PostTrans[0]
              this.images = data.PostImageTrans
            } else {
              this.aNews = data
              this.images = data.PostImages
            }
          }
          this.empty = true
        })
        .catch((error) => {
          this.error(this.$t('Notific.warning') + ' ' + error.response.status)
        })
    },
    async fatchNews() {
      await this.$axios
        .get('posts-news-cli-limit')
        .then((res) => {
          if (res.status == 200) {
            if (res.data.data) {
              const data = res.data.data.map(item => item.Posts)
              this.News = data
            } else {
              this.empty = true
            }
          }
          this.Loading = true
        })
        .catch((error) => {
          if (error.response.status == 401) {
            this.empty = true
          }
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.news-container {
  .banner {
    width: 100%;
    overflow: hidden;
    object-fit: cover;
    border-radius: 0.3rem;
  }

  .title {
    width: 100%;
    padding: 0.5rem;
    h3 {
      font-size: 16px;
      font-weight: 500;
      color: $black;
    }
  }

  .date-post {
    width: 100%;
    padding: 0 0.5rem;

    span {
      font-size: 12px;
      font-weight: 500;
      margin-right: 1rem;
      color: $gray-dark;
    }
  }
  .description {
    width: 100%;
    padding: 2rem 0.5rem;
    font-size: 14px;
    font-weight: 500;
    line-height: 2;
    color: $gray-dark;
  }

  .content {
    width: 100%;
    background-color: $gray-light;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 1rem;
    gap: 2rem;

    .card-News {
      width: 100%;
    }
  }
}

.Activity,
.Package {
  width: 100%;
  background-color: $gray-light;
}

.Activity .title .text-title {
  width: 100%;
  padding: 1rem 0;
  font-size: 24px;
  font-weight: 500;
  color: $black;
}
.Package .title {
  width: 100%;
  padding: 1rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
