<template>
  <div id="Packages-page">
    <div class="home-container">
      <Carousel />
    </div>
    <section class="package-container">
      <div class="prepaid-container">
        <h3 v-show="$store.getters['user/isAuth'] == null">
          {{ $t('Packages.category') }}
        </h3>
        <div v-show="$store.getters['user/isAuth'] == null" class="categories">
          <v-row>
            <v-col cols="12">
              <div class="chip-container text-center">
                <v-chip-group
                  mandatory
                  active-class="text-center"
                  center-active
                >
                  <v-chip
                    :class="{ isActive: item.detail == active, Chips }"
                    @click="isActive(item.detail, item.id)"
                    link
                    v-for="(item, i) in Categories"
                    :key="i"
                    >{{ item.detail }}</v-chip
                  >
                </v-chip-group>
              </div>
            </v-col>
          </v-row>
        </div>
        <div class="card-header">
          <h3>{{ active }}</h3>
        </div>
        <Loading v-if="loading" />
        <div class="packages-container" v-else>
          <v-row>
            <v-col
              v-for="(item, i) in historyList"
              :key="i"
              cols="12"
              xs="6"
              sm="6"
              md="3"
              xl="3"
              lg="3"
            >
              <myPackages :listItem="item" />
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
        <Empty v-show="noData" />
      </div>
    </section>
    <!-- <section class="Activities">
      <div class="header">
        <div class="title">
          <h4>{{$t('Main.activity.title')}}</h4>
        </div>
        <div class="show-all">
          <router-link :to="{name:'Activity'}">
            <span class="show-all"
              >{{ $t('More.more') }} <i class="far fa-angle-right"></i
            ></span>
          </router-link>
        </div>
      </div>
      <div class="content">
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
import Carousel from '../../components/mainCarousel.vue'
import Activity from '../../components/Cards/Activity.vue'
import myPackages from '../../components/Cards/Package.vue'
import Loading from '../../components/Loading.vue'
import Empty from '../../components/DataEmpty.vue'
export default {
  name: 'Packages',
  components: {
    Carousel,
    Activity,
    myPackages,
    Loading,
    Empty,
  },
  layout: 'public',
  data() {
    return {
      active: 'ແພັກເກັດແນະນຳ',
      Chips: 'Chips',
      loading: true,
      noData: false,
      page: 1,
      listCount: 0,
      pageSize: 8,
      historyList: [],
      DataPackages: [],
      Activity: [],
      Categories: [],
    }
  },
  created() {
    this.fetchDataPackage()
    this.getCategories()
  },

  mounted() {},
  computed: {
    pages() {
      if (this.pageSize == null || this.listCount == null) return 0
      return Math.ceil(this.listCount / this.pageSize)
    },
  },
  methods: {
    async isActive(text, id) {
      this.active = text
      if (this.$store.getters['user/isAuth'] == null) {
        this.loading = true
        await this.$axios
          .get(`simType/${id}/packages`)
          .then((res) => {
            if (res.status == 200) {
              const data = res.data.data.newPackages
              var obj = []
              if (data.length > 0) {
                this.noData = false
                if (this.$store.getters.locale == 'en') {
                  for (const i in data) {
                    obj[i] = {
                      title: data[i].en_name,
                      slug: data[i].id,
                      image: data[i].image,
                    }
                  }
                } else {
                  for (const i in data) {
                    obj[i] = {
                      title: data[i].la_name,
                      slug: data[i].id,
                      image: data[i].image,
                    }
                  }
                }
              } else {
                this.noData = true
              }
              this.DataPackages = obj
              this.initPage()
              this.Updatepage(this.page)
            }
            this.loading = false
          })
          .catch((error) => {
            this.loading = false
            if (error.response.status == 401) {
              this.noData = true
            }
          })
      }
    },
    fetchDataPackage() {
      if (this.$store.getters['user/isAuth']) {
        this.getPackagesAfterLoggined('packages-list')
      } else {
        this.getPackagesBeforeLoggin('packages')
      }
    },
    async getPackagesBeforeLoggin(api) {
      await this.$axios
        .get(api)
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data
            var obj = []
            if (data.length > 0) {
              this.noData = false
              if (this.$store.getters.locale == 'en') {
                for (const i in data) {
                  obj[i] = {
                    title: data[i].en_name,
                    slug: data[i].id,
                    image: data[i].image,
                  }
                }
              } else {
                for (const i in data) {
                  obj[i] = {
                    title: data[i].la_name,
                    slug: data[i].id,
                    image: data[i].image,
                  }
                }
              }
            } else {
              this.noData = false
            }
            this.DataPackages = obj
            this.initPage()
            this.Updatepage(this.page)
          }
          this.loading = false
        })
        .catch((error) => {
          this.loading = false
          if (error.response.status == 401) {
            this.noData = true
          }
        })
    },
    async getPackagesAfterLoggined(api) {
      this.loading = true
      await this.$axios
        .get(api)
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data.newPackages
            var obj = []
            if (data.length > 0) {
              this.noData = false
              if (this.$store.getters.locale == 'en') {
                for (const i in data) {
                  obj[i] = {
                    title: data[i].en_name,
                    slug: data[i].id,
                    image: data[i].image,
                  }
                }
              } else {
                for (const i in data) {
                  obj[i] = {
                    title: data[i].la_name,
                    slug: data[i].id,
                    image: data[i].image,
                  }
                }
              }
            } else {
              this.noData = true
            }
            this.DataPackages = obj
            this.initPage()
            this.Updatepage(this.page)
          }
          this.loading = false
        })
        .catch((error) => {
          this.loading = false
          if (error.response.status == 401) {
            this.noData = true
          }
        })
    },
    initPage() {
      this.listCount = this.DataPackages.length
      if (this.listCount < this.pageSize) {
        this.historyList = this.DataPackages
      } else {
        this.historyList = this.DataPackages.slice(0, this.pageSize)
      }
    },
    Updatepage(pageIndex) {
      let start = (pageIndex - 1) * this.pageSize
      let end = pageIndex * this.pageSize
      this.historyList = this.DataPackages.slice(start, end)
      this.page = pageIndex
    },

    async getCategories() {
      await this.$axios
        .get('sim-Types')
        .then((res) => {
          if (res.status == 200) {
            this.Categories = res.data.data
          }
        })
        .catch((error) => {
          console.log(error)
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.pagination {
  width: 100%;
  padding: 1rem 0;
}
.categories {
  width: 100%;
  padding: 1rem 0;

  .chip-container {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    .Chips {
      color: $black;
      padding: 1.3rem 2rem;
      border-radius: 50px;
      background-color: $white;
      border: 1.5px solid $black;
      margin: 0 1rem;
    }

    .isActive {
      padding: 1.3rem 2rem;
      border-radius: 50px;
      background-color: $primary-color;
      color: $black;
      margin: 0 1rem;
       border: 1.5px solid $primary-color;
    }

    .theme--light.v-chip--active:hover::before,
    .theme--light.v-chip--active::before {
      opacity: 0;
    }
  }
}
.card-header {
  width: 100%;
  padding: 1rem 0;
}
.packages-container {
  width: 100%;
  padding: 1rem 0;
}
.Activities {
  width: 100%;
  background-color: $gray-light;

  .header {
    width: 100%;
    text-align: center;
    display: flex;
    justify-content: space-between;
    padding: 1rem 0;
  }

  .content {
    width: 100%;
    padding: 1rem 0;
  }
}
</style>
