<template>
  <div id="SIM-ID">
    <div class="sim-container">
      <div class="banner">
        <div class="container">
          <h1>{{ $t('SimCard.buySIM.title') }}</h1>
        </div>
      </div>
      <div class="form">
        <div class="container">
          <div class="booking-product">
            <div class="items">
              <div class="icon">
             <i class="fas fa-phone-alt"></i>
            </div>
            <h3>{{$route.query.number}}</h3>
            </div>
            <div class="items">
              <div class="icon">
              <i class="fas fa-sim-card"></i>
            </div>
            <h3>{{$route.query.type}}</h3>
            </div>
          </div>
          <div class="booking--container">
            <v-form ref="form" lazy-validation v-model="valid">
              <v-row>
                <v-col cols="12" sm="12" md="12" xl="12" lg="12">
                  <v-text-field
                    :label="$t('SimCard.buySIM.number')"
                    outlined
                    required
                    readonly
                    v-model="$route.query.number"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="12" md="12" xl="12" lg="12">
                  <v-text-field
                    :label="$t('SimCard.buySIM.name')"
                    outlined
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    v-model="order.name"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-form>
            <div class="actions text-right">
              <v-btn @click="Reset" class="mx-3" color="success" text>{{
                $t('SimCard.buySIM.cancel')
              }}</v-btn>
              <v-btn
                @click="BookingSIM"
                :disabled="!valid"
                :loading="btnLoading"
                color="success"
                >{{ $t('SimCard.buySIM.submit') }}</v-btn
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  name: 'Simid',
  layout: 'public',
  data() {
    return {
      valid: true,
      btnLoading: false,
      order: {
        number: this.$route.query.number,
        name: null,
      },
    }
  },

  mounted() {},

  methods: {
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),
    BookingSIM() {
      this.$refs.form.validate()
      if (this.$route.query.type == 'ເບີງາມ') {
        this.Booking('book-nice-phone_number')
      } else if (this.$route.query.type == 'ເບີທຳມະດາ') {
        this.Booking('book-phone_number')
      } else {
        this.warning(this.$t('Notific.warning'))
        this.$router.back()
      }
    },
    async Booking(api) {
      this.btnLoading = true
      await this.$axios
        .post(api, {
          custname: this.order.name,
          phoneNo: this.order.number,
        })
        .then((res) => {
          if (res.status == 200) {
            this.success(this.$t('Notific.preorderSucc'))
            this.$refs.form.reset()
            this.$router.back()
          }
          this.btnLoading = false
        })
        .catch((error) => {
          this.btnLoading = false
          if (error.response.status == 400) {
            this.warning(
              this.$t('Notific.preorderErr') +
                ' ' +
                'error code:' +
                error.response.status
            )
          } else {
            this.error(
              this.$t('Notific.preorderErr') +
                ' ' +
                'error code:' +
                error.response.status
            )
          }
        })
    },

    Reset() {
      this.$refs.form.reset()
      this.$router.back()
    },
    FormatMoney(amount) {
      var formatter = new Intl.NumberFormat('la-LA', {
        style: 'currency',
        currency: 'LAK',
      })

      return formatter.format(amount)
    },
  },
}
</script>

<style lang="scss" scoped>
.sim-container {
  width: 100%;
  height: 580px;
  background-color: $gray-light;
  position: relative;
  .banner {
    width: 100%;
    height: 300px;
    background: linear-gradient(
      105.58deg,
      #fddd1c 0.43%,
      #ffe549 54.36%,
      #ffeb73 100%
    );
    .container {
      width: 100%;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      color: $white;
      padding: 3rem 20px;
    }
  }

  .form {
    width: 60%;
    background-color: $white;
    border-radius: 0.3rem;
    position: absolute;
    top: 150px;
    left: 20%;
    margin: auto;

    .booking-product{
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items:center ;
      gap: 4rem;

      .items{
        text-align: center;
        padding: 1rem 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        .icon{
          margin: .5rem 0;
          width: 3rem;
          height: 3rem;
          background-color: $primary-color;
          text-align: center;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          i{
            font-size: 24px;
            color: $white;
          }
        }
      }
    }

    .booking--container{
      padding: 0 20px;
    }
  }
}

@media (max-width: 768px) {
  .banner {
    .container {
      h1 {
        font-size: 18px;
        margin-top: 20px;
      }
    }
  }

  .sim-container {
    width: 100%;
    height: 500px;
    .form {
      width: 100%;
      left: 0;
    }
  }
  .sim {
    .card .sim-icon {
      width: 80%;
      padding: 0;
      margin: 0;
      margin-top: 0.5rem;
    }
  }
}
</style>