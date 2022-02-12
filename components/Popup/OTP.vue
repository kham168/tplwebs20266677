<template>
  <div>
    <div class="container">
      <!-- $store.state.OptPopup -->
      <v-dialog
        v-model="$store.state.OptPopup "
        max-width="600px"
        persistent
        dialog-transition
      >
        <template>
          <div class="card-otp">
            <div class="card-header">
              <!-- <v-btn icon @click="$store.commit('SET_OTP_POPUP')">
                <v-icon class="fa-times-circle">fas fa-times-circle</v-icon>
              </v-btn> -->
            </div>
            <div class="card-content">
              <h4>{{ $t('OTP.title') }} {{ Items.tel }}</h4>
              <div style="display: flex; flex-direction: row">
                <v-otp-input
                  ref="otpInput"
                  v-model="data.otp"
                  input-classes="otp-input"
                  separator=" "
                  :num-inputs="6"
                  :should-auto-focus="true"
                  :is-input-num="true"
                  required
                  @on-complete="handleOnComplete"
                />
              </div>
              <div id="timer" style="font-size: 18px">{{ timer }}</div>
            </div>
            <div class="card-actions">
              <v-btn
                @click.prevent="RefreshOTP"
                :disabled="DisableButton"
                outlined
                class="mx-3"
              >
                <i class="far fa-undo-alt"></i>
              </v-btn>
              <v-btn
                @click="SubmitOTP"
                :disabled="onDisable"
                :loading="btnLoading"
                color="success"
                >{{ $t('OTP.confirm') }}</v-btn
              >
            </div>
          </div>
        </template>
      </v-dialog>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  name: 'Otp',
  props: ['Items', 'enableTimer'],
  data() {
    return {
      dialog: true,
      btnLoading: false,
      DisableButton: true,
      onDisable: false,
      timer: 60,
      data: {
        tel: null,
        otp: null,
      },
    }
  },

  mounted() {},
  watch: {
    enableTimer(value) {
      if (value) {
        setTimeout(() => {
          this.timer--
        }, 1000)
      }
    },
    timer: {
      handler(value) {
        if (value > 0 && this.enableTimer) {
          this.onDisable = false
          this.DisableButton = true
          setTimeout(() => {
            this.timer--
          }, 1000)
        } else if (value <= 0) {
          this.onDisable = true
          this.DisableButton = false
        }
      },
      immediate: true,
    },
  },
  computed: {},
  methods: {
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
      CustomerLogin: 'user/LoginUser',
    }),

    // input opt
    handleOnComplete(value) {
      this.data.otp = value
      this.data.tel = this.Items.tel
    },
    // submit
    SubmitOTP() {
      this.btnLoading = true
      if (this.data) {
        this.$store
          .dispatch('register/userOtp', this.data)
          .then((res) => {
            if (res) {
              this.success(this.$t('Notific.success'))
              this.$store.commit('SET_OTP_POPUP')

              // loggin
              const data = {
                phone: this.Items.tel,
                password: this.Items.password,
              }
              this.CustomerLogin(data)
                .then(() => {
                  this.success(this.$t('Notific.logged'))
                  this.btnLoading = false
                })
                .catch(() => {
                  this.btnLoading = false
                  this.warning(this.$t('Notific.warning'))
                })
            }
            this.btnLoading = false
          })
          .catch((error) => {
            this.btnLoading = false
            if (error.response.status == 400) {
              this.warning(this.$t('Notific.warning'))
            } else {
              this.error(this.$t('Notific.error'))
            }
          })
      }
    },

    // Refresh OTP
    RefreshOTP() {
      if (this.data) {
        this.$store
          .dispatch('register/userRegister', this.Items)
          .then((res) => {
            if (res) {
              // this.success(this.$t('Notific.success'))
              // this.$store.commit('SET_OTP_POPUP')
              this.timer = 60
              this.enableTimer = true
            }
            this.btnLoading = false
          })
          .catch((error) => {
            this.btnLoading = false
            if (error.response.status == 400) {
              this.timer = 60
              this.enableTimer = true
            } else if (error.response.status == 408) {
              this.DisableButton = true
              this.error(this.$t('Notific.Otperror'))
              document.getElementById('timer').innerHTML =
                this.$t('Notific.Otperror')
            } else {
              this.error(this.$t('Notific.error'))
            }
          })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.card-otp {
  width: 100%;
  padding: 1rem;
  border-radius: 0.3rem;
  background-color: $white;

  .card-header {
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .fa-times-circle {
      color: $primary-color;
    }
  }
  .card-content {
    width: 100%;
    height: 150px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    padding: 0.5rem 0;
  }
  .card-actions {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
}
</style>

<style lang="scss">
.otp-input {
  width: 50px;
  height: 50px;
  padding: 5px;
  margin: 0 10px;
  font-size: 20px;
  border-radius: 4px;
  border: 1px solid $primary-color;
  text-align: center;
  &.error {
    border: 1px solid red !important;
  }
  &:focus {
    border: 1.5px solid $primary-color !important;
  }
}
.otp-input::-webkit-inner-spin-button,
.otp-input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
