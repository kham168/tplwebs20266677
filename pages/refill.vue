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
  head() {
    return {
      title: 'Refill Balance',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'ຕື່ມເງີນອອນລາຍ',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'I offer your business digital solutions ...',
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
          content: 'https://tplus.la/refill/refill-by-card',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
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