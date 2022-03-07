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
          <SIM :TodoList="item" :type="type"/>
        </v-col>
      </v-row>
      <Empty v-show="empty == true" />
      <div class="progress" >
       <Loading v-show="progress == true"/>
      </div>
      <div class="pagination" v-show="listCount > pageSize">
        <v-pagination v-model="page" :length="pages" circle @input="Updatepage">
        </v-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import SIM from '@/components/SIM/simcard.vue'
import Empty from '@/components/DataEmpty.vue'
import Loading from '../../../components/Loading.vue'
export default {
  name: 'TplusNuxtProjectIndex',
  components: {
    SIM,
    Empty,
    Loading
  },
   head:{
    title: 'General SIM',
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
      page: 1,
      empty: true,
      listCount: 0,
      pageSize: 9,
      progress: false,
      historyList: [],
      TodoList: [],
      type:'ເບີທຳມະດາ'
    }
  },
  created() {
    this.fatchDataSIM()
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
    async fatchDataSIM() {
      this.progress = true
      this.empty = false
      await this.$axios
        .get(`list-all-phone_number/${this.pageSize}`)
        .then((res) => {
          if (res.status == 200) {
            if (res.data.data == null) {
              this.empty = true
            } else {
              this.TodoList = res.data.data.data
              this.initPage()
              this.Updatepage(this.page)
            }
          }
          this.progress = false
        })
        .catch((error) => {
          this.progress = false
          this.empty = true
          console.log(error)
        })
    },
    initPage() {
      this.listCount = this.TodoList.length
      if (this.listCount < this.pageSize) {
        this.historyList = this.TodoList
      } else {
        this.historyList = this.TodoList.slice(0, this.pageSize)
      }
    },
    Updatepage(pageIndex) {
      let start = (pageIndex - 1) * this.pageSize
      let end = pageIndex * this.pageSize
      this.historyList = this.TodoList.slice(start, end)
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