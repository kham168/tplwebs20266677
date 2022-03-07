<template>
  <div id="Refill-page">
    <div class="carousel">
      <Carousel :Banner="items" />
    </div>
    <section class="refill-container">
      <div class="tab-menu">
        <Tabs :tabs="$t('Refill.tab')" />
      </div>
    </section>
  </div>
</template>

<script>
import Carousel from '../components/mainCarousel.vue'
import Tabs from '@/components/Tab.vue'

export default {
  name: 'Index',
  middleware:['auth'],
  components: {
    Carousel,
    Tabs,
  },
  layout: 'public',
     head: {
    title: 'Refill Balance',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: 'my website description'
      }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/White-tplus-logo.png' },
    ],
  },
  data() {
    return {
      items: [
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
.tab-menu {
  width: 100%;
  margin: 1rem 0;
}
</style>