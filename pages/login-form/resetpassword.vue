<template>
  <div id="forget-password">
    <div class="forget-password">
      <div class="card">
        <div class="container">
          <div class="header">
            <nuxt-link to="/">
              <v-icon>fas fa-home</v-icon>
            </nuxt-link>
            <div class="translate">
              <v-menu offset-y bottom transition="slide-y-transition">
                <template v-slot:activator="{ on, attrs }">
                  <v-icon class="fa-globe-africa">fas fa-globe-africa</v-icon>
                  <v-btn small text v-bind="attrs" v-on="on">
                    {{ $store.state.locale }}
                    <v-icon class="mx-1" size="10">far fa-chevron-down</v-icon>
                  </v-btn>
                </template>
                <v-list flat>
                  <v-subheader>{{
                    $t('Menubar.nav-menu.translate')
                  }}</v-subheader>
                  <v-list-item
                    v-for="(locale, i) in locales"
                    :key="i"
                    link
                    @click="switchLocales(locale.value)"
                  >
                    <v-list-item-title>
                      <div class="language-items">
                        <div class="image-flag">
                          <v-img :src="locale.flag"></v-img>
                        </div>
                        <span>{{ locale.name }}</span>
                      </div>
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </div>
          </div>
          <div class="content">
            <div class="container">
              <h3 class="text-center my-3">{{ $t('Login.reset') }}</h3>
              <v-form v-model="valid" ref="form" lazy-validation>
                <v-text-field
                  :label="$t('Login.phone')"
                  outlined
                  v-model="data.tel"
                  readonly
                ></v-text-field>
                <v-text-field
                  :label="$t('Login.otp')"
                  outlined
                  required
                  :rules="[$validator.simpleValid($t('Validator.require'))]"
                  v-model="data.otp"
                  autofocus
                ></v-text-field>
                <v-text-field
                  :label="$t('Login.password')"
                  outlined
                  required
                  :rules="[
                    $validator.simpleValid($t('Validator.require')),
                    $validator.passwordValid($t('Validator.password')),
                    $validator.maxLength($t('Validator.maxLength')),
                  ]"
                  v-model="data.newpassword"
                  :append-icon="show ? 'fas fa-eye-slash' : 'fas fa-eye'"
                  :type="show ? 'password' : 'text'"
                  @click:append="show = !show"
                ></v-text-field>
              </v-form>
              <div class="actions">
                <v-btn @click="reset" text>{{ $t('Login.cancel') }}</v-btn>
                <v-btn
                  @click="ResetPassword"
                  :disabled="!valid"
                  :loading="Sending"
                  color="success"
                  >{{ $t('Login.submit') }}</v-btn
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations, mapActions } from 'vuex'
import OTP from '@/components/Popup/OTP.vue'
export default {
  name: 'Fogetpassword',
  components: {
    OTP,
  },
  data() {
    return {
      selectedItem: 'LA',
      valid: true,
      show: true,
      Sending: false,
      data: {
        tel: this.$route.query.tel,
        otp: null,
        newpassword: null,
      },
    }
  },

  mounted() {},
  computed: {
    ...mapGetters(['locales', 'locale']),
  },
  methods: {
    ...mapMutations(['SET_LANG']),
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
      CustomerLogin: 'user/LoginUser',
    }),
    switchLocales(value) {
      this.SET_LANG(value)
      this.$i18n.locale = value
      window.location.reload()
    },
    reset() {
      this.$refs.form.reset()
      this.$router.push({ name: 'login-form-forgetpassword' })
    },
    ResetPassword() {
      this.Sending = true
      this.$refs.form.validate()
      if (this.data) {
        this.$axios
          .post('reset-password', {
            phone: this.data.tel,
            otp: this.data.otp,
            newPassword: this.data.newpassword,
          })
          .then((res) => {
            if (res.status == 200) {
              const data = {
                phone: this.data.tel,
                password: this.data.newpassword,
              }
              this.CustomerLogin(data)
                .then(() => {
                  this.success(this.$t('Notific.logged'))
                  this.Sending = false
                })
                .catch((error) => {
                  this.Sending = false
                  if (error.response.status == 404) {
                    this.error(this.$t('Notific.loggin.404'))
                  } else if (error.response.status == 401) {
                    this.warning(this.$t('Notific.loggin.401'))
                  } else {
                    this.error(this.$t('Notific.500'))
                  }
                })
            }
            this.Sending = false
          })
          .catch((error) => {
            this.Sending = false
            if (error.response.status == 422) {
              this.warning(this.$t('Notific.refill.422'))
            } else {
              this.error(this.$t('Notific.500'))
            }
          })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.forget-password {
  width: 100%;
  height: 100vh;
  justify-content: center;
  align-items: center;
  display: flex;
  background: linear-gradient(
    105.58deg,
    #fddd1c 0.43%,
    #ffe549 54.36%,
    #ffeb73 100%
  );

  .card {
    width: 80%;
    background-color: $white;
    border-radius: 0.3rem;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;

    .header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 1rem;

      i {
        font-size: 14px;
        color: $black;
      }
    }

    .content {
      display: flex;
      justify-content: center;
      align-items: center;
      .container {
        width: 60%;
      }
    }

    .actions {
      text-align: right;
    }
  }
}

@media (max-width: 768px) {
  .forget-password {
    .card {
      height: 100vh;
      width: 100%;

      .content {
        .container {
          width: 100%;
        }
      }
    }
  }
}
</style>
