<template>
  <div>
    <div class="container">
      <v-dialog
        v-model="$store.state.OptPopup"
        max-width="600px"
        persistent
        dialog-transition
      >
        <template>
          <div class="card-otp">
            <div class="card-header">
              <v-btn icon @click="$store.commit('SET_OTP_POPUP')">
                <v-icon class="fa-times-circle">fas fa-times-circle</v-icon>
              </v-btn>
            </div>
            <div class="card-content">
              <h4>ລະຫັດຈະຖືກສົ່ງໄປທາງ SMS ຜ່ານເບີໂທ {{phoneNumber}}</h4>
              <div style="display: flex; flex-direction: row;">
                <v-otp-input
                  ref="otpInput"
                  input-classes="otp-input"
                  separator=" "
                  :num-inputs="6"
                  :should-auto-focus="true"
                  :is-input-num="true"
                  required
                  @on-change="handleOnChange"
                  @on-complete="handleOnComplete"
                />
              </div>
            </div>
            <div class="card-actions">
              <v-btn color="success">ຢືນຢັນ</v-btn>
            </div>
          </div>
        </template>
      </v-dialog>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Otp',
  props:['phoneNumber'],
  data() {
    return {
      dialog: false,
    }
  },

  mounted() {},

  methods: {
     handleOnComplete(value) {
      console.log('OTP completed: ', value);
    },
    handleOnChange(value) {
      console.log('OTP changed: ', value);
    },
    handleClearInput() {
      this.$refs.otpInput.clearInput();
    },
  },
}
</script>

<style lang="scss" scoped>
.card-otp {
  width: 100%;
  padding: 1rem;
  border-radius: 0.3rem;
  background-color: $white-color;

  .card-header {
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: center;

    .fa-times-circle {
      color: $primary-color;
    }
  }
  .card-content {
    width: 100%;
    height: 150px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    padding: 0.5rem 0;
  }
  .card-actions {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
}
</style>

<style lang="scss">
 .otp-input {
    width: 50px;
    height: 50px;
    padding: 5px;
    margin: 0 10px;
    font-size: 20px;
    border-radius: 4px;
    border: 1px solid $primary-color;
    text-align: center;
    &.error {
      border: 1px solid red !important;
    }
    &:focus{
      border: 1.5px solid $primary-color !important;
    }
  }
  .otp-input::-webkit-inner-spin-button,
  .otp-input::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
</style>