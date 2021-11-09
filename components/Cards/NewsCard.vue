<template>
  <div id="News-card">
    <div class="News-card">
      <div class="news-image">
        <v-img :src="require(`@/assets/images/${ListItem.src}.jpg`)" alt="news"></v-img>
      </div>
      <div class="news-content">
        <div class="title">
             <h3>{{ListItem.title}}</h3>
        </div>
         <div class="description">
             <p>{{ListItem.description}}</p>
         </div>
      </div>
      <div class="News-action">
          <v-btn color="success">ເຂົ້າຮ່ວມ</v-btn>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Newscard',
  props:['ListItem'],
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.News-card{
    width: 100%;
    height: 530px;

    .news-image{
        width: 100%;
        height: 300px;
        object-fit: cover;
        overflow: hidden;
        border-radius: .3rem;
    }

    .news-content{
        width: 100%;
        padding: .5rem .7rem;

        .title{
            width: 100%;
            height: 70px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            h3{
                font-size: 18px;
                color: $black-color;
                font-weight: 400;
            }
        }
        .description{
            width: 100%;
            height: 100px;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 4;
            overflow: hidden;
            text-overflow: ellipsis;

            p{
                font-size: 14px;
                color: $black-color;
                font-weight: 400;
                line-height: 25px;
            }
        }
    }

    .News-action{
        width: 100%;
        text-align: left;
        padding: 0 .7rem;
    }

}
</style>