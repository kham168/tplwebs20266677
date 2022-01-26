<template>
  <div class="simple-table">
    <div class="toolbar">
      <h3>
        {{ active }}
      </h3>
      <div class="search-box">
        <v-text-field
          :label="$t('Packages.all-packages.table.search')"
          single-line
          hide-details
          outlined
          dense
          rounded
          prepend-inner-icon="fas fa-search"
          v-model="message"
          @input="isMessageEmpty"
          @change="isSearchDataPackages()"
        ></v-text-field>
      </div>
    </div>
    <Loading v-if="isLoading" />
    <v-simple-table v-else>
      <template v-slot:default>
        <thead class="mx-10">
          <tr class="table-header">
            <th
              class="table-text"
              v-for="(header, i) in $t('Packages.all-packages.table.headers')"
              :key="i"
            >
              {{ header.text }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in DataPackages" :key="index">
            <td class="text-item col-2">{{ index + 1 }}</td>
            <td class="text-item col-4">{{ item.title }}</td>
            <td class="text-item col-3">{{ item.day }}</td>
            <td class="text-item col-3">{{ item.price }}</td>
            <td>
              <v-btn @click="RegisterPackage(item.slug)" color="black">
                {{ $t('Subscribe.content.button') }}
              </v-btn>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>
    <Empty v-show="isEmpty" />
  </div>
</template>

<script>
import Loading from '../Loading.vue'
import Empty from '../DataEmpty.vue'
export default {
  name: 'TplusNuxtProjectSimpleTable',
  props: ['active', 'DataPackages'],
  components: {
    Loading,
    Empty,
  },
  data() {
    return {
      message: null,
      isLoading: false,
      isEmpty: false,
    }
  },

  mounted() {},

  methods: {
    RegisterPackage(slug) {
      this.$router.push({ name: 'packages-slug', params: { slug: slug } })
    },
    isMessageEmpty() {
      if (!this.message) {
        setTimeout(() => {
          window.location.reload()
        }, 300)
      }
    },
    isSearchDataPackages() {
      if (!this.message) {
        setTimeout(() => {
          window.location.reload()
        }, 300)
      } else {
        if (this.$store.getters['user/isAuth'] != null) {
          this.isSearch(`search-packages-in-login?search=${this.message}`)
        } else {
          this.isSearch(`search-packages-public?search=${this.message}`)
        }
      }
    },
    async isSearch(api) {
      this.isLoading = true
      await this.$axios
        .get(api)
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data
            if (data != null) {
              const obj = {}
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
                    slug: data[i].slug,
                    day: data[i].name.split('/')[2],
                    price: data[i].name.split('/')[0],
                  }
                }
              }
              this.DataPackages = obj
              this.isLoading = false
              this.isEmpty = false
            } else {
              this.isEmpty = true
               this.isLoading = false
            }
          }
        })
        .catch((error) => {
          this.isLoading = false
          this.isEmpty = true
          console.log(error)
          if (error.response.status == 500) {
            this.$store.dispatch({
              type: 'modal/setError',
              data: this.$t('Notific.500'),
            })
          }
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.simple-table {
  .toolbar {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
  }
  .table-header {
    width: 100%;
    background-color: $black;
    color: $white;
    .table-text {
      color: $white;
      margin: 0 15px;
    }
  }
  .text-item {
    font-size: 14px;
    font-weight: 500;
    color: $black;
  }
}
</style>
