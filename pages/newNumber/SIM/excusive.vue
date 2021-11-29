<template>
  <div id="SIM-Normal">
    <div class="text-center">
      <v-row>
        <v-col
          v-for="(item, i) in historyList"
          :key="i"
          cols="12"
          sm="6"
          md="4"
          xl="4"
          lg="4"
        >
          <SIM :TodoList="item" />
        </v-col>
      </v-row>

      <div class="pagination">
          <v-pagination v-model="page" :length="pages" circle @input="Updatepage">
      </v-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import SIM from '@/components/SIM/simcard.vue'
export default {
  name: 'TplusNuxtProjectIndex',
  components: {
    SIM,
  },
  data() {
    return {
      page: 1,
      listCount: 0,
      pageSize: 6,
      historyList: [],
      TodoList: [
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີທຳມະດາ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີທຳມະດາ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີງາມ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີງາມ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີທຳມະດາ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີງາມ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີທຳມະດາ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີທຳມະດາ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີງາມ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີງາມ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີທຳມະດາ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີງາມ' },
         { number: '020 76782728', price: '10,000 KIP', type: 'ເບີທຳມະດາ' },
        { number: '020 76782728', price: '10,000 KIP', type: 'ເບີງາມ' },
      ],
    }
  },
  created() {
    this.initPage()
    this.Updatepage(this.page)
  },
  mounted() {},
  computed: {
    pages() {
      if (this.pageSize == null || this.listCount == null) return 0
      return Math.ceil(this.listCount / this.pageSize)
    },
  },
  methods: {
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
.pagination{
    width: 100%;
    padding: 1rem 0;
}

</style>