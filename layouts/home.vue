<template>
  <v-app>
    <Nav/>
    <v-main>
      <Nuxt />
    </v-main>
  </v-app>
</template>

<script>
import Nav from '@/components/homeNav.vue'
export default {
  name: 'Auth',
  components:{
    Nav,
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