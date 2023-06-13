<template>
  <v-card>
    <div :class="dialog?'container':'close'">
      <v-btn icon right @click="closePopup">
        <span class="closeButton">&times;</span>
      </v-btn>
      <v-card-title> ເຮົາໃຊ້ Cookie </v-card-title>
      <v-card-text>ເພື່ອໃຫ້ທຸກຄົນໄດ້ປະສົບການ<br />
        ໃນການໃຊ້ງານທີ່ດີຍີ່ງຂື້ນ <br>
        <router-link :to="{name: 'privacy-policy'}" class="text-decoration-underline">ອ່ານເພີມເຕີມຄຣີກ<br />(Privacy Policy)</router-link>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="green darken-1" text @click="closePopup">
          ຍ່ອມຮັບ
        </v-btn>
      </v-card-actions>
    </div>
  </v-card>
</template>

<script>
export default {
  data() {
    return {
      dialog: true,
    }
  },
  methods: {
    active(){
      this.dialog= true;
    },
    closePopup(){
      this.dialog= false;
    }
  },
}
</script>
<style lang="scss" scoped>
.closeButton {
  display: block;
  color: #0f0f0f;
  float: right;
  font-size: 28px;
  font-weight: bold;
}
.container {
  width: fit-content;
  min-width: 100px;
  min-height: 120px;
  background-color: rgb(224, 231, 231);
  text-align: left;
  position: fixed;
  z-index: 10005;
  bottom: 100px;
}
.close {
  display: none;
}
</style>
