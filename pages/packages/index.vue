<template>
  <div id="Packages-page">
    <div class="home-container">
      <Carousel />
    </div>
    <section class="package-container">
      <Tab
        :tabs="$t('Packages.all-packages.tab')"
        v-if="$store.getters['user/isAuth'] == null"
      />
      <!-- <div class="table" v-else>
         <Loading v-if="loading"/>
         <SimpleTable :active="active" :DataPackages="DataPackages" v-else v-show="DataPackages.length > 0"/>
          <Empty v-show="DataPackages.length==0"/>
      </div> -->
      <div class="content" v-else>
             <NuxtChild />
        </div>
    </section>
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'
import Tab from '../../components/Tab.vue'
export default {
  name: 'Packages',
  components: {
    Carousel,
    Tab,
  },
  layout: 'public',
   head:{
    title: 'Packages',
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
     
    }
  },
  created() {},

  mounted() {},
  computed: {},
  methods: {
    ShowPackage(id) {
      this.$router.push({
        name: 'packages-index-category-cateIdLoggined',
        params: { cateIdLoggined: id },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.packages-container {
  width: 100%;
  padding: 1rem 0;
}
</style>
