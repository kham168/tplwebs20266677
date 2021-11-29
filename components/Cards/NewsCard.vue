<template>
  <div id="News-card">
        <router-link :to="{name:'News-newsID',params:{newsID:1}}">
          <div class="News-card">
          <div class="news-image">
            <v-img
              :src="require(`@/assets/images/${ListItem.src}.jpg`)"
              alt="news"
            ></v-img>
          </div>
          <div class="news-content">
            <div class="title">
              <h3>{{ ListItem.title }}</h3>
            </div>
            <div class="date-post">
              <span>ໂພສດເມື່ອ 12/12/2021</span>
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
    return {}
  },

  mounted() {},

  methods: {},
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