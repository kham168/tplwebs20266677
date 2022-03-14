<template>
  <div>
    <div class="prepaid-container">
      <div class="content">
        <Loading v-if="DataPackages.length == 0 || isLoading" />
        <div class="table" v-else v-show="DataPackages.length > 0">
          <SimpleTable :active="activeTypeId" :DataPackages="DataPackages" />
        </div>
        <Empty v-if="DataPackages.length == 0 && isLoading == false" />
      </div>
    </div>
  </div>
</template>

<script>
import Loading from '@/components/Loading.vue'
import Empty from '@/components/DataEmpty.vue'
import SimpleTable from '@/components/Sections/simple-table.vue'
export default {
  name: 'TplusNuxtProjectCateid',
  components: {
    Loading,
    Empty,
    SimpleTable,
  },
  data() {
    return {
      DataPackages: [],
      isLoading: false,
      activeTypeId: null,
    }
  },

  mounted() {},

  watch: {
    '$route.params.cateIdLoggined': function (val) {
      this.getPackages()
    },
  },

  methods: {
    async getPackages() {
      this.isLoading = true
      await this.$axios
        .get(`packages-list-category/${this.$route.params.cateIdLoggined}`)
        .then((res) => {
          if (res) {
            const data = res.data.data.newPackages
            this.activeTypeId = data[0].typePackage_Id
            const obj = []
            //this.active = res.data.data.cateName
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
                  name: data[i].name,
                  detail: data[i].detail.split('/'),
                  slug: data[i].slug,
                }
              }
            }
            if(obj){
              this.DataPackages = obj
               this.isLoading = false
            }else{
              this.isLoading = false
            }
          }
        })
        .catch((error) => {
          this.isLoading = false
        })
    },
  },
  created() {
    this.getPackages()
  },
}
</script>

<style lang="scss" scoped>
.prepaid-container {
  h3 {
    margin: 10px 0;
  }

  .content {
    width: 100%;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    .table {
      width: 80%;
      padding: 0;
    }
  }
}

.v-toolbar__content,
.v-toolbar__extension {
  padding: 0 !important;
}

@media (max-width: 912px) {
  .prepaid-container {
    .content {
      .table {
        width: 100%;
      }
    }
  }
}
</style>
