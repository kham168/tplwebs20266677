<template>
  <div id="Game-payment">
    <div class="carousel">
      <Carousel :Listitem="Listitem" />
    </div>
    <section class="games">
      <div class="header">
        <h1>TPLUS ບໍລິການເຕີມເກມ</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <div class="games-search">
          <v-text-field
            label="ຄົ້ນຫາເກມ"
            outlined
            single-line
            hide-details
            append-icon="fas fa-search"
          ></v-text-field>
        </div>
      </div>
    </section>
    <section class="games-content">
      <div class="content">
        <v-row>
          <v-col cols="6" xs="6" sm="6" md="3" xl="3" lg="3">
           <Game/>
          </v-col>
          <v-col cols="6" xs="6" sm="6" md="3" xl="3" lg="3">
           <Game/>
          </v-col>
          <v-col cols="6" xs="6" sm="6" md="3" xl="3" lg="3">
           <Game/>
          </v-col>
          <v-col cols="6" xs="6" sm="6" md="3" xl="3" lg="3">
           <Game/>
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
</template>

<script>
import Carousel from '@/components/Carousel.vue'
import Game from "@/components/Cards/Game.vue"
export default {
  name: 'Index',
  components: {
    Carousel,
    Game,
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
.games {
  width: 100%;

  .header {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    padding: 1rem 0;

    h1,
    p {
      font-weight: 500;
    }
    p {
      font-size: 14px;
    }

    .games-search {
      width: 50%;
      margin: 1rem 0;
      
    }
  }
}
</style>