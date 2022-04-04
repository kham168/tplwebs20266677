<template>
  <div id="Package-detail">
    <div class="card-package-detail">
      <div class="card-content">
        <div class="header">
          <div class="bar"></div>
        </div>
        <Loading v-if="loading" />
        <div class="content" v-else>
          <v-row>
            <v-col cols="12" xs="12" sm="12" md="4" xl="4" lg="4">
              <div class="image-card">
                <v-img :src="aPackage.image" alt="image-card"></v-img>
              </div>
            </v-col>
            <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
              <div class="register-package">
                <div class="package-detail">
                  <div class="icon">
                    <i class="fas fa-gift"></i>
                  </div>
                  <div class="detail">
                    <h4>{{ aPackage.title }}</h4>
                    <span>{{ $t('Subscribe.content.name') }}</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                   <i class="fas fa-tachometer-alt-average"></i>
                  </div>
                  <div class="detail">
                    <h4>{{ aPackage.capacity }}</h4>
                    <span>{{ $t('Subscribe.content.capacity') }}</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="far fa-calendar-alt"></i>
                  </div>
                  <div class="detail">
                    <h4>{{ aPackage.date }}</h4>
                    <span>{{ $t('Subscribe.content.date') }}</span>
                  </div>
                </div>
                <div class="package-detail">
                  <div class="icon">
                    <i class="fas fa-money-bill-alt"></i>
                  </div>
                  <div class="detail">
                    <h4>{{ aPackage.price }}</h4>
                    <span>{{ $t('Subscribe.content.price') }}</span>
                  </div>
                </div>
              </div>
              <div class="input-number">
                <div class="content">
                  <h4>{{ $t('Subscribe.content.onlineRegister') }}</h4>
                  <v-form ref="form" lazy-validation v-model="valid">
                    <v-text-field
                      :label="$t('Login.phone')"
                      required
                      outlined
                      :rules="[$validator.simpleValid($t('Validator.require'))]"
                      type="number"
                      placeholder="207xxxxxxx"
                      v-model="phone"
                      prefix="+856"
                    ></v-text-field>
                  </v-form>
                  <span>{{ $t('Subscribe.content.note') }}</span>
                </div>
                <div class="card-action">
                  <v-btn
                    @click.prevent="RegisterPackage"
                    :disabled="!valid"
                    :loading="btnSending"
                    color="success"
                    >{{ $t('Subscribe.content.button') }}</v-btn
                  >
                </div>
              </div>
            </v-col>
          </v-row>
        </div>
        <Empty v-show="noData" />
      </div>
    </div>
  </div>
</template>

<script>
import Loading from '../../components/Loading.vue'
import Empty from '../../components/DataEmpty.vue'
import {mapActions} from 'vuex'
export default {
  name: 'Packagedetail',
  layout: 'public',
  middleware: ['auth'],
  components: {
    Loading,
    Empty,
  },
  head() {
    return {
      title: this.aPackage.title,
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: this.aPackage.title,
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.aPackage.capacity,
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: this.aPackage.image,
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://tplus.la/',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
        },
         {
          hid: `keywords`,
          name: 'keywords',
          keywords:
            'Laos,Teen,lao digital,telecommunication,lao telco,data package in laos, internet package, Laos 3G, 4G, luk 7,ຫລັກ7, ໄວລຸ້ນ, ໂທລະຄົມ, ດິຈິຕອນ',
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
      loading: true,
      noData: false,
      valid: true,
      btnSending: false,
      aPackage: {},
      phone:null,
    }
  },
  created() {
    this.getPackage()
  },

  mounted() {},

  methods: {
      ...mapActions({
      success:'modal/setSuccess',
       warning:'modal/setWarning',
       error:'modal/setError'
    }),
    async getPackage() {
      await this.$axios
        .get(`packages-slug/${this.$route.params.slug}`)
        .then((res) => {
          if (res) {
            const data = res.data.data
            if (this.$store.getters.locale == 'en') {
              this.aPackage = {
                title: data.NewPackageTrans[0].name,
                price:data.NewPackageTrans[0].detail.split('/')[0],
                capacity:data.NewPackageTrans[0].detail.split('/')[1],
                date:data.NewPackageTrans[0].detail.split('/')[2],
                image: data.NewPackageTrans[0].image,
                code: data.code,
              }
            } else {
              this.aPackage = {
                title: data.name,
                price:data.detail.split('/')[0],
                capacity:data.detail.split('/')[1],
                date:data.detail.split('/')[2],
                image: data.image,
                code: data.code,
              }
            }
            this.noData = false
          }
          this.loading = false
        })
        .catch((error) => {
          this.loading = false
          if (error.response.status == 401) {
            this.noData = true
             this.error(this.$t('Notific.packageRegis.401'))
          }
        })
    },
    async RegisterPackage() {
      this.$refs.form.validate()
      this.btnSending = true
      await this.$axios
        .post('packages-register', {
            telephone:this.phone,
            code:String(this.aPackage.code),
            pname:this.aPackage.title
        })
        .then((res) => {
          if (res.status == 200) {
            this.success(this.$t('Notific.packageRegis.200'))
            setTimeout(() => {
                window.location.reload();
                this.$router.back();
            }, 300);
          }
          this.btnSending = false
        })
        .catch((error) => {
          console.log(error.response.status);
          this.btnSending = false
          if(error.response.status == 422){
             this.warning(this.$t('Notific.packageRegis.422'))
          }else if(error.response.status == 500){
             this.error(this.$t('Notific.packageRegis.500'))
          }else if(error.response.status == 400){
            this.error(this.$t('Notific.packageRegis.400'))
          }else if(error.response.status == 408){
            this.error(this.$t('Notific.packageRegis.408'))
          }
        })
    },
  },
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

@media (max-width: 768px) {
  .card-package-detail {
    width: 100%;
    padding: 1rem;
    .card-content {
      width: 100%;
      margin: 0;
    }
  }
}
</style>