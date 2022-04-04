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
  head() {
    return {
      title: 'Packages',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Data Packages',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ດາຕ້າ ແພັດເກັດທີ່ໜ້າສົນໃຈ',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: '/Og_image.jpeg',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://tplus.la/packages/',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
        },
        {
          hid: `keywords`,
          name: 'keywords',
          keywords:
            'Laos,Teen,lao digital,telecommunication,lao telco,data package in laos, internet package, Laos 3G, 4G, luk 7,ຫລັກ7, ໄວລຸ້ນ, ໂທລະຄົມ, ດິຈິຕອນ',
        },
      ],
      link: [
        {
          hid: 'canonical',
          rel: 'canonical',
          href: 'https://tplus.la/',
        },
      ],
    }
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
