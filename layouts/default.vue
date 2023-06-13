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
      script: [
          {
            hid: 'any-label-for-the-script',
            src: 'SCRIPT_URL'
            // async: true,
            // defer: true
          }
        ]
    }
  },

  methods: {},
}
</script>
