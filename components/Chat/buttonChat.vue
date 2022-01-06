<template>
  <div id="Button-chat" v-show="!$store.state.Chatbutton">
    <div class="container">
      <div class="button">
        <v-fab-transition>
            <v-btn @click="OpenChat"  elevation="10" fab>
            <v-icon class="icon">fas fa-sms</v-icon>
          </v-btn>
        </v-fab-transition>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Buttonchat',

  data() {
    return {
    }
  },

  mounted() {},

  methods: {
    OpenChat(){
      if(this.$store.getters['user/isAuth']){
         this.$store.commit('SET_CHATAPP');
      }else{
        this.$router.push({name:'login-form-login'})
      }
    }
  },
}
</script>

<style lang="scss" scoped>
.container {
  width: fit-content;
  position: relative;
  text-align: right;
  .button {
    position: fixed;
    right: 20px;
    left: 0;
    bottom: 20px;
    z-index: 10005;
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