<template>
    <v-app>
        <Navbar/>
      <div class="Public-Layout">
         <Notification/>
         <v-main>
           <Nuxt />
         </v-main>
      </div>
     <Footer/>
    </v-app>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import Notification from "../components/Notification/Modal.vue"
import Footer from '@/components/Footer.vue'
export default {
  name: 'Public',
  components: {
    Navbar,
    Footer,
    Notification
  },
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
</style>