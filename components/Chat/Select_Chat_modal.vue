<template>
  <div id="Modal--container">
    <v-dialog persistent v-model="$store.state.Select_Chat_Modal" width="500">
      <div class="modal--card">
        <div class="modal--header">
          <h3>{{$t('Chat_Modal.title')}}</h3>
        </div>
        <div class="modal--content">
          <div class="btn-chat-container">
            <v-btn @click="onChatWithLoggined" class="btn-chat">
              <i class="fal fa-comment-alt-lines"></i>
              {{$t('Chat_Modal.loggin')}}
            </v-btn>
            <v-btn @click="onChatGenerateUser" class="btn-chat">
              <i class="fas fa-comment-alt-lines"></i>
              {{$t('Chat_Modal.notLoggin')}}
            </v-btn>
          </div>
        </div>
        <div class="modal--footer text-right">
          <v-btn
            @click="$store.commit('SET_SELECT_CHAT_MODAL')"
            color="primary"
            text
            >{{$t('Chat_Modal.close')}}</v-btn
          >
        </div>
      </div>
    </v-dialog>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  name: 'SelectChatModal',

  data() {
    return {
      dialog: true,
    }
  },

  mounted() {},

  methods: {
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),
    onChatWithLoggined() {
      if (this.$store.getters['user/isAuth']) {
        this.$store.commit('SET_CHATAPP')
      } else {
        this.$router.push({ name: 'login-form-login' })
      }
      this.$store.commit('SET_SELECT_CHAT_MODAL')
    },

    // chat by user generated
    async onChatGenerateUser() {
      await this.$axios
        .post('generate-user')
        .then((res) => {
          if (res) {
            let data = {
              access_token: res.data.accessToken,
              refress_token: res.data.refreshToken,
              user: {
                username: res.data.data.username,
                userId: res.data.data.id,
              },
            }
            this.$cookies.set('user_generate', JSON.stringify(data))
            this.$store.commit('SET_SELECT_CHAT_MODAL')
            this.$store.commit('user/setToken_Gen', data.access_token)
            this.$store.commit('SET_CHATAPP')
          }
        })
        .catch((error) => {
          this.error(this.$t('Notific.500'))
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.modal--card {
  background-color: $white;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
  .modal--header {
    width: 100%;
    padding: 10px 15px;
    background-color: $black;

    h3 {
      font-size: 18px;
      font-weight: 500;
      color: $white;
    }
  }

  .modal--content {
    width: 100%;
    padding: 15px 15px;
    .btn-chat-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .btn-chat {
        width: 80%;
        height: 60px;
        margin: 5px 0;
        background-color: $white !important;
        border: 1.5px solid $black;
        border-radius: 5px !important;
        transition: all 0.3s ease-in-out;
        &:hover {
          background-color: $black !important;
          color: $white;
        }

        i {
          font-size: 24px;
          margin: 0 10px;
        }
      }
    }
  }

  .modal--footer {
    width: 100%;
    padding: 10px 15px;
  }
}
</style>
