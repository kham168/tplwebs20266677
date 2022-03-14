<template>
  <v-app>
    <Navbar />
    <div class="Public-Layout">
      <Notification />
      <v-main>
        <OpenImage />
        <SelectChatModal/>
        <Chatroom />
        <Nuxt />
      </v-main>
    </div>
    <Footer />
  </v-app>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import Notification from '../components/Notification/Modal.vue'
import Footer from '@/components/Footer.vue'
import Chatroom from '../components/Chat/Chatroom.vue'
import OpenImage from '../components/Popup/Open-Image.vue'
import SelectChatModal from "../components/Chat/Select_Chat_modal.vue"
export default {
  name: 'Public',
  components: {
    Navbar,
    Footer,
    Notification,
    Chatroom,
    OpenImage,
    SelectChatModal
  },
  head() {
    return {
      titleTemplate: '%s | TPLUS Teen People Like Us',
      title: 'Home',
      htmlAttrs: {
        lang: this.$i18n.locale,
        amp: true,
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          hid: 'description',
          name: 'description',
          content: 'TPLUS Teen People Like Us',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/Black-Tplus-logo.png' },
      ],
    }
  },
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped></style>
