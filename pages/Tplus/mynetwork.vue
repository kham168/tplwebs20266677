<template>
  <div id="My-network">
    <div class="Carousel">
      <Carousel :Banner="Listitem" />
    </div>
    <section class="mynetwork">
      <v-row>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="card-network">
            <div class="container">
              <div class="icon">
                <i class="fas fa-wifi"></i>
              </div>
              <div class="description">
                <span>ຄື້ນໃໝ່ 700 MHz</span>
                <p>ສາມາດໃຊ້ງານທີ່ໄວ ແລະ ສະດວກສະບາຍໃນການໃຊ້ງານ</p>
              </div>
            </div>
          </div>
        </v-col>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="card-network">
            <div class="container">
              <div class="icon">
                <i class="fal fa-globe"></i>
              </div>
              <div class="description">
                <span>ຄື້ນໃໝ່ 700 MHz</span>
                <p>ສາມາດໃຊ້ງານທີ່ໄວ ແລະ ສະດວກສະບາຍໃນການໃຊ້ງານ</p>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </section>
    <section class="mynetwork">
      <v-row>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="card-network">
            <div class="container">
              <div class="icon">
                <i class="far fa-chart-network"></i>
              </div>
              <div class="description">
                <span>ຄື້ນໃໝ່ 700 MHz</span>
                <p>ສາມາດໃຊ້ງານທີ່ໄວ ແລະ ສະດວກສະບາຍໃນການໃຊ້ງານ</p>
              </div>
            </div>
          </div>
        </v-col>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="card-network">
            <div class="container">
              <div class="icon">
                <i class="fas fa-signal-stream"></i>
              </div>
              <div class="description">
                <span>ຄື້ນໃໝ່ 700 MHz</span>
                <p>ສາມາດໃຊ້ງານທີ່ໄວ ແລະ ສະດວກສະບາຍໃນການໃຊ້ງານ</p>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </section>
    <section class="development">
      <div class="title">
        <h3>
          ພວກເຮົາພັດທະນາຢ່າງຕໍ່ເນື່ອງ ເພື່ອສັນຍານທີ່ໄວຂື້ນແລະ ທົ່ວເຖິງທຸຫພື້ນທີ່
        </h3>
      </div>
      <v-row>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="container">
            <div class="image">
              <v-img
                :src="require('@/assets/images/News1.jpg')"
                alt="moment"
              ></v-img>
            </div>
          </div>
        </v-col>
         <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="container">
            <div class="image">
              <v-img
                :src="require('@/assets/images/News1.jpg')"
                alt="moment"
              ></v-img>
            </div>
          </div>
        </v-col>
         <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="container">
            <div class="image">
              <v-img
                :src="require('@/assets/images/News1.jpg')"
                alt="moment"
              ></v-img>
            </div>
          </div>
        </v-col>
         <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="container">
            <div class="image">
              <v-img
                :src="require('@/assets/images/News1.jpg')"
                alt="moment"
              ></v-img>
            </div>
          </div>
        </v-col>
      </v-row>
    </section>
    <div class="used-tplus">
       <router-link :to="{name:'newNumber-SIM'}">
            <span>ປ່ຽນໃຈມາໃຊ້ TPlus</span><i class="fas fa-chevron-right"></i>
       </router-link>
    </div>
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'
export default {
  name: 'Mynetwork',
  components: {
    Carousel,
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
.mynetwork {
  width: 100%;
  background-color: $gray-light;

  .card-network {
    width: 100%;
    background-color: $white;
    border-radius: 0.5rem;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
    margin: 1rem 0;

    .container {
      width: 100%;
      padding: 2rem;
      text-align: center;

      i {
        width: 4rem;
        height: 4rem;
        background-color: $gray-light;
        border-radius: 50%;
        margin: auto;
        text-align: center;
        padding: 1.5rem 0;
        font-size: 24px;
        color: $primary-color;
      }

      .description {
        padding: 1rem 0;
      }
    }
  }
}

.development {
  width: 100%;
  .title {
    width: 100%;
    text-align: center;
    font-weight: 500;
    font-size: 18px;
    padding: 1rem 0;
  }

  .image{
      width: 100%;
      height: 300px;
      overflow: hidden;
      object-fit: cover;
  }
}

.used-tplus{
    padding: 1rem;
    text-align: center;
    background-color: $primary-color;

    span,i{
        font-size: 14px;
        font-weight: 500;
        margin: 0 .5rem;
        transition: .4s ease;
         color: $white;
    }
}
</style>