<template>
  <div id="Social-Sharing">
    <div class="container">
      <v-dialog
        v-model="$store.state.socialShare"
        max-width="600px"
        persistent
        dialog-transition
      >
        <template>
          <div class="social-sharing-card">
            <div class="bar"></div>
            <div class="header">
              <v-btn @click="$store.commit('SET_SHARE')" color="success" icon>
                <i class="far fa-times-circle"></i>
              </v-btn>
            </div>
            <div class="content">
              <div class="container">
                <v-btn @click="copyUrl" color="success" fab>
                  <i class="far fa-clone"></i>
                </v-btn>
                <ShareNetwork
                  v-for="social in socials"
                  :key="social.name"
                  :network="social.name"
                  :url="url"
                  :title="title"
                  description="title"
                  :quote="$t('Social-Sharing.quote')"
                  hashtags="TPLUSLAOS"
                >
                 <v-btn color="success"  fab>
                      <i :class="social.icon"></i>
                 </v-btn>
                </ShareNetwork>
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
  name: 'SocialSharing',
  props: ['title'],
  data() {
    return {
      dialog: true,
      url: null,
      socials: [
        { name: 'Facebook', icon: 'fab fa-facebook'},
        { name: 'Whatsapp', icon: 'fab fa-whatsapp'},
        { name: 'Twitter', icon: 'fab fa-twitter'},
      ],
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
  height: 200px;
  background-color: $white;
  border-radius: 0.3rem;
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

    i{
        font-size: 24px;
        font-weight: normal;
        color: $white;
    }
  }
}
</style>