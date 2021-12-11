<template>
  <div id="News-Activity">
    <section class="news-activity">
      <div class="news-container">
        <div class="title">
          <h3>{{ $t('News.title') }}</h3>
        </div>
        <div class="news-content" v-if="Loading">
          <v-row>
            <v-col
              v-for="(item, i) in News[0]"
              :key="i"
              cols="12"
              xs="12"
              sm="12"
              md="4"
              xl="4"
              lg="4"
            >
              <NewsCard :ListItem="item" />
            </v-col>
          </v-row>
        </div>
        <Loading v-else/>
         <Empty v-show="empty"/>
      </div>
    </section>
    <section class="Activity">
      <div class="activity-title">
        <h3>{{ $t('Main.activity.title') }}</h3>
        <router-link to="#">
          <span class="show-all"
            >{{ $t('More.more') }} <i class="far fa-angle-right"></i
          ></span>
        </router-link>
      </div>
      <div class="activity-content">
        <v-row>
          <v-col
            v-for="(item, i) in Activity"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
</template>

<script>
import NewsCard from '@/components/Cards/NewsCard.vue'
import Activity from '@/components/Cards/Activity.vue'
import Empty from '../../components/DataEmpty.vue'
import Loading from '../../components/Loading.vue'
export default {
  name: 'News',
  components: {
    NewsCard,
    Activity,
    Empty,
    Loading
  },
  layout: 'public',
  data() {
    return {
      News: [],
      empty: false,
      Loading:false,
      Activity: [
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
        {
          src: 'News1',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
        },
        {
          src: 'News1',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
        },
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
      ],
    }
  },
  created() {
    this.fatchNews();
  },
  
  mounted() {},

  methods: {
    async fatchNews() {
      await this.$axios.get('posts-news-cli').then((res) => {
        if (res.status == 200) {
          if(res.data.data){
            this.News = res.data.data.map((item,i)=>item.Posts)
          }else{
            this.empty = true;
          }
        }
         this.Loading = true;
      }).catch((error)=>{
         if(error.response.status == 401){
           this.empty =true;
         }else{
           
         }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.news-activity{
  .news-container{
    .title {
  width: 100%;
  padding: 2rem 0;
  font-size: 16px;
  font-weight: 500;
}
  }
}
.Activity {
  width: 100%;
  background-color: $gray-light;
  padding: 2rem 3rem;

  .activity-title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 500;
  }

  .activity-content {
    width: 100%;
    padding: 1rem 0;
  }
}

.text-center{
  width: 100%;
  height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}

@media (max-width: 768px) {
  .Activity {
    width: 100%;
    padding: 1rem;
  }
}
</style>