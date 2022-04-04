<template>
  <div id="News-Activity">
    <section class="news-activity">
      <div class="news-container">
        <div class="title">
          <h3>{{ $t('News.title') }}</h3>
        </div>
        <div class="news-content" v-if="Loading">
          <v-row>
            <v-col
              v-for="(item, i) in historyList[0]"
              :key="i"
              cols="12"
              xs="12"
              sm="12"
              md="4"
              xl="4"
              lg="4"
            >
              <NewsCard :ListItem="item" />
            </v-col>
          </v-row>
          <div class="pagination" v-show="listCount > pageSize">
            <v-pagination
              v-model="page"
              :length="pages"
              circle
              @input="Updatepage"
            >
            </v-pagination>
          </div>
        </div>
        <Loading v-else />
        <Empty v-show="empty" />
      </div>
    </section>
    <!-- <section class="Activity">
      <div class="activity-title">
        <h3>{{ $t('Main.activity.title') }}</h3>
        <router-link to="#">
          <span class="show-all"
            >{{ $t('More.more') }} <i class="far fa-angle-right"></i
          ></span>
        </router-link>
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
  </div>
</template>

<script>
import NewsCard from '@/components/Cards/NewsCard.vue'
import Activity from '@/components/Cards/Activity.vue'
import Empty from '../../components/DataEmpty.vue'
import Loading from '../../components/Loading.vue'
export default {
  name: 'News',
  components: {
    NewsCard,
    Activity,
    Empty,
    Loading,
  },
  layout: 'public',
  head() {
    return {
      title: 'News',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'TPLUS News',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ຂ່າວສານຈາກ TPLUS',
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
          content: 'https://tplus.la/news',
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
      News: [],
      empty: false,
      Loading: false,
      page: 1,
      listCount: 0,
      pageSize: 6,
      historyList: [],
      Activity: [
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
        {
          src: 'News1',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
        },
        {
          src: 'News1',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
        },
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
      ],
    }
  },
  created() {
    this.fatchNews()
  },

  mounted() {},
  computed: {
    pages() {
      if (this.pageSize == null || this.listCount == null) return 0
      return Math.ceil(this.listCount / this.pageSize)
    },
  },
  methods: {
    async fatchNews() {
      await this.$axios
        .get('posts-news-cli')
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data.map((item, i) => item.Posts)
            if (data[0].length > 0) {
              this.News = data
              this.initPage()
              this.Updatepage(this.page)
            } else {
              this.empty = true
            }
          }
          this.Loading = true
        })
        .catch((error) => {
          if (error.response.status == 401) {
            this.empty = true
          } else {
          }
        })
    },
    initPage() {
      this.listCount = this.News.length
      if (this.listCount < this.pageSize) {
        this.historyList = this.News
      } else {
        this.historyList = this.News.slice(0, this.pageSize)
      }
    },
    Updatepage(pageIndex) {
      let start = (pageIndex - 1) * this.pageSize
      let end = pageIndex * this.pageSize
      this.historyList = this.News.slice(start, end)
      this.page = pageIndex
    },
  },
}
</script>

<style lang="scss" scoped>
.news-activity {
  .news-container {
    .title {
      width: 100%;
      padding: 2rem 0;
      font-size: 16px;
      font-weight: 500;
    }
  }
}
.Activity {
  width: 100%;
  background-color: $gray-light;
  padding: 2rem 3rem;

  .activity-title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 500;
  }

  .activity-content {
    width: 100%;
    padding: 1rem 0;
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
  .Activity {
    width: 100%;
    padding: 1rem;
  }
}
</style>
