<template>
  <div id="Activity-Item">
    <div class="carousel">
      <Carousel :Banner="ImageList" />
    </div>
    <section class="activity">
      <div class="container">
        <div class="image">
          <v-img
            :src="require(`@/assets/images/News3.jpg`)"
            alt="package-poster"
          ></v-img>
        </div>
        <div class="title">
          <h3>🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�</h3>
        </div>
        <div class="description">
          <div class="subtitle">
            <h3>ລາຍລະອຽດ</h3>
          </div>
          <p>
            📲 ລູກຄ້າທີພລັດ(ເບີຫລັກ7) ຕິດຕັ້ງແອັບ M money
            ລົງໃສ່ມືຖືສຳເລັດຮັບດາຕ້າຟີຮທັນທີ 3GB/2ມື້ 🎉 ຕື່ມເງິນເບີຫລັກ 7
            ຮັບສ່ວນຫຼຸດທັນທີ 5% 🎉 📲 M money ກະເປົາເງິນເທິງມືຖື ໂອນງ່າຍ
            ຈ່າຍສະດວກ 📲 ຈັບໂທລະສັບຂື້ນມາສະແກນ QR Code ດ້ານລຸ້ມເລີຍ
            ☎️ສອບຖາມຂໍ້ມູນເພີ່ມຕື່ມໂທ 1101
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'

export default {
  name: 'Activity',
  components: {
    Carousel,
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
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.activity {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  .container {
    width: 60%;
    background-color: $white;
    .image {
      width: 100%;
      overflow: hidden;
      object-fit: cover;
      border-radius: 0.3rem;
    }
    .title {
      width: 100%;
      padding: 1rem;

      h3 {
        font-size: 18px;
        font-weight: 500;
        color: $black;
      }
    }
    .description {
        width: 100%;
        padding: 0 1rem;
        .subtitle{
            padding: 1rem 0;
            font-size: 16px;
            color: $black;
        }
          p{
          font-size: 14px;
          font-weight: 500;
          line-height: 2;
          color: $gray-dark;
      }
      }
  }
}

@media (max-width:768px) {
    .activity{
        width: 100%;
        margin: 1rem 0;
        .container{
            width: 100%;
        }
    }
}
</style>