<template>
  <div id="prepaid-page">
    <div class="prepaid-container">
      <h3>
        {{ $t('Packages.category') }}
      </h3>
      <div class="categories">
        <v-row>
          <v-col cols="12">
            <div class="chip-container text-center">
              <v-chip-group mandatory active-class="text-center" center-active>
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
      <div class="content">
        <Loading v-if="loading" />
        <div class="table" v-else v-show="!noData">
          <SimpleTable :active="active" :DataPackages="DataPackages" />
        </div>
        <Empty v-show="noData && loading == false"/>
      </div>
    </div>
  </div>
</template>

<script>
import Loading from '../../../components/Loading.vue'
import Empty from '../../../components/DataEmpty.vue'
import SimpleTable from '@/components/Sections/simple-table.vue'
export default {
  name: 'TplusNuxtProjectIndex',
  components: {
    Loading,
    Empty,
    SimpleTable,
  },
  data() {
    return {
      noData: false,
      loading: false,
      active: 'ແພັກເກັດແນະນຳ',
      Chips: 'Chips',
      Categories: [],
      DataPackages: [],
    }
  },

  mounted() {},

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
                      title: data[i].NewPackageTrans.find((item) => item.name)
                        .name,
                      slug: data[i].NewPackageTrans.find((item) => item.slug)
                        .slug,
                      day: data[i].NewPackageTrans.find(
                        (item) => item.name
                      ).name.split('/')[2],
                      price: data[i].NewPackageTrans.find(
                        (item) => item.name
                      ).name.split('/')[0],
                    }
                  }
                } else {
                  for (const i in data) {
                    obj[i] = {
                      title: data[i].name,
                      image: data[i].image,
                      slug: data[i].slug,
                      day: data[i].name.split('/')[2],
                      price: data[i].name.split('/')[0],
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

    async fetchDataPackagesBeforeLoggin() {
      this.loading = true
      await this.$axios
        .get(`packages-type/${2}`)
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data.NewPackages
            var obj = []
            if (this.$store.getters.locale == 'en') {
              for (const i in data) {
                obj[i] = {
                  title: data[i].NewPackageTrans.find((item) => item.name).name,
                  slug: data[i].NewPackageTrans.find((item) => item.slug).slug,
                  day: data[i].NewPackageTrans.find(
                    (item) => item.name
                  ).name.split('/')[2],
                  price: data[i].NewPackageTrans.find(
                    (item) => item.name
                  ).name.split('/')[0],
                }
              }
            } else {
              for (const i in data) {
                obj[i] = {
                  title: data[i].name,
                  image: data[i].image,
                  slug: data[i].slug,
                  day: data[i].name.split('/')[2],
                  price: data[i].name.split('/')[0],
                }
              }
            }
            this.DataPackages = obj
          }
        })
        .catch((error) => {
          console.log(error)
        })
    },

    async getCategories() {
      await this.$axios
        .get('sim-Types')
        .then((res) => {
          if (res.status == 200) {
            this.Categories = res.data.data
          }
          this.loading = false
        })
        .catch((error) => {
          this.loading = false
          console.log(error)
        })
    },
  },

  created() {
    this.getCategories()
    this.fetchDataPackagesBeforeLoggin()
  },
}
</script>

<style lang="scss" scoped>
.prepaid-container {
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
        padding: 15px 15px;
        border-radius: 50px;
        background-color: $white;
        border: 1.5px solid $black;
        margin: 0 1rem;
        font-size: 14px;
        font-weight: 500;
      }

      .isActive {
        padding: 15px 15px;
        border-radius: 50px;
        background-color: $primary-color;
        color: $black;
        margin: 0 1rem;
        border: 1.5px solid $primary-color;
        font-size: 14px;
        font-weight: 500;
      }

      .theme--light.v-chip--active:hover::before,
      .theme--light.v-chip--active::before {
        opacity: 0;
      }
    }
  }

  .content {
    width: 100%;
    margin: 20px 0;
    .table {
      padding: 20px 0;
    }
  }
}

.v-toolbar__content,
.v-toolbar__extension {
  padding: 0 !important;
}
</style>
