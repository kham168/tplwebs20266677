<template>
  <div id="Chilldren-refill">
    <div class="container">
      <div class="form">
        <v-form ref="form" lazy-validation>
          <v-text-field
            :label="$t('Login.phone')"
            required
            outlined
            dense
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            placeholder="0207xxxxxxx"
            type="number"
          ></v-text-field>
          <v-text-field
            label="ລະຫັດບັດເຕີມເງີນ"
            required
            outlined
            dense
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            type="number"
          ></v-text-field>
          <v-checkbox
            label="ຂ້ອຍຍອມຮັບ ຂໍ້ຕົກລົງ ແລະ ເງືອນໄຂບໍລິການ"
            v-model="value"
            value="value"
          ></v-checkbox>
          <v-btn width="100%" color="success">ເຕີມເງິນ</v-btn>
        </v-form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'child',
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.container{
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    .form{
        width: 80%;
    }
}
</style>