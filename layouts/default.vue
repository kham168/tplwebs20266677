<template>
  <v-app>
    <div class="default">
       <Notification/>
       <Nuxt />
    </div>
  </v-app>
</template>

<script>
import Notification from "../components/Notification/Modal.vue"
export default {
  components:{
    Notification
  },
  data() {
    return {
      drawer: false,
      fixed: false,
      // title: 'ສະບາຍດີ',
    }
  },

  methods: {},
}
</script>
