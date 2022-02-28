<template>
  <div id="prepaid-page">
    <div class="section-type-package">
      <div class="package-type-container">
        <v-row>
          <v-col cols="4" sm="4" md="4" xl="4" lg="4" v-for="(item ,i) in Categories" :key="i">
            <div class="card-package-type transition" @click="ShowPackage(item.id)">
              <div class="image">
                <v-img :src="require(`@/assets/images/packages/prepaid/${item.img}`)"></v-img>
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
  
  data() {
    return {
      Categories: [
        {
          id: 1,
          img:"Daily.jpg"
        },
         {
          id: 2,
          img:"Weekly.jpg"
        },
         {
          id: 3,
          img:"Monthly.jpg"
        }
      ],
    }
  },

  mounted() {},

  methods: {
    ShowPackage(id) {
      if(this.$store.getters['user/isAuth'] == null){
        this.$router.push({name:'packages-index-category-cateId',params:{cateId:id}})
      }else{
       this.$router.push({name:'packages-index-category-package-cateIdLoggined',params:{cateIdLoggined:id}})
      }
    },
  },

  created() {},
}
</script>

<style lang="scss" scoped>

</style>
