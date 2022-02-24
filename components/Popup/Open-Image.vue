<template>
  <div id="Social-Sharing">
    <div class="container">
      <v-dialog
        v-model="$store.state.zoomImage"
        persistent
        fullscreen
        dialog-transition
      >
        <template>
          <div class="social-sharing-card">
            <!-- <div class="bar"></div> -->
            <div class="header">
              <v-btn
                @click="CloseImage"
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
                    :src="`${imageUrl}${$store.getters.getChatImage}`"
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
  data() {
    return {
       imageUrl: 'https://api.tplus.la/images/chat-questions/',
    }
  },

  mounted() {
    
  },
  computed: {
    Image() {
      return this.$store.getters.getChatImage;
    },
  
  },
  methods: {
    CloseImage(){
      this.$store.dispatch('ChatImageAction', '');
    }
  },
}
</script>

<style lang="scss" scoped>
.social-sharing-card {
  width: 100%;
  height: fit-content;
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
    position: fixed;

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
      width: 500px;
      height: 800px;
      overflow: hidden;
      object-fit: contain;
    }

    i {
      font-size: 24px;
      font-weight: normal;
      color: $white;
    }
  }
}
</style>
