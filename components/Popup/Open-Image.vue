<template>
  <div id="Social-Sharing">
    <div class="container">
      <v-dialog
        v-model="$store.state.zoomImage"
        max-width="800px"
        persistent
        dialog-transition
      >
        <template>
          <div class="social-sharing-card">
            <!-- <div class="bar"></div> -->
            <div class="header">
              <v-btn
                @click="$store.commit('SET_ZOOMIMAGE')"
                color="success"
                icon
              >
                <i class="far fa-times-circle"></i>
              </v-btn>
            </div>
            <div class="content">
              <div class="container">
                <div class="image">
                  <v-img
                    :src="`${imageUrl}${image}`"
                    alt="zoom chat image"
                  ></v-img>
                </div>
              </div>
            </div>
          </div>
        </template>
      </v-dialog>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Open-Image',
  props: ['image'],
  data() {
    return {
      imageUrl: 'http://128.199.104.34:7000/images/chat-questions/',
    }
  },

  mounted() {
    this.url = window.location.href
  },
  methods: {
    async copyUrl() {
      const url = window.location.href
      await navigator.clipboard.writeText(url)
    },
  },
}
</script>

<style lang="scss" scoped>
.social-sharing-card {
  width: 100%;
  height: 100%;
  background-color: $white;
  border-radius: 0.3rem;
  z-index: 20005;
  .bar {
    width: 100%;
    height: 10px;
    border-radius: 0.3rem 0.3rem 0 0;
    background-color: $primary-color;
  }
  .header {
    width: 100%;
    text-align: right;
    padding: 0.5rem;

    i {
      color: $primary-color;
    }
  }
  .content .container {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 2rem;

    .image {
      width: 100%;
      height: 100%;
    }

    i {
      font-size: 24px;
      font-weight: normal;
      color: $white;
    }
  }
}
</style>
