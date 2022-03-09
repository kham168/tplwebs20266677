<template>
  <div id="register-page">
    <div class="register-container">
      <div class="card-register">
        <div class="card-header">
          <nuxt-link to="/">
            <v-icon class="fa-home">fas fa-home</v-icon>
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
        <div class="card-content">
          <v-row>
            <v-col cols="12" xs="12" md="6" xl="6" lg="6">
              <v-img
                :src="require('@/assets/images/sapiensgirl.svg')"
                alt="register-img"
              ></v-img>
            </v-col>
            <v-col cols="12" xs="12" md="6" xl="6" lg="6">
              <div class="form">
                <h2>{{ $t('Register.title') }}</h2>
                <v-form v-model="valid" ref="form" lazy-validation>
                  <v-text-field
                    :label="$t('Register.name')"
                    v-model="data.name"
                    outlined
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    hint=""
                  ></v-text-field>
                  <v-text-field
                    :label="$t('Register.surname')"
                    v-model="data.surname"
                    outlined
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    hint=""
                  ></v-text-field>
                  <v-text-field
                    :label="$t('Login.phone')"
                    outlined
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    hint=""
                    placeholder="207xxxxxxx"
                    type="number"
                    v-model="data.tel"
                    prefix="+856"
                  ></v-text-field>
                  <v-text-field
                    :label="$t('Login.password')"
                    v-model="data.password"
                    outlined
                    required
                    :rules="[
                      $validator.simpleValid($t('Validator.require')),
                      $validator.passwordValid($t('Validator.password')),
                      $validator.maxLength($t('Validator.maxLength')),
                    ]"
                    hint=""
                    :append-icon="show ? 'fas fa-eye-slash' : 'fas fa-eye'"
                    :type="show ? 'password' : 'text'"
                    @click:append="show = !show"
                  ></v-text-field>
                  <div class="actions">
                    <v-btn
                      width="100%"
                      :loading="btnLoading"
                      :disabled="!valid"
                      @click="submitForm"
                      >{{ $t('Register.button') }}</v-btn
                    >
                  </div>
                </v-form>
              </div>
            </v-col>
          </v-row>
        </div>
        <div class="card-footer">
          <nuxt-link :to="{ name: 'login-form-login' }" class="back">{{
            $t('Register.back')
          }}</nuxt-link>
        </div>
      </div>
    </div>
    <OTP :Items="data" :enableTimer="enableTimer" />
  </div>
</template>

<script>
import { mapGetters, mapMutations, mapActions } from 'vuex'
import OTP from '@/components/Popup/OTP.vue'
export default {
  name: 'Register',
  components: {
    OTP,
  },
  layout: 'default',
  head() {
    return {
      title: 'Sign Up',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Sign Up',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'I offer your business digital solutions ...',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: '/Og_image.jpeg',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://tplus.la/login-form/register',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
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
      selectedItem: 'LA',
      show: true,
      valid: true,
      btnLoading: false,
      enableTimer: false,
      // *******Variables****** *
      data: {
        name: '',
        surname: '',
        tel: null,
        password: '',
      },
    }
  },

  computed: {
    ...mapGetters(['locales', 'locale']),
  },

  mounted() {},

  methods: {
    ...mapMutations(['SET_LANG']),
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),
    switchLocales(value) {
      this.SET_LANG(value)
      this.$i18n.locale = value
      window.location.reload()
    },

    submitForm() {
      this.$refs.form.validate()
      this.btnLoading = true
      if (this.$refs.form.validate() === true) {
        if (this.data) {
          this.$store
            .dispatch('register/userRegister', this.data)
            .then((res) => {
              if (res) {
                this.enableTimer = true
                this.$store.commit('SET_OTP_POPUP')
              }
              this.btnLoading = false
            })
            .catch((error) => {
              this.btnLoading = false
              if (error.response.status == 400) {
                this.error(this.$t('Notific.already'))
              } else if (error.response.status == 422) {
                this.error(this.$t('Notific.422'))
              } else if (error.response.status == 408) {
                this.error(this.$t('Notific.Otperror'))
              } else {
                this.error(this.$t('Notific.error'))
              }
            })
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.register-container {
  width: 100%;
  height: 100vh;
  background-image: linear-gradient(
    to left bottom,
    #ffff00,
    #fff801,
    #fff204,
    #ffeb07,
    #ffe50c,
    #ffe519,
    #fee623,
    #fee62a,
    #feec37,
    #fef343,
    #fff94e,
    #ffff58
  );
  display: flex;
  justify-content: center;
  align-items: center;

  .card-register {
    width: 80%;
    padding: 1rem 2rem;
    background-color: $white;
    border-radius: 0.2rem;

    .card-header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .fa-home,
      .fa-globe-africa {
        color: $black;
      }
    }
    .card-content {
      width: 100%;
      padding: 1rem 0;

      .form {
        width: 100%;
        text-align: center;
        h2 {
          font-size: 1.5rem;
          color: $black;
          margin: 1rem 0;
        }
      }
    }
    .card-footer {
      width: 100%;
      text-align: left;
      .back {
        font-size: 0.8rem;
        color: $black;
        transition: all 0.3s ease;
        &:hover {
          color: $primary-color;
          letter-spacing: 1px;
        }
      }
    }
  }
}

// ***************************** Mobile device *****************************
@media (max-width: 768px) {
  .register-container {
    width: 100%;
    display: inline-block;
    padding: 0;
    height: fit-content;

    .card-register {
      width: 100%;
    }
  }
}
</style>
