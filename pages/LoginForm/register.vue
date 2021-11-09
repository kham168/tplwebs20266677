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
                  <v-list-item-title>{{ locale.name }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </div>
        <div class="card-content">
          <v-row>
            <v-col cols="12" xs="12" md="6" xl="6" lg="6"> 
                <v-img :src="require('@/assets/images/sapiensgirl.svg')" alt="register-img"></v-img>
            </v-col>
            <v-col cols="12" xs="12" md="6" xl="6" lg="6">
              <div class="form">
                <h2>{{$t('Register.title')}}</h2>
                <v-form v-model="valid" ref="form" lazy-validation>
                  <v-text-field
                    :label="$t('Register.username')"
                    outlined
                    dense
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    hint=""
                  ></v-text-field>
                  <v-text-field
                    :label="$t('Login.phone')"
                    outlined
                    dense
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    hint=""
                    placeholder="0207xxxxxxx"
                    type="number"
                    v-model="phoneNumber"
                  ></v-text-field>
                  <v-text-field
                    :label="$t('Login.password')"
                    outlined
                    dense
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    hint=""
                    :append-icon="show ? 'fas fa-eye-slash' : 'fas fa-eye'"
                    :type="show ? 'password' : 'text'"
                    @click:append="show = !show"
                  ></v-text-field>
                  <v-text-field
                    :label="$t('Register.passCon')"
                    outlined
                    dense
                    required
                    :rules="[$validator.simpleValid($t('Validator.require'))]"
                    hint=""
                    :append-icon="
                      showconpass ? 'fas fa-eye-slash' : 'fas fa-eye'
                    "
                    :type="showconpass ? 'password' : 'text'"
                    @click:append="showconpass = !showconpass"
                  ></v-text-field>
                  <div class="actions">
                    <v-btn width="100%" :disabled="!valid" @click="submitForm"
                      >{{$t('Register.button')}}</v-btn
                    >
                  </div>
                </v-form>
              </div>
            </v-col>
          </v-row>
        </div>
        <div class="card-footer">
          <nuxt-link to="/LoginForm/login" class="back">{{$t('Register.back')}}</nuxt-link>
        </div>
      </div>
    </div>
    <OTP :phoneNumber="phoneNumber"/>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex'
import OTP from "@/components/Popup/OTP.vue"
export default {
  name: 'Register',
  components:{
  OTP,
  },
  layout: 'default',
  data() {
    return {
      selectedItem: 'LA',
      show: true,
      showconpass: true,
      valid: true,
      // *******Variables****** *
      phoneNumber:'',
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
      if(this.$refs.form.validate()===true){
        this.$store.commit('SET_OTP_POPUP')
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
    background-color: $white-color;
    border-radius: 0.2rem;

    .card-header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .fa-home,
      .fa-globe-africa {
        color: $black-color;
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
          color: $black-color;
          margin: 1rem 0;
        }
      }
    }
    .card-footer {
      width: 100%;
      text-align: left;
      .back {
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



// ***************************** Mobile device *****************************
@media (max-width:768px) {
  
  .register-container{
    width:100%;
    display: inline-block;
    padding: 0;
    height: fit-content;

    .card-register{
      width: 100%;
    }
  }
}
</style>