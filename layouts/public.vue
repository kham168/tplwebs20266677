<template>
    <v-app>
        <Navbar/>
      <div class="Public-Layout">
         <v-main>
           <Nuxt />
         </v-main>
      </div>
     <Footer/>
    </v-app>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
export default {
  name: 'Public',
  components: {
    Navbar,
    Footer,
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