<template>
  <div id="Package-detail">
    <div class="card-package-detail">
      <div class="card-content">
        <div class="header">
          <div class="bar"></div>
          <router-link to="#">
            <span> <i class="fal fa-long-arrow-left"></i>{{$t('Subscribe.back')}}</span>
          </router-link>
        </div>
        <div class="content">
          <v-row>
            <v-col cols="12" xs="12" sm="12" md="4" xl="4" lg="4">
              <div class="image-card">
                <v-img
                  :src="require('@/assets/images/package3.jpg')"
                  alt="image-card"
                ></v-img>
              </div>
              <div class="title">
                <h4>
                  ⚔🚀ແພກເກັດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດ
                  ທີ່ສຸດຂອງສາຍເກມມິ້ງ🚀⚔
                </h4>
              </div>
            </v-col>
            <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
              <div class="register-package">
                <div class="package-detail">
                  <div class="icon">
                    <i class="fal fa-tachometer-alt-fastest"></i>
                  </div>
                  <div class="detail">
                    <h4>2 Mbps</h4>
                    <span>{{$t('Subscribe.content.speed')}}</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="far fa-calendar-alt"></i>
                  </div>
                  <div class="detail">
                    <h4>7 ວັນ</h4>
                    <span>{{$t('Subscribe.content.date')}}</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="fas fa-money-bill-alt"></i>
                  </div>
                  <div class="detail">
                    <h4>10,000 ກີບ</h4>
                    <span>{{$t('Subscribe.content.price')}}</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="far fa-comment-alt-dots"></i>
                  </div>
                  <div class="detail">
                    <h4>777*101# ໂທອອກ</h4>
                    <span>{{$t('Subscribe.content.register')}}</span>
                  </div>
                </div>
              </div>
              <div class="input-number">
                <div class="content">
                  <h4>{{$t('Subscribe.content.onlineRegister')}}</h4>
                  <v-text-field
                    :label="$t('Login.phone')"
                    required
                    outlined
                    dense
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                  ></v-text-field>
                  <span>{{$t('Subscribe.content.note')}}</span
                  >
                </div>
                <div class="card-action">
                  <v-btn color="success">{{$t('Subscribe.content.button')}}</v-btn>
                </div>
              </div>
            </v-col>
          </v-row>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Packagedetail',
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.card-package-detail {
  width: 100%;
  background-color: $gray-light;
  border-radius: 0.3rem;
  display: flex;
  justify-content: center;
  align-items: center;

  .card-content {
    width: 80%;
    background-color: $white;
    margin: 50px 0;
    border-radius: 0.3rem;
    box-shadow: 5px 5px 20px 6px rgba(0, 0, 0, 0.02);

    .header {
      width: 100%;
      .bar {
        width: 100%;
        height: 10px;
        border-radius: 0.3rem 0.3rem 0 0;
        background-color: $primary-color;
      }

      span,
      i {
        font-size: 14px;
        font-weight: 500;
        margin: 1rem 0.5rem;
      }
    }
    .content {
      width: 100%;
      padding: 1rem;
      .image-card {
        width: 100%;
        border-radius: 0.3rem;
        overflow: hidden;
        object-fit: cover;
      }
      .title {
        width: 100%;
        height: 70px;
        padding: 0.5rem 0;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;

        h4 {
          font-size: 14px;
          font-weight: 500;
          color: $black;
        }
      }

      .register-package {
        width: 100%;
        padding: 0;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 1.5rem;

        .package-detail {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 0.5rem;
          .icon {
            width: 2.5rem;
            height: 2.5rem;
            padding: 1rem;
            background-color: $primary-color;
            border-radius: 50%;
            color: $white;
            display: flex;
            justify-content: center;
            align-items: center;

            i {
              font-size: 16px;
              font-weight: 500;
              color: $white;
            }
          }

          .detail {
            h4 {
              font-size: 14px;
              font-weight: 500;
              color: $black;
            }
            span {
              font-size: 12px;
              font-weight: 500;
              color: $black;
            }
          }
        }
      }

      .input-number {
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin: 70px 0;

        .content {
          width: 80%;
          border: 2px solid $primary-color;
          padding: 2rem;
          h4,
          span {
            text-align: center;
            margin: 0 0 1rem 0;
            font-size: 16px;
            font-weight: 500;
            color: $black;
          }
          span {
            color: $gray-dark;
            font-size: 12px;
          }
        }
        .card-action {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }
      }
    }
  }
}

@media (max-width:768px) {
  
  .card-package-detail{
    width: 100%;
    padding: 1rem;
    .card-content{
      width: 100%;
      margin:0;
    }
  }

}
</style>