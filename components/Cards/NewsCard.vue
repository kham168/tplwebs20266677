<template>
  <div id="News-card">
        <router-link :to="{name:'News-newsID',params:{newsID:news.slug}}">
          <div class="News-card">
          <div class="news-image">
            <v-img
              v-for="(img,i) in images"
              :key="i"
              :src="img.image"
              alt="news"
            ></v-img>
          </div>
          <div class="news-content">
            <div class="title">
              <h3>{{ news.title }}</h3>
            </div>
            <div class="date-post">
              <span>{{$t('News.Postdate')}}: {{$moment(news.startDate).format('DD/MM/YYYY')}}</span>
            </div>
          </div>
        </div>
        </router-link>
  </div>
</template>

<script>
export default {
  name: 'Newscard',
  props: ['ListItem'],
  data() {
    return {
      images:null,
      news:{}
    }
  },
  mounted() {
    if(this.$store.getters.locale =='en'){
      this.news = this.ListItem.PostTrans[0]
      this.images = this.ListItem.PostImageTrans
    }else{
     this.news = this.ListItem
     this.images = this.ListItem.PostImages
    }
  },
  methods: {

  },
}
</script>

<style lang="scss" scoped>
.News-card {
  width: 100%;

  .news-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    overflow: hidden;
    border-radius: 0.3rem;
  }

  .news-content {
    width: 100%;
    padding: 0.5rem 0.7rem;

    .title {
      width: 100%;
      height: 70px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      h3 {
        font-size: 16px;
        color: $black;
        font-weight: 400;
      }
    }

    .date-post{
      font-size: 12px;
        color: $gray-dark;
        font-weight: 400;
    }
  }
}
</style>