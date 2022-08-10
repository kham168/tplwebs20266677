<template>
  <div id="Search-page">
    <section class="search-page">
      <div class="search-box">
        <div class="search">
          <v-text-field
            :label="$t('Search.search')"
            rounded
            single-line
            hide-details
            v-model="searchText"
          ></v-text-field>
          <v-btn @click.prevent="SearchData" x-large icon>
            <v-icon color="yellow">fas fa-search</v-icon>
          </v-btn>
        </div>
      </div>
      <Loading v-if="loading" />
      <div class="search-view" v-show="noData">
        <div class="image">
          <v-img
            :src="require('@/assets/images/search.svg')"
            alt="search"
          ></v-img>
        </div>
      </div>
    </section>
    <section class="packages" v-if="hasPackage">
      <div class="header">
        <div class="title">
          <h3>{{ $t('Main.package.title') }}</h3>
        </div>
      </div>
      <div class="content">
        <v-row>
          <v-col
            v-for="(item, i) in DataPackages"
            :key="i"
            cols="12"
            sm="12"
            md="3"
            xl="3"
            lg="3"
          >
            <myPackage :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <section class="News" v-if="hasNews">
      <div class="header">
        <div class="title">
          <h3>{{ $t('News.title') }}</h3>
        </div>
      </div>
      <div class="content">
        <v-row>
          <v-col
            v-for="(item, i) in DataNews[0]"
            :key="i"
            cols="12"
            sm="12"
            md="4"
            xl="4"
            lg="4"
          >
            <NewsCard :ListItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <section class="activity" v-if="hasActivity">
      <div class="header">
        <div class="title">
          <h3>{{ $t('Main.activity.title') }}</h3>
        </div>
      </div>
      <div class="content">
        <v-row>
          <v-col
            v-for="(item, i) in DataActivity"
            :key="i"
            cols="12"
            sm="12"
            md="3"
            xl="3"
            lg="3"
          >
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
</template>

<script>
import Loading from '../../components/Loading.vue'
import myPackage from '../../components/Cards/Package.vue'
import NewsCard from '../../components/Cards/NewsCard.vue'
import Activity from '../../components/Cards/Activity.vue'
export default {
  name: 'Search',
  components: {
    Loading,
    myPackage,
    NewsCard,
    Activity,
  },
  layout: 'public',
  head() {
    return {
      title: 'Search',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Search',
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
          content: 'https://tplus.la/search',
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
      loading: false,
      searchText: null,
      noData: true,
      DataPackages: [],
      hasPackage: false,
      hasNews: false,
      hasActivity: false,
      DataActivity: [],
      DataNews: [],
    }
  },
  watch: {},
  mounted() {},

  methods: {
    async SearchData() {
      if (this.searchText) {
        this.loading = true
        await this.$axios
          .get(`search`, { params: { filter: this.searchText } })
          .then((res) => {
            if (res.status == 200) {
              console.log(res.data.data);
              const packages = res.data.data.find(
                (item) => item.packages
              ).packages
              const activity = res.data.data.find(
                (item) => item.activities
              ).activities
              const news = res.data.data.find((item) => item.news).news
              if (
                news.length == 0 &&
                activity.length == 0 &&
                packages.length == 0
              ) {
                this.noData = true
                this.DataPackages = []
                this.DataActivity = []
                this.DataNews = []
                this.hasPackage = false
                this.hasNews = false
                this.hasActivity = false
              } else {
                this.noData = false
                this.getPackage(packages)
                this.getNews(news)
                this.getActivity(activity)
              }
            }
            this.loading = false
          })
          .catch((error) => {
            if (error.response.status == 401) {
              this.noData = true
              this.DataPackages = []
              this.DataActivity = []
              this.DataNews = []
              this.hasPackage = false
              this.hasNews = false
              this.hasActivity = false
            }
          })
      } else {
        this.noData = true
        this.DataPackages = []
        this.DataActivity = []
        this.DataNews = []
        this.hasPackage = false
        this.hasNews = false
        this.hasActivity = false
      }
    },
    getPackage(data) {
      const obj = []
      if (data.length > 0) {
        this.hasPackage = true
        if (this.$store.getters.locale == 'en') {
          for (const key in data) {
            obj[key] = {
              title: data[key].en_name,
              slug: data[key].id,
              image: data[key].image,
            }
          }
        } else {
          for (const key in data) {
            obj[key] = {
              title: data[key].la_name,
              slug: data[key].id,
              image: data[key].image,
            }
          }
        }
      } else {
        this.hasPackage = false
      }
      this.DataPackages = obj
    },
    getNews(data) {
      if (data.length > 0) {
        this.hasNews = true
        this.DataNews = data.map((item, i) => item.Posts)
      } else {
        this.hasNews = false
      }
    },
    getActivity(data) {
      const obj = []
      if (data.length > 0) {
        this.hasActivity = true
        if (this.$store.getters.locale == 'en') {
          const arr = data.find((item) => item.Posts).Posts
          for (const i in arr) {
            obj[i] = {
              title: arr[i].PostTrans.find((item) => item.title).title,
              slug: arr[i].PostTrans.find((item) => item.slug).slug,
              image: arr[i].PostImageTrans.find((item) => item.image).image,
            }
          }
        } else {
          const arr = data.find((item) => item.Posts).Posts
          for (const i in arr) {
            obj[i] = {
              title: arr[i].title,
              image: arr[i].PostImages.find((item) => item.image).image,
              slug: arr[i].slug,
            }
          }
        }
      } else {
        this.hasActivity = false
      }

      this.DataActivity = obj
    },
  },
}
</script>

<style lang="scss" scoped>
.search-page {
  width: 100%;
  background-color: $white;

  .search-box {
    width: 100%;
    padding: 1rem 0;
    display: flex;
    justify-content: center;
    align-items: center;

    .search {
      width: 60%;
      display: flex;
      align-items: center;
      border: 1.5px solid $primary-color;
      border-radius: 50px;
      padding: 0 5px;
    }
  }
  .search-view {
    width: 100%;
    height: 500px;
    display: flex;
    justify-content: center;
    align-items: center;

    .image {
      width: 250px;
      height: 250px;
      overflow: hidden;
      object-fit: cover;
    }
  }
}

.v-text-field {
  padding-top: 0 !important;
  margin-top: 0 !important;
}

.header {
  width: 100%;
  padding: 2rem 0;
}

@media (max-width: 768px) {
  .search-page {
    .search-box {
      .search {
        width: 80%;
      }
    }
  }
}
</style>