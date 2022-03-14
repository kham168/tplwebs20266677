<template>
  <div>
    <div class="prepaid-container">
      <div class="content">
        <Loading v-if="isLoading" />
        <div class="table" v-else v-show="DataPackages.length > 0">
          <SimpleTable :active="activeTypeId" :DataPackages="DataPackages" />
        </div>
        <Empty v-show="DataPackages.length == 0 && isLoading == false"/>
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
    '$route.params.postId' :function(val){
       this.getPackages()
    }
  },

  methods: {
    async getPackages() {
      this.isLoading = true
      await this.$axios
        .get(`packages-type/2/category/${this.$route.params.postId}`)
        .then((res) => {
          if (res) {
            const data = res.data.data
            this.activeTypeId = data.NewPackages[0].typePackage_Id
            const obj = []
            this.active = data.cateName
            if (this.$store.getters.locale == 'en') {
               this.active = data.CatePackageTrans[0].cateName
              for (const i in data.NewPackages) {
                obj[i] = {
                  name: data.NewPackages[i].NewPackageTrans[0].name,
                  detail:
                    data.NewPackages[i].NewPackageTrans[0].detail.split('/'),
                  slug: data.NewPackages[i].NewPackageTrans[0].slug,
                }
              }
            } else {
               this.active = data.cateName
              for (const i in data.NewPackages) {
                obj[i] = {
                  name: data.NewPackages[i].name,
                  detail: data.NewPackages[i].detail.split('/'),
                  slug: data.NewPackages[i].slug,
                }
              }
            }
            this.DataPackages = obj
            
          }
        })

      this.isLoading = false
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
