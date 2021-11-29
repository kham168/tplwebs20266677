<template>
  <div id="Packages-page">
    <div class="home-container">
      <Carousel :Banner="Listitem" />
    </div>
    <section class="package-container">
      <div class="package-tab">
        <Tab :tabs="$t('Packages.Tab')" />
      </div>
    </section>
    <section class="Activities">
      <div class="header">
        <div class="title">
          <h4>{{$t('Main.activity.title')}}</h4>
        </div>
        <div class="show-all">
          <router-link :to="{name:'Activity'}">
            <span class="show-all"
              >{{ $t('More.more') }} <i class="far fa-angle-right"></i
            ></span>
          </router-link>
        </div>
      </div>
      <div class="content">
        <v-row>
          <v-col
            v-for="(item, i) in Activity"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
</template>

<script>
import Tab from '@/components/Tab.vue'
import Carousel from '../components/mainCarousel.vue'
import Activity from '../components/Cards/Activity.vue'
export default {
  name: 'Packages',
  components: {
    Tab,
    Carousel,
    Activity,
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
      Activity: [
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
        {
          src: 'News1',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
        },
        {
          src: 'News1',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
        },
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
      ],
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.Activities {
  width: 100%;
  background-color: $gray-light;

  .header {
    width: 100%;
    text-align: center;
    display: flex;
    justify-content: space-between;
    padding: 1rem 0;
  }

  .content {
    width: 100%;
    padding: 1rem 0;
  }
}
</style>