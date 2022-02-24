<template>
  <div id="Packages-page">
    <div class="home-container">
      <Carousel />
    </div>
    <section class="package-container">
      <Tab :tabs="$t('Packages.all-packages.tab')" v-if="$store.getters['user/isAuth'] == null"/>
      <div class="table" v-else>
         <Loading v-if="loading"/>
         <SimpleTable :active="active" :DataPackages="DataPackages" v-else v-show="DataPackages.length > 0"/>
          <Empty v-show="DataPackages.length==0"/>
      </div>
    </section>
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'
import Tab from '../../components/Tab.vue'
import SimpleTable from '@/components/Sections/simple-table.vue'
import Loading from '@/components/Loading.vue'
import Empty from '../../components/DataEmpty.vue'
export default {
  name: 'Packages',
  components: {
    Carousel,
    Tab,
    SimpleTable,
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
      DataPackages: []
    }
  },
  created() {
    this.fetchDataPackage()
  },

  mounted() {},
  computed: {
   
  },
  methods: {
    fetchDataPackage() {
      if (this.$store.getters['user/isAuth']) {
        this.getPackagesAfterLoggined('packages-list')
      }
    },
    async getPackagesAfterLoggined(api) {
      this.loading = true
      await this.$axios
        .get(api)
        .then((res) => {
          if (res) {
            const data = res.data.data.newPackages
            var obj = []
            if (data.length > 0) {
              this.noData = false
              if (this.$store.getters.locale == 'en') {
                for (const i in data) {
                  obj[i] = {
                    title: data[i].NewPackageTrans.find(item => item.name).name,
                    slug: data[i].NewPackageTrans.find(item => item.slug).slug,
                    day: data[i].NewPackageTrans.find(item => item.name).name.split('/')[2],
                    price:data[i].NewPackageTrans.find(item => item.name).name.split('/')[0],
                  }
                }
              } else {
                for (const i in data) {
                  obj[i] = {
                    title: data[i].name,
                    slug: data[i].slug,
                    day: data[i].name.split('/')[2],
                    price:data[i].name.split('/')[0],
                  }
                }
              }
            } else {
              this.noData = true
            }
            this.DataPackages = obj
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
