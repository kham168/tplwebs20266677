<template>
  <div id="Packages-page">
    <div class="home-container">
      <Carousel :Listitem="Listitem" />
    </div>
    <section class="package-container">
        <div class="package-tab">
            <Tab :tabs="$t('Packages.Tab')"/>
        </div>
    </section>
     <PackageDetail/>
  </div>
</template>

<script>
import Tab from "@/components/Tab.vue"
import PackageDetail from "@/components/Popup/PackageDetail.vue"
export default {
  name: 'Packages',
  components:{
    Tab,
    PackageDetail
  },
  layout: 'public',
  data() {
    return {
         Listitem: [
        {
          src: 'banner',
        },
        {
          src: 'banner2',
        },
      ],
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
</style>