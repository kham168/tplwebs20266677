<template>
    <v-app>
        <Navbar/>
      <div class="Public-Layout">
         <Notification/>
         <v-main>
           <OpenImage/>
            <Chatroom/>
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
import Chatroom from "../components/Chat/Chatroom.vue"
import OpenImage from '../components/Popup/Open-Image.vue'
export default {
  name: 'Public',
  components: {
    Navbar,
    Footer,
    Notification,
    Chatroom,
    OpenImage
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