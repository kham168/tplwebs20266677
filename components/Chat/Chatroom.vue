<template>
  <div id="Chat-Room" v-show="$store.state.Chatapp">
    <v-fab-transition>
      <div class="Chat-app">
        <div class="header">
          <h3>TPLUS</h3>
          <v-btn icon @click="$store.commit('SET_CHATAPP')">
            <v-icon class="icon">far fa-times-circle</v-icon>
          </v-btn>
        </div>
        <div class="room">
          <div v-for="(chat,i) in chats" :key="i" :class="chat.username == 'doe' ? 'message current-user' : 'message'">
            <div class="message-inner">
              <div class="username">{{ chat.username }}</div>
              <div class="content">{{ chat.message }}</div>
            </div>
          </div>
        </div>
        <div class="footer">
          <div class="file" v-if="files != ''">
            <span>{{ files.name }}</span>
            <v-btn @click="clearFile" x-small icon color="success">
              <v-icon class="icon" size="5">far fa-times-circle</v-icon>
            </v-btn>
          </div>
          <v-file-input
            v-model="files"
            accept="image/png, image/jpeg, image/bmp"
            hide-input
            truncate-length="50"
          ></v-file-input>
          <div class="input-message">
            <input type="text" name="message" required placeholder="Message" />
          </div>
          <v-btn color="success" icon>
            <v-icon class="icon">fas fa-paper-plane</v-icon>
          </v-btn>
        </div>
      </div>
    </v-fab-transition>
  </div>
</template>

<script>
export default {
  name: 'Chatroom',

  data() {
    return {
      files: [],
      chats:[
        {message:"ສະບາຍດີ",username:'doe'},
        {message:"ເຈົ້າສະບາຍດີບໍ່",username:'doe'},
         {message:"ໂດຍ ສະບາຍດີ",username:'Joe'},
          {message:"ສະບາຍດີຄືເກົ່າເດີ້",username:'Joe'},
           {message:"5555",username:'doe'},
            {message:"ມື້ໜ້າໄປທ່ຽວນໍ",username:'doe'},
            {message:"ໄດ້ໆ",username:'Joe'},
      ]
    }
  },

  mounted() {},

  methods: {
    clearFile() {
      this.files = []
    },
  },
}
</script>

<style lang="scss" scoped>
.Chat-app {
  width: 300px;
  height: 520px;
  background: linear-gradient(
    105.58deg,
    #fddd1c 0.43%,
    #ffe549 54.36%,
    #ffeb73 100%
  );
  position: fixed;
  z-index: 10002;
  right: 0;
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
    border-radius: 1rem 1rem 0 0;
    flex: 1 1 100%;
    padding: 10px;
    overflow: scroll;

    .message {
      display: flex;
      margin-bottom: 15px;

      .message-inner {
        max-width: 75%;
        text-overflow: ellipsis;
        .username {
          color: $gray-dark;
          font-weight: 500;
          font-size: 12px;
          margin-bottom: 5px;
          padding-left: 15px;
          padding-right: 15px;
        }

        .content{
          display: inline-block;
          padding: 10px 20px;
          background-color:#aaa69d;
          border-radius: 0 30px 30px 30px;

          color: $white;
          font-size: 14px;
          line-height: 1.2rem;
          text-align: left;
        }
      }

      &.current-user{
          margin-top: 30px;
					justify-content: flex-end;
					text-align: right;

          .message-inner {
						max-width: 75%;
						.content {
							color: $white;
							font-weight: 500;
							background-color: $primary-color;
               border-radius: 30px 0 30px 30px;
						}
					}
      }
    }
  }
  .footer {
    width: 100%;
    padding: 1rem 1rem;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    position: relative;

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
      input {
        height: 2rem;
        border-radius: 1.5rem;
        padding: 0 0.7rem;
        font-size: 14px;
        font-weight: 500;
        background-color: $white;
        &::placeholder {
          font-size: 14px;
          font-weight: 500;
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
    color: $white;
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
    height: fit-content;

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