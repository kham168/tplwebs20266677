<template>
  <v-row justify="left">
    <v-dialog v-model="dialog" persistent max-width="200">
      <template v-slot:activator="{ on, attrs }">
        <div class="container">
          
            <v-btn
            class="button"
              color="primary"
              dark
              v-bind="attrs"
              v-on="on"
              elevation="10"
              fab
            >
              Open
            </v-btn>
         
        </div>
      </template>
      <v-card>
        <v-btn icon right @click="dialog = false">
          <span class="close">&times;</span>
        </v-btn>
        <v-card-title> ເຮົາໃຊ້ Cookie </v-card-title>
        <v-card-text>ເພື່ອໃຫ້ທຸກຄົນໄດ້ປະສົບການ ໃນການໃຊ້ງານທີ່ດີຍີ່ງຂື້ນ <br />
          <a href="Privacy_Policy.vue" class="underline"
            >ອ່ານເພີມເຕີມຄຣີກ<br />(Privacy Policy)</a>
          ແລະ <a href="Privac">(Cookie Policy)</a>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            align-content-center
            color="green darken-1"
            text
            @click="dialog = false"
          >
            ຍ່ອມຮັບ
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>
<script>
export default {
  data() {
    return {
      dialog: false,
    }
  },
}
</script>
<style lang="scss" scoped>
.close {
  color: #0f0f0f;
  float: right;
  font-size: 28px;
  font-weight: bold;
}
.container {
  width: fit-content;
  position: relative;
  text-align: left;
  position: fixed;
  z-index: 10005;
  .button {
    // position: fixed;
    right: 0px;
    left: 0px;
    bottom: 100px;
    // z-index: 10005;
    .icon {
      font-size: 26px !important;
      color: $white;
    }

    .theme--light.v-btn.v-btn--has-bg {
      background-color: #1e272e !important;
    }
  }
}
</style>
