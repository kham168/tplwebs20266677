<template>
  <div id="Chilldren-refill">
    <div class="container">
      <div class="form">
        <v-form ref="form" lazy-validation v-model="valid">
          <v-text-field
            :label="$t('Refill.content.phoneend')"
            required
            outlined
            dense
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            placeholder="0207xxxxxxx"
            type="number"
            v-model="data.tel"
            counter="10"
            max="11"
            min="10"
            hint=""
          ></v-text-field>
          <v-text-field
            :label="$t('Refill.content.transferAmount')"
            required
            outlined
            dense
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
  data() {
    return {
      policy: false,
      valid: true,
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
      this.$refs.form.validate()
      if(this.data && this.data.amount > 0){
        this.TransferMoney()
      }else{
        this.warning(this.$t('Notific.warning'))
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
            this.success(this.$t('Notific.success'))
          }
          this.btnSending = false
        })
        .catch((error) => {
          this.btnSending = false
          if (error.response.status == 422) {
            const obj = error.response.data.error.message
            this.warning(obj)
          } else {
            this.error(this.$t('Notific.error') + ':' + error.response.data.error.message)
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
    width: 60%;
  }
}
</style>