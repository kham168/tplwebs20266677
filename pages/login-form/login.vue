<template>
  <div id="Login">
    <div class="login-container">
      <div class="login-form">
        <div class="header">
          <div class="image">
            <nuxt-link to="/">
              <v-icon>fas fa-home</v-icon>
            </nuxt-link>
          </div>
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
          <v-row>
            <v-col cols="12" lg="6" xl="6" md="6">
              <div class="banner">
                <v-img
                  :src="require('@/assets/images/sapiens.svg')"
                  alt="login-banner"
                ></v-img>
              </div>
            </v-col>
            <v-col cols="12" lg="6" xl="6" md="6">
              <div class="form">
                <div class="form-title">
                  <h2>{{ $t('Login.title') }}</h2>
                </div>
                <h5 class="show-error">
                  {{ $store.getters['user/ShowMsgErrors'] }}
                </h5>
                <v-form ref="form" v-model="valid" lazy-validation>
                  <v-text-field
                    v-model="loginData.phone"
                    type="number"
                    outlined
                    placeholder="207xxxxxxx"
                    hint=""
                    :label="$t('Login.phone')"
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    prefix="+856"
                  ></v-text-field>
                  <v-text-field
                    v-model="loginData.password"
                    outlined
                    hint=""
                    :label="$t('Login.password')"
                    :append-icon="show ? 'fas fa-eye-slash' : 'fas fa-eye'"
                    :type="show ? 'password' : 'text'"
                    @click:append="show = !show"
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    required
                  ></v-text-field>
                  <div class="actions">
                    <v-btn
                      @click="submitForm"
                      :disabled="!valid"
                      :loading="btnLoading"
                      width="100%"
                      class="btn-login"
                      >{{ $t('Login.button') }}</v-btn
                    >
                  </div>
                  <div class="sub-menu">
                    <nuxt-link
                      :to="{ name: 'login-form-forgetpassword' }"
                      class="forget-password"
                    >
                      {{ $t('Login.forgetPass') }}</nuxt-link
                    >
                    <nuxt-link
                      :to="{ name: 'login-form-register' }"
                      class="register"
                      >{{ $t('Login.registerhere') }}</nuxt-link
                    >
                  </div>
                </v-form>
              </div>
            </v-col>
          </v-row>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations, mapActions } from 'vuex'
export default {
  name: 'Login',
  layout: 'default',
  head() {
    return {
      title: 'Sign In',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Sign In to TPLUS',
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
          content: 'https://tplus.la/login-form/login',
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
      loginData: {
        phone: null,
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
      CustomerLogin: 'user/LoginUser',
    }),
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
      this.SignIN()
    },
    SignIN() {
      this.btnLoading = true
      this.CustomerLogin(this.loginData)
        .then(() => {
          this.success(this.$t('Notific.logged'))
          this.btnLoading = false
        })
        .catch((error) => {
          this.btnLoading = false
          if (error.response.status == 404) {
            this.error(this.$t('Notific.loggin.404'))
          } else if (error.response.status == 401) {
            this.warning(this.$t('Notific.loggin.401'))
          } else {
            this.error(this.$t('Notific.500'))
          }
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  height: 100vh;
  padding: 3rem 0;
  // background-image: linear-gradient(
  //   to left bottom,
  //   #ffff00,
  //   #fff801,
  //   #fff204,
  //   #ffeb07,
  //   #ffe50c,
  //   #ffe519,
  //   #fee623,
  //   #fee62a,
  //   #feec37,
  //   #fef343,
  //   #fff94e,
  //   #ffff58
  // );
  background: linear-gradient(
    105.58deg,
    #fddd1c 0.43%,
    #ffe549 54.36%,
    #ffeb73 100%
  );

  display: flex;
  justify-content: center;
  align-items: center;

  .login-form {
    width: 80%;
    background-color: $white;
    border-radius: 0.2rem;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
    padding: 1rem 3rem;

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;

      .image {
        .fa-home {
          color: $black;
          font-size: 1.1rem;
        }
      }

      .translate {
        .fa-globe-africa {
          color: $black;
          font-size: 1.1rem;
        }
      }
    }
    .content {
      width: 100%;
      padding: 1rem 0;
      .banner {
        width: 100%;
        overflow: hidden;
        object-fit: cover;
      }

      .show-error {
        font-size: 14px;
        font-weight: 500;
        text-align: center;
        color: red;
        margin: 1rem 0;
      }

      .form {
        width: 100%;
        margin: auto;

        .form-title {
          width: 100%;
          text-align: center;
          padding: 1rem 0;
          margin: 1rem 0;

          h2 {
            color: $black;
            font-size: 24px;
            font-weight: 500;
          }
        }

        .actions {
          width: 100%;
          .btn-login {
            border-radius: 0.2rem;
            height: 2.5rem;
          }
        }
        .sub-menu {
          width: 100%;
          padding: 1rem 0;
          display: flex;
          justify-content: space-between;
          .forget-password {
            font-size: 14px;
            font-weight: 500;
            color: $black;
            transition: all 0.3s ease;

            &:hover {
              color: $primary-color;
            }
          }

          .register {
            font-size: 14px;
            color: $primary-color;
            font-weight: 500;
            transition: all 0.3s ease;

            &:hover {
              letter-spacing: 0.5px;
            }
          }
        }

        .v-icon.v-icon {
          font-size: 18px !important;
        }
      }
    }
    .footer {
      width: 100%;
      text-align: right;
      .register {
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

//icons
.v-icon.v-icon {
  font-size: 18px !important;
}

// ***************************** Mobile device *****************************
@media (max-width: 768px) {
  .login-container {
    width: 100%;
    display: inline-block;
    padding: 0;
    height: fit-content;

    .login-form {
      width: 100%;
    }
  }
}
@media (max-width: 768px) {
  .login-container {
    width: 100%;
    display: inline-block;
    padding: 0;
    height: fit-content;

    .login-form {
      width: 100%;
    }
  }
}
</style>
