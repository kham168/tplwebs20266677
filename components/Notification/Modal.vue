<template>
  <div id="Modal">
      <!-- success -->
    <v-snackbar
      v-model="success.modal"
      :timeout="timeout"
      top
      right
      transition="slide-x-transition"
      color="success"
      elevation="0"
    >
      {{success.message}}
    </v-snackbar>

    <!-- warning -->
    <v-snackbar
      v-model="warning.modal"
      :timeout="timeout"
      top
      right
      transition="slide-x-transition"
      color="warning"
      elevation="0"
    >
       {{warning.message}}
    </v-snackbar>

    <!-- Error -->
    <v-snackbar
      v-model="error.modal"
      :timeout="timeout"
      top
      right
      transition="slide-x-transition"
      color="error"
      elevation="0"
    >
       {{error.message}}
    </v-snackbar>
  </div>
</template>

<script>
import {mapGetters} from "vuex"
export default {
  name: 'Modal',

  data() {
    return {
      timeout: 4000,
      modal: false,
    }
  },

  mounted() {},
  computed:{
   ...mapGetters({
       success :'modal/Modalsuccess',
       warning:'modal/Modalwarning',
       error:'modal/Modalerror'
   }),
  },
  methods: {},
}
</script>

<style lang="scss" scoped>
</style>