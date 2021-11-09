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
                  <v-list-item-title>{{ locale.name }}</v-list-item-title>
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
                <v-form ref="form" v-model="valid" lazy-validation>
                  <v-text-field
                    outlined
                    placeholder="020 7xxxxxxx"
                    hint=""
                    dense
                    :label="$t('Login.phone')"
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                  ></v-text-field>
                  <v-text-field
                    outlined
                    hint=""
                    dense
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
                      width="100%"
                      >{{ $t('Login.button') }}</v-btn
                    >
                  </div>
                  <div class="sub-menu">
                    <nuxt-link to="#" class="forget-password"
                      ><v-icon class="mx-1 fa-exclamation-circle"
                        >fas fa-exclamation-circle</v-icon
                      >{{ $t('Login.forgetPass') }}</nuxt-link
                    >
                  </div>
                </v-form>
              </div>
            </v-col>
          </v-row>
        </div>
        <div class="footer">
          <nuxt-link to="/LoginForm/register" class="register">{{
            $t('Login.registerhere')
          }}</nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex'
export default {
  name: 'Login',
  layout: 'default',
  data() {
    return {
      selectedItem: 'LA',
      show: true,
      valid: true,
    }
  },

  computed: {
    ...mapGetters(['locales', 'locale']),
  },

  mounted() {},

  methods: {
    ...mapMutations(['SET_LANG']),
    switchLocales(value) {
      this.SET_LANG(value)
      this.$i18n.locale = value
      window.location.reload()
    },
    submitForm() {
      this.$refs.form.validate()
    },
  },
}
</script>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  height: 100vh;
  padding: 3rem 0;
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

  .login-form {
    width: 80%;
    background-color: $white-color;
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
          color: $black-color;
          font-size: 1.1rem;
        }
      }

      .translate {
        .fa-globe-africa {
          color: $black-color;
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

      .form {
        width: 100%;
        padding: 0 1rem;

        .form-title {
          width: 100%;
          text-align: center;
          padding: 1rem 0;

          h2 {
            color: $primary-color;
            span {
              color: $primary-color;
            }
          }
        }

        .actions {
          width: 100%;
        }
        .sub-menu {
          width: 100%;
          padding: 0.5rem 0;
          .forget-password {
            font-size: 0.8rem;
            transition: all 0.3s ease;

            &:hover {
              color: $primary-color;
            }

            .fa-exclamation-circle {
              color: $black-color;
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
        color: $black-color;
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
</style>