<template>
  <div id="Chilldren-refill">
    <div class="container">
      <div class="form">
        <v-form ref="form" lazy-validation v-model="valid">
          <v-row>
            <v-col cols="12" xs="12" sm="12" md="3" xl="3" lg="3">
              <v-select
                :items="items"
                v-model="Selectitem"
                outlined
                dense
                required
                :rules="[$validator.simpleValid($t('Validator.require'))]"
              ></v-select>
            </v-col>
            <v-col cols="12" xs="12" sm="12" md="9" xl="9" lg="9">
              <v-text-field
                :label="$t('Login.phone')"
                required
                outlined
                dense
                :rules="[$validator.simpleValid($t('Validator.require'))]"
                placeholder="0207xxxxxxx"
                type="number"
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
          ></v-text-field>
          <v-checkbox
            :label="$t('Refill.content.policy')"
            v-model="value"
          ></v-checkbox>
          <v-btn @click="SubmitForm" :disabled="!valid" width="100%" color="success">{{
            $t('Refill.content.button')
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