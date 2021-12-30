<template>
  <div id="Find-Job">
    <div class="banner">
      <v-row>
        <v-col cols="12" sm="6" md="6" xl="6" lg="6">
          <div class="header">
            <div class="title">
              <h3>"Opportunities don’t happen. You create them"</h3>
              <p>ຮ່ວມງາມກັບ TPLUS</p>
            </div>
          </div>
        </v-col>
        <v-col cols="12" sm="6" md="6" xl="6" lg="6">
          <div class="container">
            <div class="image">
              <v-img alt="Jobs" :src="require('@/assets/images/jobs.svg')">
              </v-img>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>
    <section class="jobs">
      <v-row>
        <v-col v-for="(item,i) in historyList" :key="i" cols="12" sm="12" md="4" xl="4" lg="4">
          <Job :Jobs="item"/>
        </v-col>
      </v-row>
      <div class="pagination">
          <v-pagination v-model="page" :length="pages" circle @input="Updatepage">
      </v-pagination>
      </div>
    </section>
  </div>
</template>

<script>
import Job from '../../components/Cards/job.vue'
export default {
  name: 'Index',
  components: {
    Job,
  },
  layout: 'public',
  data() {
    return {
      page: 1,
      listCount: 0,
      pageSize: 6,
      historyList: [],
      TodoList: [
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
        {
          title: 'Senior UX/UI Designer',
          description:
            'In publishing and graphic design, Lorem ipsum is a placeholder textcommonly used to demonstrate the visual form of a document',
        },
      ],
    }
  },
  created(){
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
.banner {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 300px;
  background: linear-gradient(
    105.58deg,
    #fddd1c 0.43%,
    #ffe549 54.36%,
    #ffeb73 100%
  );

  .header {
    width: 100%;
    height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    .title h3 {
      font-size: 24px;
      font-weight: 600;
      color: $white;
      text-align: center;
    }

    p {
      font-size: 18px;
      font-weight: 500;
      color: $white;
    }
  }
  .container {
    width: 100%;
    height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
    .image {
      width: 50%;
      overflow: hidden;
      object-fit: cover;
    }
  }
}

.pagination{
    width: 100%;
    padding: 1rem 0;
}

@media (max-width: 768px) {
  .banner {
    width: 100%;
    height: 100%;
    padding: 1rem 2rem;

    .header {
      height: 100%;

      .title h3 {
        width: 100%;
        font-size: 18px;
      }
    }

    .container {
      height: auto;

      .image {
        width: 30%;
      }
    }
  }
}
</style>