<template>
  <div id="my-package">
    <section class="my-package-container">
      <div class="my-package">
        <v-row>
          <v-col cols="12" xs="12" sm="12" md="4" xl="4" lg="4">
            <div class="image">
              <v-img
                :src="require('@/assets/images/package1.jpg')"
                alt="my-package"
              ></v-img>
            </div>
          </v-col>
          <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
            <v-row>
              <v-col cols="12">
                <div class="card-package">
                  <div class="content">
                    <div class="icon">
                      <i class="fas fa-gift"></i>
                    </div>
                    <div class="description">
                      <h3>ຊື່ແພັກເກັດ</h3>
                      <span>ເນັດແຮງຫຼີ້ນເກມບໍ່ມີສະດຸດ</span>
                    </div>
                  </div>
                  <div class="content">
                    <div class="icon">
                      <i class="far fa-calendar-alt"></i>
                    </div>
                    <div class="description">
                      <h3>ວັນໝົດອາຍຸ</h3>
                      <span>03/03/2022</span>
                    </div>
                  </div>
                </div>
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="6">
                <div class="card-package-used">
                  <div class="content-used">
                    <i class="fas fa-gift"></i>
                    <div class="description">
                      <h3>ດາຕ້າທັງໝົດທີ່ເຫຼືອ</h3>
                      <h2 class="amount">7,127 MB</h2>
                    </div>
                  </div>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="card-package-used">
                  <div class="content-used">
                    <i class="fas fa-gift"></i>
                    <div class="description">
                      <h3>ດາຕ້າທັງໝົດ</h3>
                      <h2 class="amount">7,127 MB</h2>
                    </div>
                  </div>
                </div>
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12">
                <div class="card-package">
                  <div class="content">
                    <div class="icon">
                      <i class="fas fa-phone-alt"></i>
                    </div>
                    <div class="description">
                      <h3>ຊື່ແພັກເກັດ</h3>
                      <h2 class="amount">50,000 <span>Kip</span></h2>
                    </div>
                  </div>
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </div>
    </section>
    <section class="package-history">
        <div class="header">
            <h2>ປະຫວັດການລະໝັກແພັກເກັດ</h2>
        </div>
        <DataEmpty/>
    </section>
  </div>
</template>

<script>
import DataEmpty from '@/components/DataEmpty.vue'
export default {
  name: 'Mypackage',
  components:{
      DataEmpty
  },
  layout: 'public',
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.image {
  width: 100%;
  height: 450px;
  border-radius: 0.3rem;
  object-fit: cover;
  overflow: hidden;
}

.card-package {
  width: 100%;
  border: 1px solid $primary-color;
  border-radius: 0.2rem;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.content {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.icon {
  width: 3rem;
  height: 3rem;
  background-color: $primary-color;
  border-radius: 50%;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  color: $primary-color;
  font-size: 24px;
}

h3 {
  font-size: 14px;
  color: $black;
}

span {
  font-size: 16px;
  color: $primary-color;
}
.amount {
        font-size: 24px;
        color: $primary-color;
      }

//////////////////////

.card-package-used {
  width: 100%;
  border: 1px solid $primary-color;
  border-radius: 0.2rem;
  padding: 1rem;

  .content-used {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 1rem;

    i {
      font-size: 48px;
      color: $primary-color;
    }

    .description {
      .amount {
        font-size: 24px;
        color: $primary-color;
      }
    }
  }
}
</style>