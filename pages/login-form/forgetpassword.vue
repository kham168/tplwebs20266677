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
              <v-row>
                  <v-col cols="12" sm="12" md="6" xl="6" lg="6">
                <div class="container">
                    <div class="image">
                    <v-img :src="require('@/assets/images/forgot-password.svg')" alt="fotget-password"></v-img>
                 </div>
                </div>
                </v-col>
                <v-col cols="12" sm="12" md="6" xl="6" lg="6">
                  <div class="container">
                    <v-form  ref="form" lazy-validation v-model="valid">
                     <div class="label">
                        <span class="text-center">{{$t('Login.require')}}</span>
                     </div>
                        <v-text-field
                        :label="$t('Login.phone')"
                        outlined
                        required
                        :rules="[$validator.simpleValid($t('Validator.require'))]"
                        placeholder="207xxxxxxx"
                        v-model="tel"
                        :hint="server_error"
                        prefix="+856"
                      ></v-text-field>
                    </v-form>
                    <div class="actions">
                      <v-btn @click="reset" text>{{$t('Login.cancel')}}</v-btn>
                       <v-btn @click="SubmitTel" :disabled="!valid" :loading="Sending" color="success">{{$t('Login.submit')}}</v-btn>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations,mapActions } from 'vuex'
export default {
  name: 'Fogetpassword',
  data() {
    return {
          selectedItem: 'LA',
          valid:true,
          Sending:false,
          tel:null,
          server_error:null,
    }
  },

  mounted() {},
   computed: {
    ...mapGetters(['locales', 'locale']),
  },
  methods: {
       ...mapMutations(['SET_LANG']),
        ...mapActions({
      success:'modal/setSuccess',
      warning:'modal/setWarning',
      error:'modal/setError'
    }),
        switchLocales(value) {
      this.SET_LANG(value)
      this.$i18n.locale = value
      window.location.reload()
    },
   async SubmitTel(){
     this.Sending = true;
     this.$refs.form.validate();
     if(this.tel){
      await this.$axios.post('forgot-password',{
        phone:this.tel
      }).then((res)=>{  
         if(res.status == 200){
            this.$router.push({name:'login-form-resetpassword',query:{tel:this.tel}})
         }
         this.Sending = false;
       }).catch((error)=>{
         this.Sending = false;
         if(error.response.status == 422){
            this.warning(this.$t('Notific.loggin.422'))
            const obj = error.response.data.error;
            this.server_error = obj.message
         }else{
            this.error(this.$t('Notific.500'))
         }
       })
     }
    },
    reset(){
      this.$refs.form.reset();
      this.$router.push({name:'login-form-login'})
    }
  },
}
</script>

<style lang="scss" scoped>
.forget-password{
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

  .card{
    width: 80%;
    background-color: $white;
    border-radius: .3rem;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;

    .header{
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 1rem;

      i{
        font-size: 14px;
        color: $black;
      }
    }

    .content{
      .image{
        width: 80%;
      }
      .container{
        width: 100%;
        padding: 2rem;
         
         .label{
           width: 100%;
           text-align: center;
           padding: 1rem 0;
         }
      }
    }

    .actions{
      text-align: right;
    }
  }
}

@media (max-width:768px) {
  .forget-password{
    .card{
      height: 100vh;
      width: 100%;
    }
  }
}
</style>