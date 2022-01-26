<template>
  <div id="Modal">
      <!-- success -->
    <v-snackbar
      v-model="success.modal"
      :timeout="timeout"
      top
      right
      transition="slide-x-transition"
      color="#2ed573"
      elevation="0"
    >
     <div class="modal-content-success">
       <div class="icon">
        <i class="fas fa-check-circle"></i>
       </div>
        <h3>{{success.message}}</h3>
     </div>
    </v-snackbar>

    <!-- warning -->
    <v-snackbar
      v-model="warning.modal"
      :timeout="timeout"
      top
      right
      transition="slide-x-transition"
      color="#ffa502"
      elevation="0"
    >
     <div class="modal-content-warning">
       <div class="icon">
        <i class="fad fa-exclamation-circle"></i>
       </div>
        <h3>{{warning.message}}</h3>
     </div>
      
    </v-snackbar>

    <!-- Error -->
    <v-snackbar
      v-model="error.modal"
      :timeout="timeout"
      top
      right
      transition="slide-x-transition"
      color="#ff3838"
      elevation="0"
    >
     <div class="modal-content-error">
       <div class="icon">
      <i class="fad fa-exclamation-circle"></i>
       </div>
        <h3>{{error.message}}</h3>
     </div>
      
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
      modal: true,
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
.modal-content-success{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #2ed573;
  .icon{
    width: 50px;
    height: 50px;
    background-color: #7bed9f;
    border-radius: 50%;
    display: inline-flex;
    justify-content: center;
    align-items: center;

    i{
      font-size: 30px;
      font-weight: 800;
      color: $white;
    }
  }

  h3{
      font-size: 18px;
      font-weight: 500;
      color: $white;
      
    }
}
.modal-content-warning{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #ffa502;
  .icon{
    width: 50px;
    height: 50px;
    background-color: #feca57;
    border-radius: 50%;
    display: inline-flex;
    justify-content: center;
    align-items: center;

    i{
      font-size: 30px;
      font-weight: 800;
      color: $white;
    }
  }

  h3{
      font-size: 18px;
      font-weight: 500;
      color: $white;
      
    }
}
.modal-content-error{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #ff3838;
  .icon{
    width: 50px;
    height: 50px;
    background-color: #ff7979;
    border-radius: 50%;
    display: inline-flex;
    justify-content: center;
    align-items: center;

    i{
      font-size: 30px;
      font-weight: 800;
      color: $white;
    }
  }

  h3{
      font-size: 18px;
      font-weight: 500;
      color: $white;
      
    }
}
</style>