<template>
  <div id="Chilldren-refill">
    <div class="container">
      <div class="form">
        <v-form ref="form" lazy-validation v-model="valid">
          <v-row>
            <v-col cols="12" xs="12" sm="12" md="12" xl="12" lg="12">
              <v-text-field
                :label="$t('Login.phone')"
                required
                outlined
                :rules="[$validator.simpleValid($t('Validator.require'))]"
                placeholder="207xxxxxxx"
                type="number"
                v-model="data.telaphone"
                counter="10"
                prefix="+856"
              ></v-text-field>
            </v-col>
          </v-row>
          <v-text-field
            :label="$t('Refill.content.codeNumber')"
            required
            outlined
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            type="number"
            v-model="data.code"
            counter="15"
          ></v-text-field>
          <v-checkbox
            :label="$t('Refill.content.policy')"
            v-model="allowPolicy"
            :rules="[v => !!v || $t('Validator.allowPolicy')]"
          ></v-checkbox>
          <v-btn
            @click="SubmitForm"
            :loading="btnSending"
            :disabled="!valid"
            width="100%"
            color="success"
            >{{ $t('Refill.content.button') }}</v-btn
          >
        </v-form>
      </div>
    </div>
  </div>
</template>

<script>
import {mapActions} from 'vuex'
export default {
  name: 'child',
   head() {
    return {
      title: 'Refill',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Refill Balance',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ຕື່ມເງິນອອນລາຍ',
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
          content: 'https://tplus.la/refill/refill-by-card',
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
      btnSending: false,
      valid: false,
      allowPolicy:false,
      data: {
        telaphone: null,
        code: null,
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
    SubmitForm() {
      if(this.$refs.form.validate()){
        this.refillByCard();
      }
    },
    async refillByCard() {
      this.btnSending = true
      await this.$axios
        .post('packages-refill-card', {
          telephone: this.data.telaphone,
          code: this.data.code,
        })
        .then((res) => {
          if (res.status == 200) {
            this.success(this.$t('Notific.refill.200'));
            this.$refs.form.reset();
          }
          this.btnSending = false;
        }).catch((error)=>{
           this.btnSending = false;
           if(error.response.status == 422){
             this.warning(this.$t('Notific.refill.422'));
           }else if(error.response.status == 500){
             this.error(this.$t('Notific.500'));
           }else if(error.response.status == 401){
             this.$router.push({name:'login-form-login'})
           }else if(error.response.status == 408){
             this.error(this.$t('Notific.500'));
           }else if(error.response.status == 400){
             this.error(error.response.data.error.message)
           }else{
             this.error(this.$t('Notific.500'));
           }
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  .form {
    padding-top: 20px;
    width: 60%;
  }
}

@media (max-width:768px) {
  .container{
    .form{
      width: 100%;
    }
  }
}
</style>