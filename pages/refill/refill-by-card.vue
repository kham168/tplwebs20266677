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
                dense
                :rules="[$validator.simpleValid($t('Validator.require'))]"
                placeholder="207xxxxxxx"
                type="number"
                v-model="data.telaphone"
                counter="10"
              ></v-text-field>
            </v-col>
          </v-row>
          <v-text-field
            :label="$t('Refill.content.codeNumber')"
            required
            outlined
            dense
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
      this.$refs.form.validate()
      this.refillByCard();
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
            this.success(this.$t('Notific.success'));
            this.$refs.form.reset();
          }
          this.btnSending = false;
        }).catch((error)=>{
           this.btnSending = false;
           if(error.response.status == 422){
             this.warning(this.$t('Notific.warning'));
           }else{
             this.error(this.$t('Notific.error'));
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

@media (max-width:768px) {
  .container{
    .form{
      width: 100%;
    }
  }
}
</style>