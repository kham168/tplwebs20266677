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
              ></v-text-field>
          <v-text-field
            :label="$t('Refill.content.transferAmount')"
            required
            outlined
            dense
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            type="number"
          ></v-text-field>
          <v-checkbox
            :label="$t('Refill.content.policy')"
            v-model="value"
          ></v-checkbox>
          <v-btn @click="SubmitForm" :disabled="!valid" width="100%" color="success">{{
            $t('Refill.content.transfer')
          }}</v-btn>
        </v-form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'child',
  data() {
    return {
      value: null,
      Selectitem: '020',
      items: ['020', '030'],
      valid:false,
    }
  },

  mounted() {},

  methods: {
  SubmitForm(){
    this.$refs.form.validate();
  }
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