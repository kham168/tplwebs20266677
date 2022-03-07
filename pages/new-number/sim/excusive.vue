<template>
  <div id="SIM-Normal">
    <div class="text-center">
      <v-row class="mt-5">
        <v-col
          v-for="(item, i) in historyList"
          :key="i"
          cols="12"
          sm="6"
          md="4"
          xl="4"
          lg="4"
        >
          <SIM :TodoList="item" :type="type" />
        </v-col>
      </v-row>

      <Empty v-show="empty == true" />
      <div class="progress" v-show="progress == true">
        <v-progress-circular
          :size="50"
          :value="20"
          color="yellow"
          indeterminate
        ></v-progress-circular>
      </div>
      <div class="pagination" v-show="listCount > 6">
        <v-pagination v-model="page" :length="pages" circle @input="Updatepage">
        </v-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import SIM from '@/components/SIM/simcard.vue'
import Empty from "../../../components/DataEmpty.vue"
export default {
  name: 'TplusNuxtProjectIndex',
  components: {
    SIM,
    Empty
  },
   head:{
    title: 'Nice SIM',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: 'my website description',
      },
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/White-tplus-logo.png' },
    ],
  },
  data() {
    return {
      empty: false,
      progress: false,
      page: 1,
      listCount: 0,
      pageSize: 9,
      historyList: [],
      NiceNumbers: [],
      type:'ເບີງາມ'
    }
  },
  created() {
    this.fatchNiceNumbers()
  },
  mounted() {
     
  },
  computed: {
    pages() {
      if (this.pageSize == null || this.listCount == null) return 0
      return Math.ceil(this.listCount / this.pageSize)
    },
  },
  methods: {
    async fatchNiceNumbers() {
      this.progress = true
      await this.$axios
        .get(`list-all/nice-phone_number/${this.pageSize}`)
        .then((res) => {
          if (res.status == 200) {
            if (res.data.data) {
              this.NiceNumbers = res.data.data.data
              this.initPage()
              this.Updatepage(this.page)
            }else{
              this.empty = true;
            }
          }
          this.progress = false;
        }).catch((error)=>{
           this.progress = false;
           this.empty = true;
           console.log(error);
        })
    },
    initPage() {
      this.listCount = this.NiceNumbers.length
      if (this.listCount < this.pageSize) {
        this.historyList = this.NiceNumbers
      } else {
        this.historyList = this.NiceNumbers.slice(0, this.pageSize)
      }
    },
    Updatepage(pageIndex) {
      let start = (pageIndex - 1) * this.pageSize
      let end = pageIndex * this.pageSize
      this.historyList = this.NiceNumbers.slice(start, end)
      this.page = pageIndex
    },
  },
}
</script>

<style lang="scss" scoped>
.pagination {
  width: 100%;
  padding: 1rem 0;
}

.progress {
  width: 100%;
  margin: 2rem 0;
}
</style>