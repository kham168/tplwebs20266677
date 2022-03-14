<template>
  <div class="simple-table">
    <div class="toolbar">
      <div class="category--tab--section">
        <v-btn
          v-for="(item, index) in $t('Packages.categoryTab')"
          :key="index"
          :class="
            myRouteId === item.id ? 'btn--category--active' : 'btn--category'
          "
          @click="onGetPackageByCate(item.id)"
        >
          {{ item.text }}
        </v-btn>
      </div>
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
    <v-simple-table v-else v-show="historyList.length > 0">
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
          <tr
            v-for="(item, index) in historyList"
            :key="index"
            :class="index % 2 === 0 ? 'col--hightlight' : 'col--normal'"
          >
            <!-- <td class="text-item col-2">{{ index + 1 }}</td> -->
            <td class="text-item col-2">{{ item.name }}</td>
            <td class="text-item col-2">{{ item.detail[1] }}</td>
            <td class="text-item col-3">{{ item.detail[2] }}</td>
            <td class="text-item col-3">{{ item.detail[0] }}</td>
            <td>
              <v-btn @click="RegisterPackage(item.slug)">
                {{ $t('Subscribe.content.button') }}
              </v-btn>
            </td>
          </tr>

          <div class="pagination" v-show="listCount > pageSize">
            <v-pagination
              v-model="page"
              :length="pages"
              circle
              @input="Updatepage"
            >
            </v-pagination>
          </div>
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
      message: '',
      isLoading: false,
      isEmpty: false,
      historyList: [],
      pageSize: 6,
      page: 1,
      listCount: 0,
      RouteId: this.$route.params.cateId || this.$route.params.cateIdLoggined || this.$route.params.cateIdLoggined,
    }
  },

  mounted() {
     
  },
  watch: {
    DataPackages: {
      immediate: true,
      handler(newval, old) {
        this.initPage()
        this.Updatepage(this.page)
      },
    },
    active: {
      immediate: true,
      handler(val) {
        if (val == 1) {
          if (this.$store.getters['user/isAuth'] == null) {
            this.RouteId = this.$route.params.cateId
          } else {
            this.RouteId = this.$route.params.cateIdLoggined
          }
        } else if (val == 2) {
          if (this.$store.getters['user/isAuth'] == null) {
            this.RouteId = this.$route.params.postId
          } else {
            this.RouteId = this.$route.params.cateIdLoggined
          }
        }
      },
    },
  },
  computed: {
    pages() {
      if (this.pageSize == null || this.listCount == null) return 0
      return Math.ceil(this.listCount / this.pageSize)
    },
    myRouteId(){
      return parseInt(this.RouteId)
    }
  },
  methods: {
    RegisterPackage(slug) {
      this.$router.push({ name: 'packages-slug', params: { slug: slug } })
    },
    isMessageEmpty() {
      if (!this.message) {
        // setTimeout(() => {
        //   window.location.reload()
        // }, 300)
        this.initPage()
        this.Updatepage(this.page)
      }
    },
    isSearchDataPackages() {
      if (!this.message) {
        // setTimeout(() => {
        //   window.location.reload()
        // }, 300)
        this.initPage()
        this.Updatepage(this.page)
      } else {
        if (this.$store.getters['user/isAuth'] != null) {
          this.isSearch(
            `search-packages-in-login?search=${this.message.toString()}`
          )
        } else {
          this.isSearch(
            `search-packages-public?search=${this.message.toString()}`
          )
        }
      }
    },
    async isSearch(api) {
      this.isLoading = true
      await this.$axios
        .get(`${api}`)
        .then((res) => {
          if (res) {
            const data = res.data.data
            const obj = []
            if (data != null && data.length > 0) {
              if (this.$store.getters.locale == 'en') {
                for (const i in data) {
                  obj[i] = {
                    name: data[i].NewPackageTrans[0].name,
                    detail: data[i].NewPackageTrans[0].detail.split('/'),
                    slug: data[i].NewPackageTrans[0].slug,
                  }
                }
              } else {
                for (const i in data) {
                  obj[i] = {
                    title: data[i].name,
                    slug: data[i].slug,
                    detail: data[i].detail.split('/'),
                  }
                }
              }
              this.historyList = obj
              this.isLoading = false
              this.isEmpty = false
            } else {
              this.isEmpty = true
              this.isLoading = false
              this.historyList = obj
            }
          }
        })
        .catch((error) => {
          this.isLoading = false
          this.isEmpty = true
          if (error.response.status == 500) {
            this.$store.dispatch({
              type: 'modal/setError',
              data: this.$t('Notific.500'),
            })
          }
        })
    },

    // Paginate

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

    // get data packages by category
    onGetPackageByCate(id) {
      if (this.active == 1) {
        this.RouteId = id
        if (this.$store.getters['user/isAuth'] == null) {
          this.$router.push({
            name: 'packages-index-category-cateId',
            params: { cateId: id },
          })
        } else {
          this.$router.push({
            name: 'packages-index-category-package-cateIdLoggined',
            params: { cateIdLoggined: id },
          })
        }
      } else {
         this.RouteId = id
        if (this.$store.getters['user/isAuth'] == null) {
          this.$router.push({
            name: 'packages-index-category-post-postId',
            params: { postId: id },
          })
        } else {
          this.$router.push({
            name: 'packages-index-category-package-cateIdLoggined',
            params: { cateIdLoggined: id },
          })
        }
      }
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

    // btn category tabs
    .category--tab--section {
      width: 100%;
      display: flex;
      flex-wrap: nowrap;
      flex-direction: row;
      align-items: center;
      .btn--category {
        border-radius: 30px;
        background-color: $white !important;
        border: 1.5px solid $black;
        margin: 0 5px;
      }
      .btn--category--active {
        border-radius: 30px;
        background-color: $black !important;
        border: 1.5px solid $black;
        color: $white !important;
        margin: 0 5px;
      }
    }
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

.col--normal {
  background-color: $white;
  color: $black;
  font-weight: 500;
  transition: all 0.3s ease-in-out;
  &:hover {
    background-color: #fffa65 !important;
    color: $white !important;
  }
}

.col--hightlight {
  background-color: #f6f8f8;
  color: $black;
  font-weight: 500;
  &:hover {
    background-color: #fffa65 !important;
    color: $white !important;
  }
}

.theme--light.v-data-table
  > .v-data-table__wrapper
  > table
  > tbody
  > tr:not(:last-child)
  > td:not(.v-data-table__mobile-row),
.theme--light.v-data-table
  > .v-data-table__wrapper
  > table
  > tbody
  > tr:not(:last-child)
  > th:not(.v-data-table__mobile-row) {
  border-bottom: none;
}

.col-2 {
  flex: 0 0 16.6666666667%;
  max-width: 32.666667% !important;
}

.theme--light.v-data-table
  > .v-data-table__wrapper
  > table
  > tbody
  > tr:hover:not(.v-data-table__expanded__content):not(.v-data-table__empty-wrapper) {
  background: $gray-dark;
  color: $white;
}

.v-data-table > .v-data-table__wrapper > table > tbody > tr > td,
.v-data-table > .v-data-table__wrapper > table > thead > tr > td,
.v-data-table > .v-data-table__wrapper > table > tfoot > tr > td {
  /* font-size: 0.875rem; */
  height: 56px !important;
}

.col-xl,
.col-xl-auto,
.col-xl-12,
.col-xl-11,
.col-xl-10,
.col-xl-9,
.col-xl-8,
.col-xl-7,
.col-xl-6,
.col-xl-5,
.col-xl-4,
.col-xl-3,
.col-xl-2,
.col-xl-1,
.col-lg,
.col-lg-auto,
.col-lg-12,
.col-lg-11,
.col-lg-10,
.col-lg-9,
.col-lg-8,
.col-lg-7,
.col-lg-6,
.col-lg-5,
.col-lg-4,
.col-lg-3,
.col-lg-2,
.col-lg-1,
.col-md,
.col-md-auto,
.col-md-12,
.col-md-11,
.col-md-10,
.col-md-9,
.col-md-8,
.col-md-7,
.col-md-6,
.col-md-5,
.col-md-4,
.col-md-3,
.col-md-2,
.col-md-1,
.col-sm,
.col-sm-auto,
.col-sm-12,
.col-sm-11,
.col-sm-10,
.col-sm-9,
.col-sm-8,
.col-sm-7,
.col-sm-6,
.col-sm-5,
.col-sm-4,
.col-sm-3,
.col-sm-2,
.col-sm-1,
.col,
.col-auto,
.col-12,
.col-11,
.col-10,
.col-9,
.col-8,
.col-7,
.col-6,
.col-5,
.col-4,
.col-3,
.col-2,
.col-1 {
  /* width: 100%; */
  padding: 12px !important;
}
</style>
