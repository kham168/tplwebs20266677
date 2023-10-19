<template>
  <div id="Chat-Room" v-show="$store.state.Chatapp">
    <v-fab-transition>
      <div class="Chat-app">
        <div class="header">
          <h3>TPLUS</h3>
          <v-btn icon @click="$store.commit('SET_CHATAPP')">
            <v-icon light color="white">far fa-times-circle</v-icon>
          </v-btn>
        </div>
        <div class="room" ref="scrollPosition">
          <div class="profile">
            <v-avatar size="45" color="yellow">
              <img
                :src="require('../../assets/images/logo.png')"
                alt="profile"
              />
            </v-avatar>
            <span>TPLUS Bot</span>
          </div>
          <div
            v-for="(chat, i) in clientMessageBox"
            :key="i"
            :class="
              chat.send_by === User.userId ? 'message current-user' : 'message'
            "
          >
            <div class="message-inner">
              <!-- <div class="username">{{ clientMessageBox }}</div> -->
              <div
                class="content"
                v-if="
                  chat.send_by !== User.userId &&
                  chat.send_by !== undefined &&
                  chat.message.answer === undefined &&
                  chat.image_option === false
                "
              >
                {{ chat.message }}
              </div>
              <div
                class="content"
                v-else-if="
                  chat.send_by === User.userId &&
                  chat.send_by !== undefined &&
                  chat.message.answer === undefined &&
                  chat.image_option === false
                "
              >
                {{ chat.message }}
              </div>
              <div v-else-if="chat.image_option === true">
                <v-img
                  :src="`${imageUrl}${chat.message}`"
                  max-width="100"
                  max-height="100"
                  @click.prevent="WatchImage(chat.message)"
                ></v-img>
              </div>
              <div class="chat-questions" v-else>
                <button
                  v-for="(q, i) in chat.message.answer"
                  :key="i"
                  @click.prevent="AddQuestion(q.question, q.chatQuestionId)"
                  type="button"
                  v-show="q.multiOption === undefined"
                >
                  {{ q.question }}
                </button>
              </div>
            </div>
          </div>
          <div class="chat-questions">
            <button
              v-for="(q, i) in questions"
              :key="i"
              @click.prevent="AddQuestion(q.question, q.chatQuestionId)"
              type="button"
            >
              {{ q.question }}
            </button>
          </div>
        </div>
        <div class="footer">
          <!-- <div class="file" v-if="files != ''">
            <span>{{ files.name }}</span>
            <v-btn @click="clearFile" x-small icon color="success">
              <v-icon class="icon" size="5">far fa-times-circle</v-icon>
            </v-btn>
          </div> -->
          <!-- <v-file-input
            v-model="files"
            accept="image/png, image/jpeg, image/bmp"
            hide-input
            truncate-length="50"
          ></v-file-input> -->
          <div class="input-message">
            <v-form @submit.prevent="sendMessage">
              <input
                v-model="message"
                type="text"
                name="message"
                placeholder="Typing message"
                autocomplete="off"
                autofocus
              />
            </v-form>
          </div>
          <v-btn @click="sendMessage" color="success" icon>
            <v-icon class="icon">fas fa-paper-plane</v-icon>
          </v-btn>
        </div>
      </div>
    </v-fab-transition>
  </div>
</template>

<script>
import OpenImage from '../../components/Popup/Open-Image.vue'
import { io } from 'socket.io-client'
export default {
  name: 'Chatroom',
  components: { OpenImage },
  data() {
    return {
      files: [],
      socket: null,
      clientMessageBox: [],
      message: null,
      question_id: null,
      questions: [],
      User: {},
      imageUrl: 'https://api.tplus.la/images/chat-questions/',
      watchImage: null,
      dialog: false,
      ChatUrlBase: 'https://api.tplus.la',
    }
  },
  created() {
    this.socket = io(this.ChatUrlBase)
  },

  mounted() {
    // connect socket
    this.socket.emit('connection')
    //console.log(this.socket)
    // handle method
    this.socket.on('receive_message', (message) => {
      // console.log('message:', message)
      this.receiveMessage(message)
    })
    this.getUserID()
    this.LoadingChat()
    this.ChatBaseQuestions()
  },

  watch: {
    Token_gen(val) {
      if (val) {
        // console.log(val);
        this.getUserID()
        this.LoadingChat()
        this.ChatBaseQuestions()
      }
    },
  },

  computed: {
    Token_gen() {
      return this.$store.getters['user/getToken_generated']
    },
  },

  methods: {
    clearFile() {
      this.files = []
    },

    WatchImage(image) {
      this.watchImage = image
      this.$store.dispatch('ChatImageAction', image)
    },

    scrollToBottom() {
      const el = this.$refs.scrollPosition
      if (el) {
        this.$nextTick(() => {
          el.scrollTo(0, el.scrollHeight + 400)
        })
      }
    },

    AddQuestion(text, id) {
      var obj = {}
      obj.message = text
      this.clientMessageBox.push(obj)
      this.question_id = id
      this.sendMessage()
      this.scrollToBottom()
      // console.log(this.clientMessageBox)
    },
    receiveMessage(message) {
      try {
        if (message.question != undefined && message.message == undefined) {
          //choose question
          //add your question select chat when asking
          // console.log('Bot chat')
          this.clientMessageBox.push({
            message: message.question,
            bot: message.bot,
            send_by: message.send_by,
            image_option: false,
          })
        } else if (message.message != undefined) {
          //client chat by self
          //sent to admin  console.log(message)
          // console.log('Person chat')
          message.image_option = false
          this.clientMessageBox.push(message)
          //  console.log(this.clientMessageBox)
        } else {
          //when { message.answer } is json data join in this

          //parse string to json
          let answer = eval(message.answer)

          //check multiOption or not
          if (answer[answer.length - 1].multiOption) {
            // if is has multiOption join in this
            // console.log('Multi chat question')
            //add question
            this.clientMessageBox.push({ message: { answer: answer } })
          } else {
            //if data not multiOption join in this
            // console.log('nothing')
          }
        }
      } catch (e) {
        //reason 1: catch when if data not json
        //reason 2: When admin chat back will join in this

        if (message.answer != undefined) {
          //join in this when get answer for asking question
          // console.log('show4')
          this.clientMessageBox.push({
            message: message.answer,
            bot: message.bot,
            send_by: message.send_by,
            image_option: message.image_option,
          })
        } else {
          // console.log('show4')
          //join in this when admin chat back
          this.clientMessageBox.push({ message: message })
        }

        // console.log(e)
      }
    },
    loadMessage(res) {
      let data = res.data['allMessage'].data

      for (let i = 0; i < data.length; i++) {
        try {
          this.clientMessageBox.unshift(data[i])
        } catch (e) {}
      }
      this.scrollToBottom()
    },

    async sendMessage() {
      var args = {}
      if (this.message != null) {
        args.message = this.message
        this.message = null
      } else {
        args = {
          question_id: this.question_id,
        }
      }
      const { data } = await this.$axios.post('chat', args)
      return data
    },
    async LoadingChat() {
      // if (this.$store.getters['user/isAuth']) {
      await this.$axios.get('chat?limit=1000?page=1').then((res) => {
        // console.log('Loading Chat', res)
        this.socket.emit('join_channel', res.data.channel)
        if (res.message != 'No Message') {
          this.loadMessage(res)
        }
      })
      this.scrollToBottom()
      // }
    },

    async ChatBaseQuestions() {
      if (this.$store.getters['user/isAuth']) {
        await this.$axios.get('baseQuestion').then((res) => {
          this.questions = res.data.baseQuestionData
          // console.log(this.questions)
        })
      } else {
        await this.$axios.get('baseQuestion').then((res) => {
          this.questions = res.data.baseQuestionData
        })
      }
    },

    async getUserID() {
      let user = this.$cookies.get('user_generate')
      if (this.$store.getters['user/isAuth']) {
        await this.$axios
          .get('user')
          .then((res) => {
            this.User = res.data.data.Customer
            console.log(this.User)
          })
          .catch((error) => {
            console.error(error)
          })
      } else {
        this.User = user.user
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.Chat-app {
  width: 320px;
  height: 520px;
  // background: linear-gradient(
  //   105.58deg,
  //   #fddd1c 0.43%,
  //   #ffe549 54.36%,
  //   #ffeb73 100%
  // );
  //background-color: #1e90ff;
  background-color: #1e272e;
  position: fixed;
  z-index: 10002;
  right: 5px;
  bottom: 0;
  border-radius: 0.3rem;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
  .header {
    width: 100%;
    height: 45px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 0.8rem;

    h3 {
      font-size: 18px;
      font-weight: 500;
      color: $white;
    }
  }
  .room {
    width: 100%;
    height: 400px;
    background-color: $white;
    border-radius: 0;
    flex: 1 1 100%;
    padding: 10px;
    overflow-y: scroll;
    overflow-x: hidden;
    scroll-behavior: smooth;

    .profile {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;

      span {
        font-size: 18px;
        font-weight: 500px;
        margin: 0.5rem;
      }
    }

    .message {
      display: flex;
      margin-bottom: 15px;

      .message-inner {
        max-width: 75%;
        text-overflow: ellipsis;
        .username {
          color: $gray-dark;
          font-weight: 300;
          font-size: 12px;
          margin-bottom: 5px;
          padding-left: 5px;
          padding-right: 15px;
        }

        .content {
          display: inline-block;
          padding: 10px 20px;
          background-color: #f5f5f5;
          border-radius: 0 30px 30px 30px;

          color: #1e272e;
          font-size: 14px;
          line-height: 1.2rem;
          text-align: left;
          font-weight: 500;
        }
      }

      &.current-user {
        margin-top: 30px;
        justify-content: flex-end;
        text-align: right;

        .message-inner {
          max-width: 75%;
          .content {
            color: #1e272e;
            font-weight: 500;
            background-color: $primary-color;
            border-radius: 30px 0 30px 30px;
          }
        }
      }
    }

    .chat-questions {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;

      button {
        border-radius: 30px;
        border: 1.5px solid #1e272e;
        padding: 5px 1rem;
        color: #1e272e;
        font-size: 14px;
        transition: 0.3s ease-in-out;
        margin: 5px 10px;
        text-align: left;

        &:hover {
          background-color: #1e272e;
          color: $white;
        }
      }
    }
  }
  .footer {
    width: 100%;
    padding: 10px;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    gap: 10px;
    position: relative;
    background-color: $white;

    .file {
      width: 100%;
      position: absolute;
      top: -20px;
      background-color: lighten($primary-color, $amount: 15);
      border-radius: 0.1rem;
      left: 0;
      padding: 0 0.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;

      span {
        font-size: 12px;
        font-weight: 500;
        color: $white;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }

    .input-message {
      width: 100%;
      height: 100%;
      input {
        width: 100%;
        height: 45px;
        padding: 0 0.7rem;
        font-size: 14px;
        font-weight: 500;
        background-color: #f5f5f5;
        border-radius: 3px;
        &::placeholder {
          font-size: 14px;
          font-weight: 300;
          color: gray;
        }

        &:focus {
          outline: none;
          font-size: 14px;
        }
      }
    }
  }

  .v-text-field {
    padding-top: 0 !important;
    margin-top: 0 !important;
  }
  .v-input {
    flex: none !important;
  }

  .icon {
    color: #1e272e;
  }
}

@media (max-width: 768px) {
  .Chat-app {
    width: 100%;
    height: 100vh;

    .room {
      height: 860px;
    }

    .footer {
      width: 100%;
      .input-message {
        width: 90%;
        input {
          width: 100%;
        }
      }
    }
  }
}

@media (max-width: 600px) {
  .Chat-app {
    width: 100%;
    height: 100vh;

    .room {
      height: 640px;
    }

    .footer {
      width: 100%;
      gap: 1rem;

      .input-message {
        width: 80%;

        input {
          width: 100%;
          height: 2.5rem;
        }
      }
    }
  }
}

@media (max-width: 420px) {
  .Chat-app {
    .room {
      height: 566px;
    }
  }
}
</style>
