<template>
  <div id="prepaid-page">
    <div class="section-type-package">
      <div class="package-type-container">
        <v-row>
          <v-col cols="4" sm="4" md="4" xl="4" lg="4" v-for="(item,i) in categories" :key="i">
            <div class="card-package-type transition" @click="ShowPackage(item.id)">
              <div class="image">
                <v-img :src="require(`@/assets/images/packages/postpaid/${item.img}`)"></v-img>
              </div>
            </div>
          </v-col>
        </v-row>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'TplusNuxtProjectIndex',
   head:{
    title: 'Postpaid Package',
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
     categories:[
       {id:1, img: 'Daily.jpg'},
       {id:2, img: 'Weekly.jpg'},
       {id:3, img: 'Monthly.jpg'},
     ],
    }
  },

  mounted() {},

  methods: {
    ShowPackage(id) {
     this.$router.push({name:'packages-index-category-post-postId',params:{postId:id}})
    },
  },

  created() {
    
  },
}
</script>

<style lang="scss" scoped>
.prepaid-container {
  .categories {
    width: 100%;
    padding: 1rem 0;

    .chip-container {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;

      .Chips {
        color: $black;
        padding: 15px 15px;
        border-radius: 50px;
        background-color: $white;
        border: 1.5px solid $black;
        margin: 0 1rem;
        font-size: 14px;
        font-weight: 500;
      }

      .isActive {
        padding: 15px 15px;
        border-radius: 50px;
        background-color: $primary-color;
        color: $black;
        margin: 0 1rem;
        border: 1.5px solid $primary-color;
        font-size: 14px;
        font-weight: 500;
      }

      .theme--light.v-chip--active:hover::before,
      .theme--light.v-chip--active::before {
        opacity: 0;
      }
    }
  }

  .content {
    width: 100%;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    .table {
      padding: 0;
      width: 80%;
    }
  }
}

.v-toolbar__content,
.v-toolbar__extension {
  padding: 0 !important;
}

@media (max-width:912px) {
  .prepaid-container{
    .content{
      .table{
        width: 100%;
      }
    }
  }
}
</style>
