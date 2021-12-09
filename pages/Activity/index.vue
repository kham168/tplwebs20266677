<template>
  <div id="Index">
    <div class="carousel">
      <Carousel :Banner="ImageList" />
    </div>
    <section class="activity section-Item">
      <div class="title">
        <h3>{{ $t('Main.activity.title') }}</h3>
      </div>
      <div class="activity-content Item">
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
     <section class="promotion section-Item">
      <div class="title">
        <h3>{{ $t('Main.promotion') }}</h3>
      </div>
      <div class="promotion-content Item">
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
import Carousel from '../../components/mainCarousel.vue'
import Activity from '../../components/Cards/Activity.vue'
export default {
  name: 'Index',
  components: {
    Carousel,
    Activity,
  },
  layout: 'public',
  data() {
    return {
      ImageList: [
        {
          src: 'News1',
        },
        {
          src: 'News2',
        },
        {
          src: 'News3',
        },
        {
          src: 'News2',
        },
      ],
      Activity: [
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
          to:'Activity-activity'
        },
        {
          src: 'News1',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
            to:'Activity-activity'
        },
        {
          src: 'News1',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
            to:'Activity-activity'
        },
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
          to:'Activity-activity'
        },
      ],
    }
  },

  mounted() {
    console.log(this.$store.getters.activities);
  },

  methods: {
   async fatchDataActivity(){
        
    }
  },
}
</script>

<style lang="scss" scoped>
.section-Item{
    width: 100%;
    margin: 1rem 0;

    .Item{
        width: 100%;
        padding: 1rem 0;
    }
}
</style>