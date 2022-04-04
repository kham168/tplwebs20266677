<template>
  <div id="Chilldren-refill">
    <div class="container">
      <div class="form">
        <v-form ref="form" lazy-validation v-model="valid">
          <v-text-field
            :label="$t('Refill.content.phoneend')"
            required
            outlined
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            placeholder="207xxxxxxx"
            type="number"
            v-model="data.tel"
            counter="10"
            max="11"
            min="10"
            hint=""
            prefix="+856"
          ></v-text-field>
          <v-text-field
            :label="$t('Refill.content.transferAmount')"
            required
            outlined
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            type="number"
            v-model="data.amount"
            placeholder="0.00"
          ></v-text-field>
          <v-checkbox
            :label="$t('Refill.content.policy')"
            v-model="policy"
            :rules="[(v) => !!v || $t('Validator.allowPolicy')]"
          ></v-checkbox>
          <v-btn
            @click="SubmitForm"
            :disabled="!valid"
            :loading="btnSending"
            width="100%"
            color="success"
            >{{ $t('Refill.content.transfer') }}</v-btn
          >
        </v-form>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  name: 'child',
  head() {
    return {
      title: 'Balance transfer',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Balance transfer',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ໂອນເງິນ',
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
          content: 'https://tplus.la/refill/transfer',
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
      policy: false,
      valid: false,
      btnSending: false,
      data: {
        tel: null,
        amount: null,
      },
      server_errors:{
        tel:'',
        amount:''
      }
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
        if(this.data && this.data.amount > 0){
        this.TransferMoney()
      }else{
        this.warning(this.$t('Notific.warning'))
      }
      }
      
    },
    async TransferMoney() {
      this.btnSending = true
      await this.$axios
        .post('transfer-balance', {
          telephone: this.data.tel,
          code: this.data.amount,
        })
        .then((res) => {
          if (res.status == 200) {
            this.$refs.form.reset()
            this.success(this.$t('Notific.transfer.200'))
          }
          this.btnSending = false
        })
        .catch((error) => {
          this.btnSending = false
          if (error.response.status == 422) {
            const obj = error.response.data.error.message
            this.warning(this.$t('Notific.refill.422'))
          } else if(error.response.status == 500){
            this.error(this.$t('Notific.500'))
          }else if(error.response.status == 401){
            this.$router.push({name:'login-form-login'})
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
</style>