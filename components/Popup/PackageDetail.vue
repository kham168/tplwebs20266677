<template>
  <div id="Package-detail">
    <v-dialog v-model="$store.state.package_detail" max-width="800px" fullscreen persistent dialog-transition>
      <div class="card-package-detail">
        <div class="card-header">
          <h4>ລະລະອຽດແພັກເກັດ</h4>
          <v-btn @click="$store.commit('SET_PACKAGE_DETAIL')" icon>
            <v-icon>far fa-times-circle</v-icon>
          </v-btn>
        </div>
        <div class="card-content">
          <v-row>
            <v-col cols="12" xs="12" sm="12" md="4" xl="4" lg="4">
              <div class="image-card">
                <v-img
                  :src="require('@/assets/images/package3.jpg')"
                  alt="image-card"
                ></v-img>
              </div>
            </v-col>
            <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
              <div class="title">
                <h4>
                  ⚔🚀ແພກເກັດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດ
                  ທີ່ສຸດຂອງສາຍເກມມິ້ງ🚀⚔
                </h4>
              </div>
              <div class="date-post my-1">
                <span style="font-size: 12px">ໂພດສເມື່ອ 10 ຕຸລາ 2021</span>
              </div>
              <div class="decription">
                <h5>
                  🎮ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ
                  ເຫມາະສຳລັບກຸ່ມຄົນທີ ຫີຼນເກມຕ້ອງການເນດຄວາມໄວສູງ
                  ໃຫ້ທ່ານຫີຼນເກມແບບບມີສະດຸດ
                </h5>
              </div>
              <div class="register-package">
                <div class="package-detail">
                  <div class="icon">
                    <i class="fas fa-tachometer-alt"></i>
                  </div>
                  <div class="detail">
                    <h4>2 Mbps</h4>
                    <span>ຄວາມໄວສູງສຸດ</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="far fa-calendar-alt"></i>
                  </div>
                  <div class="detail">
                    <h4>7 ວັນ</h4>
                    <span>ອາຍຸການໃຊ້ງານ</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="fas fa-money-bill-alt"></i>
                  </div>
                  <div class="detail">
                    <h4>10,000 ກີບ</h4>
                    <span>ລາຄາແພັກເກັດ</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="far fa-comment-alt-dots"></i>
                  </div>
                  <div class="detail">
                    <h4>777*101# ໂທອອກ</h4>
                    <span>ລົງທະບຽນແພັກເກັດ</span>
                  </div>
                </div>
              </div>
              <div class="input-number">
                <div class="content">
                  <h4>ປ້ອນເບີໂທລະສັບແລ້ວຮັບລະຫັດຜ່ານ SMS</h4>
                  <v-text-field
                    :label="$t('Login.phone')"
                    required
                    outlined
                    dense
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                  ></v-text-field>
                </div>
              </div>
              <div class="card-action">
                <v-btn color="success">ດຳເນີນການ</v-btn>
              </div>
            </v-col>
          </v-row>
        </div>
      </div>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: 'Packagedetail',

  data() {
    return {
      
    }
  },

  mounted() {
    
  },

  methods: {},
}
</script>

<style lang="scss" scoped>
.card-package-detail {
  width: 100%;
  background-color: $white-color;
  border-radius: 0.3rem;

  .card-header {
    width: 100%;
    padding: 0.5rem 1rem;
    background-color: $primary-color;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .card-content {
    width: 100%;
    padding: 1rem 1rem;

    .image-card {
      width: 100%;
      border-radius: 0.3rem;
      overflow: hidden;
      object-fit: cover;
    }

    .title {
      width: 500px;
      height: 70px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;

      h4 {
        font-size: 1.1rem;
      }
    }

    .register-package {
      width: 100%;
      padding: 2rem 0;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: 2rem;

      .package-detail {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.5rem;
        .icon {
          width: 3rem;
          height: 3rem;
          padding: 1rem;
          background-color: $primary-light;
          border-radius: 50%;
          color: $primary-dark;
          display: flex;
          justify-content: center;
          align-items: center;

          i {
            font-size: 1.5rem;
          }
        }

        .detail {
          h4 {
            font-size: 1rem;
            font-weight: 600;
          }
          span {
            font-size: 0.8rem;
          }
        }
      }
    }

    .input-number {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;

      .content {
        width: 80%;
        text-align: center;
        h4 {
          margin: 0 0 1rem 0;
        }
      }
    }
    .card-action {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
  }
  }
}
</style>